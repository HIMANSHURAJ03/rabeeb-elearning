import { MaterialIcons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { AuthScreen } from '../screens/AuthScreen';
import { CoursesScreen } from '../screens/CoursesScreen';
import { CreateAccountScreen } from '../screens/CreateAccountScreen';
import { CourseDetailScreen } from '../screens/CourseDetailScreen';
import { DownloadsScreen } from '../screens/DownloadsScreen';
import { NotificationsScreen } from '../screens/NotificationsScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { SavedCoursesScreen } from '../screens/SavedCoursesScreen';
import { SearchScreen } from '../screens/SearchScreen';
import { MobileCourse } from '../types/course';

export type CoursesStackParamList = {
  CoursesList: undefined;
  CourseDetail: { course: MobileCourse };
  Search: undefined;
};

const Stack = createNativeStackNavigator<CoursesStackParamList>();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

function CoursesStackNavigator() {
  const navigation = useNavigation();
  const { colors } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.card },
        headerTitleStyle: { fontSize: 18, fontWeight: '600', color: colors.text },
        headerTintColor: colors.text,
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="CoursesList"
        component={CoursesScreen}
        options={{
          title: 'Courses',
          headerRight: () => (
            <View style={styles.headerRightRow}>
              <Pressable
                onPress={() => navigation.navigate('Search' as never)}
                style={styles.headerIconBtn}
                accessibilityLabel="Search courses"
              >
                <MaterialIcons name="search" size={22} color={colors.text} />
              </Pressable>
              <View style={styles.offlinePill}>
                <MaterialIcons name="cloud-off" size={14} color="#805600" />
                <Text style={styles.offlinePillText}>Offline</Text>
              </View>
            </View>
          ),
        }}
      />
      <Stack.Screen
        name="CourseDetail"
        component={CourseDetailScreen}
        options={({ route }) => ({ title: route.params.course.title })}
      />
      <Stack.Screen
        name="Search"
        component={SearchScreen}
        options={{ title: 'Search Courses' }}
      />
    </Stack.Navigator>
  );
}

function MainTabsNavigator() {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        headerStyle: { backgroundColor: colors.card },
        headerTitleStyle: { color: colors.text },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.subtext,
        tabBarStyle: {
          height: 64,
          backgroundColor: colors.card,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
      }}
    >
      <Tab.Screen
        name="ExploreTab"
        component={CoursesStackNavigator}
        options={{
          title: 'Courses',
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="menu-book" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="DownloadsTab"
        component={DownloadsScreen}
        options={{
          title: 'Downloads',
          headerShown: true,
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="download-for-offline" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="NotificationsTab"
        component={NotificationsScreen}
        options={{
          title: 'Alerts',
          headerShown: true,
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="notifications" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          title: 'Profile',
          headerShown: true,
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="person" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export function RootNavigator() {
  const { colors } = useTheme();

  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.card },
        headerTitleStyle: { color: colors.text },
        headerTintColor: colors.text,
      }}
    >
      <Drawer.Screen
        name="HomeDrawer"
        component={MainTabsNavigator}
        options={{ title: 'Home', headerShown: false }}
      />
      <Drawer.Screen
        name="SavedDrawer"
        component={SavedCoursesScreen}
        options={({ navigation }) => ({
          title: 'Saved Courses',
          headerLeft: () => (
            <Pressable
              onPress={() => navigation.goBack()}
              style={styles.headerIconBtn}
              accessibilityLabel="Go back"
            >
              <MaterialIcons name="arrow-back" size={22} color={colors.text} />
            </Pressable>
          ),
        })}
      />
      <Drawer.Screen
        name="DownloadsDrawer"
        component={DownloadsScreen}
        options={{ title: 'Offline Downloads' }}
      />
      <Drawer.Screen
        name="NotificationsDrawer"
        component={NotificationsScreen}
        options={{ title: 'Alerts & Settings' }}
      />
      <Drawer.Screen
        name="AuthDrawer"
        component={AuthScreen}
        options={{ title: 'Sign In', headerShown: false }}
      />
      <Drawer.Screen
        name="CreateAccountDrawer"
        component={CreateAccountScreen}
        options={{ title: 'Create Account', headerShown: false }}
      />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  headerIconBtn: {
    width: 36,
    height: 36,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerRightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  offlinePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#BEC8CD',
    backgroundColor: '#F1F4F6',
  },
  offlinePillText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#3F484C',
  },
  profileContainer: {
    flex: 1,
    backgroundColor: '#F7FAFC',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  profileTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#181C1E',
  },
  profileSubtitle: {
    fontSize: 13,
    color: '#3F484C',
    marginTop: 6,
  },
});
