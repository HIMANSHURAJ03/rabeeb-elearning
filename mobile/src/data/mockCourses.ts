import { MobileCourse } from '../types/course';

export const MOBILE_MOCK_COURSES: MobileCourse[] = [
  {
    id: 'react-perf-mastery',
    title: 'Advanced React 19 & Performance Engineering',
    instructor: 'Sarah Drasner',
    category: 'Frontend',
    rating: 4.9,
    price: 49,
    level: 'Advanced',
    description:
      'Master concurrent rendering, code splitting, TanStack Query caching, and zero-jank animations.',
    lessons: [
      { id: 'l1', title: 'Concurrent Rendering & Fiber', duration: '12:40', sizeMb: 42 },
      { id: 'l2', title: 'Code Splitting with Suspense', duration: '09:15', sizeMb: 28 },
      { id: 'l3', title: 'Smart Caching with TanStack Query', duration: '15:20', sizeMb: 54 },
    ],
  },
  {
    id: 'rn-reanimated-pro',
    title: 'React Native & Reanimated 3: 60fps Mobile Apps',
    instructor: 'William Candillon',
    category: 'Mobile',
    rating: 4.8,
    price: 59,
    level: 'Intermediate',
    description:
      'Build gesture-driven UI-thread animations, offline-first storage, and Expo notifications.',
    lessons: [
      { id: 'l1', title: 'UI Thread vs JS Thread', duration: '10:30', sizeMb: 35 },
      { id: 'l2', title: 'Offline-First with AsyncStorage', duration: '14:10', sizeMb: 48 },
    ],
  },
  {
    id: 'typescript-design-systems',
    title: 'TypeScript Design Systems with Tailwind',
    instructor: 'Adam Wathan',
    category: 'UI/UX',
    rating: 4.7,
    price: 39,
    level: 'Beginner',
    description:
      'Craft accessible, themeable component libraries with strict TypeScript.',
    lessons: [
      { id: 'l1', title: 'Design Tokens & Dark Mode', duration: '11:00', sizeMb: 31 },
    ],
  },
  {
    id: 'node-microservices',
    title: 'Scalable Node.js & PostgreSQL Architecture',
    instructor: 'Matteo Collina',
    category: 'Backend',
    rating: 4.9,
    price: 69,
    level: 'Advanced',
    description:
      'Design resilient APIs, connection pooling, rate limiting, and observability.',
    lessons: [
      { id: 'l1', title: 'Event Loop & Non-Blocking I/O', duration: '13:45', sizeMb: 44 },
      { id: 'l2', title: 'PostgreSQL Connection Pooling', duration: '11:20', sizeMb: 36 },
    ],
  },
  {
    id: 'ai-agents-python',
    title: 'Building Production AI Agents & RAG Pipelines',
    instructor: 'Andrew Ng',
    category: 'AI & Data',
    rating: 4.8,
    price: 79,
    level: 'Intermediate',
    description:
      'Evaluate, retrieve, and orchestrate reliable LLM workflows with structured outputs.',
    lessons: [
      { id: 'l1', title: 'Chunking & Vector Embeddings', duration: '16:00', sizeMb: 58 },
      { id: 'l2', title: 'Tool Calling & Evaluation', duration: '14:15', sizeMb: 49 },
    ],
  },
  {
    id: 'nextjs-app-router',
    title: 'Full-Stack Next.js App Router & Server Actions',
    instructor: 'Lee Robinson',
    category: 'Frontend',
    rating: 4.6,
    price: 0,
    level: 'Beginner',
    description:
      'Free foundational course on streaming SSR, Server Components, and edge caching.',
    lessons: [
      { id: 'l1', title: 'Server vs Client Components', duration: '08:50', sizeMb: 26 },
      { id: 'l2', title: 'Streaming & Suspense Boundaries', duration: '10:15', sizeMb: 33 },
    ],
  },
];
