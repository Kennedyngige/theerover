import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import SplashScreen from './screens/SplashScreen';
import { LoginScreen, RegisterScreen } from './screens/AuthScreens';
import HomeScreen from './screens/HomeScreen';
import BadgesScreen from './screens/BadgesScreen';
import JourneyScreen from './screens/JourneyScreen';
import UnitScreen from './screens/UnitScreen';
import ProfileScreen from './screens/ProfileScreen';
import HandbookScreen from './screens/HandbookScreen';
import AdminScreen from './screens/AdminScreen';

import { Colors, Typography, Radius, Shadow } from './theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// ─── Custom Tab Bar ───────────────────────────────────────────────
const TABS = [
  { name: 'Home', icon: '🏠', label: 'Home' },
  { name: 'Badges', icon: '🎖️', label: 'Badges' },
  { name: 'Journey', icon: '🗺️', label: 'Journey' },
  { name: 'Unit', icon: '🏫', label: 'Unit' },
  { name: 'Profile', icon: '👤', label: 'Profile' },
];

function CustomTabBar({ state, descriptors, navigation }) {
  const indicatorAnim = useRef(new Animated.Value(0)).current;
  const tabWidth = 390 / TABS.length; // approx

  useEffect(() => {
    Animated.spring(indicatorAnim, {
      toValue: state.index * tabWidth,
      tension: 120, friction: 14, useNativeDriver: true,
    }).start();
  }, [state.index]);

  return (
    <View style={tabStyles.bar}>
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const tabInfo = TABS[index];
        const scale = useRef(new Animated.Value(1)).current;

        const onPress = () => {
          Animated.sequence([
            Animated.timing(scale, { toValue: 0.88, duration: 80, useNativeDriver: true }),
            Animated.spring(scale, { toValue: 1, tension: 200, friction: 10, useNativeDriver: true }),
          ]).start();
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!focused && !event.defaultPrevented) navigation.navigate(route.name);
        };

        return (
          <Animated.View key={route.key} style={[tabStyles.tabWrap, { transform: [{ scale }] }]}>
            <TouchableOpacity style={tabStyles.tab} onPress={onPress} activeOpacity={1}>
              <View style={[tabStyles.iconWrap, focused && tabStyles.iconWrapActive]}>
                <Text style={[tabStyles.icon, focused && tabStyles.iconActive]}>{tabInfo.icon}</Text>
              </View>
              <Text style={[tabStyles.label, focused && tabStyles.labelActive]}>{tabInfo.label}</Text>
            </TouchableOpacity>
          </Animated.View>
        );
      })}
    </View>
  );
}

const tabStyles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.purple100,
    paddingBottom: Platform.OS === 'ios' ? 20 : 8,
    paddingTop: 8,
    paddingHorizontal: 8,
    ...Shadow.md,
  },
  tabWrap: { flex: 1 },
  tab: { alignItems: 'center', gap: 3 },
  iconWrap: { width: 42, height: 32, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  iconWrapActive: { backgroundColor: Colors.purple100 },
  icon: { fontSize: 22, opacity: 0.5 },
  iconActive: { opacity: 1 },
  label: { fontFamily: Typography.body, fontSize: 10, color: Colors.gray400 },
  labelActive: { fontFamily: Typography.bodySemiBold, color: Colors.purple600 },
});

// ─── Main Tab Navigator ───────────────────────────────────────────
function MainTabs() {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Badges" component={BadgesScreen} />
      <Tab.Screen name="Journey" component={JourneyScreen} />
      <Tab.Screen name="Unit" component={UnitScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

// ─── Root App ─────────────────────────────────────────────────────
export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade_from_bottom' }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="Handbook" component={HandbookScreen} options={{ animation: 'slide_from_right' }} />
        <Stack.Screen name="Admin" component={AdminScreen} options={{ animation: 'slide_from_right' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
