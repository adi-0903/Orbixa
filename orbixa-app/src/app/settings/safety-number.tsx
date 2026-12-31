import React, { useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import Check from 'lucide-react-native/icons/check';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, { Rect } from 'react-native-svg';
import { AvatarTile, BlueprintHeader, PrimaryButton, StatusPill } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

const FINGERPRINT = [
  '48192', '70351', '84620',
  '19504', '63827', '52910',
  '37481', '90265', '14839',
  '66204', '81732', '09546',
];

const MATRIX_PATTERN = [
  1, 2, 0, 1, 1, 0, 2, 1,
  0, 3, 1, 0, 0, 1, 3, 0,
  1, 0, 2, 3, 3, 2, 0, 1,
  2, 1, 0, 1, 1, 0, 1, 2,
  2, 1, 0, 1, 1, 0, 1, 2,
  1, 0, 2, 3, 3, 2, 0, 1,
  0, 3, 1, 0, 0, 1, 3, 0,
  1, 2, 0, 1, 1, 0, 2, 1,
];

export default function SafetyNumberScreen() {
  const { user, markPeerVerified, showToast } = useOrbixa();
  const [verified, setVerified] = useState(true);

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <BlueprintHeader
        dark
        eyebrow="Verify Connection"
        title="Safety Check"
        onBack={() => router.back()}
        right={<StatusPill label="Verified" tone="darkEmerald" />}
      />

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Peer Handshake Bar matching Stitch #27 */}
        <View style={styles.peerBar}>
          <View style={styles.peerSide}>
            <AvatarTile initials={user?.initials || 'MS'} size={34} bg="#1E293B" borderColor="rgba(255,255,255,0.2)" radius={10} />
            <View>
              <Text style={styles.peerName}>{user?.firstName || 'Maya'}</Text>
              <Text style={styles.peerId}>{user?.deviceId || '#D-8A4F'}</Text>
            </View>
          </View>

          <View style={styles.bridge}>
            <View style={styles.dash} />
            <View style={styles.checkRing}>
              <Check size={11} color={COLORS.emeraldLight} strokeWidth={2.5} />
            </View>
            <View style={styles.dash} />
          </View>

          <View style={[styles.peerSide, { flexDirection: 'row-reverse' }]}>
            <AvatarTile initials="LW" size={34} bg={COLORS.indigo} borderColor="rgba(255,255,255,0.22)" radius={10} />
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.peerName}>Lukas</Text>
              <Text style={styles.peerId}>#D-3C19</Text>
            </View>
          </View>
        </View>

        {/* Elevated White QR + 8x8 Matrix */}
        <View style={styles.codesRow}>
          <View style={styles.qrCard}>
            <Svg width={144} height={144} viewBox="0 0 36 36" fill="none">
              <Rect x="2" y="2" width="9" height="9" rx="1.5" stroke="#0B0E14" strokeWidth="2" />
              <Rect x="5" y="5" width="3" height="3" fill="#3B48E8" />
              <Rect x="25" y="2" width="9" height="9" rx="1.5" stroke="#0B0E14" strokeWidth="2" />
              <Rect x="28" y="5" width="3" height="3" fill="#0B0E14" />
              <Rect x="2" y="25" width="9" height="9" rx="1.5" stroke="#0B0E14" strokeWidth="2" />
              <Rect x="5" y="28" width="3" height="3" fill="#0B0E14" />
              <Rect x="14" y="3" width="2" height="2" fill="#0B0E14" />
              <Rect x="18" y="3" width="4" height="2" fill="#0B0E14" />
              <Rect x="14" y="7" width="4" height="2" fill="#0B0E14" />
              <Rect x="20" y="7" width="2" height="2" fill="#059669" />
              <Rect x="3" y="14" width="2" height="4" fill="#0B0E14" />
              <Rect x="7" y="14" width="4" height="2" fill="#0B0E14" />
              <Rect x="13" y="13" width="10" height="10" rx="2" fill="#0B0E14" />
              <Rect x="16" y="16" width="4" height="4" rx="0.8" fill="#6EE7B7" />
              <Rect x="26" y="14" width="2" height="4" fill="#0B0E14" />
              <Rect x="30" y="14" width="4" height="2" fill="#0B0E14" />
              <Rect x="26" y="20" width="6" height="2" fill="#0B0E14" />
              <Rect x="14" y="26" width="2" height="4" fill="#0B0E14" />
              <Rect x="18" y="26" width="4" height="2" fill="#3B48E8" />
              <Rect x="24" y="26" width="4" height="4" fill="#0B0E14" />
              <Rect x="30" y="26" width="4" height="2" fill="#0B0E14" />
            </Svg>
          </View>

          <View style={{ alignItems: 'center', gap: 6 }}>
            <View style={styles.identicon}>
              {MATRIX_PATTERN.map((cell, i) => (
                <View
                  key={i}
                  style={[
                    styles.idCell,
                    cell === 1
                      ? { backgroundColor: '#F8FAFC' }
                      : cell === 2
                      ? { backgroundColor: COLORS.indigoBright }
                      : cell === 3
                      ? { backgroundColor: COLORS.emeraldBright }
                      : {},
                  ]}
                />
              ))}
            </View>
            <Text style={styles.matrixLabel}>8×8 MATRIX</Text>
          </View>
        </View>

        {/* 60-Digit Swiss Monospace Grid */}
        <View>
          <View style={styles.gridHead}>
            <Text style={styles.gridTitle}>SECURITY CODE</Text>
            <Text style={styles.gridSub}>COMPARE WITH YOUR TEAMMATE</Text>
          </View>
          <View style={styles.numGrid}>
            {FINGERPRINT.map((n, i) => (
              <Text key={i} style={styles.numCell}>
                {n}
              </Text>
            ))}
          </View>
        </View>

        <Text style={styles.note}>
          Preview fingerprint — real verification keys come from the native E2EE library before production launch.
        </Text>

        <PrimaryButton
          label={verified ? 'Verified ✓' : 'Confirm Verified'}
          variant="emerald"
          icon={<Check size={16} color="#FFFFFF" strokeWidth={2.4} />}
          onPress={() => {
            setVerified(true);
            markPeerVerified('KL-004');
          }}
        />
        <Pressable onPress={() => showToast('Key session reset requested (preview).')} style={{ alignItems: 'center', padding: 8 }}>
          <Text style={styles.resetTxt}>Reset Key Session</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.obsidian },
  scroll: { padding: 18, gap: 18 },
  peerBar: {
    backgroundColor: COLORS.obsidianElevated,
    borderWidth: 1,
    borderColor: COLORS.obsidianBorder,
    borderRadius: 14,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  peerSide: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  peerName: { fontSize: 12.5, fontWeight: '700', color: '#FFFFFF' },
  peerId: { fontFamily: FONTS.mono, fontSize: 9, color: COLORS.indigoLight },
  bridge: { flex: 1, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, gap: 4 },
  dash: { flex: 1, borderTopWidth: 1, borderStyle: 'dashed', borderColor: 'rgba(110,231,183,0.5)' },
  checkRing: {
    width: 22,
    height: 22,
    borderRadius: 99,
    backgroundColor: 'rgba(16,185,129,0.16)',
    borderWidth: 1,
    borderColor: COLORS.emeraldLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  codesRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 16 },
  qrCard: { backgroundColor: '#FFFFFF', padding: 12, borderRadius: 18 },
  identicon: {
    width: 74,
    height: 74,
    padding: 6,
    borderRadius: 10,
    backgroundColor: '#111520',
    borderWidth: 1,
    borderColor: COLORS.obsidianBorderStrong,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 2,
  },
  idCell: { width: 6, height: 6, borderRadius: 1.5, backgroundColor: 'rgba(255,255,255,0.08)' },
  matrixLabel: { fontFamily: FONTS.mono, fontSize: 8.5, color: COLORS.textDarkDim, letterSpacing: 1 },
  gridHead: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6, paddingHorizontal: 2 },
  gridTitle: { fontFamily: FONTS.mono, fontSize: 9.5, fontWeight: '700', color: COLORS.textDarkDim, letterSpacing: 0.8 },
  gridSub: { fontFamily: FONTS.mono, fontSize: 9.5, fontWeight: '600', color: COLORS.indigoLight },
  numGrid: {
    backgroundColor: '#0D1017',
    borderWidth: 1,
    borderColor: COLORS.obsidianBorder,
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 10,
  },
  numCell: { width: '33.33%', textAlign: 'center', fontFamily: FONTS.mono, fontSize: 13.5, fontWeight: '700', color: '#F8FAFC', letterSpacing: 1.2 },
  note: { fontSize: 11.5, color: COLORS.textDarkDim, textAlign: 'center', lineHeight: 16 },
  resetTxt: { fontFamily: FONTS.mono, fontSize: 11.5, fontWeight: '600', color: COLORS.indigoLight },
});
