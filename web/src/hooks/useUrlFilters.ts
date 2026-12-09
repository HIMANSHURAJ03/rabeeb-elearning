import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CourseCategory, SortOption } from '../types/course';

export function useUrlFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get('q') ?? '';
  const category = (searchParams.get('category') as CourseCategory) || 'All';
  const maxPrice = Number(searchParams.get('maxPrice') ?? 100);
  const minRating = Number(searchParams.get('minRating') ?? 0);
  const sort = (searchParams.get('sort') as SortOption) || 'popular';

  const updateFilter = useCallback(
    (updates: Record<string, string | number | undefined>) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          Object.entries(updates).forEach(([key, val]) => {
            if (val === undefined || val === '' || val === 'All') {
              next.delete(key);
            } else {
              next.set(key, String(val));
            }
          });
          return next;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const resetFilters = useCallback(() => {
    setSearchParams({}, { replace: true });
  }, [setSearchParams]);

  return {
    search,
    category,
    maxPrice,
    minRating,
    sort,
    updateFilter,
    resetFilters,
  };
}
