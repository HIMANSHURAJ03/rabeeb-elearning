import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CourseCategory, SortOption } from '../../types/course';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

const CATEGORIES: CourseCategory[] = [
  'All',
  'Frontend',
  'Mobile',
  'Backend',
  'UI/UX',
  'AI & Data',
];

interface CourseFiltersProps {
  search: string;
  onSearchChange: (val: string) => void;
  category: CourseCategory;
  onCategoryChange: (val: CourseCategory) => void;
  maxPrice: number;
  onMaxPriceChange: (val: number) => void;
  minRating: number;
  onMinRatingChange: (val: number) => void;
  sort: SortOption;
  onSortChange: (val: SortOption) => void;
  onReset: () => void;
}

export function CourseFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  maxPrice,
  onMaxPriceChange,
  minRating,
  onMinRatingChange,
  sort,
  onSortChange,
  onReset,
}: CourseFiltersProps) {
  return (
    <div className="space-y-4 rounded-xl border border-border bg-card p-4 shadow-sm">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search courses, instructors, or topics..."
            className="pl-9"
            aria-label="Search courses"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            aria-label="Sort courses"
            className="h-10 rounded-lg border border-border bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <option value="popular">Most Popular</option>
            <option value="newest">Newest</option>
            <option value="rating">Highest Rated</option>
            <option value="price-asc">Price: Low to High</option>
          </select>

          <Button variant="ghost" size="sm" onClick={onReset} className="gap-1">
            <X className="h-4 w-4" />
            Reset
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => (
          <Button
            key={cat}
            size="sm"
            variant={category === cat ? 'default' : 'outline'}
            onClick={() => onCategoryChange(cat)}
          >
            {cat}
          </Button>
        ))}
      </div>

      <div className="flex flex-col gap-4 border-t border-border/60 pt-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span>Filters:</span>
        </div>

        <label className="flex items-center gap-2 text-xs">
          <span className="text-muted-foreground">Max Price:</span>
          <input
            type="range"
            min={0}
            max={100}
            step={10}
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(Number(e.target.value))}
            className="accent-primary"
          />
          <span className="font-semibold w-10">
            {maxPrice === 0 ? 'Free' : `$${maxPrice}`}
          </span>
        </label>

        <label className="flex items-center gap-2 text-xs">
          <span className="text-muted-foreground">Min Rating:</span>
          <select
            value={minRating}
            onChange={(e) => onMinRatingChange(Number(e.target.value))}
            className="h-8 rounded-md border border-border bg-background px-2 text-xs"
          >
            <option value={0}>Any</option>
            <option value={4.5}>4.5+ Stars</option>
            <option value={4.7}>4.7+ Stars</option>
            <option value={4.8}>4.8+ Stars</option>
          </select>
        </label>
      </div>
    </div>
  );
}
