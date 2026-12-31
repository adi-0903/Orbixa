import React from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { BlueprintHeader } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

export default function PrivacySecurityScreen() {
  const { biometricEnabled, screenshotShield, stripExif, toggleSetting } = useOrbixa();

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <BlueprintHeader eyebrow="DEVICE SHIELDS" title="Privacy & Security" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>Face ID / Biometric Lock</Text>
              <Text style={styles.sub}>Require unlock when reopening Orbixa</Text>
            </View>
            <Switch value={biometricEnabled} onValueChange={() => toggleSetting('biometricEnabled')} trackColor={{ true: COLORS.indigo }} />
          </View>
          <View style={styles.sep} />
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>Block Screenshots</Text>
              <Text style={styles.sub}>Prevent captures on Android &amp; blur app switcher</Text>
            </View>
            <Switch value={screenshotShield} onValueChange={() => toggleSetting('screenshotShield')} trackColor={{ true: COLORS.indigo }} />
          </View>
          <View style={styles.sep} />
          <View style={styles.row}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>Strip Photo Location (EXIF)</Text>
              <Text style={styles.sub}>Remove GPS and camera metadata before upload</Text>
            </View>
            <Switch value={stripExif} onValueChange={() => toggleSetting('stripExif')} trackColor={{ true: COLORS.indigo }} />
          </View>
        </View>
        <Text style={styles.note}>Preview toggles — OS-level enforcement requires native modules in production builds.</Text>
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
