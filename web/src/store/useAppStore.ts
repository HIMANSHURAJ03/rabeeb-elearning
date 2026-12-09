import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { VideoNote } from '../types/course';

export type ThemeMode = 'light' | 'dark' | 'system';

interface AppState {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  notes: VideoNote[];
  addNote: (note: Omit<VideoNote, 'id' | 'updatedAt'>) => void;
  updateNote: (id: string, content: string) => void;
  deleteNote: (id: string) => void;
  completedLessons: string[];
  toggleLessonComplete: (lessonKey: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: 'system',
      setTheme: (theme) => set({ theme }),
      notes: [],
      addNote: (note) =>
        set((state) => ({
          notes: [
            {
              ...note,
              id: crypto.randomUUID(),
              updatedAt: new Date().toISOString(),
            },
            ...state.notes,
          ],
        })),
      updateNote: (id, content) =>
        set((state) => ({
          notes: state.notes.map((n) =>
            n.id === id
              ? { ...n, content, updatedAt: new Date().toISOString() }
              : n
          ),
        })),
      deleteNote: (id) =>
        set((state) => ({
          notes: state.notes.filter((n) => n.id !== id),
        })),
      completedLessons: [],
      toggleLessonComplete: (lessonKey) =>
        set((state) => ({
          completedLessons: state.completedLessons.includes(lessonKey)
            ? state.completedLessons.filter((k) => k !== lessonKey)
            : [...state.completedLessons, lessonKey],
        })),
    }),
    {
      name: 'rabeeb-elearning-storage',
    }
  )
);
