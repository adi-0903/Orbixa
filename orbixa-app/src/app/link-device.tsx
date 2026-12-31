import React, { useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Rect } from 'react-native-svg';
import { BlueprintHeader, PrimaryButton } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

export default function LinkSecondaryDeviceScreen() {
  const insets = useSafeAreaInsets();
  const { linkDemoDevice, signInAsRole, user } = useOrbixa();
  const [code, setCode] = useState('482916');

  const handleLink = () => {
    if (!user) signInAsRole('EMPLOYEE');
    linkDemoDevice('New Secondary Phone');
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
          Open Orbixa on your already-verified phone → Settings → Linked Devices and scan this preview code.
        </Text>

        <View style={styles.qrCard}>
          <Svg width={176} height={176} viewBox="0 0 36 36" fill="none">
            <Rect x="2" y="2" width="9" height="9" rx="1.5" stroke="#0B0E14" strokeWidth="2" />
            <Rect x="5" y="5" width="3" height="3" fill="#3B48E8" />
            <Rect x="25" y="2" width="9" height="9" rx="1.5" stroke="#0B0E14" strokeWidth="2" />
            <Rect x="28" y="5" width="3" height="3" fill="#0B0E14" />
            <Rect x="2" y="25" width="9" height="9" rx="1.5" stroke="#0B0E14" strokeWidth="2" />
            <Rect x="5" y="28" width="3" height="3" fill="#0B0E14" />
            <Rect x="14" y="3" width="2" height="2" fill="#0B0E14" />
            <Rect x="18" y="3" width="4" height="2" fill="#0B0E14" />
            <Rect x="14" y="7" width="4" height="2" fill="#059669" />
            <Rect x="13" y="13" width="10" height="10" rx="2" fill="#0B0E14" />
            <Rect x="16" y="16" width="4" height="4" rx="0.8" fill="#6EE7B7" />
            <Rect x="26" y="14" width="6" height="2" fill="#0B0E14" />
            <Rect x="26" y="20" width="4" height="2" fill="#3B48E8" />
            <Rect x="14" y="26" width="6" height="2" fill="#0B0E14" />
            <Rect x="24" y="26" width="4" height="4" fill="#0B0E14" />
            <Rect x="30" y="28" width="4" height="4" fill="#0B0E14" />
          </Svg>
        </View>

        <View style={{ gap: 8 }}>
          <Text style={styles.label}>OR ENTER 6-DIGIT PAIRING CODE</Text>
          <TextInput
            value={code}
            onChangeText={(t) => setCode(t.replace(/\D/g, '').slice(0, 6))}
            keyboardType="number-pad"
            maxLength={6}
            style={styles.codeInput}
          />
        </View>

        <PrimaryButton
          label="Verify & Link Device (Preview)"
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
  qrCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.9)',
  },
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
