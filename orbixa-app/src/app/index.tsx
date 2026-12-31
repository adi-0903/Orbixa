import { Redirect } from 'expo-router';
import { useOrbixa } from '@/context/orbixa-context';

export default function EntryRedirect() {
  const { user, isLocked } = useOrbixa();
  if (!user) {
    return <Redirect href="/welcome" />;
  }
  if (isLocked) {
    return <Redirect href="/lock" />;
  }
  return <Redirect href="/(tabs)" />;
}
