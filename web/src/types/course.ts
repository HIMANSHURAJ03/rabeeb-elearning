export type CourseCategory =
  | 'All'
  | 'Frontend'
  | 'Mobile'
  | 'Backend'
  | 'UI/UX'
  | 'AI & Data';

export type SortOption = 'popular' | 'newest' | 'price-asc' | 'rating';

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  durationSeconds: number;
  videoUrl: string;
  description: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Course {
  id: string;
  title: string;
  instructor: string;
  category: Exclude<CourseCategory, 'All'>;
  price: number;
  rating: number;
  studentsCount: number;
  createdAt: string;
  thumbnail: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  shortDescription: string;
  lessons: Lesson[];
  quiz: QuizQuestion[];
}

export interface VideoNote {
  id: string;
  courseId: string;
  lessonId: string;
  timestamp: number;
  content: string;
  updatedAt: string;
}
