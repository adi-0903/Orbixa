import React from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import Clock from 'lucide-react-native/icons/clock';
import RefreshCw from 'lucide-react-native/icons/refresh-cw';
import X from 'lucide-react-native/icons/x';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BlueprintHeader, StatusPill } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

export default function DepartmentPendingInvitesScreen() {
  const { deptInvites, resendDeptInvite, revokeDeptInvite } = useOrbixa();

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <BlueprintHeader
        eyebrow="48H TTL QUEUE"
        title="Pending Invites"
        onBack={() => router.back()}
        right={<StatusPill label={`${deptInvites.length} OPEN`} tone="amber" />}
      />

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.card}>
          {deptInvites.map((inv, i) => (
            <View key={inv.id} style={[styles.row, i > 0 && styles.sep]}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{inv.name}</Text>
                <Text style={styles.email}>{inv.email}</Text>
                <View style={styles.metaRow}>
                  <Clock size={11} color={COLORS.amber} />
                  <Text style={styles.ttl}>
                    {inv.subTeam} · Expires in {inv.expiresInHours}h
                  </Text>
                </View>
              </View>
              <View style={{ flexDirection: 'row', gap: 6 }}>
                <Pressable onPress={() => resendDeptInvite(inv.id)} style={styles.iconBtn} accessibilityLabel="Resend invite">
                  <RefreshCw size={14} color={COLORS.indigo} />
                </Pressable>
                <Pressable onPress={() => revokeDeptInvite(inv.id)} style={[styles.iconBtn, { backgroundColor: COLORS.roseSoft }]} accessibilityLabel="Revoke invite">
                  <X size={14} color={COLORS.rose} />
                </Pressable>
              </View>
            </View>
          ))}
          {deptInvites.length === 0 && (
            <View style={{ padding: 28, alignItems: 'center' }}>
              <Text style={{ fontSize: 13, color: COLORS.muted }}>No pending department invites.</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  scroll: { padding: 16 },
  card: { backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, overflow: 'hidden' },
  row: { padding: 14, flexDirection: 'row', alignItems: 'center', gap: 10 },
  sep: { borderTopWidth: 1, borderTopColor: COLORS.borderSoft },
  name: { fontSize: 14, fontWeight: '700', color: COLORS.ink },
  email: { fontSize: 12, color: COLORS.muted, marginTop: 1 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  ttl: { fontFamily: FONTS.mono, fontSize: 10, color: COLORS.amberText, fontWeight: '600' },
  iconBtn: { width: 32, height: 32, borderRadius: 9, backgroundColor: COLORS.indigoSoft, alignItems: 'center', justifyContent: 'center' },
});
