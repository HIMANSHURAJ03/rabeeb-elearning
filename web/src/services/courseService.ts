import { MOCK_COURSES } from '../data/mockCourses';
import { Course, CourseCategory, SortOption } from '../types/course';

export interface CourseQueryParams {
  search: string;
  category: CourseCategory;
  maxPrice: number;
  minRating: number;
  sort: SortOption;
  page: number;
  pageSize?: number;
}

export interface CoursePageResult {
  items: Course[];
  nextPage: number | null;
  total: number;
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchCoursesPage(
  params: CourseQueryParams
): Promise<CoursePageResult> {
  await delay(350);

  const pageSize = params.pageSize ?? 4;
  const query = params.search.trim().toLowerCase();

  let filtered = MOCK_COURSES.filter((course) => {
    const matchesSearch =
      !query ||
      course.title.toLowerCase().includes(query) ||
      course.instructor.toLowerCase().includes(query) ||
      course.shortDescription.toLowerCase().includes(query);

    const matchesCategory =
      params.category === 'All' || course.category === params.category;

    const matchesPrice = course.price <= params.maxPrice;
    const matchesRating = course.rating >= params.minRating;

    return matchesSearch && matchesCategory && matchesPrice && matchesRating;
  });

  filtered = [...filtered].sort((a, b) => {
    switch (params.sort) {
      case 'price-asc':
        return a.price - b.price;
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case 'popular':
      default:
        return b.studentsCount - a.studentsCount;
    }
  });

  const start = params.page * pageSize;
  const items = filtered.slice(start, start + pageSize);
  const nextPage = start + pageSize < filtered.length ? params.page + 1 : null;

  return {
    items,
    nextPage,
    total: filtered.length,
  };
}

export async function fetchCourseById(id: string): Promise<Course | undefined> {
  await delay(250);
  return MOCK_COURSES.find((c) => c.id === id);
}
