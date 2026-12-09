# Rabeeb — Super App Frontend Evaluation

A modern cross-platform E-Learning platform built with **React.js (Vite + TypeScript)** for Web and **React Native (Expo + TypeScript)** for Mobile.

---

## Project Overview

Rabeeb is an end-to-end e-learning application designed for both desktop/web browsers and mobile devices (iOS & Android):

- **Web App (`web/`)**: Course catalog with debounced search, URL-synced filters, infinite scroll, custom HTML5 video player with timestamped notes persisted in `localStorage`, interactive timed quiz with pause/resume & review, saved courses, authentication pages, and dark/light theme support.
- **Mobile App (`mobile/`)**: Drawer + Bottom Tabs + Native Stack navigation, offline-first course caching with `AsyncStorage` & `NetInfo`, Reanimated 3 UI-thread card animations, local push notification reminders via `expo-notifications`, and simulated offline lesson downloads with pause/resume/cancel/delete.

---

## Screenshots

> Add your captured screenshots to `docs/screenshots/` and update the paths below before submission.

| Web — Course Catalog | Web — Video Player & Quiz |
| :---: | :---: |
| <img src="https://github.com/user-attachments/assets/5d69249d-ae40-4cea-b8d3-b637afec6003" width="100%" alt="Web Course Catalog" /> | <img src="https://github.com/user-attachments/assets/4d759af3-199d-43b5-9d27-8a69d326160b" width="100%" alt="Web Video Player" /> |
| <img src="https://github.com/user-attachments/assets/0aa1d0f8-1ef9-4bde-8132-a996c901a0b8" width="100%" alt="Web Course Catalog Details" /> | <img src="https://github.com/user-attachments/assets/7c9d4598-de44-4adb-8020-968e9bf3c336" width="100%" alt="Web Quiz Interface" /> |

| Mobile — Courses & Offline | Mobile — Downloads & Notifications |
| :---: | :---: |
| <img src="https://github.com/user-attachments/assets/a6cb7dbb-87c6-4df3-bb4e-41811165ee0c" width="220" alt="Mobile Courses" /> <img src="https://github.com/user-attachments/assets/f6986108-db6b-4d0a-bb6d-3427e937846f" width="220" alt="Mobile Video Player" /> | <img src="https://github.com/user-attachments/assets/e16fc434-0ebd-4f00-aceb-72108354df5b" width="220" alt="Mobile Profile and Downloads" /> <img src="https://github.com/user-attachments/assets/8f04d518-7ef2-4be3-95b8-4b04886bf353" width="220" alt="Mobile Notifications" /> |

---

## Tech Stack

### Web (`web/`)
- **Framework**: React 18 + Vite 6 + TypeScript (strict mode)
- **Styling & UI**: Tailwind CSS 3.4 + Shadcn-style UI primitives (`Button`, `Card`, `Badge`, `Input`, `Skeleton`)
- **State Management**: Zustand 5 (`persist` middleware for theme, timestamped notes, and lesson completion)
- **Data Fetching**: TanStack Query 5 (`useInfiniteQuery` + `useQuery`)
- **Routing**: React Router 7 with `React.lazy` & `Suspense` code splitting
- **Animations**: Framer Motion 11 (page transitions, card hover effects, list entry animations)

### Mobile (`mobile/`)
- **Framework**: React Native + Expo SDK 52 + TypeScript
- **Navigation**: React Navigation 6 (Drawer + Bottom Tabs + Native Stack)
- **Animations**: React Native Reanimated 3 (UI-thread entering & press feedback animations)
- **Offline Support**: `@react-native-async-storage/async-storage` + `@react-native-community/netinfo`
- **Notifications**: `expo-notifications` (permission request, daily reminder toggle, local test notification)

---

## Setup Instructions

### 1. Web App
```bash
cd web
npm install
npm run dev
```
Build for production:
```bash
npm run build
```

### 2. Mobile App
```bash
cd mobile
npm install
npx expo start
```
Scan the QR code with **Expo Go** (Android/iOS) or press `a` / `i` to open in an emulator/simulator.

---

## Folder Structure

```text
rabeeb-elearning/
├── README.md
├── web/
│   ├── index.html
│   ├── public/
│   │   └── favicon.svg
│   └── src/
│       ├── components/   # Reusable UI primitives & layout (Navbar, ThemeToggle, ErrorBoundary)
│       ├── data/         # Mock courses, lessons, and quiz datasets
│       ├── features/     # courses/, player/ (VideoPlayer + NotesPanel), quiz/ (QuizEngine)
│       ├── hooks/        # useDebounce, useIntersectionObserver, useUrlFilters
│       ├── pages/        # CoursesPage, CourseDetailPage, MyLearningPage, SavedPage, SignInPage, SignUpPage, NotFoundPage
│       ├── services/     # Simulated paginated API service
│       ├── store/        # Zustand global store
│       ├── types/        # TypeScript interfaces
│       └── utils/        # Utility helpers (cn)
└── mobile/
    ├── app.json
    └── src/
        ├── components/   # AnimatedCourseCard (Reanimated 3)
        ├── context/      # ThemeContext, SavedCoursesContext
        ├── data/         # Mobile mock courses
        ├── hooks/        # useOfflineCourses, useLessonDownloads
        ├── navigation/   # RootNavigator (Drawer + Bottom Tabs + Native Stack)
        ├── screens/      # CoursesScreen, CourseDetailScreen, SearchScreen, SavedCoursesScreen, DownloadsScreen, NotificationsScreen, ProfileScreen, AuthScreen, CreateAccountScreen
        └── types/        # TypeScript interfaces
```

---

## Key Decisions & Assumptions
- **Mock Data**: Used local typed mock datasets (`mockCourses.ts`) with simulated async latency so both apps run self-contained without external API keys.
- **URL-Synced Filters**: Web catalog filters, sorting, and debounced search are synced with URL query parameters for shareable/refreshable state.
- **Notifications**: Implemented local notifications via `expo-notifications` so the reminder flow works directly in Expo Go without requiring a custom development build.
- **Downloads**: Simulated lesson download progress with full pause, resume, cancel, and delete state persisted in `AsyncStorage`.

---

## Known Limitations
- Video playback on web uses sample MP4 streams; offline video downloads on mobile simulate progress and metadata persistence rather than storing large binary files.
- Authentication screens (`SignInPage`, `SignUpPage`, `AuthScreen`, `CreateAccountScreen`) are frontend-only flows without a live backend.
- Custom app icon/name (`Rabeeb`) in `mobile/app.json` only appears on the device home screen in a standalone/EAS build, not inside the Expo Go container app.
