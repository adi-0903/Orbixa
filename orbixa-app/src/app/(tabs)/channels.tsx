import React, { useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import Megaphone from 'lucide-react-native/icons/megaphone';
import Plus from 'lucide-react-native/icons/plus';
import Users from 'lucide-react-native/icons/users';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BlueprintHeader, StatusPill } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS } from '@/constants/orbixa-theme';

export default function ChannelsListScreen() {
  const { channels } = useOrbixa();
  const [filter, setFilter] = useState<'ALL' | 'PRIVATE' | 'BROADCAST'>('ALL');

  const featured = channels.find((c) => c.featured);
  const rows = channels.filter((c) => {
    if (c.featured && filter === 'ALL') return false;
    if (filter === 'ALL') return true;
    return c.type === filter;
  });

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <BlueprintHeader
        eyebrow="Company & Team"
        title="Groups"
        right={
          <Pressable
            onPress={() => router.push('/create-channel')}
            style={styles.addBtn}
            accessibilityLabel="Create new group"
          >
            <Plus size={18} color="#FFFFFF" strokeWidth={2.4} />
          </Pressable>
        }
      />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Easy Plain-English Filter Bar */}
        <View style={styles.segRail}>
          {[
            { k: 'ALL' as const, label: 'All Groups' },
            { k: 'PRIVATE' as const, label: 'Private' },
            { k: 'BROADCAST' as const, label: 'Updates' },
          ].map((opt) => {
            const on = filter === opt.k;
            return (
              <Pressable
                key={opt.k}
                onPress={() => setFilter(opt.k)}
                style={[styles.segBtn, on && styles.segBtnOn]}
              >
                <Text style={[styles.segTxt, on && styles.segTxtOn]}>{opt.label}</Text>
              </Pressable>
            );
          })}
        </View>

        {/* Pinned Company Announcements Card */}
        {featured && filter === 'ALL' && (
          <Pressable onPress={() => router.push(`/channel/${featured.id}`)} style={styles.featuredCard}>
            <View style={styles.featuredTop}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Megaphone size={14} color={COLORS.emeraldLight} />
                <Text style={styles.featuredTag}>Company Announcements</Text>
              </View>
              <StatusPill label="Read-only" tone="darkEmerald" />
            </View>
            <Text style={styles.featuredName}>{featured.name}</Text>
            <Text style={styles.featuredSub}>
              {featured.dispatchTitle} · Posted by {featured.dispatchAuthor}
            </Text>
          </Pressable>
        )}

        {/* Group Rows */}
        <View style={styles.table}>
          {rows.length === 0 && !featured && (
            <View style={{ padding: 28, alignItems: 'center' }}>
              <Text style={{ fontSize: 13.5, color: COLORS.muted }}>No groups yet.</Text>
            </View>
          )}
          {rows.map((ch, idx) => (
            <Pressable
              key={ch.id}
              onPress={() => router.push(`/channel/${ch.id}`)}
              style={({ pressed }) => [
                styles.row,
                idx > 0 && styles.rowSep,
                pressed && { backgroundColor: COLORS.canvas },
              ]}
            >
              <View style={[styles.groupIcon, ch.type === 'BROADCAST' && { backgroundColor: COLORS.emeraldSoft }]}>
                {ch.type === 'BROADCAST' ? (
                  <Megaphone size={17} color={COLORS.emerald} />
                ) : (
                  <Users size={17} color={COLORS.indigo} />
                )}
              </View>

              <View style={{ flex: 1 }}>
                <View style={styles.nameRow}>
                  <Text style={[styles.chName, ch.unread && { fontWeight: '800' }]} numberOfLines={1}>
                    {ch.name}
                  </Text>
                  {ch.unread && <View style={styles.unreadDot} />}
                </View>
                <Text style={styles.chMeta}>
                  {ch.members} members · {ch.dept} · {ch.lastTime === 'YEST' ? 'Yesterday' : ch.lastTime === 'MON' ? 'Monday' : ch.lastTime}
                </Text>
              </View>

              <ChevronRight size={17} color={COLORS.mist} />
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  addBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.obsidianCard,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: { padding: 16, paddingBottom: 112, gap: 13 },
  segRail: {
    flexDirection: 'row',
    backgroundColor: COLORS.surfacePill,
    borderRadius: 12,
    padding: 4,
    gap: 4,
  },
  segBtn: { flex: 1, height: 34, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  segBtnOn: { backgroundColor: COLORS.obsidianCard },
  segTxt: { fontSize: 12.5, fontWeight: '600', color: COLORS.ink2 },
  segTxtOn: { color: '#FFFFFF', fontWeight: '700' },
  featuredCard: {
    backgroundColor: COLORS.obsidianCard,
    borderRadius: 18,
    padding: 16,
    gap: 6,
  },
  featuredTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 },
  featuredTag: { fontSize: 12, fontWeight: '700', color: COLORS.emeraldLight },
  featuredName: { fontSize: 19, fontWeight: '800', color: '#FFFFFF', letterSpacing: -0.3 },
  featuredSub: { fontSize: 12.5, color: COLORS.textDarkMuted },
  table: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    overflow: 'hidden',
  },
  row: { paddingHorizontal: 14, paddingVertical: 13, flexDirection: 'row', alignItems: 'center', gap: 12 },
  rowSep: { borderTopWidth: 1, borderTopColor: COLORS.borderSoft },
  groupIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.indigoSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  chName: { fontSize: 14.5, fontWeight: '700', color: COLORS.ink },
  unreadDot: { width: 7, height: 7, borderRadius: 99, backgroundColor: COLORS.indigo },
  chMeta: { fontSize: 12, color: COLORS.muted, marginTop: 2 },
});
