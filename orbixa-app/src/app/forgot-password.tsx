import React, { useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import CheckCircle2 from 'lucide-react-native/icons/circle-check';
import Mail from 'lucide-react-native/icons/mail';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BlueprintHeader, PrimaryButton } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS } from '@/constants/orbixa-theme';

export default function ForgotPasswordScreen() {
  const insets = useSafeAreaInsets();
  const { showToast } = useOrbixa();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    if (!email.trim().includes('@')) {
      showToast('Enter your corporate work email.');
      return;
    }
    setSent(true);
    showToast('Recovery instructions queued (preview).');
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <BlueprintHeader
        eyebrow="ACCOUNT RECOVERY"
        title="Reset password"
        onBack={() => router.back()}
      />
      <View style={[styles.body, { paddingBottom: Math.max(insets.bottom, 20) + 12 }]}>
        {sent ? (
          <View style={styles.card}>
            <View style={styles.iconCircle}>
              <CheckCircle2 size={24} color={COLORS.emerald} />
            </View>
            <Text style={styles.cardTitle}>Check your inbox</Text>
            <Text style={styles.cardText}>
              We recorded a password reset request for <Text style={{ fontWeight: '700' }}>{email}</Text>. Preview mode only — no external email is sent.
            </Text>
            <PrimaryButton
              label="Back to Sign In"
              variant="dark"
              onPress={() => router.back()}
              style={{ width: '100%', marginTop: 10 }}
            />
          </View>
        ) : (
          <View style={{ gap: 18 }}>
            <Text style={styles.desc}>
              Enter the work email added by your company Admin. Note: resetting your password does not expose encrypted messages stored on other devices.
            </Text>
            <View>
              <Text style={styles.label}>Work email</Text>
              <View style={styles.inputRow}>
                <Mail size={16} color={COLORS.muted} />
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  placeholder="name@company.com"
                  placeholderTextColor={COLORS.mist}
                  style={styles.input}
                />
              </View>
            </View>
            <PrimaryButton label="Send Reset Link" variant="dark" onPress={handleSend} />
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvasPure },
  body: { flex: 1, paddingHorizontal: 22, paddingTop: 24 },
  desc: { fontSize: 13.5, color: COLORS.muted, lineHeight: 20 },
  label: { fontSize: 12.5, fontWeight: '600', color: COLORS.ink2, marginBottom: 7 },
  inputRow: {
    height: 50,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  input: { flex: 1, fontSize: 15, color: COLORS.ink },
  card: {
    borderRadius: 18,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 22,
    alignItems: 'center',
    gap: 10,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 99,
    backgroundColor: COLORS.emeraldSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: { fontSize: 18, fontWeight: '800', color: COLORS.ink },
  cardText: { fontSize: 13, color: COLORS.muted, textAlign: 'center', lineHeight: 19 },
});
