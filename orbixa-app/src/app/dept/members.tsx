import React from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { AvatarTile, BlueprintHeader, StatusPill } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

export default function DepartmentMembersScreen() {
  const { user, people, showToast } = useOrbixa();
  const deptName = user?.dept || '';
  const deptMembers = deptName ? people.filter((p) => p.dept === deptName) : people;

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <BlueprintHeader eyebrow="SUB-TEAM ROSTER" title="Dept Members" onBack={() => router.back()} right={<StatusPill label={`${deptMembers.length} SHOWN`} tone="indigo" />} />
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.card}>
          {deptMembers.length === 0 && (
            <View style={{ padding: 24, alignItems: 'center' }}>
              <Text style={styles.sub}>No members in this department yet.</Text>
            </View>
          )}
          {deptMembers.map((m, i) => (
            <View key={m.id} style={[styles.row, i > 0 && styles.sep]}>
              <AvatarTile initials={m.initials} size={38} bg={m.avatarBg} online={m.online} />
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{m.name}</Text>
                <Text style={styles.sub}>{m.dept} / {m.subTeam} · {m.jobTitle}</Text>
              </View>
              <Pressable
                onPress={() => showToast(`Opened sub-team move options for ${m.name} (preview).`)}
                style={styles.moveBtn}
              >
                <Text style={styles.moveTxt}>Move</Text>
              </Pressable>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  scroll: { padding: 16 },
  card: { backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, overflow: 'hidden' },
  row: { padding: 13, flexDirection: 'row', alignItems: 'center', gap: 11 },
  sep: { borderTopWidth: 1, borderTopColor: COLORS.borderSoft },
  name: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink },
  sub: { fontSize: 11.5, color: COLORS.muted, marginTop: 2 },
  moveBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, backgroundColor: COLORS.indigoSoft },
  moveTxt: { fontFamily: FONTS.mono, fontSize: 10, fontWeight: '700', color: COLORS.indigo },
});
