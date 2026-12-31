import React, { useMemo, useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import BellOff from 'lucide-react-native/icons/bell-off';
import LogOut from 'lucide-react-native/icons/log-out';
import MessageSquare from 'lucide-react-native/icons/message-square';
import Search from 'lucide-react-native/icons/search';
import ShieldCheck from 'lucide-react-native/icons/shield-check';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { AvatarTile, BlueprintHeader, StatusPill } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

export default function ChannelInfoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { channels, people, user, conversations, showToast } = useOrbixa();
  const [query, setQuery] = useState('');
  const [muted, setMuted] = useState(false);

  const ch = channels.find((c) => c.id === id) || channels[0];

  const groupMembers = useMemo(() => {
    if (!ch) return [];
    const base =
      ch.dept === 'Everyone' || ch.dept === 'Leadership'
        ? people
        : people.filter((p) => p.dept === ch.dept);
    const list = base.length > 0 ? base : people.slice(0, 4);
    const withMe = user && !list.some((p) => p.id === user.id) ? [user, ...list] : list;
    const q = query.trim().toLowerCase();
    if (!q) return withMe;
    return withMe.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.id.toLowerCase().includes(q) ||
        m.jobTitle.toLowerCase().includes(q)
    );
  }, [ch, people, user, query]);

  if (!ch) return null;

  const groupTypeLabel =
    ch.type === 'BROADCAST' ? 'Announcements' : ch.type === 'PRIVATE' ? 'Private Group' : 'Team Group';

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <BlueprintHeader
        eyebrow={groupTypeLabel}
        title={ch.name}
        subtitle={`${groupMembers.length} members · ${ch.dept}`}
        onBack={() => router.back()}
        right={<StatusPill label="Encrypted" tone="emerald" />}
      />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Group Summary Card */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <View>
              <Text style={styles.label}>Department</Text>
              <Text style={styles.val}>{ch.dept}</Text>
            </View>
            <View>
              <Text style={styles.label}>Group Type</Text>
              <Text style={styles.val}>{groupTypeLabel}</Text>
            </View>
            <View>
              <Text style={styles.label}>Active</Text>
              <Text style={[styles.val, { color: COLORS.emerald }]}>
                {groupMembers.filter((m) => m.online).length} online
              </Text>
            </View>
          </View>
        </View>

        {/* Quick Group Actions */}
        <View style={styles.quickRow}>
          <Pressable
            onPress={() => {
              setMuted((v) => !v);
              showToast(`${muted ? 'Unmuted' : 'Muted'} ${ch.name}.`);
            }}
            style={[styles.quickBtn, muted && styles.quickBtnOn]}
          >
            <BellOff size={16} color={muted ? COLORS.indigo : COLORS.ink} />
            <Text style={[styles.quickTxt, muted && { color: COLORS.indigo }]}>
              {muted ? 'Muted' : 'Mute'}
            </Text>
          </Pressable>
          <Pressable
            onPress={() => router.push('/settings/safety-number')}
            style={styles.quickBtn}
          >
            <ShieldCheck size={16} color={COLORS.emerald} />
            <Text style={styles.quickTxt}>Verify Security</Text>
          </Pressable>
        </View>

        {/* Members List with Full Names & Employee IDs */}
        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>Members ({groupMembers.length})</Text>
          <Text style={styles.sectionHint}>Tap a person to chat</Text>
        </View>

        <View style={styles.searchWrap}>
          <Search size={15} color={COLORS.muted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search by name or employee ID…"
            placeholderTextColor={COLORS.mist}
            style={styles.searchInput}
          />
        </View>

        <View style={styles.membersCard}>
          {groupMembers.map((m, idx) => {
            const isMe = user?.id === m.id;
            const conv = conversations.find((c) => c.peerId === m.id);
            const roleLabel =
              idx === 0 && !isMe
                ? 'Group Lead'
                : m.role === 'DEPT_MGR'
                ? 'Manager'
                : 'Employee';

            return (
              <Pressable
                key={m.id}
                disabled={isMe}
                onPress={() => router.push(`/chat/${conv?.id || 'dm-lukas'}`)}
                style={({ pressed }) => [
                  styles.memberRow,
                  idx > 0 && styles.sep,
                  pressed && !isMe && { backgroundColor: COLORS.canvas },
                ]}
              >
                <AvatarTile initials={m.initials} size={42} bg={m.avatarBg} online={m.online} />

                <View style={{ flex: 1 }}>
                  <View style={styles.nameRow}>
                    <Text style={styles.memberName} numberOfLines={1}>
                      {m.name}{isMe ? ' (You)' : ''}
                    </Text>
                    <StatusPill
                      label={roleLabel}
                      tone={roleLabel === 'Group Lead' ? 'indigo' : roleLabel === 'Manager' ? 'emerald' : 'slate'}
                    />
                  </View>

                  <Text style={styles.memberSub} numberOfLines={1}>
                    {m.jobTitle} · {m.dept} / {m.subTeam}
                  </Text>

                  <View style={styles.idRow}>
                    <View style={styles.idChip}>
                      <Text style={styles.idText}>ID: {m.id}</Text>
                    </View>
                    <Text style={styles.statusText}>
                      {m.online ? 'Online' : 'Offline'}
                    </Text>
                  </View>
                </View>

                {!isMe && (
                  <View style={styles.chatIcon}>
                    <MessageSquare size={15} color={COLORS.indigo} />
                  </View>
                )}
              </Pressable>
            );
          })}

          {groupMembers.length === 0 && (
            <View style={{ padding: 24, alignItems: 'center' }}>
              <Text style={{ fontSize: 13, color: COLORS.muted }}>
                No member matched “{query}”.
              </Text>
            </View>
          )}
        </View>

        <Pressable
          onPress={() => {
            showToast(`Left ${ch.name} (preview).`);
            router.back();
          }}
          style={styles.leaveBtn}
        >
          <LogOut size={15} color={COLORS.rose} />
          <Text style={styles.leaveTxt}>Leave Group</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  scroll: { padding: 16, gap: 12, paddingBottom: 32 },
  summaryCard: {
    backgroundColor: COLORS.obsidianCard,
    borderRadius: 16,
    padding: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  label: { fontSize: 11, fontWeight: '600', color: COLORS.textDarkDim },
  val: { fontSize: 14, fontWeight: '700', color: '#FFFFFF', marginTop: 3 },
  quickRow: { flexDirection: 'row', gap: 10 },
  quickBtn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  quickBtnOn: { backgroundColor: COLORS.indigoSoft, borderColor: 'rgba(59,72,232,0.3)' },
  quickTxt: { fontSize: 13, fontWeight: '700', color: COLORS.ink },
  sectionHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
    paddingHorizontal: 2,
  },
  sectionTitle: { fontSize: 14.5, fontWeight: '800', color: COLORS.ink },
  sectionHint: { fontSize: 11.5, color: COLORS.muted },
  searchWrap: {
    height: 42,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: 13.5, color: COLORS.ink },
  membersCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    overflow: 'hidden',
  },
  memberRow: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  sep: { borderTopWidth: 1, borderTopColor: COLORS.borderSoft },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 7, flexWrap: 'wrap' },
  memberName: { fontSize: 14, fontWeight: '700', color: COLORS.ink },
  memberSub: { fontSize: 11.5, color: COLORS.muted, marginTop: 2 },
  idRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 5 },
  idChip: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
    backgroundColor: COLORS.surfaceSub,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  idText: { fontFamily: FONTS.mono, fontSize: 10.5, fontWeight: '700', color: COLORS.ink2 },
  statusText: { fontSize: 11, fontWeight: '600', color: COLORS.muted },
  chatIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: COLORS.indigoSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  leaveBtn: {
    marginTop: 6,
    height: 46,
    borderRadius: 13,
    backgroundColor: COLORS.roseSoft,
    borderWidth: 1,
    borderColor: COLORS.roseBorder,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  leaveTxt: { fontSize: 13.5, fontWeight: '700', color: COLORS.rose },
});
