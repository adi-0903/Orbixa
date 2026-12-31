import React, { useState } from 'react';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import Bell from 'lucide-react-native/icons/bell';
import Building2 from 'lucide-react-native/icons/building-complex';
import Camera from 'lucide-react-native/icons/camera';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import HardDrive from 'lucide-react-native/icons/hard-drive';
import Hash from 'lucide-react-native/icons/hash';
import KeyRound from 'lucide-react-native/icons/key-round';
import Lock from 'lucide-react-native/icons/lock';
import LogOut from 'lucide-react-native/icons/log-out';
import Mail from 'lucide-react-native/icons/mail';
import MapPin from 'lucide-react-native/icons/map-pin';
import Phone from 'lucide-react-native/icons/phone';
import Shield from 'lucide-react-native/icons/shield';
import ShieldCheck from 'lucide-react-native/icons/shield-check';
import Smartphone from 'lucide-react-native/icons/smartphone';
import UserCheck from 'lucide-react-native/icons/user-check';
import X from 'lucide-react-native/icons/x';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PrimaryButton, StatusPill } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

export default function SettingsProfileScreen() {
  const insets = useSafeAreaInsets();
  const {
    workspace,
    user,
    devices,
    biometricEnabled,
    toggleSetting,
    updateProfile,
    lockApp,
    signOut,
    showToast,
  } = useOrbixa();

  const [editOpen, setEditOpen] = useState(false);
  const [draftName, setDraftName] = useState('');
  const [draftPhone, setDraftPhone] = useState('');
  const [draftCity, setDraftCity] = useState('');

  const displayName = user?.name || 'Claire Moreau';
  const displayInitials = user?.initials || 'CM';
  const displayId = user?.id || 'KL-037';
  const displayEmail = user?.email || 'claire.moreau@kestrel.co';
  const displayPhone = user?.phone || '+33 6 48 12 90 34';
  const displayDept = user?.dept || 'Engineering';
  const displaySubTeam = user?.subTeam || 'Platform';
  const displayTitle = user?.jobTitle || 'Backend Engineer';
  const displayOffice = user?.timezone || `${user?.city || 'Paris'} · CET`;
  const displayManager = user?.managerName || 'Maya Sato';
  const isMgr = user?.role === 'DEPT_MGR';

  const openEdit = () => {
    setDraftName(displayName);
    setDraftPhone(displayPhone);
    setDraftCity(user?.city || 'Paris');
    setEditOpen(true);
  };

  const handleSaveEdit = () => {
    if (draftName.trim().length < 2) {
      showToast('Enter your full name.');
      return;
    }
    updateProfile({
      name: draftName,
      phone: draftPhone,
      city: draftCity,
    });
    setEditOpen(false);
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={{ paddingBottom: 108 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Clean Obsidian Profile Header Card matching Stitch #66 */}
        <View style={[styles.headerCard, { paddingTop: Math.max(insets.top, 14) + 10 }]}>
          <View style={styles.headerTopRow}>
            <Text style={styles.headerTitle}>Profile &amp; Settings</Text>
            <StatusPill label={isMgr ? 'MANAGER' : 'EMPLOYEE'} tone="darkEmerald" />
          </View>

          <View style={styles.profileRow}>
            <Pressable
              onPress={() => showToast('Photo upload coming once storage API is connected.')}
              style={styles.avatarWrap}
              accessibilityLabel="Update profile photo"
            >
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{displayInitials}</Text>
              </View>
              <View style={styles.camBadge}>
                <Camera size={11} color="#FFFFFF" strokeWidth={2.3} />
              </View>
            </Pressable>

            <View style={{ flex: 1 }}>
              <Text style={styles.profileName} numberOfLines={1}>
                {displayName}
              </Text>
              <Text style={styles.profileRole} numberOfLines={1}>
                {displayTitle} · {displayDept} / {displaySubTeam}
              </Text>

              <View style={styles.badgeRow}>
                <View style={styles.idPill}>
                  <Text style={styles.idPillText}>ID: {displayId}</Text>
                </View>
                <View style={styles.activeRow}>
                  <View style={styles.activeDot} />
                  <Text style={styles.activeText}>Active · {workspace.name}</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.body}>
          {/* Section 1: Personal Information */}
          <View style={styles.sectionWrap}>
            <View style={styles.sectionHead}>
              <Text style={styles.sectionTitle}>Personal Information</Text>
              <Pressable onPress={openEdit} hitSlop={8}>
                <Text style={styles.editLink}>Edit</Text>
              </Pressable>
            </View>

            <View style={styles.card}>
              <InfoRow
                Icon={Mail}
                label="Work Email"
                value={displayEmail}
                iconBg={COLORS.indigoSoft}
                iconColor={COLORS.indigo}
              />
              <InfoRow
                Icon={Phone}
                label="Phone Number"
                value={displayPhone}
                mono
                iconBg={COLORS.emeraldSoft}
                iconColor={COLORS.emerald}
                divider
              />
              <InfoRow
                Icon={Hash}
                label="Employee ID"
                value={displayId}
                mono
                locked
                iconBg={COLORS.surfaceSub}
                iconColor={COLORS.ink2}
                divider
              />
              <InfoRow
                Icon={Building2}
                label="Department & Sub-team"
                value={`${displayDept} · ${displaySubTeam}`}
                iconBg={COLORS.surfaceSub}
                iconColor={COLORS.ink2}
                divider
              />
              <InfoRow
                Icon={MapPin}
                label="Office / Timezone"
                value={displayOffice}
                iconBg={COLORS.surfaceSub}
                iconColor={COLORS.ink2}
                divider
              />
              <InfoRow
                Icon={UserCheck}
                label="Reporting Manager"
                value={displayManager}
                iconBg={COLORS.surfaceSub}
                iconColor={COLORS.ink2}
                divider
              />
            </View>
          </View>

          {/* Section 2: Account & Security */}
          <View style={styles.sectionWrap}>
            <Text style={[styles.sectionTitle, { paddingHorizontal: 2 }]}>Account &amp; Security</Text>

            <View style={styles.card}>
              <Pressable onPress={() => router.push('/forgot-password')} style={styles.actionRow}>
                <View style={[styles.iconBox, { backgroundColor: COLORS.indigoSoft }]}>
                  <KeyRound size={16} color={COLORS.indigo} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.rowTitle}>Password &amp; Sign-In</Text>
                  <Text style={styles.rowSub}>Updated 3 months ago</Text>
                </View>
                <ChevronRight size={17} color={COLORS.mist} />
              </Pressable>

              <View style={styles.sep} />

              <View style={styles.actionRow}>
                <View style={[styles.iconBox, { backgroundColor: COLORS.surfaceSub }]}>
                  <Lock size={16} color={COLORS.ink} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.rowTitle}>App Lock (Face ID / PIN)</Text>
                  <Text style={styles.rowSub}>Require unlock when reopening</Text>
                </View>
                <Switch
                  value={biometricEnabled}
                  onValueChange={() => toggleSetting('biometricEnabled')}
                  trackColor={{ true: COLORS.indigo, false: '#CBD5E1' }}
                />
              </View>

              <View style={styles.sep} />

              <Pressable onPress={() => router.push('/settings/linked-devices')} style={styles.actionRow}>
                <View style={[styles.iconBox, { backgroundColor: COLORS.surfaceSub }]}>
                  <Smartphone size={16} color={COLORS.ink} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.rowTitle}>Linked Devices</Text>
                  <Text style={styles.rowSub}>Manage signed-in phones &amp; laptops</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <StatusPill label={`${devices.length} / 5`} tone="indigo" />
                  <ChevronRight size={17} color={COLORS.mist} />
                </View>
              </Pressable>

              <View style={styles.sep} />

              <Pressable onPress={() => router.push('/settings/safety-number')} style={styles.actionRow}>
                <View style={[styles.iconBox, { backgroundColor: COLORS.emeraldSoft }]}>
                  <ShieldCheck size={16} color={COLORS.emerald} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.rowTitle}>Safety Verification</Text>
                  <Text style={styles.rowSub}>Compare QR or 60-digit number</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <StatusPill label="Verified" tone="emerald" />
                  <ChevronRight size={17} color={COLORS.mist} />
                </View>
              </Pressable>
            </View>
          </View>

          {/* Section 3: App Preferences */}
          <View style={styles.sectionWrap}>
            <Text style={[styles.sectionTitle, { paddingHorizontal: 2 }]}>App Preferences</Text>

            <View style={styles.card}>
              <Pressable onPress={() => router.push('/settings/notifications')} style={styles.actionRow}>
                <View style={[styles.iconBox, { backgroundColor: COLORS.surfaceSub }]}>
                  <Bell size={16} color={COLORS.ink} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.rowTitle}>Notifications</Text>
                  <Text style={styles.rowSub}>Hide previews · Quiet hours 22:00–07:00</Text>
                </View>
                <ChevronRight size={17} color={COLORS.mist} />
              </Pressable>

              <View style={styles.sep} />

              <Pressable onPress={() => router.push('/settings/privacy')} style={styles.actionRow}>
                <View style={[styles.iconBox, { backgroundColor: COLORS.surfaceSub }]}>
                  <Shield size={16} color={COLORS.ink} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.rowTitle}>Privacy &amp; Media</Text>
                  <Text style={styles.rowSub}>Block screenshots · Strip photo location</Text>
                </View>
                <ChevronRight size={17} color={COLORS.mist} />
              </Pressable>

              <View style={styles.sep} />

              <Pressable onPress={() => router.push('/settings/sync')} style={styles.actionRow}>
                <View style={[styles.iconBox, { backgroundColor: COLORS.surfaceSub }]}>
                  <HardDrive size={16} color={COLORS.ink} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.rowTitle}>Storage &amp; Offline Sync</Text>
                  <Text style={styles.rowSub}>Encrypted local cache</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Text style={styles.storageText}>142 MB</Text>
                  <ChevronRight size={17} color={COLORS.mist} />
                </View>
              </Pressable>
            </View>
          </View>

          {/* Lock App button (NO role switch button in Settings!) */}
          <Pressable
            onPress={() => {
              lockApp();
              router.replace('/lock');
            }}
            style={styles.signOutBtn}
          >
            <Lock size={15} color={COLORS.ink} />
            <Text style={styles.signOutTxt}>Lock App</Text>
          </Pressable>

          {/* Footer: Sign Out + Delete Account */}
          <Pressable
            onPress={() => {
              signOut();
              router.replace('/login');
            }}
            style={styles.signOutBtn}
          >
            <LogOut size={16} color={COLORS.ink} />
            <Text style={styles.signOutTxt}>Sign Out</Text>
          </Pressable>

          <Pressable
            onPress={() => router.push('/settings/delete-account')}
            style={{ alignItems: 'center', paddingVertical: 8 }}
          >
            <Text style={styles.deleteLink}>Delete Account (14-day grace period)</Text>
          </Pressable>
        </View>
      </ScrollView>

      {/* Edit Personal Information Modal Sheet */}
      <Modal visible={editOpen} transparent animationType="slide" onRequestClose={() => setEditOpen(false)}>
        <View style={styles.modalBackdrop}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setEditOpen(false)} />
          <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 18) + 10 }]}>
            <View style={styles.sheetHead}>
              <View>
                <Text style={styles.sheetTitle}>Edit Personal Info</Text>
                <Text style={styles.sheetSub}>Email &amp; Employee ID are managed by your Admin.</Text>
              </View>
              <Pressable onPress={() => setEditOpen(false)} style={styles.closeBtn}>
                <X size={17} color={COLORS.ink2} />
              </Pressable>
            </View>

            <View style={{ gap: 12 }}>
              <View>
                <Text style={styles.fieldLabel}>Full Name</Text>
                <TextInput
                  value={draftName}
                  onChangeText={setDraftName}
                  style={styles.input}
                  placeholder="Your name"
                  placeholderTextColor={COLORS.mist}
                />
              </View>
              <View>
                <Text style={styles.fieldLabel}>Phone Number</Text>
                <TextInput
                  value={draftPhone}
                  onChangeText={setDraftPhone}
                  keyboardType="phone-pad"
                  style={[styles.input, { fontFamily: FONTS.mono }]}
                  placeholder="+33 6 48 12 90 34"
                  placeholderTextColor={COLORS.mist}
                />
              </View>
              <View>
                <Text style={styles.fieldLabel}>Office / City</Text>
                <TextInput
                  value={draftCity}
                  onChangeText={setDraftCity}
                  style={styles.input}
                  placeholder="Paris"
                  placeholderTextColor={COLORS.mist}
                />
              </View>
            </View>

            <View style={styles.sheetActions}>
              <PrimaryButton label="Cancel" variant="outline" onPress={() => setEditOpen(false)} style={{ flex: 1, height: 46 }} />
              <PrimaryButton label="Save Changes" variant="indigo" onPress={handleSaveEdit} style={{ flex: 1, height: 46 }} />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function InfoRow({
  Icon,
  label,
  value,
  iconBg,
  iconColor,
  mono,
  locked,
  divider,
}: {
  Icon: React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;
  label: string;
  value: string;
  iconBg: string;
  iconColor: string;
  mono?: boolean;
  locked?: boolean;
  divider?: boolean;
}) {
  return (
    <View style={[styles.infoRow, divider && styles.sep]}>
      <View style={[styles.iconBox, { backgroundColor: iconBg }]}>
        <Icon size={15} color={iconColor} strokeWidth={2.1} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={[styles.infoValue, mono && { fontFamily: FONTS.mono, fontSize: 13 }]} numberOfLines={1}>
          {value}
        </Text>
      </View>
      {locked && (
        <View style={styles.lockTag}>
          <Lock size={11} color={COLORS.muted} />
          <Text style={styles.lockTagTxt}>Admin</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  headerCard: {
    backgroundColor: COLORS.obsidianCard,
    paddingHorizontal: 18,
    paddingBottom: 22,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    gap: 18,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatarWrap: { position: 'relative' },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 18,
    backgroundColor: COLORS.indigo,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: FONTS.mono,
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  camBadge: {
    position: 'absolute',
    right: -3,
    bottom: -3,
    width: 24,
    height: 24,
    borderRadius: 99,
    backgroundColor: COLORS.obsidianSurface,
    borderWidth: 2,
    borderColor: COLORS.obsidianCard,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileName: {
    fontSize: 19,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.4,
  },
  profileRole: {
    fontSize: 12.5,
    color: COLORS.textDarkMuted,
    marginTop: 2,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  idPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
  },
  idPillText: {
    fontFamily: FONTS.mono,
    fontSize: 10.5,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  activeRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  activeDot: { width: 7, height: 7, borderRadius: 99, backgroundColor: COLORS.emeraldBright },
  activeText: { fontSize: 11.5, fontWeight: '600', color: COLORS.emeraldLight },
  body: { padding: 16, gap: 16 },
  sectionWrap: { gap: 8 },
  sectionHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 2,
  },
  sectionTitle: { fontSize: 13.5, fontWeight: '800', color: COLORS.ink, letterSpacing: -0.2 },
  editLink: { fontSize: 13, fontWeight: '700', color: COLORS.indigo },
  card: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    overflow: 'hidden',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 11.5,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 12.5,
  },
  sep: { borderTopWidth: 1, borderTopColor: COLORS.borderSoft },
  iconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoLabel: { fontSize: 11, fontWeight: '600', color: COLORS.muted },
  infoValue: { fontSize: 13.5, fontWeight: '600', color: COLORS.ink, marginTop: 1 },
  lockTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
    backgroundColor: COLORS.surfaceSub,
  },
  lockTagTxt: { fontSize: 10, fontWeight: '600', color: COLORS.muted },
  rowTitle: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink },
  rowSub: { fontSize: 11.5, color: COLORS.muted, marginTop: 1.5 },
  storageText: { fontFamily: FONTS.mono, fontSize: 11.5, fontWeight: '700', color: COLORS.ink2 },
  utilityRow: { flexDirection: 'row', gap: 10 },
  utilityBtn: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  utilityTxt: { fontSize: 12.5, fontWeight: '700', color: COLORS.ink },
  signOutBtn: {
    height: 48,
    borderRadius: 14,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  signOutTxt: { fontSize: 14, fontWeight: '700', color: COLORS.ink },
  deleteLink: { fontSize: 12.5, fontWeight: '700', color: COLORS.rose },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(7,8,11,0.5)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 20,
    gap: 16,
  },
  sheetHead: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  sheetTitle: { fontSize: 18, fontWeight: '800', color: COLORS.ink },
  sheetSub: { fontSize: 12, color: COLORS.muted, marginTop: 2 },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 9,
    backgroundColor: COLORS.surfaceSub,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fieldLabel: { fontSize: 12, fontWeight: '600', color: COLORS.ink2, marginBottom: 6 },
  input: {
    height: 46,
    borderRadius: 12,
    backgroundColor: COLORS.canvasPure,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    paddingHorizontal: 13,
    fontSize: 14.5,
    color: COLORS.ink,
  },
  sheetActions: { flexDirection: 'row', gap: 10, paddingTop: 4 },
});
