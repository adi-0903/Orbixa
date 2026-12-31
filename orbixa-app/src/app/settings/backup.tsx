import React from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import HardDrive from 'lucide-react-native/icons/hard-drive';
import ShieldCheck from 'lucide-react-native/icons/shield-check';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { BlueprintHeader, PrimaryButton, StatusPill } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

export default function EncryptedBackupScreen() {
  const { showToast } = useOrbixa();
  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <BlueprintHeader eyebrow="V1.1 ROADMAP" title="Encrypted Backup" onBack={() => router.back()} right={<StatusPill label="PREVIEW" tone="indigo" />} />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.card}>
          <View style={styles.iconBox}>
            <HardDrive size={22} color={COLORS.indigoLight} />
          </View>
          <Text style={styles.title}>Zero-knowledge local backups</Text>
          <Text style={styles.sub}>
            Protect your chat history with a personal recovery key. Neither Orbixa nor your company Admin can decrypt your backup.
          </Text>
          <View style={styles.pillRow}>
            <ShieldCheck size={14} color={COLORS.emeraldLight} />
            <Text style={styles.pillTxt}>Last local snapshot: Today · 142 MB (preview)</Text>
          </View>
        </View>
        <PrimaryButton label="Export Encrypted Snapshot (Preview)" variant="dark" onPress={() => showToast('Backup export will be enabled in v1.1.')} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  scroll: { padding: 16, gap: 14 },
  card: { backgroundColor: COLORS.obsidianCard, borderRadius: 18, padding: 20, gap: 10 },
  iconBox: { width: 44, height: 44, borderRadius: 12, backgroundColor: 'rgba(99,102,241,0.2)', alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 18, fontWeight: '800', color: '#FFFFFF' },
  sub: { fontSize: 13, color: COLORS.textDarkDim, lineHeight: 19 },
  pillRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 6 },
  pillTxt: { fontFamily: FONTS.mono, fontSize: 10.5, color: COLORS.emeraldLight },
});
