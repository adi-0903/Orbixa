import React, { useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import ArrowUpRight from 'lucide-react-native/icons/arrow-up-right';
import AtSign from 'lucide-react-native/icons/at-sign';
import CheckCheck from 'lucide-react-native/icons/check-check';
import ClipboardCheck from 'lucide-react-native/icons/clipboard-check';
import Megaphone from 'lucide-react-native/icons/megaphone';
import MessageSquare from 'lucide-react-native/icons/message-square';
import ShieldCheck from 'lucide-react-native/icons/shield-check';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BlueprintHeader, StatusPill } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS } from '@/constants/orbixa-theme';

export default function ActivityFeedScreen() {
  const { activity, tasks, markActivityRead, markAllActivityRead } = useOrbixa();
  const [filter, setFilter] = useState<'ALL' | 'UNREAD'>('ALL');
  const pendingTasks = tasks.filter((t) => t.status === 'PENDING').length;

  const list = filter === 'ALL' ? activity : activity.filter((a) => a.unread);

  const iconFor = (kind: string) => {
    if (kind === 'MENTION') return AtSign;
    if (kind === 'APPROVAL') return ClipboardCheck;
    if (kind === 'SECURITY') return ShieldCheck;
    if (kind === 'BROADCAST') return Megaphone;
    return MessageSquare;
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <BlueprintHeader
        eyebrow="Mentions & Alerts"
        title="Activity"
        right={
          <Pressable onPress={markAllActivityRead} style={styles.markBtn}>
            <CheckCheck size={14} color={COLORS.indigo} />
            <Text style={styles.markTxt}>Mark read</Text>
          </Pressable>
        }
      />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Pressable onPress={() => router.push('/tasks')} style={styles.tasksBanner}>
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
              <Text style={styles.tasksEyebrow}>Tasks &amp; Approvals</Text>
              <StatusPill label={`${pendingTasks} pending`} tone="amber" />
            </View>
            <Text style={styles.tasksTitle}>Items waiting for your review</Text>
            <Text style={styles.tasksSub}>Tap to approve or decline requests.</Text>
          </View>
          <View style={styles.tasksArrow}>
            <ArrowUpRight size={17} color="#FFFFFF" />
          </View>
        </Pressable>

        <View style={styles.filterRow}>
          <Pressable onPress={() => setFilter('ALL')} style={[styles.pill, filter === 'ALL' && styles.pillOn]}>
            <Text style={[styles.pillTxt, filter === 'ALL' && styles.pillTxtOn]}>All ({activity.length})</Text>
          </Pressable>
          <Pressable onPress={() => setFilter('UNREAD')} style={[styles.pill, filter === 'UNREAD' && styles.pillOn]}>
            <Text style={[styles.pillTxt, filter === 'UNREAD' && styles.pillTxtOn]}>
              Unread ({activity.filter((a) => a.unread).length})
            </Text>
          </Pressable>
        </View>

        <View style={styles.listCard}>
          {list.map((item, idx) => {
            const Icon = iconFor(item.kind);
            return (
              <Pressable
                key={item.id}
                onPress={() => {
                  markActivityRead(item.id);
                  router.push(item.targetRoute as never);
                }}
                style={({ pressed }) => [
                  styles.row,
                  idx > 0 && styles.rowSep,
                  pressed && { backgroundColor: COLORS.canvas },
                ]}
              >
                <View style={[styles.iconBox, item.unread && { backgroundColor: COLORS.indigoSoft, borderColor: 'rgba(59,72,232,0.28)' }]}>
                  <Icon size={16} color={item.unread ? COLORS.indigo : COLORS.muted} />
                </View>
                <View style={{ flex: 1 }}>
                  <View style={styles.topRow}>
                    <Text style={[styles.title, item.unread && { fontWeight: '700' }]} numberOfLines={1}>
                      {item.title}
                    </Text>
                    <Text style={styles.time}>{item.time === 'YEST' ? 'Yesterday' : item.time}</Text>
                  </View>
                  <Text style={styles.sub} numberOfLines={2}>
                    {item.subtitle}
                  </Text>
                </View>
                {item.unread && <View style={styles.unreadDot} />}
              </Pressable>
            );
          })}
          {list.length === 0 && (
            <View style={{ padding: 28, alignItems: 'center' }}>
              <Text style={{ fontSize: 13.5, color: COLORS.muted }}>You&apos;re all caught up.</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  markBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 99,
    backgroundColor: COLORS.indigoSoft,
  },
  markTxt: { fontSize: 12, fontWeight: '700', color: COLORS.indigo },
  scroll: { padding: 16, paddingBottom: 112, gap: 13 },
  tasksBanner: {
    backgroundColor: COLORS.obsidianCard,
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  tasksEyebrow: { fontSize: 11.5, fontWeight: '700', color: COLORS.indigoLight },
  tasksTitle: { fontSize: 16, fontWeight: '700', color: '#FFFFFF', marginTop: 6 },
  tasksSub: { fontSize: 12, color: COLORS.textDarkDim, marginTop: 2 },
  tasksArrow: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: COLORS.indigo,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterRow: { flexDirection: 'row', gap: 8 },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 99,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  pillOn: { backgroundColor: COLORS.obsidianCard, borderColor: COLORS.obsidianCard },
  pillTxt: { fontSize: 12.5, fontWeight: '600', color: COLORS.ink2 },
  pillTxtOn: { color: '#FFFFFF' },
  listCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    overflow: 'hidden',
  },
  row: { padding: 13, flexDirection: 'row', alignItems: 'center', gap: 11 },
  rowSep: { borderTopWidth: 1, borderTopColor: COLORS.borderSoft },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: COLORS.surfaceSub,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  title: { fontSize: 13.5, fontWeight: '600', color: COLORS.ink, flex: 1 },
  time: { fontSize: 11, color: COLORS.muted },
  sub: { fontSize: 12, color: COLORS.muted, marginTop: 2, lineHeight: 17 },
  unreadDot: { width: 8, height: 8, borderRadius: 99, backgroundColor: COLORS.indigo },
});
