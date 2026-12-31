import React from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import Laptop from 'lucide-react-native/icons/laptop';
import QrCode from 'lucide-react-native/icons/qr-code';
import Smartphone from 'lucide-react-native/icons/smartphone';
import Trash2 from 'lucide-react-native/icons/trash';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BlueprintHeader, PrimaryButton, StatusPill } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

export default function LinkedDevicesScreen() {
  const { devices, removeDevice } = useOrbixa();

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <BlueprintHeader
        eyebrow="MAX 5 SLOTS"
        title="Linked devices"
        onBack={() => router.back()}
        right={<StatusPill label={`${devices.length} / 5`} tone="indigo" />}
      />

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.card}>
          {devices.map((d, i) => (
            <View key={d.id} style={[styles.row, i > 0 && styles.sep]}>
              <View style={styles.iconBox}>
                {d.platform === 'Desktop' ? (
                  <Laptop size={18} color={COLORS.ink} />
                ) : (
                  <Smartphone size={18} color={COLORS.ink} />
                )}
              </View>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Text style={styles.name}>{d.name}</Text>
                  {d.current && <StatusPill label="THIS DEVICE" tone="emerald" />}
                </View>
                <Text style={styles.meta}>
                  {d.location} · {d.lastActive} · {d.keyId}
                </Text>
              </View>
              {!d.current && (
                <Pressable onPress={() => removeDevice(d.id)} style={styles.rmBtn} accessibilityLabel="Unlink device">
                  <Trash2 size={15} color={COLORS.rose} />
                </Pressable>
              )}
            </View>
          ))}
        </View>

        <PrimaryButton
          label="Link Another Device"
          variant="dark"
          disabled={devices.length >= 5}
          icon={<QrCode size={16} color="#FFFFFF" />}
          onPress={() => router.push('/link-device')}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  scroll: { padding: 16, gap: 14 },
  card: { backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, overflow: 'hidden' },
  row: { padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12 },
  sep: { borderTopWidth: 1, borderTopColor: COLORS.borderSoft },
  iconBox: { width: 40, height: 40, borderRadius: 11, backgroundColor: COLORS.surfaceSub, alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: 14, fontWeight: '700', color: COLORS.ink },
  meta: { fontFamily: FONTS.mono, fontSize: 10, color: COLORS.muted, marginTop: 2 },
  rmBtn: { width: 34, height: 34, borderRadius: 9, backgroundColor: COLORS.roseSoft, alignItems: 'center', justifyContent: 'center' },
});
