import { useRef, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, PlayCircle } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { fetchCourseById } from '../services/courseService';
import { useAppStore } from '../store/useAppStore';
import {
  VideoPlayer,
  VideoPlayerHandle,
} from '../features/player/VideoPlayer';
import { NotesPanel } from '../features/player/NotesPanel';
import { QuizEngine } from '../features/quiz/QuizEngine';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Skeleton } from '../components/ui/Skeleton';

export default function CourseDetailPage() {
  const { courseId = '' } = useParams();
  const playerRef = useRef<VideoPlayerHandle | null>(null);
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [activeTab, setActiveTab] = useState<'notes' | 'quiz'>('notes');

  const { completedLessons, toggleLessonComplete } = useAppStore();

  const { data: course, isLoading, isError, refetch } = useQuery({
    queryKey: ['course', courseId],
    queryFn: () => fetchCourseById(courseId),
    enabled: Boolean(courseId),
  });

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        <Skeleton className="h-8 w-40" />
        <div className="grid gap-6 lg:grid-cols-3">
          <Skeleton className="aspect-video w-full lg:col-span-2" />
          <Skeleton className="h-80 w-full" />
        </div>
      </div>
    );
  }

  if (isError || !course) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h2 className="text-2xl font-bold">Course not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The course you requested could not be loaded.
        </p>
        <div className="mt-4 flex justify-center gap-3">
          <Button variant="outline" onClick={() => void refetch()}>
            Retry
          </Button>
          <Link to="/">
            <Button>Back to Courses</Button>
          </Link>
        </div>
      </div>
    );
  }

  const activeLesson = course.lessons[activeLessonIndex] ?? course.lessons[0];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Courses
        </Link>
        <div className="flex items-center gap-2">
          <Badge>{course.category}</Badge>
          <Badge variant="outline">{course.level}</Badge>
        </div>
      </div>

      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">{course.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Instructor: <span className="font-medium text-foreground">{course.instructor}</span>
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {activeLesson && (
            <>
              <VideoPlayer
                ref={playerRef}
                src={activeLesson.videoUrl}
                title={activeLesson.title}
                poster={course.thumbnail}
                onTimeUpdate={setCurrentTime}
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold">
                    {activeLesson.title}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {activeLesson.description}
                  </p>
                </div>

                <Button
                  variant={
                    completedLessons.includes(`${course.id}:${activeLesson.id}`)
                      ? 'secondary'
                      : 'outline'
                  }
                  size="sm"
                  className="gap-1.5"
                  onClick={() =>
                    toggleLessonComplete(`${course.id}:${activeLesson.id}`)
                  }
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {completedLessons.includes(`${course.id}:${activeLesson.id}`)
                    ? 'Completed'
                    : 'Mark Complete'}
                </Button>
              </div>
            </>
          )}

          <div className="flex gap-2 border-b border-border pb-2">
            <Button
              size="sm"
              variant={activeTab === 'notes' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('notes')}
            >
              Timestamped Notes
            </Button>
            <Button
              size="sm"
              variant={activeTab === 'quiz' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('quiz')}
            >
              Interactive Quiz ({course.quiz.length})
            </Button>
          </div>

          {activeTab === 'notes' && activeLesson ? (
            <NotesPanel
              courseId={course.id}
              lessonId={activeLesson.id}
              currentTime={currentTime}
              onJumpToTimestamp={(sec) => playerRef.current?.seekTo(sec)}
            />
          ) : (
            <QuizEngine questions={course.quiz} durationSeconds={90} />
          )}
        </div>

        <Card className="h-fit p-4 space-y-3">
          <h3 className="font-semibold">
            Course Content ({course.lessons.length} lessons)
          </h3>
          <div className="space-y-2">
            {course.lessons.map((lesson, idx) => {
              const isActive = idx === activeLessonIndex;
              const isDone = completedLessons.includes(
                `${course.id}:${lesson.id}`
              );
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => setActiveLessonIndex(idx)}
                  className={`flex w-full items-start gap-3 rounded-lg border p-3 text-left transition-colors ${
                    isActive
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:bg-muted/60'
                  }`}
                >
                  {isDone ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  ) : (
                    <PlayCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium leading-snug">
                      {idx + 1}. {lesson.title}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {lesson.duration}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </Card>
      </div>
    </motion.div>
  );
}
