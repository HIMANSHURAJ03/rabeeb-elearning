import { useEffect, useState } from 'react';
import { MaterialIcons } from '@expo/vector-icons';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { useLessonDownloads } from '../hooks/useLessonDownloads';
import { MobileCourse } from '../types/course';

interface CourseDetailScreenProps {
  route: { params: { course: MobileCourse } };
}

interface MobileNote {
  id: string;
  seconds: number;
  text: string;
}

const SPEEDS = ['1.0x', '1.25x', '1.5x', '2.0x', '0.75x'];

const THUMBNAILS: Record<string, string> = {
  'react-perf-mastery':
    'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80',
  'rn-reanimated-pro':
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80',
  'typescript-design-systems':
    'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80',
};

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
}

export function CourseDetailScreen({ route }: CourseDetailScreenProps) {
  const { course } = route.params;
  const { colors } = useTheme();
  const { downloads, startDownload, pauseDownload, removeDownload } =
    useLessonDownloads();

  const [activeLessonIdx, setActiveLessonIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [speedIdx, setSpeedIdx] = useState(0);
  const [currentSec, setCurrentSec] = useState(258);
  const [activeTab, setActiveTab] = useState<'notes' | 'curriculum'>('notes');
  const [noteDraft, setNoteDraft] = useState('');
  const [notes, setNotes] = useState<MobileNote[]>([
    {
      id: '1',
      seconds: 105,
      text: 'Split state and dispatch contexts to prevent unnecessary child re-renders.',
    },
    {
      id: '2',
      seconds: 258,
      text: 'Use shallow equality selectors for large forms.',
    },
  ]);

  const activeLesson = course.lessons[activeLessonIdx] ?? course.lessons[0];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentSec((prev) => (prev >= 1125 ? 0 : prev + 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handleAddNote = () => {
    const text = noteDraft.trim();
    if (!text) return;
    setNotes((prev) => [
      { id: String(Date.now()), seconds: currentSec, text },
      ...prev,
    ]);
    setNoteDraft('');
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.bg }]}
      edges={['bottom']}
    >
      {/* 16:9 Video Player Surface */}
      <View style={styles.playerWrap}>
        <View style={styles.videoBox}>
          <Image
            source={{
              uri:
                THUMBNAILS[course.id] ??
                'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
            }}
            style={styles.videoThumb}
            resizeMode="cover"
          />
          <View style={styles.videoOverlay}>
            <Pressable
              onPress={() => setIsPlaying((p) => !p)}
              style={[styles.centerPlayBtn, { backgroundColor: colors.primary }]}
              accessibilityLabel="Play or pause video"
            >
              <MaterialIcons
                name={isPlaying ? 'pause' : 'play-arrow'}
                size={30}
                color={colors.onPrimary}
              />
            </Pressable>
          </View>
          <View style={styles.hdBadge}>
            <Text style={styles.hdText}>1080p HD</Text>
          </View>
        </View>

        {/* Transport Controls */}
        <View style={styles.controlsBar}>
          <View style={styles.timelineRow}>
            <Text style={styles.timeMono}>{formatTime(currentSec)}</Text>
            <View style={styles.seekTrack}>
              <View
                style={[
                  styles.seekFill,
                  {
                    width: `${Math.min(100, (currentSec / 1125) * 100)}%`,
                    backgroundColor: colors.primary,
                  },
                ]}
              />
            </View>
            <Text style={styles.timeMonoMuted}>
              {activeLesson?.duration ?? '12:40'}
            </Text>
          </View>

          <View style={styles.controlsRow}>
            <View style={styles.controlsLeft}>
              <Pressable
                onPress={() => setIsPlaying((p) => !p)}
                style={styles.ctrlBtn}
              >
                <MaterialIcons
                  name={isPlaying ? 'pause' : 'play-arrow'}
                  size={20}
                  color="#E0E3E5"
                />
              </Pressable>
              <Pressable
                onPress={() => setIsMuted((m) => !m)}
                style={styles.ctrlBtn}
              >
                <MaterialIcons
                  name={isMuted ? 'volume-off' : 'volume-up'}
                  size={20}
                  color="#E0E3E5"
                />
              </Pressable>
            </View>

            <View style={styles.controlsRight}>
              <Pressable
                onPress={() => setSpeedIdx((i) => (i + 1) % SPEEDS.length)}
                style={styles.speedBtn}
              >
                <Text style={styles.speedText}>{SPEEDS[speedIdx]}</Text>
              </Pressable>
              <Pressable
                onPress={() =>
                  Alert.alert('Fullscreen', 'Fullscreen player toggled.')
                }
                style={styles.ctrlBtn}
              >
                <MaterialIcons name="fullscreen" size={20} color="#E0E3E5" />
              </Pressable>
            </View>
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Lesson Metadata */}
        <View style={styles.metaBlock}>
          <Text style={[styles.lessonHeading, { color: colors.text }]}>
            {activeLessonIdx + 1}. {activeLesson?.title ?? course.title}
          </Text>
          <View style={styles.metaSubRow}>
            <Text style={[styles.metaMono, { color: colors.primary }]}>
              Lesson {activeLessonIdx + 1} of {course.lessons.length}
            </Text>
            <Text style={[styles.instructor, { color: colors.subtext }]}>
              {course.instructor}
            </Text>
          </View>
        </View>

        {/* Segmented Tabs */}
        <View
          style={[
            styles.tabBar,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <Pressable
            onPress={() => setActiveTab('notes')}
            style={[
              styles.tabBtn,
              activeTab === 'notes' && {
                backgroundColor: colors.bg,
                borderColor: colors.border,
                borderWidth: 1,
              },
            ]}
          >
            <Text
              style={[
                styles.tabText,
                {
                  color:
                    activeTab === 'notes' ? colors.primary : colors.subtext,
                },
              ]}
            >
              Notes ({notes.length})
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setActiveTab('curriculum')}
            style={[
              styles.tabBtn,
              activeTab === 'curriculum' && {
                backgroundColor: colors.bg,
                borderColor: colors.border,
                borderWidth: 1,
              },
            ]}
          >
            <Text
              style={[
                styles.tabText,
                {
                  color:
                    activeTab === 'curriculum'
                      ? colors.primary
                      : colors.subtext,
                },
              ]}
            >
              Curriculum
            </Text>
          </Pressable>
        </View>

        {activeTab === 'notes' ? (
          <View style={styles.notesSection}>
            <View style={styles.noteForm}>
              <View
                style={[styles.tsBadge, { backgroundColor: colors.primary }]}
              >
                <Text style={[styles.tsBadgeText, { color: colors.onPrimary }]}>
                  {formatTime(currentSec)}
                </Text>
              </View>
              <TextInput
                value={noteDraft}
                onChangeText={setNoteDraft}
                placeholder="Add note at timestamp..."
                placeholderTextColor={colors.subtext}
                style={[
                  styles.noteInput,
                  {
                    backgroundColor: colors.card,
                    borderColor: colors.border,
                    color: colors.text,
                  },
                ]}
              />
              <Pressable
                onPress={handleAddNote}
                style={[styles.saveBtn, { backgroundColor: colors.primary }]}
              >
                <Text style={[styles.saveBtnText, { color: colors.onPrimary }]}>
                  Save
                </Text>
              </Pressable>
            </View>

            {notes.map((note) => (
              <View
                key={note.id}
                style={[
                  styles.noteCard,
                  { backgroundColor: colors.card, borderColor: colors.border },
                ]}
              >
                <Pressable
                  onPress={() => setCurrentSec(note.seconds)}
                  style={[styles.jumpBtn, { backgroundColor: colors.primary }]}
                >
                  <Text style={[styles.jumpText, { color: colors.onPrimary }]}>
                    {formatTime(note.seconds)}
                  </Text>
                </Pressable>
                <Text style={[styles.noteText, { color: colors.text }]}>
                  {note.text}
                </Text>
                <Pressable
                  onPress={() =>
                    setNotes((prev) => prev.filter((n) => n.id !== note.id))
                  }
                  style={styles.delBtn}
                >
                  <MaterialIcons
                    name="delete"
                    size={18}
                    color={colors.subtext}
                  />
                </Pressable>
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.curriculumSection}>
            {course.lessons.map((lesson, idx) => {
              const key = `${course.id}:${lesson.id}`;
              const item = downloads[key];
              const isCurrent = idx === activeLessonIdx;

              return (
                <Pressable
                  key={lesson.id}
                  onPress={() => setActiveLessonIdx(idx)}
                  style={[
                    styles.lessonRow,
                    {
                      backgroundColor: colors.card,
                      borderColor: isCurrent ? colors.primary : colors.border,
                    },
                  ]}
                >
                  <MaterialIcons
                    name={isCurrent ? 'play-circle' : 'check-circle'}
                    size={20}
                    color={isCurrent ? colors.primary : colors.subtext}
                  />
                  <View style={{ flex: 1 }}>
                    <Text
                      style={[styles.lessonRowTitle, { color: colors.text }]}
                    >
                      {idx + 1}. {lesson.title}
                    </Text>
                    <Text
                      style={[styles.lessonRowMeta, { color: colors.subtext }]}
                    >
                      {lesson.duration} · {lesson.sizeMb} MB
                    </Text>
                  </View>

                  {!item ? (
                    <Pressable onPress={() => startDownload(course, lesson)}>
                      <MaterialIcons
                        name="download-for-offline"
                        size={22}
                        color={colors.primary}
                      />
                    </Pressable>
                  ) : item.status === 'downloading' ? (
                    <Pressable onPress={() => pauseDownload(key)}>
                      <MaterialIcons
                        name="pause-circle-filled"
                        size={22}
                        color={colors.primary}
                      />
                    </Pressable>
                  ) : (
                    <Pressable onPress={() => removeDownload(key)}>
                      <MaterialIcons
                        name="delete-outline"
                        size={22}
                        color="#BA1A1A"
                      />
                    </Pressable>
                  )}
                </Pressable>
              );
            })}

            <Pressable
              onPress={() =>
                Alert.alert('Module Quiz', 'Interactive quiz started!')
              }
              style={[styles.quizBtn, { backgroundColor: colors.primary }]}
            >
              <MaterialIcons name="quiz" size={18} color={colors.onPrimary} />
              <Text style={[styles.quizBtnText, { color: colors.onPrimary }]}>
                Start Module Quiz
              </Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  playerWrap: { backgroundColor: '#0B0F10' },
  videoBox: {
    width: '100%',
    aspectRatio: 16 / 9,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoThumb: { width: '100%', height: '100%', opacity: 0.8 },
  videoOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(11,15,16,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerPlayBtn: {
    width: 56,
    height: 56,
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hdBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: 'rgba(28,32,34,0.9)',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  hdText: { color: '#E0E3E5', fontSize: 11, fontVariant: ['tabular-nums'] },
  controlsBar: {
    backgroundColor: '#181C1E',
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 6,
    borderTopWidth: 1,
    borderTopColor: '#3F484C',
  },
  timelineRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  timeMono: { color: '#E0E3E5', fontSize: 11, fontVariant: ['tabular-nums'] },
  timeMonoMuted: {
    color: '#BEC8CD',
    fontSize: 11,
    fontVariant: ['tabular-nums'],
  },
  seekTrack: {
    flex: 1,
    height: 4,
    borderRadius: 999,
    backgroundColor: '#3F484C',
    overflow: 'hidden',
  },
  seekFill: { height: '100%' },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  controlsLeft: { flexDirection: 'row', gap: 4 },
  controlsRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  ctrlBtn: {
    width: 32,
    height: 32,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  speedBtn: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#3F484C',
    backgroundColor: '#262B2C',
  },
  speedText: { color: '#E0E3E5', fontSize: 11, fontVariant: ['tabular-nums'] },
  content: { padding: 16, gap: 16 },
  metaBlock: { gap: 4 },
  lessonHeading: { fontSize: 18, fontWeight: '600' },
  metaSubRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaMono: { fontSize: 11, fontWeight: '600', fontVariant: ['tabular-nums'] },
  instructor: { fontSize: 12 },
  tabBar: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 8,
    borderWidth: 1,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 7,
    borderRadius: 6,
    alignItems: 'center',
  },
  tabText: { fontSize: 12, fontWeight: '600' },
  notesSection: { gap: 10 },
  noteForm: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  tsBadge: { paddingHorizontal: 10, paddingVertical: 9, borderRadius: 6 },
  tsBadgeText: { fontSize: 11, fontWeight: '700', fontVariant: ['tabular-nums'] },
  noteInput: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 7,
    fontSize: 13,
  },
  saveBtn: { paddingHorizontal: 12, paddingVertical: 9, borderRadius: 6 },
  saveBtnText: { fontSize: 12, fontWeight: '600' },
  noteCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    padding: 10,
    borderRadius: 6,
    borderWidth: 1,
  },
  jumpBtn: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 },
  jumpText: { fontSize: 11, fontWeight: '700', fontVariant: ['tabular-nums'] },
  noteText: { flex: 1, fontSize: 13, lineHeight: 18 },
  delBtn: { padding: 4 },
  curriculumSection: { gap: 10 },
  lessonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
  },
  lessonRowTitle: { fontSize: 14, fontWeight: '600' },
  lessonRowMeta: { fontSize: 11, marginTop: 2 },
  quizBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 6,
    marginTop: 6,
  },
  quizBtnText: { fontSize: 14, fontWeight: '600' },
});
