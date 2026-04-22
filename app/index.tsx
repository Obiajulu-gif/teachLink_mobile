import { router } from 'expo-router';

import { sampleCourse } from '../src/data/sampleCourse';
import HomeScreen from '../src/screens/HomeScreen';

export default function HomeRoute() {
  return (
    <HomeScreen
      onStartLearning={() =>
        router.push({
          pathname: '/course-viewer',
          params: { courseId: sampleCourse.id },
        })
      }
      onOpenProfile={(userId) =>
        router.push({ pathname: '/profile', params: { userId } })
      }
      onOpenSettings={() => router.push('/settings')}
    />
  );
}
