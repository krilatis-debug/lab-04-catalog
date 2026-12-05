import type { Course } from '../types';
import { CourseCard } from './CourseCard';
import { EmptyState } from './EmptyState';

interface CourseListProps {
  courses: Course[];
}

export function CourseList({ courses }: CourseListProps) {
  if (courses.length === 0) {
    return <EmptyState message="За обраними умовами курсів немає" />;
  }
  return (
    <div className="grid">
      {courses.map(course => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}