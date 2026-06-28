import React, { useState, useCallback, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as ExpoSplashScreen from 'expo-splash-screen';
import { AppProvider, useApp } from './src/context/AppContext';
import AppNavigator from './src/navigation/AppNavigator';
import SplashScreen from './src/screens/SplashScreen';
import { COLORS } from './src/theme/theme';

// Keep native splash screen visible until we explicitly hide it
ExpoSplashScreen.preventAutoHideAsync().catch(() => {});

function AppContent() {
  const { activeTheme } = useApp();
  const [showSplash, setShowSplash] = useState(true);
  const [appReady, setAppReady] = useState(false);

  // Hide native splash as soon as JS is mounted (our custom splash takes over)
  useEffect(() => {
    ExpoSplashScreen.hideAsync().catch(() => {});
    setAppReady(true);
  }, []);

  const handleSplashFinish = useCallback(() => {
    setShowSplash(false);
  }, []);

  // Black while splash plays (splash container is also black, so no bleed-through)
  // After splash → switch to user's theme colour
  const bgColor = showSplash
    ? '#000000'
    : activeTheme === 'dark'
    ? '#0C0A09'
    : '#FDFBF7';

  if (!appReady) return null;

  return (
    <View style={[styles.root, { backgroundColor: bgColor }]}>
      <StatusBar
        style={showSplash ? 'light' : activeTheme === 'dark' ? 'light' : 'dark'}
        backgroundColor={bgColor}
      />
      {!showSplash && <AppNavigator />}
      {showSplash && <SplashScreen onFinish={handleSplashFinish} />}
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
