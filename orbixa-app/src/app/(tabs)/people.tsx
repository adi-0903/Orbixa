import React, { useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import LayoutGrid from 'lucide-react-native/icons/layout-grid';
import MessageSquare from 'lucide-react-native/icons/message-square';
import Search from 'lucide-react-native/icons/search';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { AvatarTile, BlueprintHeader, StatusPill } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

export default function PeopleDirectoryScreen() {
  const { people, conversations, user } = useOrbixa();
  const [query, setQuery] = useState('');
  const [dept, setDept] = useState('ALL');
  const isMgr = user?.role === 'DEPT_MGR';

  const depts = ['ALL', ...Array.from(new Set(people.map((p) => p.dept).filter(Boolean)))];
  const filtered = people.filter((p) => {
    if (dept !== 'ALL' && p.dept !== dept) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q) ||
      p.jobTitle.toLowerCase().includes(q) ||
      p.dept.toLowerCase().includes(q)
    );
  });

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <BlueprintHeader
        eyebrow="Company Directory"
        title="Team"
        right={<StatusPill label={`${people.length} people`} tone="emerald" />}
      />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.searchWrap}>
          <Search size={15} color={COLORS.muted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search by name, role, or ID…"
            placeholderTextColor={COLORS.mist}
            style={styles.searchInput}
          />
        </View>

        {/* Show Department Management card ONLY for Managers */}
        {isMgr && (
          <Pressable onPress={() => router.push('/dept/overview')} style={styles.mgrCard}>
            <View style={styles.mgrIcon}>
              <LayoutGrid size={20} color={COLORS.emeraldLight} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.mgrTitle}>Manage My Department</Text>
              <Text style={styles.mgrSub}>Sub-teams, pending invites &amp; announcements</Text>
            </View>
            <ChevronRight size={18} color={COLORS.textDarkMuted} />
          </Pressable>
        )}

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
          {depts.map((d) => {
            const on = dept === d;
            return (
              <Pressable key={d} onPress={() => setDept(d)} style={[styles.chip, on && styles.chipOn]}>
                <Text style={[styles.chipTxt, on && styles.chipTxtOn]}>{d === 'ALL' ? 'Everyone' : d}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={styles.listCard}>
          {filtered.length === 0 && (
            <View style={{ padding: 28, alignItems: 'center' }}>
              <Text style={{ fontSize: 13.5, color: COLORS.muted }}>No team members yet.</Text>
            </View>
          )}
          {filtered.map((p, idx) => {
            const conv = conversations.find((c) => c.peerId === p.id);
            return (
              <Pressable
                key={p.id}
                onPress={() => {
                  if (conv) router.push(`/chat/${conv.id}`);
                }}
                style={({ pressed }) => [
                  styles.row,
                  idx > 0 && styles.rowSep,
                  pressed && { backgroundColor: COLORS.canvas },
                ]}
              >
                <AvatarTile initials={p.initials} size={42} bg={p.avatarBg} online={p.online} radius={13} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{p.name}</Text>
                  <Text style={styles.roleTxt}>
                    {p.jobTitle} · {p.dept} / {p.subTeam}
                  </Text>
                  <Text style={styles.idTxt}>ID: {p.id}</Text>
                </View>
                <View style={styles.chatBtn}>
                  <MessageSquare size={15} color={COLORS.indigo} />
                </View>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  scroll: { padding: 16, paddingBottom: 112, gap: 12 },
  searchWrap: {
    height: 44,
    borderRadius: 13,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: 13.5, color: COLORS.ink },
  mgrCard: {
    backgroundColor: COLORS.obsidianCard,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  mgrIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: 'rgba(59,72,232,0.24)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mgrTitle: { fontSize: 14.5, fontWeight: '700', color: '#FFFFFF' },
  mgrSub: { fontSize: 12, color: COLORS.textDarkDim, marginTop: 2 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 99,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipOn: { backgroundColor: COLORS.obsidianCard, borderColor: COLORS.obsidianCard },
  chipTxt: { fontSize: 12.5, fontWeight: '600', color: COLORS.ink2 },
  chipTxtOn: { color: '#FFFFFF' },
  listCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    overflow: 'hidden',
  },
  row: { paddingHorizontal: 14, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', gap: 12 },
  rowSep: { borderTopWidth: 1, borderTopColor: COLORS.borderSoft },
  name: { fontSize: 14.5, fontWeight: '700', color: COLORS.ink },
  roleTxt: { fontSize: 12, color: COLORS.muted, marginTop: 2 },
  idTxt: { fontFamily: FONTS.mono, fontSize: 10.5, fontWeight: '700', color: COLORS.ink2, marginTop: 3 },
  chatBtn: { width: 34, height: 34, borderRadius: 10, backgroundColor: COLORS.indigoSoft, alignItems: 'center', justifyContent: 'center' },
});
