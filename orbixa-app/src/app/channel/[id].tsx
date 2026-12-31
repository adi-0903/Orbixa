import React, { useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import ArrowUp from 'lucide-react-native/icons/arrow-up';
import BarChart2 from 'lucide-react-native/icons/chart-no-axes-column';
import Info from 'lucide-react-native/icons/info';
import Megaphone from 'lucide-react-native/icons/megaphone';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlueprintHeader, StatusPill } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS } from '@/constants/orbixa-theme';

export default function ChannelChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { channels, sendChannelMessage, votePoll, user } = useOrbixa();
  const [draft, setDraft] = useState('');

  const channel = channels.find((c) => c.id === id) || channels[0];
  if (!channel) return null;
  const isReadOnly = channel.type === 'BROADCAST' && user?.role !== 'DEPT_MGR';

  const handleSend = () => {
    if (!draft.trim()) return;
    sendChannelMessage(channel.id, draft, channel.type === 'BROADCAST' ? 'broadcast' : 'text');
    setDraft('');
  };

  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar style="dark" />
      <BlueprintHeader
        eyebrow={channel.type === 'BROADCAST' ? 'Announcements' : channel.dept}
        title={channel.name}
        subtitle={`${channel.members} members · Tap ⓘ to see everyone`}
        onBack={() => router.back()}
        right={
          <View style={{ flexDirection: 'row', gap: 6 }}>
            <Pressable
              onPress={() => router.push(`/create-poll?channelId=${channel.id}`)}
              style={styles.iconBtn}
              accessibilityLabel="Create poll"
            >
              <BarChart2 size={16} color={COLORS.ink} />
            </Pressable>
            <Pressable
              onPress={() => router.push(`/channel-info/${channel.id}`)}
              style={styles.iconBtn}
              accessibilityLabel="Group info and members"
            >
              <Info size={16} color={COLORS.ink} />
            </Pressable>
          </View>
        }
      />

      <ScrollView contentContainerStyle={styles.stream} showsVerticalScrollIndicator={false}>
        {channel.messages.map((m) => {
          if (m.type === 'broadcast') {
            return (
              <View key={m.id} style={styles.bcastCard}>
                <View style={styles.bcastTop}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    <Megaphone size={14} color={COLORS.emeraldLight} />
                    <Text style={styles.bcastTag}>Announcement</Text>
                  </View>
                  <Text style={styles.bcastTime}>{m.time === 'YEST' ? 'Yesterday' : m.time}</Text>
                </View>
                <Text style={styles.bcastBody}>{m.text}</Text>
                <Text style={styles.bcastAuthor}>Posted by {m.senderName}</Text>
              </View>
            );
          }

          if (m.type === 'poll' && m.pollOptions) {
            const total = m.pollOptions.reduce((s, o) => s + o.votes, 0) || 1;
            return (
              <View key={m.id} style={styles.pollCard}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <StatusPill label="Poll" tone="indigo" />
                  <Text style={styles.meta}>{total} votes</Text>
                </View>
                <Text style={styles.pollQ}>{m.pollQuestion}</Text>
                <View style={{ gap: 7, marginTop: 6 }}>
                  {m.pollOptions.map((o) => {
                    const pct = Math.round((o.votes / total) * 100);
                    const picked = m.votedOptionId === o.id;
                    return (
                      <Pressable
                        key={o.id}
                        onPress={() => votePoll(channel.id, m.id, o.id)}
                        style={[styles.pollOpt, picked && styles.pollOptPicked]}
                      >
                        <View
                          style={[
                            styles.pollFill,
                            { width: `${pct}%`, backgroundColor: picked ? COLORS.indigoSoft : COLORS.surfaceSub },
                          ]}
                        />
                        <Text style={[styles.pollOptTxt, picked && { color: COLORS.indigo, fontWeight: '700' }]}>
                          {o.label}
                        </Text>
                        <Text style={styles.pollPct}>{pct}%</Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            );
          }

          return (
            <View key={m.id} style={[styles.msgCard, m.isMe && styles.msgCardMe]}>
              <View style={styles.msgHead}>
                <Text style={[styles.sender, m.isMe && { color: COLORS.indigoLight }]}>{m.senderName}</Text>
                <Text style={[styles.meta, m.isMe && { color: COLORS.emeraldLight }]}>
                  {m.time === 'YEST' ? 'Yesterday' : m.time}
                </Text>
              </View>
              <Text style={[styles.body, m.isMe && { color: '#FFFFFF' }]}>{m.text}</Text>
            </View>
          );
        })}
      </ScrollView>

      {isReadOnly ? (
        <View style={[styles.readOnlyBar, { paddingBottom: Math.max(insets.bottom, 12) + 8 }]}>
          <Text style={styles.readOnlyTxt}>Read-only group · Managers &amp; Admins post updates here</Text>
        </View>
      ) : (
        <View style={[styles.composerWrap, { paddingBottom: Math.max(insets.bottom, 12) + 6 }]}>
          <View style={styles.composer}>
            <TextInput
              value={draft}
              onChangeText={setDraft}
              placeholder={channel.type === 'BROADCAST' ? 'Post announcement…' : `Message ${channel.name}…`}
              placeholderTextColor={COLORS.textDarkMuted}
              onSubmitEditing={handleSend}
              style={styles.composerInput}
            />
            <Pressable onPress={handleSend} style={styles.sendBtn}>
              <ArrowUp size={16} color="#FFFFFF" strokeWidth={2.5} />
            </Pressable>
          </View>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stream: { padding: 16, gap: 12 },
  bcastCard: { backgroundColor: COLORS.obsidianCard, borderRadius: 16, padding: 16, gap: 8 },
  bcastTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  bcastTag: { fontSize: 12, fontWeight: '700', color: COLORS.emeraldLight },
  bcastTime: { fontSize: 11, color: COLORS.textDarkDim },
  bcastBody: { fontSize: 14, color: '#FFFFFF', lineHeight: 20 },
  bcastAuthor: { fontSize: 11.5, color: COLORS.indigoLight, fontWeight: '600' },
  pollCard: { backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border, borderRadius: 16, padding: 14, gap: 6 },
  pollQ: { fontSize: 14.5, fontWeight: '700', color: COLORS.ink },
  pollOpt: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 11,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  pollOptPicked: { borderColor: COLORS.indigo },
  pollFill: { position: 'absolute', left: 0, top: 0, bottom: 0 },
  pollOptTxt: { fontSize: 13, color: COLORS.ink, fontWeight: '500', zIndex: 1 },
  pollPct: { fontSize: 11.5, fontWeight: '700', color: COLORS.ink2, zIndex: 1 },
  msgCard: { backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, padding: 13 },
  msgCardMe: { backgroundColor: COLORS.obsidianCard, borderColor: COLORS.obsidianCard },
  msgHead: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  sender: { fontSize: 11, fontWeight: '700', color: COLORS.muted },
  meta: { fontSize: 11, color: COLORS.muted },
  body: { fontSize: 14, lineHeight: 20, color: COLORS.ink },
  readOnlyBar: { borderTopWidth: 1, borderTopColor: COLORS.border, backgroundColor: COLORS.surface, paddingHorizontal: 16, paddingTop: 12 },
  readOnlyTxt: { fontSize: 12, color: COLORS.muted, textAlign: 'center', fontWeight: '600' },
  composerWrap: { paddingHorizontal: 14, paddingTop: 6 },
  composer: { height: 50, borderRadius: 99, backgroundColor: COLORS.obsidianCard, paddingLeft: 16, paddingRight: 7, flexDirection: 'row', alignItems: 'center', gap: 10 },
  composerInput: { flex: 1, fontSize: 14, color: '#FFFFFF' },
  sendBtn: { width: 36, height: 36, borderRadius: 99, backgroundColor: COLORS.indigo, alignItems: 'center', justifyContent: 'center' },
});
