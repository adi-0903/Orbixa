import React, { useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import Search from 'lucide-react-native/icons/search';
import ShieldCheck from 'lucide-react-native/icons/shield-check';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { BlueprintHeader, StatusPill } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS } from '@/constants/orbixa-theme';

export default function EncryptedSearchScreen() {
  const { conversations, channels, people } = useOrbixa();
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const peopleMatches = people.filter(
    (p) => !q || p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q)
  );
  const chMatches = channels.filter((ch) => !q || ch.name.toLowerCase().includes(q));
  const msgMatches = conversations.flatMap((c) =>
    c.messages
      .filter((m) => m.text && (!q || m.text.toLowerCase().includes(q) || c.peerName.toLowerCase().includes(q)))
      .map((m) => ({ id: m.id, title: c.peerName, snippet: m.text || '', time: m.time, route: `/chat/${c.id}` }))
  );

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <BlueprintHeader
        eyebrow="Private On-Device"
        title="Search"
        onBack={() => router.back()}
        right={<StatusPill label="Offline" tone="emerald" />}
      />

      <View style={styles.searchBox}>
        <Search size={16} color={COLORS.indigo} />
        <TextInput
          autoFocus
          value={query}
          onChangeText={setQuery}
          placeholder="Search people, ID, groups, or messages…"
          placeholderTextColor={COLORS.mist}
          style={styles.input}
        />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.privacyBanner}>
          <ShieldCheck size={14} color={COLORS.emerald} />
          <Text style={styles.privacyTxt}>Your searches stay private on your phone.</Text>
        </View>

        <Text style={styles.section}>People ({peopleMatches.length})</Text>
        <View style={styles.card}>
          {peopleMatches.length === 0 && (
            <View style={{ padding: 16 }}>
              <Text style={styles.rowSub}>No matching people.</Text>
            </View>
          )}
          {peopleMatches.slice(0, 4).map((p, i) => {
            const conv = conversations.find((c) => c.peerId === p.id);
            return (
              <Pressable
                key={p.id}
                onPress={() => {
                  if (conv) router.push(`/chat/${conv.id}`);
                }}
                style={[styles.row, i > 0 && styles.sep]}
              >
                <View>
                  <Text style={styles.rowTitle}>{p.name}</Text>
                  <Text style={styles.rowSub}>ID: {p.id} · {p.dept}</Text>
                </View>
                <Text style={styles.rowMeta}>Chat →</Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.section}>Groups ({chMatches.length})</Text>
        <View style={styles.card}>
          {chMatches.slice(0, 4).map((ch, i) => (
            <Pressable key={ch.id} onPress={() => router.push(`/channel/${ch.id}`)} style={[styles.row, i > 0 && styles.sep]}>
              <Text style={styles.rowTitle}>{ch.name}</Text>
              <Text style={styles.rowMeta}>{ch.members} members</Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.section}>Messages ({msgMatches.length})</Text>
        <View style={styles.card}>
          {msgMatches.slice(0, 5).map((m, i) => (
            <Pressable key={m.id} onPress={() => router.push(m.route as never)} style={[styles.row, i > 0 && styles.sep]}>
              <View style={{ flex: 1 }}>
                <Text style={styles.rowTitle}>{m.title}</Text>
                <Text style={styles.rowSub} numberOfLines={1}>{m.snippet}</Text>
              </View>
              <Text style={styles.rowMeta}>{m.time}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  searchBox: {
    margin: 16,
    marginBottom: 4,
    height: 46,
    borderRadius: 13,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: { flex: 1, fontSize: 14, color: COLORS.ink },
  scroll: { padding: 16, gap: 12 },
  privacyBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: COLORS.emeraldSoft,
    borderWidth: 1,
    borderColor: COLORS.emeraldBorder,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  privacyTxt: { fontSize: 12, color: COLORS.emeraldDark, fontWeight: '600', flex: 1 },
  section: { fontSize: 12.5, fontWeight: '800', color: COLORS.ink, paddingHorizontal: 2 },
  card: { backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, overflow: 'hidden' },
  row: { padding: 13, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  sep: { borderTopWidth: 1, borderTopColor: COLORS.borderSoft },
  rowTitle: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink },
  rowSub: { fontSize: 12, color: COLORS.muted, marginTop: 2 },
  rowMeta: { fontSize: 11.5, fontWeight: '600', color: COLORS.indigo },
});
