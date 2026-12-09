import { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Pause, Play, RotateCcw, Timer, XCircle } from 'lucide-react';
import { QuizQuestion } from '../../types/course';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';

interface QuizEngineProps {
  questions: QuizQuestion[];
  durationSeconds?: number;
}

export function QuizEngine({
  questions,
  durationSeconds = 90,
}: QuizEngineProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState(durationSeconds);
  const [submitted, setSubmitted] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const handleSubmit = useCallback(() => {
    setSubmitted(true);
  }, []);

  useEffect(() => {
    if (submitted || isPaused) return;
    if (timeLeft <= 0) {
      handleSubmit();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, submitted, isPaused, handleSubmit]);

  const summary = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    questions.forEach((q) => {
      const selected = answers[q.id];
      if (selected === undefined) skipped += 1;
      else if (selected === q.correctIndex) correct += 1;
      else wrong += 1;
    });

    const percentage =
      questions.length > 0 ? Math.round((correct / questions.length) * 100) : 0;

    return { correct, wrong, skipped, percentage };
  }, [answers, questions]);

  const handleRetake = () => {
    setAnswers({});
    setTimeLeft(durationSeconds);
    setSubmitted(false);
    setReviewMode(false);
    setIsPaused(false);
  };

  if (questions.length === 0) {
    return (
      <Card className="p-6 text-center text-sm text-muted-foreground">
        No quiz available for this course yet.
      </Card>
    );
  }

  return (
    <Card className="p-5 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <div>
          <h3 className="text-lg font-semibold">Course Knowledge Check</h3>
          <p className="text-xs text-muted-foreground">
            {questions.length} multiple-choice questions
          </p>
        </div>

        {!submitted && (
          <div className="flex items-center gap-2">
            <div
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold tabular-nums ${
                timeLeft <= 15
                  ? 'bg-red-500/15 text-red-500'
                  : 'bg-primary/15 text-primary'
              }`}
            >
              <Timer className="h-4 w-4" />
              {Math.floor(timeLeft / 60)}:
              {(timeLeft % 60).toString().padStart(2, '0')}
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume timer' : 'Pause timer'}
              className="gap-1.5"
            >
              {isPaused ? (
                <>
                  <Play className="h-3.5 w-3.5" />
                  Resume
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  Pause
                </>
              )}
            </Button>
          </div>
        )}
      </div>

      {submitted && !reviewMode ? (
        <div className="space-y-5 py-4 text-center">
          <div className="text-4xl font-bold text-primary">
            {summary.percentage}%
          </div>
          <p className="text-sm text-muted-foreground">
            Quiz completed! Here is your breakdown:
          </p>

          <div className="mx-auto grid max-w-md grid-cols-3 gap-3">
            <div className="rounded-lg bg-emerald-500/10 p-3">
              <div className="text-xl font-bold text-emerald-500">
                {summary.correct}
              </div>
              <div className="text-xs text-muted-foreground">Correct</div>
            </div>
            <div className="rounded-lg bg-red-500/10 p-3">
              <div className="text-xl font-bold text-red-500">
                {summary.wrong}
              </div>
              <div className="text-xs text-muted-foreground">Wrong</div>
            </div>
            <div className="rounded-lg bg-muted p-3">
              <div className="text-xl font-bold">{summary.skipped}</div>
              <div className="text-xs text-muted-foreground">Skipped</div>
            </div>
          </div>

          <div className="flex justify-center gap-3 pt-2">
            <Button variant="outline" onClick={() => setReviewMode(true)}>
              Review Answers
            </Button>
            <Button onClick={handleRetake} className="gap-1.5">
              <RotateCcw className="h-4 w-4" />
              Retake Quiz
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {questions.map((q, qIdx) => {
            const selected = answers[q.id];
            return (
              <div key={q.id} className="space-y-2.5">
                <p className="font-medium text-sm">
                  {qIdx + 1}. {q.question}
                </p>
                <div className="grid gap-2">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = selected === optIdx;
                    const isCorrect = q.correctIndex === optIdx;

                    let stateClass =
                      'border-border hover:bg-muted/60';
                    if (submitted && reviewMode) {
                      if (isCorrect) {
                        stateClass =
                          'border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400';
                      } else if (isSelected && !isCorrect) {
                        stateClass =
                          'border-red-500 bg-red-500/10 text-red-600 dark:text-red-400';
                      }
                    } else if (isSelected) {
                      stateClass = 'border-primary bg-primary/10 text-primary';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors ${stateClass}`}
                      >
                        <span>{opt}</span>
                        {submitted && reviewMode && isCorrect && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                        )}
                        {submitted &&
                          reviewMode &&
                          isSelected &&
                          !isCorrect && (
                            <XCircle className="h-4 w-4 shrink-0 text-red-500" />
                          )}
                      </button>
                    );
                  })}
                </div>

                {submitted && reviewMode && (
                  <p className="text-xs text-muted-foreground bg-muted/50 rounded-md p-2.5">
                    <span className="font-semibold">Explanation:</span>{' '}
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}

          <div className="flex justify-end gap-3 pt-2">
            {submitted ? (
              <Button onClick={handleRetake} className="gap-1.5">
                <RotateCcw className="h-4 w-4" />
                Retake Quiz
              </Button>
            ) : (
              <Button onClick={handleSubmit}>Submit Quiz</Button>
            )}
          </div>
        </div>
      )}
    </Card>
  );
}
