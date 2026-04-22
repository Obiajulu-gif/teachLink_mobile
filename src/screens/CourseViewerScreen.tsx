import React from 'react';
import MobileCourseViewer from '../components/mobile/MobileCourseViewer';
import { Course } from '../types/course';

interface CourseViewerScreenProps {
  course: Course;
  initialLessonId?: string;
  onBack?: () => void;
}

export default function CourseViewerScreen({
  course,
  initialLessonId,
  onBack,
}: CourseViewerScreenProps) {
  return (
    <MobileCourseViewer
      course={course}
      initialLessonId={initialLessonId}
      onBack={onBack}
    />
  );
}
