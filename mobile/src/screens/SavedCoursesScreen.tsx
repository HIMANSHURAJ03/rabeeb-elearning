import { useState } from 'react';
import { MaterialIcons } from '@expo/vector-icons';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSavedCourses } from '../context/SavedCoursesContext';
import { useTheme } from '../context/ThemeContext';
import { MOBILE_MOCK_COURSES } from '../data/mockCourses';
import { MobileCourse } from '../types/course';

interface SavedCoursesScreenProps {
  navigation: {
    navigate: (screen: string, params?: { course: MobileCourse }) => void;
  };
}

const THUMBNAILS: Record<string, string> = {
  'react-perf-mastery':
    'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80',
  'rn-reanimated-pro':
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80',
  'typescript-design-systems':
    'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80',
};

export function SavedCoursesScreen({ navigation }: SavedCoursesScreenProps) {
  const { colors } = useTheme();
  const { savedIds, toggleSaved } = useSavedCourses();

  const savedCourses = MOBILE_MOCK_COURSES.filter((c) =>
    savedIds.includes(c.id)
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.bg }]}
      edges={['bottom']}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topRow}>
          <Text style={[styles.countText, { color: colors.subtext }]}>
            {savedCourses.length} saved
          </Text>
        </View>

        {savedCourses.length === 0 ? (
          <View style={styles.empty}>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              No Saved Courses
            </Text>
            <Text style={[styles.emptyText, { color: colors.subtext }]}>
              Bookmark courses from Search or Explore to see them here.
            </Text>
          </View>
        ) : (
          savedCourses.map((course) => (
            <View
              key={course.id}
              style={[
                styles.card,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
            >
              <View style={styles.thumbWrap}>
                <Image
                  source={{
                    uri:
                      THUMBNAILS[course.id] ??
                      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
                  }}
                  style={styles.thumb}
                  resizeMode="cover"
                />
                <Pressable
                  onPress={() => toggleSaved(course.id)}
                  style={[styles.bookmarkFab, { backgroundColor: colors.card }]}
                  accessibilityLabel="Remove from saved"
                >
                  <MaterialIcons
                    name="bookmark"
                    size={20}
                    color={colors.primary}
                  />
                </Pressable>
              </View>

              <View style={styles.body}>
                <Text style={[styles.category, { color: colors.primary }]}>
                  {course.category}
                </Text>
                <Text style={[styles.title, { color: colors.text }]}>
                  {course.title}
                </Text>
                <Text style={[styles.subtitle, { color: colors.subtext }]}>
                  {course.instructor} · {course.lessons.length} lessons ·{' '}
                  {course.rating.toFixed(1)} ★
                </Text>

                <View
                  style={[styles.footer, { borderTopColor: colors.border }]}
                >
                  <Text style={[styles.price, { color: colors.text }]}>
                    {course.price === 0 ? 'Free' : `$${course.price}.00`}
                  </Text>
                  <View style={styles.actions}>
                    <Pressable
                      onPress={() =>
                        navigation.navigate('CourseDetail', { course })
                      }
                      style={[
                        styles.downloadBtn,
                        { borderColor: colors.border },
                      ]}
                      accessibilityLabel="Download for offline"
                    >
                      <MaterialIcons
                        name="download"
                        size={18}
                        color={colors.text}
                      />
                    </Pressable>
                    <Pressable
                      onPress={() =>
                        navigation.navigate('CourseDetail', { course })
                      }
                      style={[
                        styles.enrollBtn,
                        { backgroundColor: colors.primary },
                      ]}
                    >
                      <Text
                        style={[styles.enrollText, { color: colors.onPrimary }]}
                      >
                        Enroll Now
                      </Text>
                    </Pressable>
                  </View>
                </View>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7FAFC' },
  content: { padding: 16, gap: 16 },
  topRow: { alignItems: 'flex-end' },
  countText: {
    fontSize: 11,
    color: '#3F484C',
    fontVariant: ['tabular-nums'],
  },
  empty: { paddingTop: 80, alignItems: 'center', gap: 6 },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: '#181C1E' },
  emptyText: { fontSize: 13, color: '#3F484C', textAlign: 'center' },
  card: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#BEC8CD',
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },
  thumbWrap: {
    width: '100%',
    aspectRatio: 16 / 9,
    backgroundColor: '#EBEEF0',
    position: 'relative',
  },
  thumb: { width: '100%', height: '100%' },
  bookmarkFab: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 36,
    height: 36,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.95)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: { padding: 16, gap: 6 },
  category: { fontSize: 12, fontWeight: '600', color: '#005A71' },
  title: { fontSize: 16, fontWeight: '600', color: '#181C1E' },
  subtitle: { fontSize: 12, color: '#3F484C' },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    marginTop: 6,
    borderTopWidth: 1,
    borderTopColor: '#BEC8CD',
  },
  price: {
    fontSize: 14,
    fontWeight: '700',
    color: '#181C1E',
    fontVariant: ['tabular-nums'],
  },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  downloadBtn: {
    width: 36,
    height: 36,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#BEC8CD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  enrollBtn: {
    backgroundColor: '#005A71',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  enrollText: { color: '#FFFFFF', fontSize: 12, fontWeight: '600' },
});
