import React, { useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlueprintHeader, PrimaryButton } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

export default function LinkSecondaryDeviceScreen() {
  const insets = useSafeAreaInsets();
  const { linkDevice, user, showToast } = useOrbixa();
  const [code, setCode] = useState('');

  const handleLink = () => {
    if (!user) {
      showToast('Sign in first to link a device.');
      return;
    }
    if (code.trim().length !== 6) {
      showToast('Enter the 6-digit pairing code.');
      return;
    }
    linkDevice('Linked Secondary Phone');
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <BlueprintHeader
        dark
        eyebrow="MAX 5 DEVICES"
        title="Link device"
        onBack={() => router.back()}
      />
      <View style={[styles.body, { paddingBottom: Math.max(insets.bottom, 20) + 12 }]}>
        <Text style={styles.sub}>
          Open Orbixa on your verified phone → Settings → Linked Devices and enter the 6-digit pairing code once your backend is connected.
        </Text>

        <View style={styles.qrEmpty}>
          <Text style={styles.qrEmptyText}>QR pairing code will appear here when connected to a backend.</Text>
        </View>

        <View style={{ gap: 8 }}>
          <Text style={styles.label}>ENTER 6-DIGIT PAIRING CODE</Text>
          <TextInput
            value={code}
            onChangeText={(t) => setCode(t.replace(/\D/g, '').slice(0, 6))}
            keyboardType="number-pad"
            maxLength={6}
            placeholder="000000"
            placeholderTextColor="#64748B"
            style={styles.codeInput}
          />
        </View>

        <PrimaryButton
          label="Verify & Link Device"
          variant="white"
          onPress={handleLink}
          style={{ height: 52 }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.obsidian },
  body: { flex: 1, paddingHorizontal: 22, paddingTop: 22, justifyContent: 'space-between', alignItems: 'center' },
  sub: { fontSize: 13.5, color: COLORS.textDarkDim, textAlign: 'center', lineHeight: 20 },
  qrEmpty: {
    width: 220,
    height: 220,
    borderRadius: 22,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: 'rgba(255,255,255,0.2)',
    backgroundColor: COLORS.obsidianElevated,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  qrEmptyText: { fontSize: 12.5, color: COLORS.textDarkDim, textAlign: 'center', lineHeight: 18 },
  label: { fontFamily: FONTS.mono, fontSize: 10, fontWeight: '700', color: COLORS.indigoLight, textAlign: 'center', letterSpacing: 1 },
  codeInput: {
    width: 240,
    height: 52,
    borderRadius: 12,
    backgroundColor: COLORS.obsidianElevated,
    borderWidth: 1,
    borderColor: COLORS.obsidianBorderStrong,
    textAlign: 'center',
    fontFamily: FONTS.mono,
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 8,
    color: '#FFFFFF',
  },
});
