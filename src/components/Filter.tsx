import type { Level } from '../types';

export type LevelFilter = Level | 'всі';

interface FilterProps {
  value: LevelFilter;
  onChange: (value: LevelFilter) => void;
}

const options: LevelFilter[] = ['всі', 'початковий', 'середній', 'просунутий'];

export function Filter({ value, onChange }: FilterProps) {
  return (
    <div role="group" aria-label="Фільтр за рівнем" className="filter">
      {options.map(option => (
        <button
          key={option}
          type="button"
          aria-pressed={option === value}
          className={option === value ? 'filter__btn filter__btn--active' : 'filter__btn'}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}