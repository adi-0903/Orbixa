import React from 'react';
import { Redirect, Tabs, router } from 'expo-router';
import { OrbitalDock } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';

export default function TabsLayout() {
  const { conversations, activity, user, isLocked } = useOrbixa();
  if (!user) {
    return <Redirect href="/welcome" />;
  }
  if (isLocked) {
    return <Redirect href="/lock" />;
  }
  const unreadChats = conversations.reduce((sum, c) => sum + c.unread, 0);
  const unreadActivity = activity.filter((a) => a.unread).length;

  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={({ state }) => {
        const current = state.routes[state.index]?.name || 'index';
        return (
          <OrbitalDock
            activeTab={current}
            unreadChats={unreadChats}
            unreadActivity={unreadActivity}
            isManager={user?.role === 'DEPT_MGR'}
            onSelect={(tab) => {
              router.replace(tab === 'index' ? '/(tabs)' : (`/(tabs)/${tab}` as never));
            }}
          />
        );
      }}
    >
      <Tabs.Screen name="index" />
      <Tabs.Screen name="channels" />
      <Tabs.Screen name="activity" />
      <Tabs.Screen name="people" />
      <Tabs.Screen name="settings" />
    </Tabs>
  );
}
