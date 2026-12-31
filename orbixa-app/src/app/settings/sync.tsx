import React from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import RefreshCw from 'lucide-react-native/icons/refresh-cw';
import Wifi from 'lucide-react-native/icons/wifi';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { BlueprintHeader, PrimaryButton, StatusPill } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

export default function OfflineSyncScreen() {
  const { showToast } = useOrbixa();
  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <BlueprintHeader eyebrow="LOCAL VAULT" title="Offline & Sync" onBack={() => router.back()} right={<StatusPill label="SYNC · OK" tone="emerald" />} />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Wifi size={16} color={COLORS.emerald} />
              <Text style={styles.title}>Connection Status</Text>
            </View>
            <StatusPill label="ONLINE" tone="emerald" />
          </View>
          <View style={styles.sep} />
          <View style={styles.row}>
            <Text style={styles.title}>Local Storage</Text>
            <Text style={styles.mono}>142 MB</Text>
          </View>
          <View style={styles.sep} />
          <View style={styles.row}>
            <Text style={styles.title}>Pending Outbox</Text>
            <Text style={styles.mono}>0 messages</Text>
          </View>
        </View>
        <PrimaryButton
          label="Sync Now"
          variant="outline"
          icon={<RefreshCw size={15} color={COLORS.ink} />}
          onPress={() => showToast('All local preview records are up to date.')}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  scroll: { padding: 16, gap: 14 },
  card: { backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, padding: 16, gap: 12 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink },
  mono: { fontFamily: FONTS.mono, fontSize: 11.5, color: COLORS.muted },
  sep: { height: 1, backgroundColor: COLORS.borderSoft },
});
