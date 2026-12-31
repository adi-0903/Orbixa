import React, { useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import Megaphone from 'lucide-react-native/icons/megaphone';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { BlueprintHeader, PrimaryButton } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS } from '@/constants/orbixa-theme';

export default function DepartmentBroadcastScreen() {
  const { user, people, sendChannelMessage, channels, showToast } = useOrbixa();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const deptName = user?.dept || 'your department';

  const handleDispatch = () => {
    if (!title.trim() || !body.trim()) {
      showToast('Enter a title and announcement message.');
      return;
    }
    const target = channels.find((c) => c.type === 'BROADCAST') || channels[0];
    if (!target) {
      showToast('Create an announcement channel first.');
      return;
    }
    sendChannelMessage(target.id, `${title.trim()} — ${body.trim()}`, 'broadcast');
    router.back();
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <BlueprintHeader eyebrow="READ-ONLY DISPATCH" title="Broadcast" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.banner}>
          <Megaphone size={16} color={COLORS.emeraldLight} />
          <Text style={styles.bannerTxt}>Posts to {people.length} member{people.length === 1 ? '' : 's'} in {deptName}</Text>
        </View>
        <View>
          <Text style={styles.label}>Headline</Text>
          <TextInput value={title} onChangeText={setTitle} placeholder="e.g. Release freeze starts Friday" placeholderTextColor={COLORS.mist} style={styles.input} />
        </View>
        <View>
          <Text style={styles.label}>Message</Text>
          <TextInput
            value={body}
            onChangeText={setBody}
            multiline
            numberOfLines={4}
            placeholder="Share clear updates with your team…"
            placeholderTextColor={COLORS.mist}
            style={[styles.input, { height: 110, paddingTop: 12, textAlignVertical: 'top' }]}
          />
        </View>
        <PrimaryButton label="Dispatch Announcement" variant="dark" onPress={handleDispatch} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvasPure },
  body: { padding: 20, gap: 16 },
  banner: { backgroundColor: COLORS.obsidianCard, borderRadius: 12, padding: 13, flexDirection: 'row', alignItems: 'center', gap: 9 },
  bannerTxt: { color: '#FFFFFF', fontSize: 12.5, fontWeight: '600' },
  label: { fontSize: 12.5, fontWeight: '600', color: COLORS.ink2, marginBottom: 6 },
  input: { height: 48, borderRadius: 12, backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border, paddingHorizontal: 14, fontSize: 14.5, color: COLORS.ink },
});
