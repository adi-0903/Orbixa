import React, { useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import ArrowUp from 'lucide-react-native/icons/arrow-up';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlueprintHeader } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

export default function ThreadReplyScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { conversations, addThreadReply } = useOrbixa();
  const [draft, setDraft] = useState('');

  const parentMsg =
    conversations.flatMap((c) => c.messages).find((m) => m.id === id) ||
    conversations[0]?.messages.find((m) => m.replies?.length);

  const handleSend = () => {
    if (!draft.trim() || !parentMsg) return;
    addThreadReply(parentMsg.id, draft);
    setDraft('');
  };

  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar style="dark" />
      <BlueprintHeader eyebrow="ENCRYPTED THREAD" title="Replies" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.scroll}>
        {parentMsg && (
          <View style={styles.parentCard}>
            <Text style={styles.mono}>{parentMsg.senderName} · {parentMsg.time}</Text>
            <Text style={styles.parentBody}>{parentMsg.text}</Text>
          </View>
        )}

        <View style={styles.repliesWrap}>
          {(parentMsg?.replies || []).map((r) => (
            <View key={r.id} style={styles.replyCard}>
              <Text style={styles.replyMeta}>{r.senderName.toUpperCase()} · {r.time}</Text>
              <Text style={styles.replyBody}>{r.text}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={[styles.composerWrap, { paddingBottom: Math.max(insets.bottom, 12) + 6 }]}>
        <View style={styles.composer}>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            placeholder="Reply in thread…"
            placeholderTextColor={COLORS.textDarkMuted}
            onSubmitEditing={handleSend}
            style={styles.input}
          />
          <Pressable onPress={handleSend} style={styles.sendBtn}>
            <ArrowUp size={16} color="#FFFFFF" strokeWidth={2.4} />
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  scroll: { padding: 16, gap: 14 },
  parentCard: { backgroundColor: COLORS.obsidianCard, borderRadius: 14, padding: 14, gap: 5 },
  mono: { fontFamily: FONTS.mono, fontSize: 9.5, color: COLORS.indigoLight, fontWeight: '700' },
  parentBody: { fontSize: 14, color: '#FFFFFF', lineHeight: 20 },
  repliesWrap: { borderLeftWidth: 2, borderLeftColor: COLORS.spine, paddingLeft: 14, gap: 10 },
  replyCard: { backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border, borderRadius: 12, padding: 12 },
  replyMeta: { fontFamily: FONTS.mono, fontSize: 9.5, color: COLORS.muted, fontWeight: '700', marginBottom: 3 },
  replyBody: { fontSize: 13.5, color: COLORS.ink },
  composerWrap: { paddingHorizontal: 16, paddingTop: 6 },
  composer: { height: 50, borderRadius: 99, backgroundColor: COLORS.obsidianCard, paddingLeft: 16, paddingRight: 7, flexDirection: 'row', alignItems: 'center', gap: 10 },
  input: { flex: 1, fontSize: 13.5, color: '#FFFFFF' },
  sendBtn: { width: 36, height: 36, borderRadius: 99, backgroundColor: COLORS.indigo, alignItems: 'center', justifyContent: 'center' },
});
