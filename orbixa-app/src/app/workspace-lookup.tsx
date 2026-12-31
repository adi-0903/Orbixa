import React, { useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import ArrowRight from 'lucide-react-native/icons/arrow-right';
import Building2 from 'lucide-react-native/icons/building-complex';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlueprintHeader, MiniLock, PrimaryButton } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

export default function WorkspaceLookupScreen() {
  const insets = useSafeAreaInsets();
  const { workspaceSlug, setWorkspaceSlug, showToast } = useOrbixa();
  const [slug, setSlug] = useState(workspaceSlug.replace('.orbixa.app', ''));

  const handleContinue = () => {
    const clean = slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
    if (!clean) {
      showToast('Enter your company workspace URL.');
      return;
    }
    setWorkspaceSlug(`${clean}.orbixa.app`);
    router.push('/login');
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar style="dark" />
      <BlueprintHeader
        eyebrow="STEP 01 · WORKSPACE"
        title="Find workspace"
        onBack={() => router.back()}
      />

      <View style={[styles.body, { paddingBottom: Math.max(insets.bottom, 20) + 12 }]}>
        <View style={{ gap: 18 }}>
          <Text style={styles.desc}>
            Enter the private workspace address your company Admin shared with you.
          </Text>

          <View>
            <Text style={styles.label}>Workspace URL</Text>
            <View style={styles.inputRow}>
              <Building2 size={16} color={COLORS.muted} />
              <TextInput
                value={slug}
                onChangeText={setSlug}
                autoCapitalize="none"
                autoCorrect={false}
                placeholder="kestrel"
                placeholderTextColor={COLORS.mist}
                style={styles.input}
              />
              <Text style={styles.suffix}>.orbixa.app</Text>
            </View>
          </View>

          <View style={styles.demoCard}>
            <Text style={styles.demoLabel}>DEMO WORKSPACE</Text>
            <Text style={styles.demoTitle}>Kestrel Labs</Text>
            <Text style={styles.demoSub}>kestrel.orbixa.app · Verified isolated tenant</Text>
          </View>
        </View>

        <View style={{ gap: 12 }}>
          <PrimaryButton
            label="Continue to Sign In"
            variant="dark"
            onPress={handleContinue}
            icon={<ArrowRight size={17} color="#FFFFFF" />}
            style={{ height: 54 }}
          />
          <View style={styles.footRow}>
            <MiniLock />
            <Text style={styles.footText}>No public company directory · Private lookup only</Text>
          </View>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvasPure },
  body: { flex: 1, paddingHorizontal: 22, paddingTop: 24, justifyContent: 'space-between' },
  desc: { fontSize: 14.5, color: COLORS.muted, lineHeight: 21 },
  label: { fontSize: 12.5, fontWeight: '600', color: COLORS.ink2, marginBottom: 7 },
  inputRow: {
    height: 52,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: { flex: 1, fontSize: 15, fontWeight: '600', color: COLORS.ink, fontFamily: FONTS.mono },
  suffix: { fontFamily: FONTS.mono, fontSize: 12.5, color: COLORS.muted },
  demoCard: {
    borderRadius: 14,
    backgroundColor: COLORS.surfaceSub,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 14,
    gap: 2,
  },
  demoLabel: { fontFamily: FONTS.mono, fontSize: 9.5, fontWeight: '700', color: COLORS.indigo, letterSpacing: 0.9 },
  demoTitle: { fontSize: 15, fontWeight: '700', color: COLORS.ink, marginTop: 2 },
  demoSub: { fontFamily: FONTS.mono, fontSize: 11, color: COLORS.muted },
  footRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 },
  footText: { fontFamily: FONTS.mono, fontSize: 10.5, color: COLORS.muted },
});
