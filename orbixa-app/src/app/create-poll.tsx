import React, { useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { BlueprintHeader, PrimaryButton } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS } from '@/constants/orbixa-theme';

export default function CreatePollScreen() {
  const { channelId } = useLocalSearchParams<{ channelId?: string }>();
  const { createPoll, channels, showToast } = useOrbixa();
  const [question, setQuestion] = useState('');
  const [opt1, setOpt1] = useState('');
  const [opt2, setOpt2] = useState('');
  const [opt3, setOpt3] = useState('');

  const handlePost = () => {
    const opts = [opt1, opt2, opt3].filter((x) => x.trim().length > 0);
    if (!question.trim() || opts.length < 2) {
      showToast('Enter a question and at least 2 options.');
      return;
    }
    createPoll(channelId || channels[1]?.id || channels[0].id, question, opts);
    router.back();
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <BlueprintHeader eyebrow="ENCRYPTED POLL" title="New poll" onBack={() => router.back()} />
      <View style={styles.body}>
        <View>
          <Text style={styles.label}>Question</Text>
          <TextInput value={question} onChangeText={setQuestion} placeholder="Ask your team…" placeholderTextColor={COLORS.mist} style={styles.input} />
        </View>
        <View style={{ gap: 10 }}>
          <Text style={styles.label}>Options</Text>
          <TextInput value={opt1} onChangeText={setOpt1} placeholder="Option 1" placeholderTextColor={COLORS.mist} style={styles.input} />
          <TextInput value={opt2} onChangeText={setOpt2} placeholder="Option 2" placeholderTextColor={COLORS.mist} style={styles.input} />
          <TextInput value={opt3} onChangeText={setOpt3} placeholder="Option 3 (optional)" placeholderTextColor={COLORS.mist} style={styles.input} />
        </View>
        <PrimaryButton label="Post Poll" variant="indigo" onPress={handlePost} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvasPure },
  body: { padding: 20, gap: 16 },
  label: { fontSize: 12.5, fontWeight: '600', color: COLORS.ink2, marginBottom: 6 },
  input: { height: 48, borderRadius: 12, backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border, paddingHorizontal: 14, fontSize: 14.5, color: COLORS.ink },
});
