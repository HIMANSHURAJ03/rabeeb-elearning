import { useState } from 'react';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSavedCourses } from '../context/SavedCoursesContext';
import { useTheme } from '../context/ThemeContext';
import { MOBILE_MOCK_COURSES } from '../data/mockCourses';
import { useLessonDownloads } from '../hooks/useLessonDownloads';

export function ProfileScreen() {
  const navigation = useNavigation();
  const { isDark, colors, toggleTheme } = useTheme();
  const { savedIds } = useSavedCourses();
  const { downloadList } = useLessonDownloads();
  const [wifiOnly, setWifiOnly] = useState(true);
  const [dailyReminder, setDailyReminder] = useState(true);

  const downloadedMb = downloadList.reduce(
    (sum, [, item]) => sum + Math.round((item.sizeMb * item.progress) / 100),
    0
  );
  const storageText =
    downloadedMb >= 1024
      ? `${(downloadedMb / 1024).toFixed(2)} GB`
      : `${downloadedMb} MB`;

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.bg }]}
      edges={['bottom']}
    >
      <ScrollView contentContainerStyle={styles.content}>
        {/* Learner Identity Block */}
        <View
          style={[
            styles.identityCard,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
            }}
            style={[styles.avatar, { borderColor: colors.border }]}
          />
          <View style={styles.identityInfo}>
            <View style={styles.nameRow}>
              <Text style={[styles.name, { color: colors.text }]}>
                Alex Rivera
              </Text>
              <View style={styles.proBadge}>
                <Text style={styles.proBadgeText}>Pro</Text>
              </View>
            </View>
            <Text style={[styles.email, { color: colors.subtext }]}>
              alex.rivera@rabeeb.dev
            </Text>
            <Pressable
              onPress={() =>
                Alert.alert('Edit Profile', 'Profile editing coming soon.')
              }
              style={[
                styles.editBtn,
                { backgroundColor: colors.bg, borderColor: colors.border },
              ]}
            >
              <Text style={[styles.editBtnText, { color: colors.text }]}>
                Edit Profile
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Learning Progress Summary */}
        <View style={styles.statsGrid}>
          <View
            style={[
              styles.statCard,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.statValue, { color: colors.text }]}>
              {MOBILE_MOCK_COURSES.length}
            </Text>
            <Text style={[styles.statLabel, { color: colors.subtext }]}>
              Courses
            </Text>
          </View>
          <View
            style={[
              styles.statCard,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <View style={styles.streakRow}>
              <Text style={[styles.statValue, { color: colors.text }]}>14d</Text>
              <MaterialIcons
                name="local-fire-department"
                size={18}
                color="#805600"
              />
            </View>
            <Text style={[styles.statLabel, { color: colors.subtext }]}>
              Streak
            </Text>
          </View>
          <View
            style={[
              styles.statCard,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.statValue, { color: colors.text }]}>42h</Text>
            <Text style={[styles.statLabel, { color: colors.subtext }]}>
              Learned
            </Text>
          </View>
        </View>

        {/* Preferences Group */}
        <View style={styles.group}>
          <Text style={[styles.groupTitle, { color: colors.subtext }]}>
            PREFERENCES
          </Text>
          <View
            style={[
              styles.groupCard,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <View style={styles.row}>
              <View style={styles.rowLeft}>
                <MaterialIcons
                  name="dark-mode"
                  size={20}
                  color={colors.primary}
                />
                <View>
                  <Text style={[styles.rowLabel, { color: colors.text }]}>
                    Dark Mode
                  </Text>
                  <Text style={[styles.rowSub, { color: colors.subtext }]}>
                    {isDark ? 'Dark theme active' : 'Light theme active'}
                  </Text>
                </View>
              </View>
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor="#FFFFFF"
              />
            </View>

            <View
              style={[
                styles.row,
                styles.rowBorder,
                { borderTopColor: colors.border },
              ]}
            >
              <View style={styles.rowLeft}>
                <MaterialIcons name="wifi" size={20} color={colors.subtext} />
                <View style={{ flex: 1 }}>
                  <Text style={[styles.rowLabel, { color: colors.text }]}>
                    Download on Wi-Fi Only
                  </Text>
                  <Text style={[styles.rowSub, { color: colors.subtext }]}>
                    Save mobile data when caching lessons
                  </Text>
                </View>
              </View>
              <Switch
                value={wifiOnly}
                onValueChange={setWifiOnly}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor="#FFFFFF"
              />
            </View>

            <View
              style={[
                styles.row,
                styles.rowBorder,
                { borderTopColor: colors.border },
              ]}
            >
              <View style={styles.rowLeft}>
                <MaterialIcons name="alarm" size={20} color={colors.subtext} />
                <View>
                  <Text style={[styles.rowLabel, { color: colors.text }]}>
                    Daily Study Reminder
                  </Text>
                  <Text style={[styles.rowSub, { color: colors.subtext }]}>
                    Every day at 8:00 PM
                  </Text>
                </View>
              </View>
              <Switch
                value={dailyReminder}
                onValueChange={setDailyReminder}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor="#FFFFFF"
              />
            </View>

            <Pressable
              style={[
                styles.row,
                styles.rowBorder,
                { borderTopColor: colors.border },
              ]}
            >
              <View style={styles.rowLeft}>
                <MaterialIcons name="hd" size={20} color={colors.subtext} />
                <Text style={[styles.rowLabel, { color: colors.text }]}>
                  Video Quality
                </Text>
              </View>
              <View style={styles.rowRight}>
                <Text style={[styles.monoVal, { color: colors.subtext }]}>
                  1080p
                </Text>
                <MaterialIcons
                  name="chevron-right"
                  size={18}
                  color={colors.subtext}
                />
              </View>
            </Pressable>
          </View>
        </View>

        {/* Library & Storage Group */}
        <View style={styles.group}>
          <Text style={[styles.groupTitle, { color: colors.subtext }]}>
            LIBRARY & STORAGE
          </Text>
          <View
            style={[
              styles.groupCard,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <Pressable
              onPress={() => navigation.navigate('SavedDrawer' as never)}
              style={styles.row}
            >
              <View style={styles.rowLeft}>
                <MaterialIcons
                  name="bookmark"
                  size={20}
                  color={colors.subtext}
                />
                <Text style={[styles.rowLabel, { color: colors.text }]}>
                  Saved Courses
                </Text>
              </View>
              <View style={styles.rowRight}>
                <Text style={[styles.monoVal, { color: colors.subtext }]}>
                  {savedIds.length} saved
                </Text>
                <MaterialIcons
                  name="chevron-right"
                  size={18}
                  color={colors.subtext}
                />
              </View>
            </Pressable>

            <Pressable
              style={[
                styles.row,
                styles.rowBorder,
                { borderTopColor: colors.border },
              ]}
            >
              <View style={styles.rowLeft}>
                <MaterialIcons
                  name="workspace-premium"
                  size={20}
                  color={colors.subtext}
                />
                <Text style={[styles.rowLabel, { color: colors.text }]}>
                  Certificates
                </Text>
              </View>
              <View style={styles.rowRight}>
                <Text style={[styles.monoVal, { color: colors.subtext }]}>
                  3 earned
                </Text>
                <MaterialIcons
                  name="chevron-right"
                  size={18}
                  color={colors.subtext}
                />
              </View>
            </Pressable>

            <Pressable
              style={[
                styles.row,
                styles.rowBorder,
                { borderTopColor: colors.border },
              ]}
            >
              <View style={styles.rowLeft}>
                <MaterialIcons
                  name="storage"
                  size={20}
                  color={colors.subtext}
                />
                <Text style={[styles.rowLabel, { color: colors.text }]}>
                  Offline Storage
                </Text>
              </View>
              <View style={styles.rowRight}>
                <Text style={[styles.monoVal, { color: colors.subtext }]}>
                  {storageText}
                </Text>
                <MaterialIcons
                  name="chevron-right"
                  size={18}
                  color={colors.subtext}
                />
              </View>
            </Pressable>
          </View>
        </View>

        {/* Sign Out */}
        <Pressable
          onPress={() => navigation.navigate('AuthDrawer' as never)}
          style={[styles.signOutBtn, { backgroundColor: colors.card }]}
        >
          <MaterialIcons name="logout" size={18} color="#BA1A1A" />
          <Text style={styles.signOutText}>Sign Out</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7FAFC' },
  content: { padding: 16, gap: 20, paddingBottom: 32 },
  identityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#BEC8CD',
    backgroundColor: '#FFFFFF',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#BEC8CD',
  },
  identityInfo: { flex: 1, gap: 4 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  name: { fontSize: 18, fontWeight: '600', color: '#181C1E' },
  proBadge: {
    backgroundColor: '#FEB63C',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  proBadgeText: { fontSize: 11, fontWeight: '600', color: '#6E4900' },
  email: { fontSize: 12, color: '#3F484C' },
  editBtn: {
    alignSelf: 'flex-start',
    marginTop: 4,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#BEC8CD',
    backgroundColor: '#F1F4F6',
  },
  editBtnText: { fontSize: 12, fontWeight: '600', color: '#181C1E' },
  statsGrid: { flexDirection: 'row', gap: 8 },
  statCard: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#BEC8CD',
    backgroundColor: '#FFFFFF',
    gap: 4,
  },
  streakRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#181C1E',
    fontVariant: ['tabular-nums'],
  },
  statLabel: { fontSize: 11, fontWeight: '600', color: '#3F484C' },
  group: { gap: 8 },
  groupTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#3F484C',
    letterSpacing: 0.5,
    paddingHorizontal: 4,
  },
  groupCard: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#BEC8CD',
    backgroundColor: '#FFFFFF',
  },
  row: {
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  rowBorder: { borderTopWidth: 1, borderTopColor: '#BEC8CD' },
  rowLeft: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  rowLabel: { fontSize: 14, fontWeight: '600', color: '#181C1E' },
  rowSub: { fontSize: 12, color: '#3F484C' },
  rowRight: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  monoVal: { fontSize: 11, color: '#3F484C', fontVariant: ['tabular-nums'] },
  signOutBtn: {
    paddingVertical: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(186, 26, 26, 0.4)',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  signOutText: { fontSize: 14, fontWeight: '600', color: '#BA1A1A' },
});
