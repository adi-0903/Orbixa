import React from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import Check from 'lucide-react-native/icons/check';
import X from 'lucide-react-native/icons/x';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BlueprintHeader, StatusPill } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

export default function TasksApprovalsScreen() {
  const { tasks, updateTaskStatus } = useOrbixa();
  const pendingCount = tasks.filter((t) => t.status === 'PENDING').length;

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <BlueprintHeader
        eyebrow="ACTION QUEUE"
        title="Tasks & Approvals"
        onBack={() => router.back()}
        right={<StatusPill label={`${pendingCount} OPEN`} tone="amber" />}
      />

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.summaryStrip}>
          <View>
            <Text style={styles.summaryNum}>{pendingCount}</Text>
            <Text style={styles.summaryLabel}>AWAITING SIGN-OFF</Text>
          </View>
          <View style={styles.summarySep} />
          <View>
            <Text style={[styles.summaryNum, { color: COLORS.emeraldLight }]}>
              {tasks.filter((t) => t.status === 'APPROVED').length}
            </Text>
            <Text style={styles.summaryLabel}>APPROVED</Text>
          </View>
        </View>

        {tasks.map((t) => (
          <View key={t.id} style={styles.card}>
            <View style={styles.topRow}>
              <Text style={styles.code}>{t.code}</Text>
              <StatusPill
                label={t.status === 'PENDING' ? t.priority : t.status}
                tone={
                  t.status === 'APPROVED'
                    ? 'emerald'
                    : t.status === 'DECLINED'
                    ? 'rose'
                    : t.priority === 'HIGH'
                    ? 'amber'
                    : 'indigo'
                }
              />
            </View>
            <Text style={styles.title}>{t.title}</Text>
            <Text style={styles.meta}>
              {t.requester} · {t.dept} · Due {t.due}
            </Text>

            {t.status === 'PENDING' && (
              <View style={styles.btnRow}>
                <Pressable onPress={() => updateTaskStatus(t.id, 'DECLINED')} style={styles.declineBtn}>
                  <X size={15} color={COLORS.rose} />
                  <Text style={styles.declineTxt}>Decline</Text>
                </Pressable>
                <Pressable onPress={() => updateTaskStatus(t.id, 'APPROVED')} style={styles.approveBtn}>
                  <Check size={15} color="#FFFFFF" />
                  <Text style={styles.approveTxt}>Approve</Text>
                </Pressable>
              </View>
            )}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  scroll: { padding: 16, gap: 12 },
  summaryStrip: {
    backgroundColor: COLORS.obsidianCard,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  summaryNum: { fontFamily: FONTS.mono, fontSize: 28, fontWeight: '800', color: '#FFFFFF', textAlign: 'center' },
  summaryLabel: { fontFamily: FONTS.mono, fontSize: 9.5, color: COLORS.textDarkDim, marginTop: 2, letterSpacing: 0.7 },
  summarySep: { width: 1, height: 34, backgroundColor: 'rgba(255,255,255,0.14)' },
  card: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    padding: 14,
    gap: 6,
  },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  code: { fontFamily: FONTS.mono, fontSize: 10.5, fontWeight: '700', color: COLORS.indigo },
  title: { fontSize: 15, fontWeight: '700', color: COLORS.ink },
  meta: { fontSize: 12, color: COLORS.muted },
  btnRow: { flexDirection: 'row', gap: 10, marginTop: 8 },
  declineBtn: {
    flex: 1,
    height: 38,
    borderRadius: 10,
    backgroundColor: COLORS.roseSoft,
    borderWidth: 1,
    borderColor: COLORS.roseBorder,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  declineTxt: { fontSize: 12.5, fontWeight: '700', color: COLORS.rose },
  approveBtn: {
    flex: 1,
    height: 38,
    borderRadius: 10,
    backgroundColor: COLORS.emeraldBtn,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  approveTxt: { fontSize: 12.5, fontWeight: '700', color: '#FFFFFF' },
});
