import React, { useState } from 'react';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import ArrowRight from 'lucide-react-native/icons/arrow-right';
import Check from 'lucide-react-native/icons/check';
import ChevronLeft from 'lucide-react-native/icons/chevron-left';
import Eye from 'lucide-react-native/icons/eye';
import EyeOff from 'lucide-react-native/icons/eye-off';
import Lock from 'lucide-react-native/icons/lock';
import Mail from 'lucide-react-native/icons/mail';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

export default function EmployeeLoginScreen() {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const { workspace, workspaceSlug, signInAsRole, showToast } = useOrbixa();
  const [method, setMethod] = useState<'password' | 'otp'>('password');
  const [email, setEmail] = useState('maya.sato@kestrel.co');
  const [password, setPassword] = useState('demo1234');
  const [rememberMe, setRememberMe] = useState(true);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [showPw, setShowPw] = useState(false);

  const heroHeight = Math.max(230, Math.round(height * 0.34));

  const handleSubmit = () => {
    const clean = email.trim().toLowerCase();
    if (!clean.includes('@')) {
      showToast('Enter your corporate work email.');
      return;
    }
    if (method === 'otp' && !otpSent) {
      setOtpSent(true);
      showToast(`Preview 6-digit code sent to ${clean} (enter any 6 digits).`);
      return;
    }
    if (method === 'otp' && otp.trim().length !== 6) {
      showToast('Enter the 6-digit code.');
      return;
    }
    if (method === 'password' && password.trim().length < 4) {
      showToast('Enter at least 4 characters (demo mode).');
      return;
    }
    const isMgr = clean.includes('maya') || clean.includes('hannah') || clean.includes('mgr');
    signInAsRole(isMgr ? 'DEPT_MGR' : 'EMPLOYEE', clean);
    router.replace('/(tabs)');
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {/* Top 3D floating header */}
          <View
            style={[
              styles.heroWrap,
              { width, height: heroHeight, paddingTop: Math.max(insets.top, 20) + 10 },
            ]}
          >
            <Image
              source={require('@/assets/images/login-hero-3d.jpg')}
              style={{ position: 'absolute', top: 0, left: 0, width, height: heroHeight }}
              resizeMode="cover"
              fadeDuration={0}
              accessibilityLabel="Orbixa 3D messaging header"
            />
            <LinearGradient
              colors={['rgba(19,16,56,0.28)', 'rgba(19,16,56,0.06)', 'rgba(19,16,56,0.14)']}
              style={{ position: 'absolute', top: 0, left: 0, width, height: heroHeight }}
              pointerEvents="none"
            />

            {router.canGoBack() && (
              <Pressable
                onPress={() => router.back()}
                style={styles.backBtn}
                accessibilityLabel="Back to Welcome"
              >
                <ChevronLeft size={19} color="#FFFFFF" strokeWidth={2.4} />
              </Pressable>
            )}

            <View style={styles.heroCopy}>
              <Text style={styles.heroTitle}>
                Log in to stay{'\n'}
                <Text style={styles.heroAccent}>connected</Text> with{'\n'}
                your team.
              </Text>
            </View>
          </View>

          {/* Curved overlapping white login sheet */}
          <View
            style={[
              styles.sheet,
              { paddingBottom: Math.max(insets.bottom, 20) + 18 },
            ]}
          >
            <Text style={styles.sheetTitle}>Login</Text>

            {/* Compact workspace pill */}
            <View style={styles.wsCard}>
              <View style={styles.wsLeft}>
                <View style={styles.wsBadge}>
                  <Text style={styles.wsBadgeText}>{workspace.initials}</Text>
                </View>
                <View>
                  <View style={styles.wsNameRow}>
                    <Text style={styles.wsName}>{workspace.name}</Text>
                    <View style={styles.onlineDot} />
                  </View>
                  <Text style={styles.wsUrl}>{workspaceSlug}</Text>
                </View>
              </View>
              <Pressable onPress={() => router.push('/workspace-lookup')} style={styles.switchBtn}>
                <Text style={styles.switchText}>Switch</Text>
              </Pressable>
            </View>

            {/* Password / Email OTP pill switch */}
            <View style={styles.pillSw}>
              <Pressable
                onPress={() => {
                  setMethod('password');
                  setOtpSent(false);
                }}
                style={[styles.pillOpt, method === 'password' && styles.pillOptOn]}
              >
                <Text style={[styles.pillTxt, method === 'password' && styles.pillTxtOn]}>
                  Password
                </Text>
              </Pressable>
              <Pressable
                onPress={() => setMethod('otp')}
                style={[styles.pillOpt, method === 'otp' && styles.pillOptOn]}
              >
                <Text style={[styles.pillTxt, method === 'otp' && styles.pillTxtOn]}>
                  Email OTP
                </Text>
              </Pressable>
            </View>

            {/* Inputs */}
            <View style={styles.form}>
              <View style={styles.fieldWrap}>
                <Mail size={17} color="#64748B" strokeWidth={2} />
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  placeholder="Enter your work email"
                  placeholderTextColor="#94A3B8"
                  style={styles.input}
                />
              </View>

              {method === 'password' ? (
                <View style={styles.fieldWrap}>
                  <Lock size={17} color="#64748B" strokeWidth={2} />
                  <TextInput
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPw}
                    placeholder="Enter your password"
                    placeholderTextColor="#94A3B8"
                    style={styles.input}
                  />
                  <Pressable onPress={() => setShowPw((v) => !v)} hitSlop={8}>
                    {showPw ? (
                      <EyeOff size={18} color="#94A3B8" />
                    ) : (
                      <Eye size={18} color="#94A3B8" />
                    )}
                  </Pressable>
                </View>
              ) : (
                <View style={styles.otpBox}>
                  <Text style={styles.otpInfo}>
                    {otpSent
                      ? `Enter the 6-digit code sent to ${email}.`
                      : `We’ll email a 6-digit login code to ${email || 'your work email'}.`}
                  </Text>
                  {otpSent && (
                    <TextInput
                      value={otp}
                      onChangeText={(t) => setOtp(t.replace(/\D/g, '').slice(0, 6))}
                      keyboardType="number-pad"
                      maxLength={6}
                      placeholder="000000"
                      placeholderTextColor="#94A3B8"
                      style={styles.otpInput}
                    />
                  )}
                </View>
              )}
            </View>

            {/* Remember me + Forgot Password */}
            <View style={styles.metaRow}>
              <Pressable
                onPress={() => setRememberMe((v) => !v)}
                style={styles.rememberRow}
                hitSlop={6}
              >
                <View style={[styles.checkbox, rememberMe && styles.checkboxOn]}>
                  {rememberMe && <Check size={12} color="#FFFFFF" strokeWidth={3} />}
                </View>
                <Text style={styles.rememberText}>Remember me</Text>
              </Pressable>

              <Pressable onPress={() => router.push('/forgot-password')} hitSlop={6}>
                <Text style={styles.forgot}>Forgot Password?</Text>
              </Pressable>
            </View>

            {/* Demo quick-pick pills */}
            <View style={styles.demoRow}>
              <Pressable
                onPress={() => setEmail('maya.sato@kestrel.co')}
                style={[styles.demoPill, email.includes('maya') && styles.demoPillOn]}
              >
                <Text style={[styles.demoPillTxt, email.includes('maya') && styles.demoPillTxtOn]}>
                  Manager Demo
                </Text>
              </Pressable>
              <Pressable
                onPress={() => setEmail('claire.moreau@kestrel.co')}
                style={[styles.demoPill, email.includes('claire') && styles.demoPillOn]}
              >
                <Text style={[styles.demoPillTxt, email.includes('claire') && styles.demoPillTxtOn]}>
                  Employee Demo
                </Text>
              </Pressable>
            </View>

            {/* Primary Login pill CTA */}
            <Pressable
              onPress={handleSubmit}
              style={({ pressed }) => [styles.ctaShadow, pressed && { opacity: 0.92, transform: [{ scale: 0.99 }] }]}
              accessibilityRole="button"
              accessibilityLabel="Login"
            >
              <LinearGradient
                colors={['#4F46E5', '#7C3AED', '#06B6D4']}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 0.5 }}
                style={styles.ctaGrad}
              >
                <Text style={styles.ctaText}>
                  {method === 'otp' && !otpSent ? 'Send Email Code' : 'Login'}
                </Text>
                <ArrowRight size={18} color="#FFFFFF" strokeWidth={2.4} />
              </LinearGradient>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#FFFFFF' },
  heroWrap: {
    width: '100%',
    backgroundColor: '#312E81',
    paddingHorizontal: 22,
    paddingBottom: 40,
    justifyContent: 'space-between',
    overflow: 'hidden',
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.28)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroCopy: {
    maxWidth: '58%',
    marginTop: 'auto',
  },
  heroTitle: {
    fontSize: 25,
    fontWeight: '800',
    color: '#FFFFFF',
    lineHeight: 31,
    letterSpacing: -0.7,
  },
  heroAccent: {
    color: '#67E8F9',
  },
  sheet: {
    flex: 1,
    marginTop: -28,
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingTop: 26,
    shadowColor: '#1E1B4B',
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.14,
    shadowRadius: 20,
    elevation: 16,
  },
  sheetTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0F172A',
    textAlign: 'center',
    letterSpacing: -0.7,
    marginBottom: 18,
  },
  wsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    borderRadius: 15,
    backgroundColor: '#F5F7FC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 16,
  },
  wsLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  wsBadge: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: '#1E1B4B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  wsBadgeText: {
    fontFamily: FONTS.mono,
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  wsNameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  wsName: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink },
  onlineDot: { width: 6, height: 6, borderRadius: 99, backgroundColor: COLORS.emerald },
  wsUrl: { fontFamily: FONTS.mono, fontSize: 10.5, color: COLORS.muted },
  switchBtn: {
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 9,
    backgroundColor: '#EEF2FF',
  },
  switchText: { fontSize: 12, fontWeight: '700', color: '#4F46E5' },
  pillSw: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 99,
    backgroundColor: '#F1F5F9',
    marginBottom: 16,
  },
  pillOpt: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 99,
    alignItems: 'center',
  },
  pillOptOn: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  pillTxt: { fontSize: 13, fontWeight: '600', color: '#64748B' },
  pillTxtOn: { color: '#0F172A', fontWeight: '700' },
  form: { gap: 13 },
  fieldWrap: {
    height: 52,
    borderRadius: 14,
    backgroundColor: '#F3F5FA',
    borderWidth: 1,
    borderColor: '#E5E9F2',
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#0F172A',
    fontWeight: '500',
  },
  otpBox: {
    padding: 14,
    borderRadius: 14,
    backgroundColor: '#F3F5FA',
    borderWidth: 1,
    borderColor: '#E5E9F2',
    gap: 10,
  },
  otpInfo: { fontSize: 12.5, color: '#475569', lineHeight: 18 },
  otpInput: {
    height: 48,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    textAlign: 'center',
    fontFamily: FONTS.mono,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 6,
    color: '#0F172A',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 14,
  },
  rememberRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  checkboxOn: {
    backgroundColor: '#4F46E5',
    borderColor: '#4F46E5',
  },
  rememberText: { fontSize: 12.5, fontWeight: '500', color: '#475569' },
  forgot: { fontSize: 12.5, fontWeight: '700', color: '#4F46E5' },
  demoRow: { flexDirection: 'row', gap: 8, marginTop: 16, justifyContent: 'center' },
  demoPill: {
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 99,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  demoPillOn: { backgroundColor: '#EEF2FF', borderColor: 'rgba(79,70,229,0.4)' },
  demoPillTxt: { fontSize: 11.5, fontWeight: '600', color: '#64748B' },
  demoPillTxtOn: { color: '#4F46E5', fontWeight: '700' },
  ctaShadow: {
    width: '100%',
    borderRadius: 99,
    marginTop: 22,
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.34,
    shadowRadius: 20,
    elevation: 10,
  },
  ctaGrad: {
    height: 54,
    borderRadius: 99,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  ctaText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.2,
  },
});
