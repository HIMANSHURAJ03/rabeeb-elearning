import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AnimatedCourseCard } from '../components/AnimatedCourseCard';
import { useTheme } from '../context/ThemeContext';
import { useOfflineCourses } from '../hooks/useOfflineCourses';
import { MobileCourse } from '../types/course';

interface CoursesScreenProps {
  navigation: {
    navigate: (screen: string, params?: { course: MobileCourse }) => void;
  };
}

const CHIPS = ['All Cached', 'Frontend', 'Mobile', 'UI/UX'];

export function CoursesScreen({ navigation }: CoursesScreenProps) {
  const { colors } = useTheme();
  const { courses, isOffline, isLoading, refresh } = useOfflineCourses();
  const [selectedChip, setSelectedChip] = useState('All Cached');

  const filteredCourses =
    selectedChip === 'All Cached'
      ? courses
      : courses.filter((c) => c.category === selectedChip);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.bg }]}
      edges={['bottom']}
    >
      <View style={styles.offlineBanner}>
        <Text style={styles.offlineText}>
          {isOffline
            ? 'Offline Mode — Showing cached courses from AsyncStorage'
            : 'Showing cached courses from AsyncStorage'}
        </Text>
        <Pressable onPress={refresh}>
          <Text style={styles.syncText}>Sync</Text>
        </Pressable>
      </View>

      {isLoading && courses.length === 0 ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#005A71" />
        </View>
      ) : (
        <FlatList
          data={filteredCourses}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl refreshing={isLoading} onRefresh={refresh} />
          }
          ListHeaderComponent={
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipsRow}
            >
              {CHIPS.map((chip) => {
                const active = selectedChip === chip;
                return (
                  <Pressable
                    key={chip}
                    onPress={() => setSelectedChip(chip)}
                    style={[styles.chip, active && styles.chipActive]}
                  >
                    <Text
                      style={[styles.chipText, active && styles.chipTextActive]}
                    >
                      {chip}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          }
          renderItem={({ item, index }) => (
            <AnimatedCourseCard
              course={item}
              index={index}
              onPress={() =>
                navigation.navigate('CourseDetail', { course: item })
              }
            />
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7FAFC' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  offlineBanner: {
    backgroundColor: '#FEB63C',
    paddingVertical: 10,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  offlineText: {
    color: '#6E4900',
    fontSize: 12,
    fontWeight: '600',
    flex: 1,
  },
  syncText: {
    color: '#6E4900',
    fontSize: 12,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  list: { padding: 16 },
  chipsRow: {
    gap: 8,
    paddingBottom: 14,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#BEC8CD',
    backgroundColor: '#FFFFFF',
  },
  chipActive: {
    backgroundColor: '#005A71',
    borderColor: '#005A71',
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#181C1E',
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
});
