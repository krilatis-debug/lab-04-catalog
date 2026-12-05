import type { Course } from '../types';
import './CourseCard.css';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const { title, teacher, hours, level, price } = course;
  return (
    <article className="card">
      <h3>{title}</h3>
      <p className="card__meta">{teacher} · {hours} год.</p>
      <p>
        <span className={`badge badge--${level}`}>{level}</span>
      </p>
      <p className="card__price">{price.toLocaleString('uk-UA')} грн</p>
    </article>
  );
}