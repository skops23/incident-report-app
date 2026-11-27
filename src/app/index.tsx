import { Redirect } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { useSession } from '@/lib/session';
export default function Index() {
  const { ready, user } = useSession();
  if (!ready) return <View style={{ flex: 1, justifyContent: 'center', backgroundColor: '#0b0f19' }}><ActivityIndicator color="#38bdf8" /></View>;
  return <Redirect href={user ? '/(app)' : '/(auth)/login'} />;
}
