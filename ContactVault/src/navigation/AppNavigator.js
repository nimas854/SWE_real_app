// src/navigation/AppNavigator.js
// ─────────────────────────────────────────────
// React Navigation stack for ContactVault.
// Three screens: Home → Detail → AddEdit
// ─────────────────────────────────────────────

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen    from '../screens/HomeScreen';
import DetailScreen  from '../screens/DetailScreen';
import AddEditScreen from '../screens/AddEditScreen';
import { COLORS, FONTS } from '../styles/theme';

const Stack = createNativeStackNavigator();

// Shared header style for all screens
const HEADER_STYLE = {
  headerStyle:          { backgroundColor: COLORS.bg },
  headerTintColor:      COLORS.textPrimary,
  headerTitleStyle:     { fontWeight: FONTS.bold, fontSize: FONTS.lg },
  headerShadowVisible:  false,
  headerBackTitleVisible: false,
};

const AppNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={HEADER_STYLE}
    >
      {/* Home — no visible header title (title is inside the screen itself) */}
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />

      {/* Contact Detail */}
      <Stack.Screen
        name="Detail"
        component={DetailScreen}
        options={({ route }) => ({
          title: route.params?.contact?.name ?? 'Contact',
        })}
      />

      {/* Add / Edit */}
      <Stack.Screen
        name="AddEdit"
        component={AddEditScreen}
        options={({ route }) => ({
          title: route.params?.contact ? 'Edit Contact' : 'New Contact',
        })}
      />
    </Stack.Navigator>
  </NavigationContainer>
);

export default AppNavigator;
