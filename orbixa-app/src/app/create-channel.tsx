import React, { useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { BlueprintHeader, PrimaryButton } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

export default function CreateChannelScreen() {
  const { createChannel, showToast } = useOrbixa();
  const [name, setName] = useState('');
  const [type, setType] = useState<'PRIVATE' | 'TEAM' | 'BROADCAST'>('PRIVATE');
  const [dept, setDept] = useState('Engineering');

  const handleCreate = () => {
    if (name.trim().length < 2) {
      showToast('Enter a channel name.');
      return;
    }
    createChannel(name, type, dept);
    router.back();
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <BlueprintHeader eyebrow="New Group" title="Create Group" onBack={() => router.back()} />
      <View style={styles.body}>
        <View>
          <Text style={styles.label}>Group Name</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="e.g. mobile-team"
            placeholderTextColor={COLORS.mist}
            style={styles.input}
          />
        </View>

        <View>
          <Text style={styles.label}>Who can post?</Text>
          <View style={styles.typeRow}>
            {[
              { k: 'PRIVATE' as const, label: 'Private Group' },
              { k: 'TEAM' as const, label: 'Team Group' },
              { k: 'BROADCAST' as const, label: 'Announcements' },
            ].map((t) => (
              <Pressable key={t.k} onPress={() => setType(t.k)} style={[styles.typeChip, type === t.k && styles.typeChipOn]}>
                <Text style={[styles.typeTxt, type === t.k && { color: '#FFFFFF' }]}>{t.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View>
          <Text style={styles.label}>Department</Text>
          <View style={styles.typeRow}>
            {['Engineering', 'Security', 'Design', 'Operations'].map((d) => (
              <Pressable key={d} onPress={() => setDept(d)} style={[styles.typeChip, dept === d && styles.typeChipOn]}>
                <Text style={[styles.typeTxt, dept === d && { color: '#FFFFFF' }]}>{d}</Text>
              </Pressable>
            ))}
          </View>
        </View>

        <PrimaryButton label="Create Group" variant="dark" onPress={handleCreate} style={{ marginTop: 10 }} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvasPure },
  body: { padding: 20, gap: 18 },
  label: { fontSize: 12.5, fontWeight: '600', color: COLORS.ink2, marginBottom: 7 },
  input: { height: 50, borderRadius: 12, backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border, paddingHorizontal: 14, fontSize: 15, color: COLORS.ink },
  typeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  typeChip: { paddingHorizontal: 13, paddingVertical: 8, borderRadius: 99, backgroundColor: COLORS.surfaceSub, borderWidth: 1, borderColor: COLORS.border },
  typeChipOn: { backgroundColor: COLORS.obsidianCard, borderColor: COLORS.obsidianCard },
  typeTxt: { fontFamily: FONTS.mono, fontSize: 10.5, fontWeight: '700', color: COLORS.ink2 },
});
