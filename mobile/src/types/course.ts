export interface MobileLesson {
  id: string;
  title: string;
  duration: string;
  sizeMb: number;
}

export interface MobileCourse {
  id: string;
  title: string;
  instructor: string;
  category: string;
  rating: number;
  price: number;
  level: string;
  description: string;
  lessons: MobileLesson[];
}

export type DownloadStatus = 'idle' | 'downloading' | 'paused' | 'completed';

export interface DownloadedLessonItem {
  courseId: string;
  courseTitle: string;
  lessonId: string;
  lessonTitle: string;
  sizeMb: number;
  progress: number;
  status: DownloadStatus;
}

export interface AppNotificationItem {
  id: string;
  title: string;
  body: string;
  timestamp: string;
  read: boolean;
}
