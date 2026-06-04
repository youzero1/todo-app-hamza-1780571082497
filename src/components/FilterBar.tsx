import clsx from 'clsx';
import type { Filter } from '@/types';

type FilterBarProps = {
  filter: Filter;
  onChange: (f: Filter) => void;
  remaining: number;
  completedCount: number;
  onClearCompleted: () => void;
};

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
];

export default function FilterBar({ filter, onChange, remaining, completedCount, onClearCompleted }: FilterBarProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-2 pt-3 text-sm text-gray-600">
      <span>
        <strong className="text-gray-900">{remaining}</strong> item{remaining === 1 ? '' : 's'} left
      </span>
      <div className="flex gap-1 bg-white rounded-lg p-1 border border-gray-100 shadow-sm">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => onChange(f.key)}
            className={clsx(
              'px-3 py-1.5 rounded-md text-sm font-medium transition-colors',
              filter === f.key
                ? 'bg-brand text-white'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>
      <button
        onClick={onClearCompleted}
        disabled={completedCount === 0}
        className="text-sm text-gray-500 hover:text-red-500 disabled:opacity-40 disabled:hover:text-gray-500 transition-colors text-left sm:text-right"
      >
        Clear completed
      </button>
    </div>
  );
}
