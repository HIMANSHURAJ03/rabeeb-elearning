import { Course } from '../types/course';

const SAMPLE_VIDEO_1 =
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4';
const SAMPLE_VIDEO_2 =
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4';
const SAMPLE_VIDEO_3 =
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4';

export const MOCK_COURSES: Course[] = [
  {
    id: 'react-perf-mastery',
    title: 'Advanced React 19 & Performance Engineering',
    instructor: 'Sarah Drasner',
    category: 'Frontend',
    price: 49,
    rating: 4.9,
    studentsCount: 18420,
    createdAt: '2026-11-15',
    thumbnail:
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80',
    level: 'Advanced',
    shortDescription:
      'Master concurrent rendering, code splitting, TanStack Query caching, and zero-jank animations.',
    lessons: [
      {
        id: 'l1',
        title: 'Concurrent Rendering & Fiber Architecture',
        duration: '12:40',
        durationSeconds: 760,
        videoUrl: SAMPLE_VIDEO_1,
        description: 'Deep dive into how React schedules and prioritizes UI updates.',
      },
      {
        id: 'l2',
        title: 'Code Splitting with React.lazy & Suspense',
        duration: '09:15',
        durationSeconds: 555,
        videoUrl: SAMPLE_VIDEO_2,
        description: 'Reduce initial bundle size and stream route chunks cleanly.',
      },
      {
        id: 'l3',
        title: 'Smart Caching with TanStack Query',
        duration: '15:20',
        durationSeconds: 920,
        videoUrl: SAMPLE_VIDEO_3,
        description: 'Infinite queries, staleTime tuning, and optimistic updates.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Which hook is best suited for infinite scrolling with paginated APIs in TanStack Query?',
        options: ['useQuery', 'useInfiniteQuery', 'useMutation', 'useQueries'],
        correctIndex: 1,
        explanation: 'useInfiniteQuery manages pageParams and flattens paginated responses.',
      },
      {
        id: 'q2',
        question: 'What does React.lazy() require as an ancestor to display a loading fallback?',
        options: ['ErrorBoundary', 'Fragment', 'Suspense', 'StrictMode'],
        correctIndex: 2,
        explanation: 'Suspense catches the promise thrown by lazy components and renders fallback.',
      },
      {
        id: 'q3',
        question: 'When should you use useCallback?',
        options: [
          'On every single function in a component',
          'When passing callbacks to memoized children or effect dependencies',
          'To replace useState',
          'Only inside custom hooks',
        ],
        correctIndex: 1,
        explanation: 'useCallback preserves referential equality where it actually prevents re-renders.',
      },
    ],
  },
  {
    id: 'rn-reanimated-pro',
    title: 'React Native & Reanimated 3: 60fps Mobile Apps',
    instructor: 'William Candillon',
    category: 'Mobile',
    price: 59,
    rating: 4.8,
    studentsCount: 12350,
    createdAt: '2026-11-28',
    thumbnail:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80',
    level: 'Intermediate',
    shortDescription:
      'Build gesture-driven UI-thread animations, offline-first storage, and Expo notifications.',
    lessons: [
      {
        id: 'l1',
        title: 'UI Thread vs JS Thread Explained',
        duration: '10:30',
        durationSeconds: 630,
        videoUrl: SAMPLE_VIDEO_2,
        description: 'Why worklets keep animations smooth even under heavy JS load.',
      },
      {
        id: 'l2',
        title: 'Offline-First with AsyncStorage & NetInfo',
        duration: '14:10',
        durationSeconds: 850,
        videoUrl: SAMPLE_VIDEO_1,
        description: 'Cache course payloads and sync seamlessly when connectivity returns.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Where do Reanimated 3 shared value animations execute?',
        options: ['JS Thread', 'UI Thread', 'WebWorker', 'Native Bridge'],
        correctIndex: 1,
        explanation: 'Reanimated worklets run directly on the native UI thread for 60fps+ smoothness.',
      },
      {
        id: 'q2',
        question: 'Which package is standard for persisting key-value data offline in Expo?',
        options: ['AsyncStorage', 'LocalStorage', 'IndexedDB', 'Cookies'],
        correctIndex: 0,
        explanation: '@react-native-async-storage/async-storage provides persistent key-value storage.',
      },
    ],
  },
  {
    id: 'typescript-design-systems',
    title: 'TypeScript Design Systems with Tailwind & Shadcn',
    instructor: 'Adam Wathan',
    category: 'UI/UX',
    price: 39,
    rating: 4.7,
    studentsCount: 9800,
    createdAt: '2026-10-20',
    thumbnail:
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80',
    level: 'Beginner',
    shortDescription:
      'Craft accessible, themeable component libraries with strict TypeScript and CSS variables.',
    lessons: [
      {
        id: 'l1',
        title: 'Design Tokens & Dark Mode Architecture',
        duration: '11:00',
        durationSeconds: 660,
        videoUrl: SAMPLE_VIDEO_3,
        description: 'Using HSL CSS variables for instant theme switching.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Why use HSL CSS variables with Tailwind?',
        options: [
          'They allow dynamic opacity modifiers and instant theme switching',
          'They are required by Vite',
          'They disable dark mode',
          'They replace TypeScript',
        ],
        correctIndex: 0,
        explanation: 'HSL variables work seamlessly with Tailwind opacity utilities and class-based dark mode.',
      },
    ],
  },
  {
    id: 'node-microservices',
    title: 'Scalable Node.js & PostgreSQL Architecture',
    instructor: 'Matteo Collina',
    category: 'Backend',
    price: 69,
    rating: 4.9,
    studentsCount: 15100,
    createdAt: '2026-12-01',
    thumbnail:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80',
    level: 'Advanced',
    shortDescription:
      'Design resilient APIs, connection pooling, rate limiting, and observability.',
    lessons: [
      {
        id: 'l1',
        title: 'Event Loop & Non-Blocking I/O',
        duration: '13:45',
        durationSeconds: 825,
        videoUrl: SAMPLE_VIDEO_1,
        description: 'Avoid blocking the main thread in high-throughput services.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What is the primary purpose of connection pooling in PostgreSQL?',
        options: [
          'Reuse database connections to reduce handshake overhead',
          'Encrypt passwords',
          'Replace SQL queries',
          'Store static images',
        ],
        correctIndex: 0,
        explanation: 'Pooling avoids expensive TCP/auth handshakes on every request.',
      },
    ],
  },
  {
    id: 'ai-agents-python',
    title: 'Building Production AI Agents & RAG Pipelines',
    instructor: 'Andrew Ng',
    category: 'AI & Data',
    price: 79,
    rating: 4.8,
    studentsCount: 22400,
    createdAt: '2026-12-04',
    thumbnail:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
    level: 'Intermediate',
    shortDescription:
      'Evaluate, retrieve, and orchestrate reliable LLM workflows with structured outputs.',
    lessons: [
      {
        id: 'l1',
        title: 'Chunking & Vector Embeddings',
        duration: '16:00',
        durationSeconds: 960,
        videoUrl: SAMPLE_VIDEO_2,
        description: 'How to structure documents for high-recall semantic search.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'What does RAG stand for in LLM engineering?',
        options: [
          'Retrieval-Augmented Generation',
          'Rapid API Gateway',
          'Random Access Graph',
          'Recursive Agent Grid',
        ],
        correctIndex: 0,
        explanation: 'RAG grounds LLM responses with retrieved external context.',
      },
    ],
  },
  {
    id: 'nextjs-app-router',
    title: 'Full-Stack Next.js App Router & Server Actions',
    instructor: 'Lee Robinson',
    category: 'Frontend',
    price: 0,
    rating: 4.6,
    studentsCount: 31000,
    createdAt: '2026-09-10',
    thumbnail:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
    level: 'Beginner',
    shortDescription:
      'Free foundational course on streaming SSR, Server Components, and edge caching.',
    lessons: [
      {
        id: 'l1',
        title: 'Server vs Client Components',
        duration: '08:50',
        durationSeconds: 530,
        videoUrl: SAMPLE_VIDEO_3,
        description: 'When to use "use client" and how to keep bundles small.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Where do React Server Components execute?',
        options: ['Only in the browser', 'On the server', 'In a service worker', 'In CSS'],
        correctIndex: 1,
        explanation: 'Server Components render on the server and stream HTML/RSC payload.',
      },
    ],
  },
  {
    id: 'expo-router-masterclass',
    title: 'Expo Router & Universal Navigation Patterns',
    instructor: 'Evan Bacon',
    category: 'Mobile',
    price: 45,
    rating: 4.7,
    studentsCount: 8400,
    createdAt: '2026-11-02',
    thumbnail:
      'https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&w=900&q=80',
    level: 'Intermediate',
    shortDescription:
      'Combine Stack, Bottom Tabs, and Drawer navigators cleanly across iOS and Android.',
    lessons: [
      {
        id: 'l1',
        title: 'Nesting Drawer, Tabs, and Stack',
        duration: '12:15',
        durationSeconds: 735,
        videoUrl: SAMPLE_VIDEO_1,
        description: 'Avoid navigation state bugs when nesting navigators.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Which component handles safe-area insets on notched iOS/Android devices?',
        options: ['SafeAreaView', 'ScrollView', 'FlatList', 'Pressable'],
        correctIndex: 0,
        explanation: 'SafeAreaView from react-native-safe-area-context respects notches and home indicators.',
      },
    ],
  },
  {
    id: 'figma-to-code',
    title: 'Figma to Pixel-Perfect Responsive React',
    instructor: 'Gary Simon',
    category: 'UI/UX',
    price: 29,
    rating: 4.5,
    studentsCount: 11200,
    createdAt: '2026-10-05',
    thumbnail:
      'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=900&q=80',
    level: 'Beginner',
    shortDescription:
      'Translate auto-layout frames, spacing scales, and typography into clean Tailwind CSS.',
    lessons: [
      {
        id: 'l1',
        title: 'Auto-Layout to Flexbox & Grid',
        duration: '10:05',
        durationSeconds: 605,
        videoUrl: SAMPLE_VIDEO_2,
        description: 'Map Figma spacing and constraints directly to responsive breakpoints.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Which Tailwind prefix targets medium screens (>= 768px)?',
        options: ['sm:', 'md:', 'lg:', 'xl:'],
        correctIndex: 1,
        explanation: 'md: applies styles at min-width: 768px.',
      },
    ],
  },
];
