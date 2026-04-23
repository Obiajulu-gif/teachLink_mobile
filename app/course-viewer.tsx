import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import CourseViewerScreen from '../src/screens/CourseViewerScreen';
import { sampleCourse } from '../src/data/sampleCourse';

function getRouteParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default function CourseViewerRoute() {
  const params = useLocalSearchParams();
  const courseId = getRouteParam(params.courseId);
  const initialLessonId = getRouteParam(params.initialLessonId);

  if (courseId && courseId !== sampleCourse.id) {
    return (
      <View style={styles.emptyState}>
        <Text style={styles.title}>Course not found</Text>
        <Text style={styles.description}>
          The requested course is not available on this device.
        </Text>
      </View>
    );
  }

  return (
    <CourseViewerScreen
      course={sampleCourse}
      initialLessonId={initialLessonId}
      onBack={() => {
        if (router.canGoBack()) {
          router.back();
          return;
        }

        router.replace('/');
      }}
    />
  );
}

const styles = StyleSheet.create({
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    padding: 24,
  },
  title: {
    color: '#111827',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
  },
  description: {
    color: '#6b7280',
    fontSize: 16,
    textAlign: 'center',
  },
});
