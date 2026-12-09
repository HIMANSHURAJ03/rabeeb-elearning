import { MaterialIcons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { useLessonDownloads } from '../hooks/useLessonDownloads';

export function DownloadsScreen() {
  const { colors } = useTheme();
  const { downloadList, pauseDownload, removeDownload } = useLessonDownloads();

  const activeDownloads = downloadList.filter(
    ([, item]) => item.status === 'downloading' || item.status === 'paused'
  );
  const completedDownloads = downloadList.filter(
    ([, item]) => item.status === 'completed'
  );

  const totalMb = downloadList.reduce(
    (sum, [, item]) => sum + Math.round((item.sizeMb * item.progress) / 100),
    0
  );
  const usedGb = (totalMb / 1024).toFixed(2);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.bg }]}
      edges={['bottom']}
    >
      <ScrollView contentContainerStyle={styles.content}>
        {/* Storage Summary Card */}
        <View
          style={[
            styles.storageCard,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <View style={styles.storageRow}>
            <Text style={[styles.storageLabel, { color: colors.text }]}>
              Offline Video Storage
            </Text>
            <Text style={[styles.storageValue, { color: colors.primary }]}>
              {usedGb} / 4.0 GB
            </Text>
          </View>
          <View style={styles.storageTrack}>
            <View
              style={[
                styles.storageFill,
                {
                  width: `${Math.min(100, (totalMb / 4096) * 100 + 8)}%`,
                  backgroundColor: colors.primary,
                },
              ]}
            />
          </View>
        </View>

        {/* Active Download Queue */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.subtext }]}>
            Downloading ({activeDownloads.length})
          </Text>

          {activeDownloads.length === 0 ? (
            <Text style={[styles.emptyHint, { color: colors.subtext }]}>
              No active downloads.
            </Text>
          ) : (
            activeDownloads.map(([key, item]) => (
              <View
                key={key}
                style={[
                  styles.activeCard,
                  { backgroundColor: colors.card, borderColor: colors.primary },
                ]}
              >
                <View style={styles.activeHeader}>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.courseLabel, { color: colors.primary }]}>
                      {item.courseTitle}
                    </Text>
                    <Text style={[styles.lessonTitle, { color: colors.text }]}>
                      {item.lessonTitle}
                    </Text>
                  </View>
                  <View style={styles.iconActions}>
                    <Pressable
                      onPress={() => pauseDownload(key)}
                      style={[styles.iconBtn, { borderColor: colors.border }]}
                      accessibilityLabel="Pause download"
                    >
                      <MaterialIcons
                        name="pause"
                        size={18}
                        color={colors.text}
                      />
                    </Pressable>
                    <Pressable
                      onPress={() => removeDownload(key)}
                      style={[styles.iconBtn, { borderColor: colors.border }]}
                      accessibilityLabel="Cancel download"
                    >
                      <MaterialIcons name="close" size={18} color="#BA1A1A" />
                    </Pressable>
                  </View>
                </View>

                <View style={styles.progressTrack}>
                  <View
                    style={[
                      styles.progressFill,
                      {
                        width: `${item.progress}%`,
                        backgroundColor: colors.primary,
                      },
                    ]}
                  />
                </View>

                <View style={styles.metaRow}>
                  <Text style={[styles.metaMono, { color: colors.subtext }]}>
                    {item.progress}% ·{' '}
                    {Math.round((item.sizeMb * item.progress) / 100)} MB /{' '}
                    {item.sizeMb} MB
                  </Text>
                  <Text style={[styles.metaMono, { color: colors.subtext }]}>
                    {item.status === 'paused' ? 'Paused' : 'Downloading'}
                  </Text>
                </View>
              </View>
            ))
          )}
        </View>

        {/* Saved Offline Videos */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.subtext }]}>
            Saved Lessons ({completedDownloads.length})
          </Text>

          {completedDownloads.length === 0 ? (
            <Text style={[styles.emptyHint, { color: colors.subtext }]}>
              Download lessons from any course to watch them offline.
            </Text>
          ) : (
            completedDownloads.map(([key, item]) => (
              <View
                key={key}
                style={[
                  styles.savedCard,
                  { backgroundColor: colors.card, borderColor: colors.border },
                ]}
              >
                <View style={styles.savedLeft}>
                  <View style={styles.playBox}>
                    <MaterialIcons
                      name="play-arrow"
                      size={22}
                      color={colors.primary}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text
                      style={[styles.savedTitle, { color: colors.text }]}
                      numberOfLines={1}
                    >
                      {item.lessonTitle}
                    </Text>
                    <Text style={[styles.metaMono, { color: colors.subtext }]}>
                      {item.sizeMb} MB
                    </Text>
                  </View>
                </View>
                <Pressable
                  onPress={() => removeDownload(key)}
                  style={styles.deleteBtn}
                  accessibilityLabel="Delete saved video"
                >
                  <MaterialIcons
                    name="delete-outline"
                    size={20}
                    color={colors.subtext}
                  />
                </Pressable>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7FAFC' },
  content: { padding: 16, gap: 20 },
  storageCard: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#BEC8CD',
    backgroundColor: '#FFFFFF',
    gap: 10,
  },
  storageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  storageLabel: { fontSize: 13, fontWeight: '600', color: '#181C1E' },
  storageValue: {
    fontSize: 12,
    fontWeight: '700',
    color: '#005A71',
    fontVariant: ['tabular-nums'],
  },
  storageTrack: {
    height: 8,
    borderRadius: 999,
    backgroundColor: '#E5E9EB',
    overflow: 'hidden',
  },
  storageFill: { height: '100%', backgroundColor: '#005A71' },
  section: { gap: 10 },
  sectionTitle: { fontSize: 14, fontWeight: '600', color: '#3F484C' },
  emptyHint: { fontSize: 13, color: '#6F787D' },
  activeCard: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#005A71',
    backgroundColor: '#FFFFFF',
    gap: 10,
  },
  activeHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  courseLabel: { fontSize: 11, fontWeight: '600', color: '#005A71' },
  lessonTitle: { fontSize: 15, fontWeight: '600', color: '#181C1E', marginTop: 2 },
  iconActions: { flexDirection: 'row', gap: 6 },
  iconBtn: {
    width: 32,
    height: 32,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#BEC8CD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressTrack: {
    height: 6,
    borderRadius: 999,
    backgroundColor: '#E5E9EB',
    overflow: 'hidden',
  },
  progressFill: { height: '100%', backgroundColor: '#005A71' },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between' },
  metaMono: {
    fontSize: 11,
    color: '#3F484C',
    fontVariant: ['tabular-nums'],
  },
  savedCard: {
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#BEC8CD',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  savedLeft: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  playBox: {
    width: 40,
    height: 40,
    borderRadius: 6,
    backgroundColor: 'rgba(14, 116, 144, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  savedTitle: { fontSize: 14, fontWeight: '600', color: '#181C1E' },
  deleteBtn: {
    width: 36,
    height: 36,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
