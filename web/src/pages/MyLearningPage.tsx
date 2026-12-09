import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fetchCoursesPage } from '../services/courseService';
import { QuizEngine } from '../features/quiz/QuizEngine';
import { Skeleton } from '../components/ui/Skeleton';

export default function MyLearningPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['courses', 'my-learning'],
    queryFn: () =>
      fetchCoursesPage({
        search: '',
        category: 'All',
        maxPrice: 200,
        minRating: 0,
        sort: 'popular',
        page: 1,
      }),
  });

  const courses = data?.items ?? [];

  const [selectedCourseId, setSelectedCourseId] = useState<string>('');

  const activeCourse =
    courses.find((c) => c.id === selectedCourseId) ?? courses[0];

  if (isLoading) {
    return (
      <div className="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-80 w-full" />
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 rounded-lg border border-border bg-card p-4 sm:flex-row sm:items-center">
        <div>
          <span className="text-xs font-semibold text-primary">My Learning</span>
          <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            {activeCourse ? activeCourse.title : 'Module Assessment'}
          </h1>
        </div>

        {courses.length > 0 && (
          <div className="flex items-center gap-3">
            <label htmlFor="course-select" className="sr-only">
              Select course
            </label>
            <select
              id="course-select"
              value={activeCourse?.id ?? ''}
              onChange={(e) => setSelectedCourseId(e.target.value)}
              className="rounded border border-border bg-background px-3 py-1.5 text-sm text-foreground focus:border-primary focus:outline-none"
            >
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.title}
                </option>
              ))}
            </select>

            {activeCourse && (
              <Link
                to={`/course/${activeCourse.id}`}
                className="inline-flex items-center gap-1.5 rounded border border-border bg-background px-3 py-1.5 text-sm font-semibold text-foreground hover:bg-muted"
              >
                <BookOpen className="h-4 w-4" />
                <span>Open Course</span>
              </Link>
            )}
          </div>
        )}
      </div>

      {activeCourse ? (
        <QuizEngine key={activeCourse.id} questions={activeCourse.quiz} />
      ) : (
        <div className="rounded-lg border border-border bg-card p-8 text-center text-sm text-muted-foreground">
          No courses available yet.
        </div>
      )}
    </div>
  );
}
