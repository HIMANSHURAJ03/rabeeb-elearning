import { useCallback, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import { MOBILE_MOCK_COURSES } from '../data/mockCourses';
import { MobileCourse } from '../types/course';

const CACHE_KEY = 'rabeeb_cached_courses_v1';

export function useOfflineCourses() {
  const [courses, setCourses] = useState<MobileCourse[]>([]);
  const [isOffline, setIsOffline] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [lastSynced, setLastSynced] = useState<string | null>(null);

  const syncCourses = useCallback(async () => {
    setIsLoading(true);
    try {
      // Simulate network fetch and cache update
      await new Promise((r) => setTimeout(r, 300));
      await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(MOBILE_MOCK_COURSES));
      setCourses(MOBILE_MOCK_COURSES);
      setLastSynced(new Date().toLocaleTimeString());
    } catch {
      const cached = await AsyncStorage.getItem(CACHE_KEY);
      if (cached) {
        setCourses(JSON.parse(cached) as MobileCourse[]);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let wasOffline = false;

    const unsubscribe = NetInfo.addEventListener(async (state) => {
      const offline = !(state.isConnected && state.isInternetReachable !== false);
      setIsOffline(offline);

      if (offline) {
        wasOffline = true;
        const cached = await AsyncStorage.getItem(CACHE_KEY);
        if (cached) {
          setCourses(JSON.parse(cached) as MobileCourse[]);
        } else {
          setCourses(MOBILE_MOCK_COURSES);
        }
        setIsLoading(false);
      } else if (wasOffline) {
        wasOffline = false;
        await syncCourses();
      }
    });

    void syncCourses();
    return () => unsubscribe();
  }, [syncCourses]);

  return { courses, isOffline, isLoading, lastSynced, refresh: syncCourses };
}
