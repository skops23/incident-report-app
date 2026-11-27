import { Redirect, Stack } from 'expo-router';
import { useSession } from '@/lib/session';
export default function AuthLayout() {
  const { ready, user } = useSession();
  if (!ready) return null;
  if (user) return <Redirect href="/(app)" />;
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#0b0f19' } }} />;
}
