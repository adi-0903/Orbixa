import React, { useRef, useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import ArrowUp from 'lucide-react-native/icons/arrow-up';
import Download from 'lucide-react-native/icons/download';
import Lock from 'lucide-react-native/icons/lock';
import Paperclip from 'lucide-react-native/icons/paperclip';
import Pause from 'lucide-react-native/icons/pause';
import Phone from 'lucide-react-native/icons/phone';
import Play from 'lucide-react-native/icons/play';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type ScrollViewInstance,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlueprintHeader, EqWaveform } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS } from '@/constants/orbixa-theme';

export default function DirectMessageChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { conversations, sendDirectMessage, showToast } = useOrbixa();
  const [draft, setDraft] = useState('');
  const [playingId, setPlayingId] = useState<string | null>(null);
  const scrollRef = useRef<ScrollViewInstance>(null);

  const conv = conversations.find((c) => c.id === id) || conversations[0];

  const handleSend = () => {
    if (!draft.trim() || !conv) return;
    sendDirectMessage(conv.id, draft);
    setDraft('');
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 80);
  };

  if (!conv) return null;

  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar style="dark" />
      <BlueprintHeader
        title={conv.peerName}
        subtitle={conv.online ? 'Online' : 'Offline'}
        onBack={() => router.back()}
        right={
          <Pressable onPress={() => router.push('/calling-stub')} style={styles.callBtn} accessibilityLabel="Calling coming soon">
            <Phone size={15} color={COLORS.ink2} />
            <Text style={styles.callTxt}>Soon</Text>
          </Pressable>
        }
      />

      <ScrollView ref={scrollRef} contentContainerStyle={styles.stream} showsVerticalScrollIndicator={false}>
        <View style={styles.encWrap}>
          <Pressable onPress={() => router.push('/settings/safety-number')} style={styles.encPill}>
            <Lock size={11} color={COLORS.emeraldDark} />
            <Text style={styles.encTxt}>
              End-to-end encrypted · {conv.verified ? 'Verified' : 'Tap to verify'}
            </Text>
          </Pressable>
        </View>

        {conv.messages.map((m) => (
          <View key={m.id} style={[styles.bubbleRow, m.isMe ? { alignItems: 'flex-end' } : { alignItems: 'flex-start' }]}>
            {m.type === 'file' ? (
              <Pressable onPress={() => router.push('/media-viewer')} style={styles.fileCard}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.fileName}>{m.fileName}</Text>
                  <Text style={styles.fileMeta}>4.2 MB · PDF Document</Text>
                </View>
                <View style={styles.fileIcon}>
                  <Download size={16} color={COLORS.indigo} />
                </View>
              </Pressable>
            ) : m.type === 'voice' ? (
              <View style={styles.voiceCard}>
                <Pressable
                  onPress={() => setPlayingId((p) => (p === m.id ? null : m.id))}
                  style={styles.playBtn}
                >
                  {playingId === m.id ? (
                    <Pause size={13} color="#FFFFFF" fill="#FFFFFF" />
                  ) : (
                    <Play size={13} color="#FFFFFF" fill="#FFFFFF" />
                  )}
                </Pressable>
                <View style={{ flex: 1 }}>
                  <EqWaveform played={playingId === m.id ? 11 : 8} />
                  <View style={styles.voiceMetaRow}>
                    <Text style={styles.voiceMeta}>
                      Voice note · {m.voicePlayed || '0:24'} / {m.voiceDuration || '0:42'}
                    </Text>
                    <Text style={styles.voiceSpeed}>1.5×</Text>
                  </View>
                </View>
              </View>
            ) : (
              <Pressable
                onLongPress={() => router.push('/message-info')}
                onPress={() => (m.replyCount ? router.push(`/thread/${m.id}`) : undefined)}
                style={[styles.bubble, m.isMe ? styles.bubbleMe : styles.bubblePeer]}
              >
                <Text style={[styles.msgText, m.isMe && { color: '#FFFFFF' }]}>{m.text}</Text>
                <View style={styles.msgFoot}>
                  <Text style={[styles.msgTime, m.isMe && { color: 'rgba(255,255,255,0.72)' }]}>
                    {m.time}{m.isMe ? ' · Read' : ''}
                  </Text>
                  {m.replyCount ? (
                    <Text style={[styles.replyLink, m.isMe && { color: COLORS.emeraldLight }]}>
                      {m.replyCount} replies →
                    </Text>
                  ) : null}
                </View>
              </Pressable>
            )}
          </View>
        ))}
      </ScrollView>

      <View style={[styles.composerWrap, { paddingBottom: Math.max(insets.bottom, 12) + 6 }]}>
        <View style={styles.composer}>
          <Pressable onPress={() => showToast('File attachment picker (preview mode).')} hitSlop={8}>
            <Paperclip size={18} color={COLORS.indigoLight} />
          </Pressable>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            placeholder="Write a message…"
            placeholderTextColor={COLORS.textDarkMuted}
            onSubmitEditing={handleSend}
            returnKeyType="send"
            style={styles.composerInput}
          />
          <Pressable onPress={handleSend} style={styles.sendBtn} accessibilityLabel="Send message">
            <ArrowUp size={16} color="#FFFFFF" strokeWidth={2.5} />
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  callBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: COLORS.surfaceSub,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  callTxt: { fontSize: 11, fontWeight: '700', color: COLORS.ink2 },
  stream: { padding: 16, gap: 12 },
  encWrap: { alignItems: 'center', marginBottom: 4 },
  encPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: COLORS.emeraldSoft,
    borderWidth: 1,
    borderColor: COLORS.emeraldBorder,
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 99,
  },
  encTxt: { fontSize: 11, fontWeight: '700', color: COLORS.emeraldDark },
  bubbleRow: { width: '100%' },
  bubble: { maxWidth: '84%', borderRadius: 16, paddingHorizontal: 14, paddingVertical: 10, gap: 5 },
  bubblePeer: { backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border, borderBottomLeftRadius: 5 },
  bubbleMe: { backgroundColor: COLORS.obsidianCard, borderBottomRightRadius: 5 },
  msgText: { fontSize: 14, lineHeight: 20, color: COLORS.ink },
  msgFoot: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  msgTime: { fontSize: 10.5, color: COLORS.muted, fontWeight: '500' },
  replyLink: { fontSize: 11, fontWeight: '700', color: COLORS.indigo },
  fileCard: {
    width: '82%',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.indigo,
    borderRadius: 14,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  fileName: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink },
  fileMeta: { fontSize: 11.5, color: COLORS.muted, marginTop: 2 },
  fileIcon: { width: 34, height: 34, borderRadius: 10, backgroundColor: COLORS.indigoSoft, alignItems: 'center', justifyContent: 'center' },
  voiceCard: {
    width: '82%',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    padding: 11,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  playBtn: { width: 36, height: 36, borderRadius: 11, backgroundColor: COLORS.obsidianCard, alignItems: 'center', justifyContent: 'center' },
  voiceMetaRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  voiceMeta: { fontSize: 11, color: COLORS.muted },
  voiceSpeed: { fontSize: 11, fontWeight: '700', color: COLORS.indigo },
  composerWrap: { paddingHorizontal: 14, paddingTop: 6 },
  composer: {
    height: 50,
    borderRadius: 99,
    backgroundColor: COLORS.obsidianCard,
    paddingLeft: 16,
    paddingRight: 7,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  composerInput: { flex: 1, fontSize: 14, color: '#FFFFFF' },
  sendBtn: { width: 36, height: 36, borderRadius: 99, backgroundColor: COLORS.indigo, alignItems: 'center', justifyContent: 'center' },
});
