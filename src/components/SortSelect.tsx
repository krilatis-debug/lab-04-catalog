export type SortOption = 'default' | 'price-asc' | 'price-desc' | 'hours-asc' | 'hours-desc';

interface SortSelectProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

export function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <label className="sort">
      <span>Сортування: </span>
      <select value={value} onChange={e => onChange(e.target.value as SortOption)}>
        <option value="default">за замовчуванням</option>
        <option value="price-asc">ціна: за зростанням</option>
        <option value="price-desc">ціна: за спаданням</option>
        <option value="hours-asc">години: за зростанням</option>
        <option value="hours-desc">години: за спаданням</option>
      </select>
    </label>
  );
}