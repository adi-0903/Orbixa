import React, { useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import AlertTriangle from 'lucide-react-native/icons/triangle-exclamation-point';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { BlueprintHeader, PrimaryButton } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

export default function DeleteAccountScreen() {
  const { user, signOut, showToast } = useOrbixa();
  const [confirmText, setConfirmText] = useState('');
  const canDelete = confirmText.trim().toUpperCase() === 'DELETE';

  const handleDelete = () => {
    if (!canDelete) return;
    showToast('Account deletion request scheduled (14-day grace period, preview).');
    signOut();
    router.replace('/login');
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <BlueprintHeader eyebrow="14-DAY GRACE" title="Delete account" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.warnCard}>
          <AlertTriangle size={22} color={COLORS.rose} />
          <Text style={styles.warnTitle}>Schedule account deletion</Text>
          <Text style={styles.warnText}>
            This removes {user?.email || 'your account'} from your workspace after a 14-day recovery window and signs out all linked devices.
          </Text>
        </View>
        <View>
          <Text style={styles.label}>Type DELETE to confirm</Text>
          <TextInput
            value={confirmText}
            onChangeText={setConfirmText}
            autoCapitalize="characters"
            placeholder="DELETE"
            placeholderTextColor={COLORS.mist}
            style={styles.input}
          />
        </View>
        <PrimaryButton label="Schedule Deletion (14d Grace)" variant="rose" disabled={!canDelete} onPress={handleDelete} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  scroll: { padding: 16, gap: 16 },
  warnCard: { backgroundColor: COLORS.roseSoft, borderWidth: 1, borderColor: COLORS.roseBorder, borderRadius: 16, padding: 16, gap: 8 },
  warnTitle: { fontSize: 16, fontWeight: '800', color: COLORS.rose },
  warnText: { fontSize: 13, color: '#7F1D1D', lineHeight: 19 },
  label: { fontSize: 12.5, fontWeight: '600', color: COLORS.ink2, marginBottom: 6 },
  input: { height: 48, borderRadius: 12, backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.borderStrong, paddingHorizontal: 14, fontFamily: FONTS.mono, fontSize: 15, color: COLORS.rose },
});
