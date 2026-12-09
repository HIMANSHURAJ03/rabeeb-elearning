import { useState } from 'react';
import { Clock, Edit2, Plus, Trash2 } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';

interface NotesPanelProps {
  courseId: string;
  lessonId: string;
  currentTime: number;
  onJumpToTimestamp: (seconds: number) => void;
}

function formatTimestamp(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function NotesPanel({
  courseId,
  lessonId,
  currentTime,
  onJumpToTimestamp,
}: NotesPanelProps) {
  const { notes, addNote, updateNote, deleteNote } = useAppStore();
  const [draft, setDraft] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');

  const lessonNotes = notes.filter(
    (n) => n.courseId === courseId && n.lessonId === lessonId
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    addNote({
      courseId,
      lessonId,
      timestamp: Math.floor(currentTime),
      content: draft.trim(),
    });
    setDraft('');
  };

  return (
    <Card className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Timestamped Notes</h3>
        <span className="text-xs text-muted-foreground">
          Current: {formatTimestamp(currentTime)}
        </span>
      </div>

      <form onSubmit={handleAdd} className="flex gap-2">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={`Add note at ${formatTimestamp(currentTime)}...`}
        />
        <Button type="submit" size="sm" className="gap-1 shrink-0">
          <Plus className="h-4 w-4" />
          Add
        </Button>
      </form>

      {lessonNotes.length === 0 ? (
        <p className="text-sm text-muted-foreground py-4 text-center">
          No notes yet for this lesson. Add one above!
        </p>
      ) : (
        <ul className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
          {lessonNotes.map((note) => (
            <li
              key={note.id}
              className="rounded-lg border border-border bg-muted/40 p-3 text-sm"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <button
                  type="button"
                  onClick={() => onJumpToTimestamp(note.timestamp)}
                  className="inline-flex items-center gap-1 rounded bg-primary/15 px-2 py-0.5 text-xs font-semibold text-primary hover:bg-primary/25 transition-colors"
                >
                  <Clock className="h-3 w-3" />
                  {formatTimestamp(note.timestamp)}
                </button>

                <div className="flex items-center gap-1">
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-7 w-7"
                    aria-label="Edit note"
                    onClick={() => {
                      setEditingId(note.id);
                      setEditText(note.content);
                    }}
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-7 w-7 text-red-500 hover:text-red-600"
                    aria-label="Delete note"
                    onClick={() => deleteNote(note.id)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>

              {editingId === note.id ? (
                <div className="flex gap-2 mt-2">
                  <Input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="h-8 text-xs"
                  />
                  <Button
                    size="sm"
                    onClick={() => {
                      if (editText.trim()) updateNote(note.id, editText.trim());
                      setEditingId(null);
                    }}
                  >
                    Save
                  </Button>
                </div>
              ) : (
                <p className="text-foreground/90 leading-relaxed">
                  {note.content}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
