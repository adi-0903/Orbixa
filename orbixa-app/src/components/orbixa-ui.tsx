import React, { useState } from 'react';
import { router } from 'expo-router';
import Bell from 'lucide-react-native/icons/bell';
import ChevronLeft from 'lucide-react-native/icons/chevron-left';
import ClipboardCheck from 'lucide-react-native/icons/clipboard-check';
import LayoutGrid from 'lucide-react-native/icons/layout-grid';
import MessageSquare from 'lucide-react-native/icons/message-square';
import Plus from 'lucide-react-native/icons/plus';
import Search from 'lucide-react-native/icons/search';
import User from 'lucide-react-native/icons/user';
import Users from 'lucide-react-native/icons/users';
import X from 'lucide-react-native/icons/x';
import {
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ViewStyle,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

/** Signature Orbixa Neon Chat Emblem */
export function OrbixaEmblem({ size = 44 }: { size?: number; dark?: boolean }) {
  const radius = Math.max(8, Math.round(size * 0.26));
  return (
    <Image
      source={require('@/assets/images/orbixa-icon.png')}
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        backgroundColor: '#040B20',
      }}
      resizeMode="cover"
      accessibilityLabel="Orbixa logo"
    />
  );
}

/** Clean Page Header (light or dark) with optional Back arrow & right actions */
export function BlueprintHeader({
  eyebrow,
  title,
  right,
  dark = false,
  onBack,
  subtitle,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  dark?: boolean;
  onBack?: () => void;
  children?: React.ReactNode;
}) {
  const insets = useSafeAreaInsets();
  const bg = dark ? COLORS.obsidian : COLORS.surface;
  const border = dark ? 'rgba(255,255,255,0.1)' : COLORS.border;
  const titleColor = dark ? '#FFFFFF' : COLORS.ink;
  const eyebrowColor = dark ? COLORS.emeraldLight : COLORS.indigo;

  return (
    <View
      style={[
        styles.bpHeader,
        {
          backgroundColor: bg,
          borderBottomColor: border,
          paddingTop: Math.max(insets.top, 12) + 8,
        },
      ]}
    >
      <View style={styles.bpRow}>
        <View style={styles.bpLeft}>
          {onBack && (
            <Pressable
              onPress={onBack}
              style={[
                styles.backBtn,
                dark
                  ? { backgroundColor: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.14)' }
                  : { backgroundColor: COLORS.canvas, borderColor: COLORS.border },
              ]}
              accessibilityLabel="Go back"
            >
              <ChevronLeft size={19} color={dark ? '#FFFFFF' : COLORS.ink} strokeWidth={2.2} />
            </Pressable>
          )}
          <View style={{ flex: 1 }}>
            {eyebrow ? (
              <Text style={[styles.eyebrow, { color: eyebrowColor }]} numberOfLines={1}>
                {eyebrow}
              </Text>
            ) : null}
            <Text style={[styles.bpTitle, { color: titleColor, fontSize: onBack ? 20 : 27 }]} numberOfLines={1}>
              {title}
            </Text>
            {subtitle ? (
              <Text style={[styles.bpSubtitle, { color: dark ? COLORS.textDarkDim : COLORS.muted }]} numberOfLines={1}>
                {subtitle}
              </Text>
            ) : null}
          </View>
        </View>
        {right ? <View style={styles.bpRight}>{right}</View> : null}
      </View>
      {children}
    </View>
  );
}

/** Upgraded Floating Navbar: 5 clearly labeled tabs + numeric badges + Quick-Jump '+' Menu */
export function OrbitalDock({
  activeTab,
  onSelect,
  unreadChats = 0,
  unreadActivity = 0,
  isManager = false,
}: {
  activeTab: string;
  onSelect: (tab: 'index' | 'channels' | 'activity' | 'people' | 'settings') => void;
  unreadChats?: number;
  unreadActivity?: number;
  isManager?: boolean;
}) {
  const insets = useSafeAreaInsets();
  const [quickOpen, setQuickOpen] = useState(false);

  const items: {
    key: 'index' | 'channels' | 'activity' | 'people' | 'settings';
    label: string;
    Icon: React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>;
    badge?: number;
  }[] = [
    { key: 'index', label: 'Chats', Icon: MessageSquare, badge: unreadChats },
    { key: 'channels', label: 'Groups', Icon: Users },
    { key: 'activity', label: 'Activity', Icon: Bell, badge: unreadActivity },
    { key: 'people', label: 'Team', Icon: LayoutGrid },
    { key: 'settings', label: 'Profile', Icon: User },
  ];

  const quickActions = [
    {
      label: 'Search Everything',
      sub: 'Find people, groups, or messages',
      Icon: Search,
      bg: COLORS.indigoSoft,
      color: COLORS.indigo,
      onPress: () => router.push('/search'),
    },
    {
      label: 'Create New Group',
      sub: 'Start a private or team group',
      Icon: Users,
      bg: COLORS.emeraldSoft,
      color: COLORS.emerald,
      onPress: () => router.push('/create-channel'),
    },
    {
      label: 'Tasks & Approvals',
      sub: 'Review items waiting for you',
      Icon: ClipboardCheck,
      bg: COLORS.amberSoft,
      color: COLORS.amber,
      onPress: () => router.push('/tasks'),
    },
    ...(isManager
      ? [
          {
            label: 'Manage My Department',
            sub: 'Sub-teams, invites & announcements',
            Icon: LayoutGrid,
            bg: COLORS.surfaceSub,
            color: COLORS.ink,
            onPress: () => router.push('/dept/overview'),
          },
        ]
      : []),
  ];

  return (
    <>
      <View
        pointerEvents="box-none"
        style={[
          styles.dockWrap,
          { bottom: Math.max(insets.bottom, 10) },
        ]}
      >
        <View style={styles.dockOuter}>
          <View style={styles.dock}>
            {items.map(({ key, label, Icon, badge }) => {
              const active = activeTab === key;
              return (
                <Pressable
                  key={key}
                  onPress={() => onSelect(key)}
                  accessibilityRole="tab"
                  accessibilityLabel={label}
                  accessibilityState={{ selected: active }}
                  style={({ pressed }) => [
                    styles.dockBtn,
                    active && styles.dockBtnActive,
                    pressed && { opacity: 0.85 },
                  ]}
                >
                  <View style={styles.iconWrap}>
                    <Icon
                      size={18}
                      color={active ? '#FFFFFF' : '#CBD5E1'}
                      strokeWidth={active ? 2.3 : 1.9}
                    />
                    {badge && badge > 0 ? (
                      <View style={styles.badge}>
                        <Text style={styles.badgeTxt}>{badge > 9 ? '9+' : badge}</Text>
                      </View>
                    ) : null}
                  </View>
                  <Text style={[styles.dockLabel, active && styles.dockLabelActive]}>
                    {label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* One-tap Quick Jump '+' Menu button */}
          <Pressable
            onPress={() => setQuickOpen(true)}
            accessibilityLabel="Quick navigation menu"
            style={({ pressed }) => [styles.fab, pressed && { transform: [{ scale: 0.94 }] }]}
          >
            <Plus size={22} color="#FFFFFF" strokeWidth={2.5} />
          </Pressable>
        </View>
      </View>

      {/* Quick Jump Sheet */}
      <Modal visible={quickOpen} transparent animationType="fade" onRequestClose={() => setQuickOpen(false)}>
        <View style={styles.modalBackdrop}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setQuickOpen(false)} />
          <View style={[styles.quickSheet, { paddingBottom: Math.max(insets.bottom, 18) + 8 }]}>
            <View style={styles.quickHead}>
              <Text style={styles.quickTitle}>Quick Jump</Text>
              <Pressable onPress={() => setQuickOpen(false)} style={styles.quickClose}>
                <X size={16} color={COLORS.ink2} />
              </Pressable>
            </View>

            <View style={{ gap: 8 }}>
              {quickActions.map((a) => (
                <Pressable
                  key={a.label}
                  onPress={() => {
                    setQuickOpen(false);
                    a.onPress();
                  }}
                  style={({ pressed }) => [styles.quickRow, pressed && { backgroundColor: COLORS.canvas }]}
                >
                  <View style={[styles.quickIcon, { backgroundColor: a.bg }]}>
                    <a.Icon size={18} color={a.color} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.quickRowTitle}>{a.label}</Text>
                    <Text style={styles.quickRowSub}>{a.sub}</Text>
                  </View>
                </Pressable>
              ))}
            </View>

            <View style={styles.quickTabsRow}>
              {items.map(({ key, label }) => (
                <Pressable
                  key={key}
                  onPress={() => {
                    setQuickOpen(false);
                    onSelect(key);
                  }}
                  style={[styles.jumpChip, activeTab === key && styles.jumpChipOn]}
                >
                  <Text style={[styles.jumpChipTxt, activeTab === key && { color: '#FFFFFF' }]}>
                    {label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

/** Clean Rounded-Square Avatar */
export function AvatarTile({
  initials,
  size = 40,
  bg = COLORS.obsidianCard,
  fg = '#FFFFFF',
  borderColor,
  online,
  radius = 12,
}: {
  initials: string;
  size?: number;
  bg?: string;
  fg?: string;
  borderColor?: string;
  online?: boolean;
  radius?: number;
}) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        backgroundColor: bg,
        borderWidth: borderColor ? 1 : 0,
        borderColor: borderColor || 'transparent',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text
        style={{
          fontFamily: FONTS.sans,
          fontSize: Math.max(11, Math.round(size * 0.32)),
          fontWeight: '700',
          color: fg,
        }}
      >
        {initials}
      </Text>
      {online !== undefined && online && (
        <View
          style={{
            position: 'absolute',
            right: -2,
            bottom: -2,
            width: 11,
            height: 11,
            borderRadius: 99,
            backgroundColor: COLORS.emeraldBright,
            borderWidth: 2,
            borderColor: COLORS.surface,
          }}
        />
      )}
    </View>
  );
}

/** Plain status pill */
export function StatusPill({
  label,
  tone = 'slate',
}: {
  label: string;
  tone?: 'emerald' | 'indigo' | 'amber' | 'rose' | 'slate' | 'darkEmerald';
}) {
  const palette = {
    emerald: { bg: COLORS.emeraldSoft, border: COLORS.emeraldBorder, fg: COLORS.emeraldDark },
    darkEmerald: { bg: 'rgba(16,185,129,0.18)', border: 'rgba(110,231,183,0.35)', fg: COLORS.emeraldLight },
    indigo: { bg: COLORS.indigoSoft, border: 'rgba(59,72,232,0.24)', fg: COLORS.indigo },
    amber: { bg: COLORS.amberSoft, border: COLORS.amberBorder, fg: COLORS.amberText },
    rose: { bg: COLORS.roseSoft, border: COLORS.roseBorder, fg: COLORS.rose },
    slate: { bg: COLORS.surfaceSub, border: COLORS.border, fg: COLORS.ink2 },
  }[tone];

  return (
    <View
      style={{
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 99,
        backgroundColor: palette.bg,
        borderWidth: 1,
        borderColor: palette.border,
      }}
    >
      <Text
        style={{
          fontSize: 10.5,
          fontWeight: '700',
          color: palette.fg,
        }}
      >
        {label}
      </Text>
    </View>
  );
}

/** Segmented Equalizer Waveform for voice notes */
export function EqWaveform({ played = 8, total = 14 }: { played?: number; total?: number }) {
  const heights = [8, 14, 18, 11, 16, 19, 12, 9, 15, 11, 17, 10, 14, 7];
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 2.5, height: 20 }}>
      {heights.slice(0, total).map((h, i) => (
        <View
          key={i}
          style={{
            width: 3,
            height: h,
            borderRadius: 1.5,
            backgroundColor: i < played ? COLORS.indigo : '#CBD5E1',
          }}
        />
      ))}
    </View>
  );
}

export function PrimaryButton({
  label,
  onPress,
  variant = 'dark',
  icon,
  style,
  disabled,
}: {
  label: string;
  onPress: () => void;
  variant?: 'dark' | 'white' | 'indigo' | 'emerald' | 'outline' | 'rose';
  icon?: React.ReactNode;
  style?: ViewStyle;
  disabled?: boolean;
}) {
  const map = {
    dark: { bg: COLORS.ink, fg: '#FFFFFF', border: COLORS.ink },
    white: { bg: '#FFFFFF', fg: COLORS.obsidian, border: '#FFFFFF' },
    indigo: { bg: COLORS.indigo, fg: '#FFFFFF', border: COLORS.indigo },
    emerald: { bg: COLORS.emeraldBtn, fg: '#FFFFFF', border: COLORS.emeraldBtn },
    outline: { bg: COLORS.surface, fg: COLORS.ink, border: COLORS.borderStrong },
    rose: { bg: COLORS.roseSoft, fg: COLORS.rose, border: COLORS.roseBorder },
  }[variant];

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.btn,
        {
          backgroundColor: map.bg,
          borderColor: map.border,
          opacity: disabled ? 0.5 : pressed ? 0.88 : 1,
        },
        style,
      ]}
    >
      {icon}
      <Text style={[styles.btnLabel, { color: map.fg }]}>{label}</Text>
    </Pressable>
  );
}

/** Tiny inline lock SVG for security footers */
export function MiniLock({ color = COLORS.emerald }: { color?: string }) {
  return (
    <Svg width={12} height={12} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6.5 11h11A2.5 2.5 0 0 1 20 13.5v5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 18.5v-5A2.5 2.5 0 0 1 6.5 11z"
        stroke={color}
        strokeWidth={2.2}
      />
      <Path d="M8 11V7a4 4 0 0 1 8 0v4" stroke={color} strokeWidth={2.2} strokeLinecap="round" />
    </Svg>
  );
}

const styles = StyleSheet.create({
  bpHeader: {
    paddingHorizontal: 16,
    paddingBottom: 13,
    borderBottomWidth: 1,
  },
  bpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  bpLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  bpRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: '700',
  },
  bpTitle: {
    fontWeight: '800',
    letterSpacing: -0.6,
  },
  bpSubtitle: {
    fontSize: 11.5,
    fontWeight: '500',
    marginTop: 1,
  },
  dockWrap: {
    position: 'absolute',
    left: 12,
    right: 12,
    alignItems: 'center',
    zIndex: 50,
  },
  dockOuter: {
    width: '100%',
    maxWidth: 440,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dock: {
    flex: 1,
    height: 64,
    borderRadius: 22,
    backgroundColor: COLORS.obsidianCard,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 5,
    shadowColor: '#080A0F',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 14,
  },
  dockBtn: {
    flex: 1,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  dockBtnActive: {
    backgroundColor: COLORS.indigo,
  },
  iconWrap: { position: 'relative', alignItems: 'center', justifyContent: 'center' },
  badge: {
    position: 'absolute',
    top: -6,
    right: -10,
    minWidth: 16,
    height: 16,
    paddingHorizontal: 4,
    borderRadius: 99,
    backgroundColor: '#E11D48',
    borderWidth: 1.5,
    borderColor: COLORS.obsidianCard,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeTxt: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
  },
  dockLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#CBD5E1',
  },
  dockLabelActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  fab: {
    width: 54,
    height: 54,
    borderRadius: 19,
    backgroundColor: COLORS.indigo,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.indigo,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 14,
    elevation: 12,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(7,8,11,0.52)',
    justifyContent: 'flex-end',
  },
  quickSheet: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 18,
    paddingTop: 18,
    gap: 14,
  },
  quickHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  quickTitle: { fontSize: 18, fontWeight: '800', color: COLORS.ink },
  quickClose: { width: 32, height: 32, borderRadius: 9, backgroundColor: COLORS.surfaceSub, alignItems: 'center', justifyContent: 'center' },
  quickRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.borderSoft,
  },
  quickIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  quickRowTitle: { fontSize: 14, fontWeight: '700', color: COLORS.ink },
  quickRowSub: { fontSize: 12, color: COLORS.muted, marginTop: 1 },
  quickTabsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, paddingTop: 4 },
  jumpChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 99,
    backgroundColor: COLORS.surfaceSub,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  jumpChipOn: { backgroundColor: COLORS.obsidianCard, borderColor: COLORS.obsidianCard },
  jumpChipTxt: { fontSize: 11.5, fontWeight: '700', color: COLORS.ink2 },
  btn: {
    height: 50,
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 18,
  },
  btnLabel: {
    fontSize: 14.5,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
});
