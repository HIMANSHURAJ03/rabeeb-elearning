import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface SavedCoursesContextValue {
  savedIds: string[];
  toggleSaved: (courseId: string) => void;
  isSaved: (courseId: string) => boolean;
}

const SavedCoursesContext = createContext<SavedCoursesContextValue>({
  savedIds: [],
  toggleSaved: () => {},
  isSaved: () => false,
});

const SAVED_KEY = 'rabeeb_saved_courses_v1';

export function SavedCoursesProvider({ children }: { children: ReactNode }) {
  const [savedIds, setSavedIds] = useState<string[]>([
    'react-perf-mastery',
    'rn-reanimated-pro',
  ]);

  useEffect(() => {
    void AsyncStorage.getItem(SAVED_KEY).then((raw) => {
      if (raw) {
        setSavedIds(JSON.parse(raw) as string[]);
      }
    });
  }, []);

  const toggleSaved = (courseId: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(courseId)
        ? prev.filter((id) => id !== courseId)
        : [...prev, courseId];
      void AsyncStorage.setItem(SAVED_KEY, JSON.stringify(next));
      return next;
    });
  };

  const isSaved = (courseId: string) => savedIds.includes(courseId);

  return (
    <SavedCoursesContext.Provider value={{ savedIds, toggleSaved, isSaved }}>
      {children}
    </SavedCoursesContext.Provider>
  );
}

export function useSavedCourses() {
  return useContext(SavedCoursesContext);
}
