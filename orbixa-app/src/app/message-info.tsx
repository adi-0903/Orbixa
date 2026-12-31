import React from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import CheckCheck from 'lucide-react-native/icons/check-check';
import { StyleSheet, Text, View } from 'react-native';
import { BlueprintHeader, StatusPill } from '@/components/orbixa-ui';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

export default function MessageInfoScreen() {
  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <BlueprintHeader eyebrow="DELIVERY & RECEIPTS" title="Message info" onBack={() => router.back()} />
      <View style={styles.body}>
        <View style={styles.card}>
          <View style={styles.row}>
            <View>
              <Text style={styles.title}>Encryption Status</Text>
              <Text style={styles.sub}>End-to-end envelope (preview metadata)</Text>
            </View>
            <StatusPill label="VERIFIED" tone="emerald" />
          </View>
          <View style={styles.sep} />
          <View style={styles.row}>
            <Text style={styles.title}>Delivered</Text>
            <Text style={styles.mono}>Today, 09:40:02</Text>
          </View>
          <View style={styles.sep} />
          <View style={styles.row}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <CheckCheck size={15} color={COLORS.emerald} />
              <Text style={styles.title}>Read by peer</Text>
            </View>
            <Text style={styles.mono}>Today, 09:40:18</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  body: { padding: 16 },
  card: { backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, padding: 16, gap: 10 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink },
  sub: { fontSize: 11.5, color: COLORS.muted, marginTop: 2 },
  mono: { fontFamily: FONTS.mono, fontSize: 11, color: COLORS.muted },
  sep: { height: 1, backgroundColor: COLORS.borderSoft },
});
