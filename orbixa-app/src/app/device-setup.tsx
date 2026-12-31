import React, { useEffect, useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import Check from 'lucide-react-native/icons/check';
import Cpu from 'lucide-react-native/icons/cpu';
import KeyRound from 'lucide-react-native/icons/key-round';
import ShieldCheck from 'lucide-react-native/icons/shield-check';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { OrbixaEmblem, PrimaryButton } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

const STEPS = [
  { label: 'Registering device slot', detail: 'Preview slot 1 of 5 bound locally', Icon: Cpu },
  { label: 'Generating device key pair', detail: 'Placeholder preview key ID #D-8A4F', Icon: KeyRound },
  { label: 'Verifying workspace policy', detail: 'Biometric lock & E2EE checks ready', Icon: ShieldCheck },
];

export default function DeviceSetupScreen() {
  const insets = useSafeAreaInsets();
  const { workspace, user } = useOrbixa();
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 500);
    const t2 = setTimeout(() => setStep(2), 1100);
    const t3 = setTimeout(() => setStep(3), 1700);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const done = step >= 3;

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <View style={[styles.body, { paddingTop: Math.max(insets.top, 20) + 32, paddingBottom: Math.max(insets.bottom, 20) + 16 }]}>
        <View style={{ alignItems: 'center', gap: 12 }}>
          <View style={styles.emblemBox}>
            <OrbixaEmblem size={64} dark />
          </View>
          <Text style={styles.eyebrow}>DEVICE ENROLLMENT</Text>
          <Text style={styles.title}>{done ? 'Device ready' : 'Securing this device'}</Text>
          <Text style={styles.sub}>
            {user?.name || 'Member'} · {workspace.name}
          </Text>
        </View>

        <View style={styles.card}>
          {STEPS.map((s, i) => {
            const complete = step > i;
            const active = step === i;
            return (
              <View key={s.label} style={[styles.row, i > 0 && styles.rowBorder]}>
                <View
                  style={[
                    styles.iconBox,
                    complete
                      ? { backgroundColor: 'rgba(16,185,129,0.2)', borderColor: COLORS.emeraldLight }
                      : active
                      ? { backgroundColor: 'rgba(99,102,241,0.2)', borderColor: COLORS.indigoBright }
                      : {},
                  ]}
                >
                  {complete ? (
                    <Check size={15} color={COLORS.emeraldLight} strokeWidth={2.5} />
                  ) : (
                    <s.Icon size={15} color={active ? COLORS.indigoLight : '#64748B'} />
                  )}
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.rowTitle}>{s.label}</Text>
                  <Text style={styles.rowSub}>{s.detail}</Text>
                </View>
              </View>
            );
          })}
        </View>

        <View style={{ gap: 10 }}>
          <Text style={styles.honestNote}>
            UI preview mode — real cryptographic key generation requires native Rust/OpenMLS integration before production.
          </Text>
          <PrimaryButton
            label={done ? 'Open Orbixa Inbox' : 'Preparing workspace…'}
            variant="white"
            disabled={!done}
            onPress={() => router.replace('/(tabs)')}
            style={{ height: 52 }}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.obsidian },
  body: { flex: 1, paddingHorizontal: 22, justifyContent: 'space-between' },
  emblemBox: {
    width: 78,
    height: 78,
    borderRadius: 22,
    backgroundColor: '#040B20',
    borderWidth: 1,
    borderColor: 'rgba(129,140,248,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  eyebrow: { fontFamily: FONTS.mono, fontSize: 10, fontWeight: '700', color: COLORS.emeraldLight, letterSpacing: 1.4, marginTop: 6 },
  title: { fontSize: 28, fontWeight: '800', color: '#FFFFFF', letterSpacing: -0.9 },
  sub: { fontFamily: FONTS.mono, fontSize: 11.5, color: COLORS.textDarkDim },
  card: {
    backgroundColor: COLORS.obsidianElevated,
    borderWidth: 1,
    borderColor: COLORS.obsidianBorder,
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14 },
  rowBorder: { borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.08)' },
  iconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowTitle: { fontSize: 14, fontWeight: '700', color: '#FFFFFF' },
  rowSub: { fontFamily: FONTS.mono, fontSize: 10.5, color: COLORS.textDarkDim, marginTop: 2 },
  honestNote: { fontSize: 11.5, color: '#94A3B8', textAlign: 'center', lineHeight: 16 },
});
