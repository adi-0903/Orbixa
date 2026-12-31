import React, { useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { BlueprintHeader, PrimaryButton } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

export default function DepartmentInviteScreen() {
  const { user, deptSubTeams, addDeptInvite, showToast } = useOrbixa();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subTeam, setSubTeam] = useState('');
  const [role, setRole] = useState<'EMPLOYEE' | 'DEPT_MGR'>('EMPLOYEE');

  const handleSubmit = () => {
    if (name.trim().length < 2 || !email.trim().includes('@')) {
      showToast('Enter full name and work email.');
      return;
    }
    addDeptInvite(name.trim(), email.trim().toLowerCase(), subTeam || 'General', role);
    router.back();
  };

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <BlueprintHeader eyebrow={`${(user?.dept || 'DEPARTMENT').toUpperCase()} · REQUEST`} title="Invite member" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.body}>
        <View style={styles.noteBox}>
          <Text style={styles.noteTxt}>
            Managers can request invites for their own department. Final account approval follows company policy.
          </Text>
        </View>

        <View>
          <Text style={styles.label}>Full Name</Text>
          <TextInput value={name} onChangeText={setName} placeholder="Full name" placeholderTextColor={COLORS.mist} style={styles.input} />
        </View>
        <View>
          <Text style={styles.label}>Work Email</Text>
          <TextInput value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" placeholder="name@company.com" placeholderTextColor={COLORS.mist} style={styles.input} />
        </View>
        <View>
          <Text style={styles.label}>Sub-team (Optional)</Text>
          <View style={styles.chipRow}>
            {['', ...deptSubTeams.map((s) => s.name)].map((s) => (
              <Pressable key={s || 'none'} onPress={() => setSubTeam(s)} style={[styles.chip, subTeam === s && styles.chipOn]}>
                <Text style={[styles.chipTxt, subTeam === s && { color: '#FFFFFF' }]}>{s || 'Assign later'}</Text>
              </Pressable>
            ))}
          </View>
        </View>
        <View>
          <Text style={styles.label}>Role</Text>
          <View style={styles.chipRow}>
            {(['EMPLOYEE', 'DEPT_MGR'] as const).map((r) => (
              <Pressable key={r} onPress={() => setRole(r)} style={[styles.chip, role === r && styles.chipOn]}>
                <Text style={[styles.chipTxt, role === r && { color: '#FFFFFF' }]}>{r === 'EMPLOYEE' ? 'Employee' : 'Manager'}</Text>
              </Pressable>
            ))}
          </View>
        </View>
        <PrimaryButton label="Send Invite Request (48h TTL)" variant="dark" onPress={handleSubmit} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvasPure },
  body: { padding: 20, gap: 16 },
  noteBox: { backgroundColor: COLORS.indigoSoft, borderRadius: 12, padding: 12, borderWidth: 1, borderColor: 'rgba(59,72,232,0.2)' },
  noteTxt: { fontSize: 12, color: COLORS.ink2, lineHeight: 17 },
  label: { fontSize: 12.5, fontWeight: '600', color: COLORS.ink2, marginBottom: 6 },
  input: { height: 48, borderRadius: 12, backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border, paddingHorizontal: 14, fontSize: 14.5, color: COLORS.ink },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 99, backgroundColor: COLORS.surfaceSub, borderWidth: 1, borderColor: COLORS.border },
  chipOn: { backgroundColor: COLORS.obsidianCard, borderColor: COLORS.obsidianCard },
  chipTxt: { fontFamily: FONTS.mono, fontSize: 10.5, fontWeight: '700', color: COLORS.ink2 },
});
