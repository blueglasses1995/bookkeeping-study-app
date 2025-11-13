import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import LearningScreen from '../screens/LearningScreen';
import QuizScreen from '../screens/QuizScreen';
import ProgressScreen from '../screens/ProgressScreen';

export type RootTabParamList = {
  Home: undefined;
  Learning: undefined;
  Quiz: undefined;
  Progress: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: keyof typeof Ionicons.glyphMap;

            if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Learning') {
              iconName = focused ? 'book' : 'book-outline';
            } else if (route.name === 'Quiz') {
              iconName = focused ? 'create' : 'create-outline';
            } else if (route.name === 'Progress') {
              iconName = focused ? 'stats-chart' : 'stats-chart-outline';
            } else {
              iconName = 'help-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#2563eb',
          tabBarInactiveTintColor: 'gray',
          headerStyle: {
            backgroundColor: '#2563eb',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        })}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'ホーム' }}
        />
        <Tab.Screen
          name="Learning"
          component={LearningScreen}
          options={{ title: '学習' }}
        />
        <Tab.Screen
          name="Quiz"
          component={QuizScreen}
          options={{ title: '問題集' }}
        />
        <Tab.Screen
          name="Progress"
          component={ProgressScreen}
          options={{ title: '進捗' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
