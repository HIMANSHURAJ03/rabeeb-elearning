import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Bookmark, BookOpen, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fetchCoursesPage } from '../services/courseService';
import { Skeleton } from '../components/ui/Skeleton';

export default function SavedPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['courses', 'saved'],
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

  const allCourses = data?.items ?? [];
  const [removedIds, setRemovedIds] = useState<Record<string, boolean>>({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const savedCourses = allCourses
    .slice(0, 3)
    .filter((course) => !removedIds[course.id]);

  const handleRemove = (id: string) => {
    setRemovedIds((prev) => ({ ...prev, [id]: true }));
  };

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <Skeleton className="h-12 w-64" />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          <Skeleton className="h-80 w-full" />
          <Skeleton className="h-80 w-full" />
          <Skeleton className="h-80 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-4 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Saved courses
          </h1>
          <p className="max-w-prose text-sm text-muted-foreground">
            Courses you bookmarked to enroll in or revisit later.
          </p>
        </div>
        <span className="font-mono text-sm font-bold tabular-nums text-muted-foreground">
          {savedCourses.length} saved{' '}
          {savedCourses.length === 1 ? 'course' : 'courses'}
        </span>
      </div>

      {savedCourses.length === 0 ? (
        <div className="rounded-lg border border-border bg-card p-10 text-center">
          <p className="text-sm text-muted-foreground">
            You have no saved courses yet.
          </p>
          <Link
            to="/"
            className="mt-4 inline-flex items-center justify-center rounded bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Browse Catalog
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
          {savedCourses.map((course) => (
            <article
              key={course.id}
              className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-muted">
                {failedImages[course.id] ? (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary/20 via-primary/10 to-muted p-4 text-center">
                    <BookOpen className="h-8 w-8 text-primary/70" />
                    <span className="line-clamp-1 text-xs font-medium text-muted-foreground">
                      {course.title}
                    </span>
                  </div>
                ) : (
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [course.id]: true }))
                    }
                    className="h-full w-full object-cover"
                  />
                )}
                <button
                  type="button"
                  onClick={() => handleRemove(course.id)}
                  aria-label={`Remove ${course.title} from saved`}
                  className="absolute right-2.5 top-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-card/95 text-primary transition-transform hover:scale-105"
                >
                  <Bookmark className="h-4 w-4 fill-primary" />
                </button>
              </div>

              <div className="flex flex-1 flex-col gap-2 p-4">
                <header className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-primary">
                    {course.category}
                  </span>
                  <h2 className="text-base font-semibold text-foreground">
                    {course.title}
                  </h2>
                  <p className="flex items-center gap-1 text-xs text-muted-foreground">
                    <span>{course.instructor}</span>
                    <span>·</span>
                    <span>{course.level}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-0.5 text-amber-500">
                      {course.rating.toFixed(1)}
                      <Star className="h-3 w-3 fill-amber-500" />
                    </span>
                  </p>
                </header>

                <footer className="mt-auto flex items-center justify-between border-t border-border pt-3">
                  <span className="font-mono text-sm font-bold tabular-nums text-foreground">
                    ${course.price.toFixed(2)}
                  </span>
                  <Link
                    to={`/course/${course.id}`}
                    className="rounded bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    Enroll Now
                  </Link>
                </footer>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
