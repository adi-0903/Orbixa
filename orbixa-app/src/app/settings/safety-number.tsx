import React from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import ShieldCheck from 'lucide-react-native/icons/shield-check';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { BlueprintHeader } from '@/components/orbixa-ui';
import { COLORS } from '@/constants/orbixa-theme';

export default function SafetyNumberScreen() {
  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <BlueprintHeader
        dark
        eyebrow="Verify Connection"
        title="Safety Check"
        onBack={() => router.back()}
      />

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.emptyCard}>
          <ShieldCheck size={36} color={COLORS.emeraldLight} strokeWidth={1.6} />
          <Text style={styles.title}>No contact selected</Text>
          <Text style={styles.sub}>
            Connect a backend E2EE service and open a verified contact to compare real safety numbers and QR codes.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.obsidian },
  scroll: { padding: 20, flexGrow: 1, justifyContent: 'center' },
  emptyCard: {
    backgroundColor: COLORS.obsidianElevated,
    borderWidth: 1,
    borderColor: COLORS.obsidianBorder,
    borderRadius: 18,
    padding: 28,
    alignItems: 'center',
    gap: 10,
  },
  title: { fontSize: 17, fontWeight: '700', color: '#FFFFFF' },
  sub: { fontSize: 13, color: COLORS.textDarkDim, textAlign: 'center', lineHeight: 19 },
});
