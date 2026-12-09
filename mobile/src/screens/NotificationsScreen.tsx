import { useState } from 'react';
import { MaterialIcons } from '@expo/vector-icons';
import * as Notifications from 'expo-notifications';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { AppNotificationItem } from '../types/course';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export function NotificationsScreen() {
  const { colors } = useTheme();
  const [permissionStatus, setPermissionStatus] = useState<string>('unknown');
  const [dailyReminder, setDailyReminder] = useState(true);
  const [downloadAlerts, setDownloadAlerts] = useState(true);
  const [items, setItems] = useState<AppNotificationItem[]>([
    {
      id: '1',
      title: 'Time for your 20-minute lesson',
      body: 'Continue React Native & Reanimated · 10m ago',
      timestamp: '10m ago',
      read: false,
    },
    {
      id: '2',
      title: '3 lessons saved for offline viewing',
      body: 'Ready to watch without Wi-Fi · 2h ago',
      timestamp: '2h ago',
      read: true,
    },
  ]);

  const requestPermissionAndTest = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    setPermissionStatus(status);
    if (status !== 'granted') {
      Alert.alert(
        'Permission Required',
        'Enable notifications in device settings to receive learning reminders.'
      );
      return;
    }

    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Daily Learning Reminder',
        body: 'Time for your 20-minute lesson on Rabeeb Learn!',
      },
      trigger: null,
    });

    setItems((prev) => [
      {
        id: String(Date.now()),
        title: 'Daily Learning Reminder',
        body: 'Time for your 20-minute lesson · Just now',
        timestamp: 'Just now',
        read: false,
      },
      ...prev,
    ]);
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.bg }]}
      edges={['bottom']}
    >
      <ScrollView contentContainerStyle={styles.content}>
        {/* Expo Push Permission Request Card */}
        <View
          style={[
            styles.permissionCard,
            { backgroundColor: colors.card, borderColor: colors.primary },
          ]}
        >
          <View style={styles.permissionHeader}>
            <View style={styles.iconBox}>
              <MaterialIcons
                name="notifications-active"
                size={22}
                color="#D3F1FF"
              />
            </View>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={[styles.permissionTitle, { color: colors.text }]}>
                Daily Learning Reminders
              </Text>
              <Text style={[styles.permissionDesc, { color: colors.subtext }]}>
                Enable local Expo notifications to stay on track with your daily
                study goal.
              </Text>
            </View>
          </View>

          <Pressable
            onPress={requestPermissionAndTest}
            style={[styles.allowBtn, { backgroundColor: colors.primary }]}
          >
            <Text style={[styles.allowBtnText, { color: colors.onPrimary }]}>
              {permissionStatus === 'granted'
                ? 'Send Test Notification'
                : 'Allow Notifications'}
            </Text>
          </Pressable>
        </View>

        {/* Reminder Settings */}
        <View
          style={[
            styles.settingsCard,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Reminder Settings
          </Text>

          <View style={styles.settingRow}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.settingLabel, { color: colors.text }]}>
                Daily study reminder
              </Text>
              <Text style={[styles.settingSubMono, { color: colors.subtext }]}>
                Every day at 20:30
              </Text>
            </View>
            <Switch
              value={dailyReminder}
              onValueChange={setDailyReminder}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View
            style={[
              styles.settingRow,
              styles.settingRowBorder,
              { borderTopColor: colors.border },
            ]}
          >
            <View style={{ flex: 1 }}>
              <Text style={[styles.settingLabel, { color: colors.text }]}>
                Download complete alerts
              </Text>
              <Text style={[styles.settingSub, { color: colors.subtext }]}>
                Notify when offline videos finish
              </Text>
            </View>
            <Switch
              value={downloadAlerts}
              onValueChange={setDownloadAlerts}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        {/* Recent Notifications */}
        <View style={styles.recentSection}>
          <Text style={[styles.recentHeading, { color: colors.subtext }]}>
            Recent
          </Text>
          {items.map((item, idx) => (
            <View
              key={item.id}
              style={[
                styles.notifCard,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
            >
              <MaterialIcons
                name={idx === 0 ? 'schedule' : 'download-done'}
                size={20}
                color={idx === 0 ? colors.primary : '#805600'}
                style={{ marginTop: 2 }}
              />
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={[styles.notifTitle, { color: colors.text }]}>
                  {item.title}
                </Text>
                <Text style={[styles.notifBody, { color: colors.subtext }]}>
                  {item.body}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7FAFC' },
  content: { padding: 16, gap: 20 },
  permissionCard: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#005A71',
    backgroundColor: '#FFFFFF',
    gap: 12,
  },
  permissionHeader: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 6,
    backgroundColor: '#0E7490',
    alignItems: 'center',
    justifyContent: 'center',
  },
  permissionTitle: { fontSize: 16, fontWeight: '600', color: '#181C1E' },
  permissionDesc: { fontSize: 12, color: '#3F484C', lineHeight: 17 },
  allowBtn: {
    width: '100%',
    paddingVertical: 11,
    borderRadius: 6,
    backgroundColor: '#005A71',
    alignItems: 'center',
  },
  allowBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
  settingsCard: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#BEC8CD',
    backgroundColor: '#FFFFFF',
    gap: 14,
  },
  sectionTitle: { fontSize: 14, fontWeight: '600', color: '#181C1E' },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  settingRowBorder: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#BEC8CD',
  },
  settingLabel: { fontSize: 14, color: '#181C1E', fontWeight: '500' },
  settingSubMono: {
    fontSize: 11,
    color: '#3F484C',
    fontVariant: ['tabular-nums'],
    marginTop: 2,
  },
  settingSub: { fontSize: 12, color: '#3F484C', marginTop: 2 },
  recentSection: { gap: 10 },
  recentHeading: { fontSize: 14, fontWeight: '600', color: '#3F484C' },
  notifCard: {
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#BEC8CD',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  notifTitle: { fontSize: 14, fontWeight: '600', color: '#181C1E' },
  notifBody: { fontSize: 12, color: '#3F484C' },
});
