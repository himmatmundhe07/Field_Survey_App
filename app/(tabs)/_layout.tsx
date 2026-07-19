import { Tabs } from 'expo-router';
import React from 'react';
import { FontAwesome5 } from '@expo/vector-icons';
import { Colors } from '../theme';
import { useTheme } from '../ThemeContext';

export default function TabLayout() {
  const { theme } = useTheme() as { theme: keyof typeof Colors };

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[theme].primary,
        tabBarInactiveTintColor: Colors[theme].icon,
        tabBarStyle: { backgroundColor: Colors[theme].card, borderTopColor: Colors[theme].border },
        headerShown: false,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color }) => <FontAwesome5 size={24} name="home" color={color} />,
        }}
      />
      <Tabs.Screen
        name="CreateSurvey"
        options={{
          title: 'New Survey',
          tabBarIcon: ({ color }) => <FontAwesome5 size={24} name="plus-circle" color={color} />,
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: 'History',
          tabBarIcon: ({ color }) => <FontAwesome5 size={24} name="history" color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => <FontAwesome5 size={24} name="user" color={color} />,
        }}
      />
      {/* Hide default files and SurveyImages since it moved to Drawer */}
      <Tabs.Screen name="explore" options={{ href: null }} />
      <Tabs.Screen name="SurveyImages" options={{ href: null }} />
      
      {/* Hide Drawer screens from Tab Bar */}
      <Tabs.Screen name="camera" options={{ href: null }} />
      <Tabs.Screen name="contacts" options={{ href: null }} />
      <Tabs.Screen name="location" options={{ href: null }} />
      <Tabs.Screen name="clipboard" options={{ href: null }} />
      <Tabs.Screen name="preview" options={{ href: null }} />
      <Tabs.Screen name="settings" options={{ href: null }} />
      <Tabs.Screen name="survey" options={{ href: null }} />
    </Tabs>
  );
}
