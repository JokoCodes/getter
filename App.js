import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import AdviceScreen from './src/screens/AdviceScreen';
import PracticeScreen from './src/screens/PracticeScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  console.log('App: Starting with two-tab navigation');
  
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#2C3E50',
            borderTopWidth: 0,
            height: 90,
            paddingBottom: 20,
            paddingTop: 10,
          },
          tabBarActiveTintColor: '#FFD93D',
          tabBarInactiveTintColor: '#BDC3C7',
          tabBarLabelStyle: {
            fontSize: 14,
            fontWeight: '600',
          },
        }}
      >
        <Tab.Screen
          name="Advice"
          component={AdviceScreen}
          options={{
            tabBarLabel: 'Get Advice',
            tabBarIcon: ({ color }) => (
              <Text style={{ fontSize: 28, color }}>💬</Text>
            ),
          }}
        />
        <Tab.Screen
          name="Practice"
          component={PracticeScreen}
          options={{
            tabBarLabel: 'AI Girlfriend',
            tabBarIcon: ({ color }) => (
              <Text style={{ fontSize: 28, color }}>💕</Text>
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
    </SafeAreaProvider>
  );
}