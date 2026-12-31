import React, { useCallback, useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import CheckCircle2 from 'lucide-react-native/icons/circle-check';
import { OrbixaSplashOverlay } from '@/components/OrbixaSplashOverlay';
import { OrbixaProvider, useOrbixa } from '@/context/orbixa-context';
import { COLORS } from '@/constants/orbixa-theme';

function GlobalToast() {
  const { toastMessage } = useOrbixa();
  if (!toastMessage) return null;
  return (
    <View pointerEvents="none" style={styles.toastWrap}>
      <View style={styles.toast}>
        <CheckCircle2 size={15} color={COLORS.emeraldLight} strokeWidth={2.2} />
        <Text style={styles.toastText} numberOfLines={2}>
          {toastMessage}
        </Text>
      </View>
    </View>
  );
}

export default function RootLayout() {
  const [showSplash, setShowSplash] = useState(true);
  const handleSplashDone = useCallback(() => {
    setShowSplash(false);
  }, []);

  useEffect(() => {
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  return (
    <SafeAreaProvider>
      <OrbixaProvider>
        <StatusBar style={showSplash ? 'dark' : 'auto'} />
        <View style={{ flex: 1 }}>
          <Stack screenOptions={{ headerShown: false, animation: 'fade' }}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="splash" />
            <Stack.Screen name="lock" />
            <Stack.Screen name="welcome" />
            <Stack.Screen name="workspace-lookup" />
            <Stack.Screen name="login" />
            <Stack.Screen name="forgot-password" />
            <Stack.Screen name="device-setup" />
            <Stack.Screen name="link-device" />
            <Stack.Screen name="chat/[id]" />
            <Stack.Screen name="channel/[id]" />
            <Stack.Screen name="thread/[id]" />
            <Stack.Screen name="search" />
            <Stack.Screen name="tasks" />
            <Stack.Screen name="create-channel" />
            <Stack.Screen name="create-poll" />
            <Stack.Screen name="media-viewer" />
            <Stack.Screen name="channel-info/[id]" />
            <Stack.Screen name="message-info" />
            <Stack.Screen name="calling-stub" />
            <Stack.Screen name="settings/safety-number" />
            <Stack.Screen name="settings/linked-devices" />
            <Stack.Screen name="settings/notifications" />
            <Stack.Screen name="settings/privacy" />
            <Stack.Screen name="settings/backup" />
            <Stack.Screen name="settings/sync" />
            <Stack.Screen name="settings/delete-account" />
            <Stack.Screen name="dept/overview" />
            <Stack.Screen name="dept/invite" />
            <Stack.Screen name="dept/channels" />
            <Stack.Screen name="dept/broadcast" />
            <Stack.Screen name="dept/members" />
            <Stack.Screen name="dept/invites" />
          </Stack>
          <GlobalToast />
          {showSplash && <OrbixaSplashOverlay onDone={handleSplashDone} />}
        </View>
      </OrbixaProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  toastWrap: {
    position: 'absolute',
    left: 20,
    right: 20,
    bottom: 92,
    alignItems: 'center',
    zIndex: 999,
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.obsidianCard,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    maxWidth: 380,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 18,
    elevation: 10,
  },
  toastText: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '600',
    flexShrink: 1,
  },
});
