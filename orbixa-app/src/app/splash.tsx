import React, { useCallback } from 'react';
import { router } from 'expo-router';
import { OrbixaSplashOverlay } from '@/components/OrbixaSplashOverlay';
import { useOrbixa } from '@/context/orbixa-context';

export default function MobileSplashRoute() {
  const { user, isLocked, markSplashSeen } = useOrbixa();

  const handleDone = useCallback(() => {
    markSplashSeen();
    if (!user) {
      router.replace('/welcome');
    } else if (isLocked) {
      router.replace('/lock');
    } else {
      router.replace('/(tabs)');
    }
  }, [isLocked, markSplashSeen, user]);

  return <OrbixaSplashOverlay onDone={handleDone} />;
}
