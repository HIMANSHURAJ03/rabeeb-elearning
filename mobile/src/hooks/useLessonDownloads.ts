import { useCallback, useEffect, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DownloadedLessonItem, MobileCourse, MobileLesson } from '../types/course';

const DOWNLOADS_KEY = 'rabeeb_lesson_downloads_v1';

export function useLessonDownloads() {
  const [downloads, setDownloads] = useState<Record<string, DownloadedLessonItem>>({});
  const timersRef = useRef<Record<string, ReturnType<typeof setInterval>>>({});

  useEffect(() => {
    void AsyncStorage.getItem(DOWNLOADS_KEY).then((raw) => {
      if (raw) {
        setDownloads(JSON.parse(raw) as Record<string, DownloadedLessonItem>);
      }
    });
    return () => {
      Object.values(timersRef.current).forEach(clearInterval);
    };
  }, []);

  const persist = useCallback((next: Record<string, DownloadedLessonItem>) => {
    setDownloads(next);
    void AsyncStorage.setItem(DOWNLOADS_KEY, JSON.stringify(next));
  }, []);

  const startDownload = useCallback(
    (course: MobileCourse, lesson: MobileLesson) => {
      const key = `${course.id}:${lesson.id}`;
      if (timersRef.current[key]) clearInterval(timersRef.current[key]);

      setDownloads((prev) => {
        const existing = prev[key];
        const nextItem: DownloadedLessonItem = existing
          ? { ...existing, status: 'downloading' }
          : {
              courseId: course.id,
              courseTitle: course.title,
              lessonId: lesson.id,
              lessonTitle: lesson.title,
              sizeMb: lesson.sizeMb,
              progress: 0,
              status: 'downloading',
            };
        const updated = { ...prev, [key]: nextItem };
        void AsyncStorage.setItem(DOWNLOADS_KEY, JSON.stringify(updated));
        return updated;
      });

      timersRef.current[key] = setInterval(() => {
        setDownloads((prev) => {
          const item = prev[key];
          if (!item || item.status !== 'downloading') {
            clearInterval(timersRef.current[key]);
            return prev;
          }
          const nextProgress = Math.min(100, item.progress + 20);
          const nextStatus = nextProgress >= 100 ? 'completed' : 'downloading';
          if (nextStatus === 'completed') {
            clearInterval(timersRef.current[key]);
          }
          const updated = {
            ...prev,
            [key]: { ...item, progress: nextProgress, status: nextStatus },
          };
          void AsyncStorage.setItem(DOWNLOADS_KEY, JSON.stringify(updated));
          return updated;
        });
      }, 450);
    },
    []
  );

  const pauseDownload = useCallback(
    (key: string) => {
      if (timersRef.current[key]) clearInterval(timersRef.current[key]);
      const item = downloads[key];
      if (!item) return;
      persist({ ...downloads, [key]: { ...item, status: 'paused' } });
    },
    [downloads, persist]
  );

  const removeDownload = useCallback(
    (key: string) => {
      if (timersRef.current[key]) clearInterval(timersRef.current[key]);
      const next = { ...downloads };
      delete next[key];
      persist(next);
    },
    [downloads, persist]
  );

  return {
    downloads,
    downloadList: Object.entries(downloads),
    startDownload,
    pauseDownload,
    removeDownload,
  };
}
