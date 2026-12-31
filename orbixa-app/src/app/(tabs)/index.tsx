import React from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import Check from 'lucide-react-native/icons/check';
import CheckCheck from 'lucide-react-native/icons/check-check';
import Lock from 'lucide-react-native/icons/lock';
import Search from 'lucide-react-native/icons/search';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AvatarTile, BlueprintHeader, StatusPill } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS } from '@/constants/orbixa-theme';

export default function ChatsListScreen() {
  const { workspace, conversations, people } = useOrbixa();
  const unreadTotal = conversations.reduce((s, c) => s + c.unread, 0);
  const pinned = people.slice(0, 4);

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <BlueprintHeader
        eyebrow={workspace.name || 'Orbixa'}
        title="Chats"
        right={
          <StatusPill
            label={unreadTotal > 0 ? `${unreadTotal} unread` : '0 unread'}
            tone={unreadTotal > 0 ? 'indigo' : 'emerald'}
          />
        }
      />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Simple Search Bar */}
        <Pressable onPress={() => router.push('/search')} style={styles.searchPill}>
          <Search size={15} color={COLORS.muted} />
          <Text style={styles.searchPlaceholder}>Search messages, people, or groups…</Text>
        </Pressable>

        {/* Pinned People Card */}
        <View style={styles.pinnedCard}>
          <View style={styles.pinnedHead}>
            <Text style={styles.pinnedTitle}>Pinned People</Text>
            <View style={styles.encryptedRow}>
              <Lock size={11} color={COLORS.emeraldLight} />
              <Text style={styles.encryptedText}>Private &amp; encrypted</Text>
            </View>
          </View>
          {pinned.length === 0 ? (
            <Text style={{ fontSize: 12.5, color: COLORS.textDarkDim, paddingVertical: 8 }}>
              No pinned people yet.
            </Text>
          ) : (
            <View style={styles.pinnedGrid}>
              {pinned.map((p) => {
                const conv = conversations.find((c) => c.peerId === p.id);
                return (
                  <Pressable
                    key={p.id}
                    onPress={() => {
                      if (conv) router.push(`/chat/${conv.id}`);
                    }}
                    style={styles.pinnedItem}
                  >
                    <AvatarTile
                      initials={p.initials}
                      size={44}
                      bg={p.avatarBg}
                      online={p.online}
                      radius={14}
                    />
                    <Text style={styles.pinnedName} numberOfLines={1}>
                      {p.firstName}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          )}
        </View>

        {/* Recent Conversations */}
        <Text style={styles.sectionLabel}>Recent Messages</Text>
        <View style={styles.listCard}>
          {conversations.length === 0 && (
            <View style={{ padding: 28, alignItems: 'center' }}>
              <Text style={{ fontSize: 13.5, color: COLORS.muted }}>No conversations yet.</Text>
            </View>
          )}
          {conversations.map((c, idx) => (
            <Pressable
              key={c.id}
              onPress={() => router.push(`/chat/${c.id}`)}
              style={({ pressed }) => [
                styles.chatRow,
                idx > 0 && styles.rowSep,
                pressed && { backgroundColor: COLORS.canvas },
              ]}
            >
              <AvatarTile
                initials={c.initials}
                size={44}
                bg={c.avatarBg}
                fg={c.avatarFg}
                borderColor={c.avatarBorder}
                online={c.online}
                radius={14}
              />

              <View style={{ flex: 1 }}>
                <View style={styles.rowTop}>
                  <Text style={[styles.peerName, c.unread > 0 && { fontWeight: '800' }]} numberOfLines={1}>
                    {c.peerName}
                  </Text>
                  <Text style={[styles.timeTxt, c.unread > 0 && { color: COLORS.indigo, fontWeight: '700' }]}>
                    {c.time === 'YEST' ? 'Yesterday' : c.time === 'MON' ? 'Monday' : c.time}
                  </Text>
                </View>

                <View style={styles.rowBottom}>
                  <Text
                    style={[
                      styles.previewTxt,
                      c.unread > 0 && { color: COLORS.ink, fontWeight: '600' },
                    ]}
                    numberOfLines={1}
                  >
                    {c.preview}
                  </Text>

                  {c.unread > 0 ? (
                    <View style={styles.unreadBadge}>
                      <Text style={styles.unreadBadgeTxt}>{c.unread}</Text>
                    </View>
                  ) : c.readState === 'READ' ? (
                    <CheckCheck size={15} color={COLORS.emerald} strokeWidth={2.2} />
                  ) : (
                    <Check size={15} color={COLORS.muted} strokeWidth={2.1} />
                  )}
                </View>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  scroll: { padding: 16, paddingBottom: 112, gap: 13 },
  searchPill: {
    height: 44,
    borderRadius: 13,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  searchPlaceholder: { fontSize: 13.5, color: COLORS.muted },
  pinnedCard: {
    backgroundColor: COLORS.obsidianCard,
    borderRadius: 18,
    padding: 15,
    gap: 13,
  },
  pinnedHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  pinnedTitle: { fontSize: 13, fontWeight: '700', color: '#FFFFFF' },
  encryptedRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  encryptedText: { fontSize: 11, fontWeight: '600', color: COLORS.emeraldLight },
  pinnedGrid: { flexDirection: 'row', justifyContent: 'space-around' },
  pinnedItem: { alignItems: 'center', gap: 6, width: '23%' },
  pinnedName: { fontSize: 12, fontWeight: '600', color: COLORS.textDark },
  sectionLabel: { fontSize: 13, fontWeight: '800', color: COLORS.ink, paddingHorizontal: 2, marginTop: 2 },
  listCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    overflow: 'hidden',
  },
  chatRow: {
    paddingHorizontal: 14,
    paddingVertical: 12.5,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rowSep: { borderTopWidth: 1, borderTopColor: COLORS.borderSoft },
  rowTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  peerName: { fontSize: 14.5, fontWeight: '700', color: COLORS.ink, flex: 1 },
  timeTxt: { fontSize: 11.5, color: COLORS.muted },
  rowBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 3, gap: 8 },
  previewTxt: { fontSize: 13, color: COLORS.muted, flex: 1 },
  unreadBadge: {
    minWidth: 22,
    height: 22,
    borderRadius: 99,
    paddingHorizontal: 6,
    backgroundColor: COLORS.indigo,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadBadgeTxt: { color: '#FFFFFF', fontSize: 11, fontWeight: '800' },
});
