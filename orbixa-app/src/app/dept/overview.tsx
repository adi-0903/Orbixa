import React from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import Megaphone from 'lucide-react-native/icons/megaphone';
import UserPlus from 'lucide-react-native/icons/user-plus';
import Users from 'lucide-react-native/icons/users';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BlueprintHeader, StatusPill } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS } from '@/constants/orbixa-theme';

export default function DepartmentOverviewScreen() {
  const { workspace, user, deptSubTeams, deptInvites } = useOrbixa();
  const totalSeats = deptSubTeams.reduce((s, t) => s + t.seats, 0);
  const deptName = user?.dept || 'My Department';

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <BlueprintHeader
        eyebrow={`${workspace.name || 'Orbixa'} · Manager`}
        title="My Department"
        subtitle={`${deptName} · ${totalSeats} members`}
        onBack={() => router.back()}
        right={<StatusPill label="Manager" tone="indigo" />}
      />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Clean Summary Card */}
        <View style={styles.heroCard}>
          <View style={styles.heroStats}>
            <View style={{ alignItems: 'center' }}>
              <Text style={styles.bigNum}>{totalSeats}</Text>
              <Text style={styles.bigLabel}>People</Text>
            </View>
            <View style={styles.vLine} />
            <View style={{ alignItems: 'center' }}>
              <Text style={styles.bigNum}>{deptSubTeams.length}</Text>
              <Text style={styles.bigLabel}>Sub-teams</Text>
            </View>
            <View style={styles.vLine} />
            <View style={{ alignItems: 'center' }}>
              <Text style={[styles.bigNum, { color: COLORS.emeraldLight }]}>{deptInvites.length}</Text>
              <Text style={styles.bigLabel}>Pending Invites</Text>
            </View>
          </View>
        </View>

        {/* Simple Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.card}>
          <ActionRow
            Icon={UserPlus}
            iconBg={COLORS.indigoSoft}
            iconColor={COLORS.indigo}
            title="Invite Someone"
            sub={`Request a new member for ${deptName}`}
            onPress={() => router.push('/dept/invite')}
          />
          <ActionRow
            Icon={Megaphone}
            iconBg={COLORS.emeraldSoft}
            iconColor={COLORS.emerald}
            title="Post Team Announcement"
            sub="Send an update to all members"
            onPress={() => router.push('/dept/broadcast')}
            divider
          />
          <ActionRow
            Icon={Users}
            iconBg={COLORS.surfaceSub}
            iconColor={COLORS.ink}
            title="Manage Groups & Sub-teams"
            sub="Create sub-teams or department groups"
            onPress={() => router.push('/dept/channels')}
            divider
          />
        </View>

        {/* Sub-teams List */}
        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>Sub-teams</Text>
          <Pressable onPress={() => router.push('/dept/invites')}>
            <Text style={styles.link}>Pending Invites ({deptInvites.length}) →</Text>
          </Pressable>
        </View>
        <View style={styles.card}>
          {deptSubTeams.map((st, idx) => (
            <Pressable
              key={st.id}
              onPress={() => router.push('/dept/members')}
              style={[styles.subRow, idx > 0 && styles.sep]}
            >
              <View>
                <Text style={styles.rowTitle}>{st.name}</Text>
                <Text style={styles.rowSub}>Lead: {st.lead}</Text>
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <StatusPill label={`${st.seats} people`} tone="slate" />
                <ChevronRight size={16} color={COLORS.mist} />
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

function ActionRow({
  Icon,
  iconBg,
  iconColor,
  title,
  sub,
  onPress,
  divider,
}: {
  Icon: React.ComponentType<{ size?: number; color?: string }>;
  iconBg: string;
  iconColor: string;
  title: string;
  sub: string;
  onPress: () => void;
  divider?: boolean;
}) {
  return (
    <Pressable onPress={onPress} style={[styles.actionRow, divider && styles.sep]}>
      <View style={[styles.iconBox, { backgroundColor: iconBg }]}>
        <Icon size={18} color={iconColor} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.rowTitle}>{title}</Text>
        <Text style={styles.rowSub}>{sub}</Text>
      </View>
      <ChevronRight size={17} color={COLORS.mist} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  scroll: { padding: 16, gap: 14, paddingBottom: 32 },
  heroCard: { backgroundColor: COLORS.obsidianCard, borderRadius: 18, padding: 20 },
  heroStats: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around' },
  bigNum: { fontSize: 28, fontWeight: '800', color: '#FFFFFF' },
  bigLabel: { fontSize: 11.5, color: COLORS.textDarkDim, marginTop: 2, fontWeight: '600' },
  vLine: { width: 1, height: 34, backgroundColor: 'rgba(255,255,255,0.14)' },
  sectionHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 2 },
  sectionTitle: { fontSize: 14, fontWeight: '800', color: COLORS.ink, paddingHorizontal: 2 },
  link: { fontSize: 12.5, fontWeight: '700', color: COLORS.indigo },
  card: { backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border, borderRadius: 16, overflow: 'hidden' },
  actionRow: { padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12 },
  subRow: { padding: 14, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  sep: { borderTopWidth: 1, borderTopColor: COLORS.borderSoft },
  iconBox: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  rowTitle: { fontSize: 14, fontWeight: '700', color: COLORS.ink },
  rowSub: { fontSize: 12, color: COLORS.muted, marginTop: 2 },
});
