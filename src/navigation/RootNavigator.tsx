import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ComponentProps } from 'react';

import { useAuth } from '../auth/AuthContext';
import { FocusModal } from '../components/FocusModal';
import { LoadingScreen } from '../components/LoadingScreen';
import { AuthScreen } from '../screens/AuthScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { InsightsScreen } from '../screens/InsightsScreen';
import { MissionsScreen } from '../screens/MissionsScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { SocialScreen } from '../screens/SocialScreen';
import { useAppState } from '../state/AppState';
import { cardShadow, colors, radii, spacing } from '../theme';
import { RootTabParamList } from './types';

const Tab = createBottomTabNavigator<RootTabParamList>();

type IconName = ComponentProps<typeof Ionicons>['name'];

const icons: Record<keyof RootTabParamList, { active: IconName; inactive: IconName }> = {
  Home: { active: 'home', inactive: 'home-outline' },
  Insights: { active: 'stats-chart', inactive: 'stats-chart-outline' },
  Missions: { active: 'flag', inactive: 'flag-outline' },
  Social: { active: 'people', inactive: 'people-outline' },
  Profile: { active: 'person', inactive: 'person-outline' },
};

export function RootNavigator() {
  const { user, isRestoring } = useAuth();
  const { isStateLoaded, isFocusOpen, closeFocus } = useAppState();

  if (isRestoring || (user && !isStateLoaded)) {
    return <LoadingScreen />;
  }
  if (!user) {
    return <AuthScreen />;
  }

  return (
    <>
      <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        sceneStyle: { backgroundColor: colors.background },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarHideOnKeyboard: true,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '700',
          marginTop: 2,
        },
        tabBarStyle: {
          position: 'absolute',
          left: spacing.lg,
          right: spacing.lg,
          bottom: spacing.lg,
          height: 74,
          borderTopWidth: 0,
          borderRadius: radii.lg,
          backgroundColor: colors.surface,
          paddingTop: spacing.sm,
          paddingBottom: spacing.md,
          ...cardShadow,
        },
        tabBarIcon: ({ color, focused, size }) => (
          <Ionicons
            name={focused ? icons[route.name].active : icons[route.name].inactive}
            size={size}
            color={color}
          />
        ),
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ tabBarButtonTestID: 'tab-home' }}
      />
      <Tab.Screen
        name="Insights"
        component={InsightsScreen}
        options={{ tabBarButtonTestID: 'tab-insights' }}
      />
      <Tab.Screen
        name="Missions"
        component={MissionsScreen}
        options={{ tabBarButtonTestID: 'tab-missions' }}
      />
      <Tab.Screen
        name="Social"
        component={SocialScreen}
        options={{ tabBarButtonTestID: 'tab-social' }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ tabBarButtonTestID: 'tab-profile' }}
      />
      </Tab.Navigator>
      <FocusModal visible={isFocusOpen} onClose={closeFocus} />
    </>
  );
}
