import type { Course } from './types';

export const courses: Course[] = [
  { id: 1, title: 'HTML і CSS з нуля',          teacher: 'Олена Коваль', hours: 24, level: 'початковий', price: 1200 },
  { id: 2, title: 'JavaScript для початківців', teacher: 'Ігор Мельник', hours: 36, level: 'початковий', price: 1800 },
  { id: 3, title: 'TypeScript на практиці',     teacher: 'Марія Шевчук', hours: 20, level: 'середній',   price: 1500 },
  { id: 4, title: 'React: компоненти й стан',   teacher: 'Петро Бондар', hours: 32, level: 'середній',   price: 2400 },
  { id: 5, title: 'Node.js і Express',          teacher: 'Ігор Мельник', hours: 30, level: 'середній',   price: 2200 },
  { id: 6, title: 'Бази даних і ORM',           teacher: 'Марія Шевчук', hours: 28, level: 'просунутий', price: 2600 },
  { id: 7, title: 'Безпека вебзастосунків',     teacher: 'Петро Бондар', hours: 16, level: 'просунутий', price: 2000 },
  { id: 8, title: 'CI/CD та розгортання',       teacher: 'Олена Коваль', hours: 18, level: 'просунутий', price: 1900 },
];