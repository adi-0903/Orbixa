import React from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import PhoneOff from 'lucide-react-native/icons/phone-off';
import Video from 'lucide-react-native/icons/video';
import { StyleSheet, Text, View } from 'react-native';
import { BlueprintHeader, PrimaryButton, StatusPill } from '@/components/orbixa-ui';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

export default function CallingStubScreen() {
  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <BlueprintHeader dark eyebrow="ROADMAP · LATER" title="Voice & Video" onBack={() => router.back()} right={<StatusPill label="COMING SOON" tone="darkEmerald" />} />
      <View style={styles.body}>
        <View style={styles.iconRing}>
          <Video size={34} color={COLORS.indigoLight} />
        </View>
        <Text style={styles.title}>Encrypted calling arrives later</Text>
        <Text style={styles.sub}>
          Orbixa v1 focuses on secure messaging, channels, announcements, and file sharing. Voice and video calling are intentionally deferred to a future release.
        </Text>
        <PrimaryButton label="Back to Chat" variant="white" icon={<PhoneOff size={16} color={COLORS.obsidian} />} onPress={() => router.back()} style={{ width: '100%', marginTop: 12 }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.obsidian },
  body: { flex: 1, padding: 26, alignItems: 'center', justifyContent: 'center', gap: 14 },
  iconRing: { width: 82, height: 82, borderRadius: 24, backgroundColor: 'rgba(99,102,241,0.16)', borderWidth: 1, borderColor: COLORS.indigoBright, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: '800', color: '#FFFFFF', textAlign: 'center' },
  sub: { fontSize: 13.5, color: COLORS.textDarkDim, textAlign: 'center', lineHeight: 20, fontFamily: FONTS.sans },
});
