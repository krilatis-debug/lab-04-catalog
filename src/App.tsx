import { useState } from 'react';
import { courses } from './data';
import { Header } from './components/Header';
import { CourseList } from './components/CourseList';
import { Filter, type LevelFilter } from './components/Filter';
import { SearchBox } from './components/SearchBox';
import { SortSelect, type SortOption } from './components/SortSelect';
import './App.css';

export default function App() {
  const [level, setLevel] = useState<LevelFilter>('всі');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortOption>('default');

  const normalizedQuery = query.trim().toLowerCase();

  // 1. Спочатку фільтруємо за рівнем і пошуковим запитом
  const filtered = courses.filter(course => {
    const matchesLevel = level === 'всі' || course.level === level;
    const matchesQuery =
      normalizedQuery === '' || course.title.toLowerCase().includes(normalizedQuery);
    return matchesLevel && matchesQuery;
  });

  // 2. Потім сортуємо відфільтрований масив (створюючи копію через spread)
  const visible = [...filtered].sort((a, b) => {
    switch (sort) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'hours-asc':
        return a.hours - b.hours;
      case 'hours-desc':
        return b.hours - a.hours;
      default:
        return a.id - b.id;
    }
  });

  return (
    <main className="page">
      <Header
        title="Каталог курсів"
        subtitle="Оберіть напрямок, рівень складності або знайдіть курс за назвою"
      />

      <section className="controls" aria-label="Панель фільтрації та пошуку">
        <Filter value={level} onChange={setLevel} />
        <div className="controls__row">
          <SearchBox value={query} onChange={setQuery} />
          <SortSelect value={sort} onChange={setSort} />
        </div>
      </section>

      <p className="count">Знайдено: {visible.length}</p>
      <CourseList courses={visible} />
    </main>
  );
}