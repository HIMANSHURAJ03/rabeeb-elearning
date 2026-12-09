import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { useTheme } from '../context/ThemeContext';
import { MobileCourse } from '../types/course';

interface AnimatedCourseCardProps {
  course: MobileCourse;
  index: number;
  onPress: () => void;
}

const THUMBNAILS: Record<string, string> = {
  'react-perf-mastery':
    'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80',
  'rn-reanimated-pro':
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80',
  'typescript-design-systems':
    'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80',
};

export function AnimatedCourseCard({
  course,
  index,
  onPress,
}: AnimatedCourseCardProps) {
  const { colors } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const progressPct = index === 0 ? 38 : index === 1 ? 28 : 55;
  const thumbnailUri =
    THUMBNAILS[course.id] ??
    'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80';

  return (
    <Animated.View
      entering={FadeInDown.delay(index * 70).springify()}
      style={animatedStyle}
    >
      <Pressable
        onPress={onPress}
        onPressIn={() => {
          scale.value = withSpring(0.98);
        }}
        onPressOut={() => {
          scale.value = withSpring(1);
        }}
        style={[
          styles.card,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <View style={styles.thumbWrap}>
          <Image
            source={{ uri: thumbnailUri }}
            style={styles.thumb}
            resizeMode="cover"
          />
          <View style={styles.savedBadge}>
            <Text style={styles.savedBadgeText}>Saved Offline</Text>
          </View>
        </View>

        <View style={styles.body}>
          <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
            {course.title}
          </Text>
          <Text
            style={[styles.subtitle, { color: colors.subtext }]}
            numberOfLines={1}
          >
            {course.instructor} · {course.lessons.length} lessons cached
          </Text>

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${progressPct}%`, backgroundColor: colors.primary },
              ]}
            />
          </View>

          <View style={styles.footer}>
            <Text style={[styles.progressText, { color: colors.subtext }]}>
              {progressPct}% complete
            </Text>
            <View
              style={[styles.resumeBtn, { backgroundColor: colors.primary }]}
            >
              <Text style={[styles.resumeBtnText, { color: colors.onPrimary }]}>
                Resume
              </Text>
            </View>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#BEC8CD',
    overflow: 'hidden',
  },
  thumbWrap: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: '#EBEEF0',
    position: 'relative',
  },
  thumb: {
    width: '100%',
    height: '100%',
  },
  savedBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(255,255,255,0.95)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  savedBadgeText: {
    color: '#005A71',
    fontSize: 11,
    fontWeight: '600',
  },
  body: {
    padding: 16,
    gap: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#181C1E',
  },
  subtitle: {
    fontSize: 12,
    color: '#3F484C',
  },
  progressTrack: {
    width: '100%',
    height: 6,
    borderRadius: 999,
    backgroundColor: '#E5E9EB',
    overflow: 'hidden',
    marginTop: 2,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#005A71',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 4,
  },
  progressText: {
    fontSize: 11,
    color: '#3F484C',
    fontVariant: ['tabular-nums'],
  },
  resumeBtn: {
    backgroundColor: '#005A71',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  resumeBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
});
