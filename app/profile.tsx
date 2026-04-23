import { useLocalSearchParams } from 'expo-router';

import ProfileScreen from '../src/screens/ProfileScreen';

function getRouteParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default function ProfileRoute() {
  const params = useLocalSearchParams();
  const userId = getRouteParam(params.userId) ?? 'unknown';

  return <ProfileScreen userId={userId} />;
}
