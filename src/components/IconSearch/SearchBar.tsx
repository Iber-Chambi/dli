import './SearchBar.css';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  count: number;
}

export function SearchBar({ value, onChange, count }: SearchBarProps) {
  return (
    <div className="search-wrap">
      <label className="search-bar glass-card" aria-label="Search icons">
        <span className="search-icon" aria-hidden="true">⌕</span>
        <input
          className="search-input"
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search icons"
        />
        {value ? (
          <button
            type="button"
            className="search-clear"
            onClick={() => onChange('')}
            aria-label="Clear search"
          >
            Clear
          </button>
        ) : null}
      </label>
      <p className="search-count">
        <span className="search-count-num">{count}</span> result(s)
      </p>
    </div>
  );
}
