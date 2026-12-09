import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Star, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Course } from '../../types/course';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';

interface CourseCardProps {
  course: Course;
  index: number;
}

export function CourseCard({ course, index }: CourseCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.05, 0.3) }}
      whileHover={{ y: -4 }}
    >
      <Link to={`/course/${course.id}`} className="block h-full">
        <Card className="group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-lg">
          <div className="relative aspect-video overflow-hidden bg-muted">
            {imgError ? (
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
                loading="lazy"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            )}
            <Badge className="absolute left-3 top-3 bg-background/90 text-foreground backdrop-blur-sm">
              {course.category}
            </Badge>
          </div>

          <div className="flex flex-1 flex-col p-4">
            <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
              <span>{course.level}</span>
              <span className="flex items-center gap-1 font-medium text-amber-500">
                <Star className="h-3.5 w-3.5 fill-amber-500" />
                {course.rating.toFixed(1)}
              </span>
            </div>

            <h3 className="mt-2 line-clamp-2 text-base font-semibold leading-snug group-hover:text-primary transition-colors">
              {course.title}
            </h3>

            <p className="mt-1.5 line-clamp-2 text-xs text-muted-foreground">
              {course.shortDescription}
            </p>

            <div className="mt-auto pt-4 flex items-center justify-between border-t border-border/60">
              <div className="text-xs text-muted-foreground">
                <p className="font-medium text-foreground">{course.instructor}</p>
                <p className="flex items-center gap-1 mt-0.5">
                  <Users className="h-3 w-3" />
                  {course.studentsCount.toLocaleString()}
                </p>
              </div>
              <span className="text-base font-bold text-primary">
                {course.price === 0 ? 'Free' : `$${course.price}`}
              </span>
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}
