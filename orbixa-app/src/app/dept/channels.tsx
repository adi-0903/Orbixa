import React, { useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import Plus from 'lucide-react-native/icons/plus';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { BlueprintHeader, StatusPill } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

export default function DepartmentChannelsScreen() {
  const { user, channels, deptSubTeams, addDeptSubTeam } = useOrbixa();
  const [newSub, setNewSub] = useState('');
  const deptName = user?.dept || '';
  const deptCh = deptName ? channels.filter((c) => c.dept === deptName) : channels;

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <BlueprintHeader
        eyebrow={(deptName || 'DEPARTMENT').toUpperCase()}
        title="Dept Channels"
        onBack={() => router.back()}
        right={
          <Pressable onPress={() => router.push('/create-channel')} style={styles.addBtn}>
            <Plus size={18} color="#FFFFFF" />
          </Pressable>
        }
      />

      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.section}>SUB-TEAMS ({deptSubTeams.length})</Text>
        <View style={styles.card}>
          {deptSubTeams.map((st, i) => (
            <View key={st.id} style={[styles.row, i > 0 && styles.sep]}>
              <View>
                <Text style={styles.title}>{st.name}</Text>
                <Text style={styles.sub}>Lead: {st.lead}</Text>
              </View>
              <StatusPill label={`${st.seats} SEATS`} tone="slate" />
            </View>
          ))}
          <View style={styles.addRow}>
            <TextInput
              value={newSub}
              onChangeText={setNewSub}
              placeholder="Add sub-team…"
              placeholderTextColor={COLORS.mist}
              style={styles.subInput}
            />
            <Pressable
              onPress={() => {
                if (!newSub.trim()) return;
                addDeptSubTeam(newSub);
                setNewSub('');
              }}
              style={styles.subAddBtn}
            >
              <Text style={styles.subAddTxt}>Add</Text>
            </Pressable>
          </View>
        </View>

        <Text style={styles.section}>CHANNELS ({deptCh.length})</Text>
        <View style={styles.card}>
          {deptCh.map((ch, i) => (
            <Pressable
              key={ch.id}
              onPress={() => router.push(`/channel/${ch.id}`)}
              style={[styles.row, i > 0 && styles.sep]}
            >
              <View>
                <Text style={styles.title}>{ch.name}</Text>
                <Text style={styles.sub}>{ch.verifiedCount}/{ch.members} verified · {ch.type}</Text>
              </View>
              <StatusPill label={`EP·${ch.epoch}`} tone="emerald" />
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  addBtn: { width: 34, height: 34, borderRadius: 10, backgroundColor: COLORS.obsidianCard, alignItems: 'center', justifyContent: 'center' },
  scroll: { padding: 16, gap: 12 },
  section: { fontFamily: FONTS.mono, fontSize: 10, fontWeight: '700', color: COLORS.muted, letterSpacing: 0.8 },
  card: { backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, overflow: 'hidden' },
  row: { padding: 13, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sep: { borderTopWidth: 1, borderTopColor: COLORS.borderSoft },
  title: { fontSize: 14, fontWeight: '700', color: COLORS.ink },
  sub: { fontSize: 11.5, color: COLORS.muted, marginTop: 2 },
  addRow: { flexDirection: 'row', gap: 8, padding: 10, borderTopWidth: 1, borderTopColor: COLORS.borderSoft, backgroundColor: COLORS.canvas },
  subInput: { flex: 1, height: 36, borderRadius: 9, backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border, paddingHorizontal: 10, fontSize: 13, color: COLORS.ink },
  subAddBtn: { height: 36, paddingHorizontal: 14, borderRadius: 9, backgroundColor: COLORS.indigo, alignItems: 'center', justifyContent: 'center' },
  subAddTxt: { color: '#FFFFFF', fontSize: 12.5, fontWeight: '700' },
});
