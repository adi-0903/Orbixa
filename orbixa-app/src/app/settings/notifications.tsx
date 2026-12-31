import React from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { BlueprintHeader } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

export default function NotificationsSettingsScreen() {
  const { quietHours, pushPreviewHidden, toggleSetting } = useOrbixa();

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <BlueprintHeader eyebrow="PREFERENCES" title="Notifications" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>Hide message previews</Text>
              <Text style={styles.sub}>Show “New encrypted message” on lock screen</Text>
            </View>
            <Switch value={pushPreviewHidden} onValueChange={() => toggleSetting('pushPreviewHidden')} trackColor={{ true: COLORS.indigo }} />
          </View>
          <View style={styles.sep} />
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>Quiet Hours (22:00 – 07:00)</Text>
              <Text style={styles.sub}>Silence non-urgent mentions overnight</Text>
            </View>
            <Switch value={quietHours} onValueChange={() => toggleSetting('quietHours')} trackColor={{ true: COLORS.indigo }} />
          </View>
        </View>
        <Text style={styles.note}>
          Push notifications never carry plaintext message content through Apple/Google relays.
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  scroll: { padding: 16, gap: 12 },
  card: { backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, overflow: 'hidden' },
  row: { padding: 15, flexDirection: 'row', alignItems: 'center', gap: 12 },
  sep: { height: 1, backgroundColor: COLORS.borderSoft },
  title: { fontSize: 14, fontWeight: '700', color: COLORS.ink },
  sub: { fontSize: 12, color: COLORS.muted, marginTop: 2 },
  note: { fontFamily: FONTS.mono, fontSize: 10.5, color: COLORS.muted, lineHeight: 16 },
});
