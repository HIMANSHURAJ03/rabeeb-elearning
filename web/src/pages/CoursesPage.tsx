import { useCallback, useEffect, useMemo, useState } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { AlertCircle, BookX, RefreshCw } from 'lucide-react';
import { fetchCoursesPage } from '../services/courseService';
import { useDebounce } from '../hooks/useDebounce';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useUrlFilters } from '../hooks/useUrlFilters';
import { CourseCard } from '../features/courses/CourseCard';
import { CourseFilters } from '../features/courses/CourseFilters';
import { CourseListSkeleton } from '../features/courses/CourseListSkeleton';
import { Button } from '../components/ui/Button';

export default function CoursesPage() {
  const {
    search,
    category,
    maxPrice,
    minRating,
    sort,
    updateFilter,
    resetFilters,
  } = useUrlFilters();

  const [searchInput, setSearchInput] = useState(search);
  const debouncedSearch = useDebounce(searchInput, 300);

  useEffect(() => {
    setSearchInput(search);
  }, [search]);

  useEffect(() => {
    if (debouncedSearch !== search) {
      updateFilter({ q: debouncedSearch });
    }
  }, [debouncedSearch, search, updateFilter]);

  const {
    data,
    isLoading,
    isError,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ['courses', debouncedSearch, category, maxPrice, minRating, sort],
    queryFn: ({ pageParam = 0 }) =>
      fetchCoursesPage({
        search: debouncedSearch,
        category,
        maxPrice,
        minRating,
        sort,
        page: pageParam,
        pageSize: 4,
      }),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.nextPage,
  });

  const courses = useMemo(
    () => data?.pages.flatMap((p) => p.items) ?? [],
    [data]
  );

  const totalCount = data?.pages[0]?.total ?? 0;

  const handleLoadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      void fetchNextPage();
    }
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  const sentinelRef = useIntersectionObserver(
    handleLoadMore,
    Boolean(hasNextPage)
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight">
          Explore Courses
        </h1>
        <p className="text-sm text-muted-foreground">
          Master modern engineering skills with interactive lessons, notes, and quizzes.
        </p>
      </div>

      <CourseFilters
        search={searchInput}
        onSearchChange={setSearchInput}
        category={category}
        onCategoryChange={(val) => updateFilter({ category: val })}
        maxPrice={maxPrice}
        onMaxPriceChange={(val) => updateFilter({ maxPrice: val })}
        minRating={minRating}
        onMinRatingChange={(val) => updateFilter({ minRating: val })}
        sort={sort}
        onSortChange={(val) => updateFilter({ sort: val })}
        onReset={() => {
          setSearchInput('');
          resetFilters();
        }}
      />

      {isLoading ? (
        <CourseListSkeleton count={4} />
      ) : isError ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card p-10 text-center">
          <AlertCircle className="h-10 w-10 text-red-500" />
          <h2 className="mt-3 text-lg font-semibold">
            Failed to load courses
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Something went wrong while fetching courses.
          </p>
          <Button onClick={() => void refetch()} className="mt-4 gap-1.5">
            <RefreshCw className="h-4 w-4" />
            Retry
          </Button>
        </div>
      ) : courses.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card p-10 text-center">
          <BookX className="h-10 w-10 text-muted-foreground" />
          <h2 className="mt-3 text-lg font-semibold">No courses found</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Try adjusting your search or filter criteria.
          </p>
          <Button
            variant="outline"
            onClick={() => {
              setSearchInput('');
              resetFilters();
            }}
            className="mt-4"
          >
            Clear Filters
          </Button>
        </div>
      ) : (
        <>
          <p className="text-xs text-muted-foreground">
            Showing {courses.length} of {totalCount} courses
          </p>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {courses.map((course, idx) => (
              <CourseCard key={course.id} course={course} index={idx} />
            ))}
          </div>

          <div ref={sentinelRef} className="py-4">
            {isFetchingNextPage && <CourseListSkeleton count={4} />}
          </div>
        </>
      )}
    </motion.div>
  );
}
