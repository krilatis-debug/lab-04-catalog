interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBox({ value, onChange }: SearchBoxProps) {
  return (
    <label className="search">
      <span className="sr-only">Пошук курсу за назвою</span>
      <input
        type="search"
        value={value}
        placeholder="Пошук за назвою курсу..."
        onChange={e => onChange(e.target.value)}
      />
    </label>
  );
}