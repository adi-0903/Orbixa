import React, { useCallback, useEffect, useRef, useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import {
  Animated,
  Easing,
  Image,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface OrbixaSplashOverlayProps {
  onDone: () => void;
}

export function OrbixaSplashOverlay({ onDone }: OrbixaSplashOverlayProps) {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const [overlayOpacity] = useState(() => new Animated.Value(1));
  // Logo starts fully visible (opacity 1) from frame 1 so it never flashes blank
  const [logoScale] = useState(() => new Animated.Value(0.86));
  const [nameOpacity] = useState(() => new Animated.Value(0));
  const [nameY] = useState(() => new Animated.Value(16));
  const [tagOpacity] = useState(() => new Animated.Value(0));
  const [tagY] = useState(() => new Animated.Value(12));
  const [progress] = useState(() => new Animated.Value(0));

  const dismissedRef = useRef(false);
  const hidNativeRef = useRef(false);

  const hideNativeOnce = useCallback(() => {
    if (hidNativeRef.current) return;
    hidNativeRef.current = true;
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  const dismiss = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    Animated.timing(overlayOpacity, {
      toValue: 0,
      duration: 360,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start(() => {
      onDone();
    });
  }, [onDone, overlayOpacity]);

  useEffect(() => {
    hideNativeOnce();

    // Choreography:
    // 1. Logo emblem pops cleanly in place immediately (0ms)
    // 2. "Orbixa" name fades & glides up (320ms)
    // 3. "Chat • Collaborate • Manage" tagline fades & glides up (620ms)
    const sequence = Animated.parallel([
      Animated.spring(logoScale, {
        toValue: 1,
        friction: 6.5,
        tension: 52,
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.delay(320),
        Animated.parallel([
          Animated.timing(nameOpacity, {
            toValue: 1,
            duration: 420,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
          Animated.timing(nameY, {
            toValue: 0,
            duration: 420,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
        ]),
      ]),
      Animated.sequence([
        Animated.delay(620),
        Animated.parallel([
          Animated.timing(tagOpacity, {
            toValue: 1,
            duration: 420,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
          Animated.timing(tagY, {
            toValue: 0,
            duration: 420,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
        ]),
      ]),
      Animated.timing(progress, {
        toValue: 1,
        duration: 2150,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: false,
      }),
    ]);

    sequence.start();

    const exitTimer = setTimeout(() => {
      dismiss();
    }, 2400);

    return () => {
      clearTimeout(exitTimer);
      sequence.stop();
    };
  }, [dismiss, hideNativeOnce, logoScale, nameOpacity, nameY, progress, tagOpacity, tagY]);

  const barWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <Animated.View
      onLayout={hideNativeOnce}
      style={[StyleSheet.absoluteFill, styles.overlay, { opacity: overlayOpacity }]}
      accessibilityLabel="Orbixa splash screen"
    >
      <StatusBar style="dark" />
      <Pressable
        style={styles.pressable}
        onPress={dismiss}
        accessibilityRole="button"
        accessibilityLabel="Tap to continue"
      >
        {/* Clean full-bleed ethereal glassmorphic waves background */}
        <Image
          source={require('@/assets/images/auth-bg.jpg')}
          style={{ position: 'absolute', top: 0, left: 0, width, height }}
          resizeMode="cover"
          fadeDuration={0}
        />

        {/* Soft luminous center wash so logo, name, and tagline pop cleanly */}
        <LinearGradient
          colors={['rgba(255,255,255,0.22)', 'rgba(248,250,255,0.52)', 'rgba(238,242,255,0.26)']}
          locations={[0, 0.5, 1]}
          style={{ position: 'absolute', top: 0, left: 0, width, height }}
          pointerEvents="none"
        />

        {/* Center stack: 1. Logo → 2. Name → 3. Tagline */}
        <View style={styles.center}>
          <Animated.View style={[styles.iconShadow, { transform: [{ scale: logoScale }] }]}>
            <View style={styles.iconFrame}>
              <Image
                source={require('@/assets/images/orbixa-icon.png')}
                style={styles.iconImg}
                resizeMode="cover"
                fadeDuration={0}
                accessibilityLabel="Orbixa logo"
              />
            </View>
          </Animated.View>

          <Animated.View
            style={{
              opacity: nameOpacity,
              transform: [{ translateY: nameY }],
              marginTop: 22,
            }}
          >
            <Text style={styles.brandName}>
              Orb<Text style={styles.brandI}>i</Text>xa
            </Text>
          </Animated.View>

          <Animated.View
            style={[
              styles.taglineRow,
              {
                opacity: tagOpacity,
                transform: [{ translateY: tagY }],
              },
            ]}
          >
            <Text style={styles.taglineText}>Chat</Text>
            <View style={[styles.dot, { backgroundColor: '#06B6D4' }]} />
            <Text style={styles.taglineText}>Collaborate</Text>
            <View style={[styles.dot, { backgroundColor: '#7C3AED' }]} />
            <Text style={styles.taglineText}>Manage</Text>
          </Animated.View>
        </View>

        {/* Minimal slim progress bar at bottom */}
        <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 22) + 26 }]}>
          <View style={styles.track}>
            <Animated.View style={[styles.fillWrap, { width: barWidth }]}>
              <LinearGradient
                colors={['#8B5CF6', '#4F46E5', '#06B6D4']}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 0.5 }}
                style={StyleSheet.absoluteFill}
              />
            </Animated.View>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    zIndex: 9999,
    elevation: 9999,
    backgroundColor: '#EEF2FF',
  },
  pressable: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  iconShadow: {
    borderRadius: 30,
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.28,
    shadowRadius: 28,
    elevation: 16,
  },
  iconFrame: {
    width: 108,
    height: 108,
    borderRadius: 28,
    padding: 3,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconImg: {
    width: 102,
    height: 102,
    borderRadius: 25,
    backgroundColor: '#040B20',
  },
  brandName: {
    fontSize: 44,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -1.6,
    lineHeight: 50,
  },
  brandI: {
    color: '#4F46E5',
  },
  taglineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 8,
  },
  taglineText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#475569',
    letterSpacing: 0.2,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 99,
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
  },
  track: {
    width: 136,
    height: 4,
    borderRadius: 99,
    backgroundColor: 'rgba(79,70,229,0.14)',
    overflow: 'hidden',
  },
  fillWrap: {
    height: '100%',
    borderRadius: 99,
    overflow: 'hidden',
  },
});
