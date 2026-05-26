// App.js
// ─────────────────────────────────────────────
// Root entry point for ContactVault.
// Sets up Gesture Handler + Safe Area, then
// mounts our Navigator.
// ─────────────────────────────────────────────

import 'react-native-gesture-handler'; // ← MUST be the very first import
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      {/* Dark status bar text → light icons on black background */}
      <StatusBar style="light" backgroundColor="#000000" />

      {/* Main navigation tree */}
      <AppNavigator />
    </SafeAreaProvider>
  );
}
