import { useMemo, useState } from 'react';
import { MaterialIcons } from '@expo/vector-icons';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSavedCourses } from '../context/SavedCoursesContext';
import { useTheme } from '../context/ThemeContext';
import { MOBILE_MOCK_COURSES } from '../data/mockCourses';
import { MobileCourse } from '../types/course';

interface SearchScreenProps {
  navigation: {
    navigate: (screen: string, params?: { course: MobileCourse }) => void;
  };
}

const FILTER_CHIPS = ['All', '4.5+ Stars', 'Under $60', 'Free'] as const;
const RECENT_SEARCHES = ['TypeScript', 'React', 'Reanimated'];

const THUMBNAILS: Record<string, string> = {
  'react-perf-mastery':
    'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=400&q=80',
  'rn-reanimated-pro':
    'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=400&q=80',
  'typescript-design-systems':
    'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=400&q=80',
};

export function SearchScreen({ navigation }: SearchScreenProps) {
  const { colors } = useTheme();
  const { isSaved: checkSaved, toggleSaved } = useSavedCourses();
  const [query, setQuery] = useState('React');
  const [activeChip, setActiveChip] = useState<string>('All');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MOBILE_MOCK_COURSES.filter((c) => {
      const matchesQuery =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.instructor.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q);
      if (!matchesQuery) return false;
      if (activeChip === '4.5+ Stars') return c.rating >= 4.5;
      if (activeChip === 'Under $60') return c.price < 60;
      if (activeChip === 'Free') return c.price === 0;
      return true;
    });
  }, [query, activeChip]);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.bg }]}
      edges={['bottom']}
    >
      <View
        style={[
          styles.searchHeader,
          { backgroundColor: colors.card, borderBottomColor: colors.border },
        ]}
      >
        <View
          style={[
            styles.searchBox,
            { backgroundColor: colors.bg, borderColor: colors.border },
          ]}
        >
          <MaterialIcons
            name="search"
            size={18}
            color={colors.muted}
            style={styles.searchIcon}
          />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search courses, skills..."
            placeholderTextColor={colors.muted}
            style={[styles.searchInput, { color: colors.text }]}
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {FILTER_CHIPS.map((chip) => {
            const selected = activeChip === chip;
            return (
              <Pressable
                key={chip}
                onPress={() => setActiveChip(chip)}
                style={[
                  styles.chip,
                  { backgroundColor: colors.card, borderColor: colors.border },
                  selected && {
                    backgroundColor: colors.primary,
                    borderColor: colors.primary,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    { color: colors.text },
                    selected && styles.chipTextSelected,
                  ]}
                >
                  {chip === 'All' ? `All (${results.length})` : chip}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.resultsHeader}>
          <Text style={[styles.resultsLabel, { color: colors.muted }]}>
            {query ? `Results for “${query}”` : 'All Courses'}
          </Text>
          <Text style={[styles.matchesCount, { color: colors.primary }]}>
            {results.length} matches
          </Text>
        </View>

        <View style={styles.list}>
          {results.map((course) => {
            const isSaved = checkSaved(course.id);
            return (
              <Pressable
                key={course.id}
                onPress={() =>
                  navigation.navigate('CourseDetail', { course })
                }
                style={[
                  styles.card,
                  { backgroundColor: colors.card, borderColor: colors.border },
                ]}
              >
                <Image
                  source={{
                    uri:
                      THUMBNAILS[course.id] ??
                      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=400&q=80',
                  }}
                  style={styles.thumb}
                />
                <View style={styles.cardBody}>
                  <Text
                    style={[styles.cardTitle, { color: colors.text }]}
                    numberOfLines={1}
                  >
                    {course.title}
                  </Text>
                  <Text
                    style={[styles.cardSub, { color: colors.muted }]}
                    numberOfLines={1}
                  >
                    {course.instructor} · {course.lessons.length} lessons
                  </Text>
                  <View style={styles.cardMetaRow}>
                    <View style={styles.ratingRow}>
                      <MaterialIcons name="star" size={14} color="#805600" />
                      <Text style={[styles.ratingText, { color: colors.text }]}>
                        {course.rating.toFixed(1)}
                      </Text>
                    </View>
                    <Text style={[styles.priceText, { color: colors.text }]}>
                      {course.price === 0 ? 'Free' : `$${course.price}.00`}
                    </Text>
                  </View>
                </View>

                <Pressable
                  onPress={() => toggleSaved(course.id)}
                  style={styles.bookmarkBtn}
                  accessibilityLabel="Save course"
                >
                  <MaterialIcons
                    name={isSaved ? 'bookmark' : 'bookmark-border'}
                    size={20}
                    color={isSaved ? colors.primary : colors.muted}
                  />
                </Pressable>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.recentSection}>
          <Text style={[styles.recentTitle, { color: colors.muted }]}>
            Recent Searches
          </Text>
          <View style={styles.recentWrap}>
            {RECENT_SEARCHES.map((term) => (
              <Pressable
                key={term}
                onPress={() => setQuery(term)}
                style={[
                  styles.recentChip,
                  { backgroundColor: colors.card, borderColor: colors.border },
                ]}
              >
                <MaterialIcons name="history" size={14} color={colors.muted} />
                <Text style={[styles.recentChipText, { color: colors.text }]}>
                  {term}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7FAFC' },
  searchHeader: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#BEC8CD',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 10,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#BEC8CD',
    borderRadius: 6,
    backgroundColor: '#F1F4F6',
    paddingHorizontal: 10,
  },
  searchIcon: { marginRight: 8 },
  searchInput: {
    flex: 1,
    height: 38,
    fontSize: 14,
    color: '#181C1E',
  },
  chipsRow: { gap: 8 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#BEC8CD',
    backgroundColor: '#FFFFFF',
  },
  chipSelected: {
    backgroundColor: '#005A71',
    borderColor: '#005A71',
  },
  chipText: { fontSize: 12, fontWeight: '600', color: '#181C1E' },
  chipTextSelected: { color: '#FFFFFF' },
  content: { padding: 16, gap: 14 },
  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  resultsLabel: { fontSize: 12, fontWeight: '600', color: '#3F484C' },
  matchesCount: {
    fontSize: 11,
    fontWeight: '700',
    color: '#005A71',
    fontVariant: ['tabular-nums'],
  },
  list: { gap: 10 },
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#BEC8CD',
    backgroundColor: '#FFFFFF',
  },
  thumb: { width: 96, height: 64, borderRadius: 6, backgroundColor: '#EBEEF0' },
  cardBody: { flex: 1, gap: 2 },
  cardTitle: { fontSize: 15, fontWeight: '600', color: '#181C1E' },
  cardSub: { fontSize: 12, color: '#3F484C' },
  cardMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 4,
  },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  ratingText: { fontSize: 11, color: '#181C1E', fontVariant: ['tabular-nums'] },
  priceText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#181C1E',
    fontVariant: ['tabular-nums'],
  },
  bookmarkBtn: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recentSection: { paddingTop: 8, gap: 8 },
  recentTitle: { fontSize: 12, fontWeight: '600', color: '#3F484C' },
  recentWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  recentChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#BEC8CD',
    backgroundColor: '#FFFFFF',
  },
  recentChipText: { fontSize: 12, color: '#181C1E' },
});
