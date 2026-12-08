import type { StatusFilter } from '../types';
import { STATUS_CONFIG, STATUSES } from './StatusBadge';

export interface FilterBarProps {
  status: StatusFilter;
  query: string;
  onStatusChange: (status: StatusFilter) => void;
  onQueryChange: (query: string) => void;
  /** Optional counts shown next to each filter. */
  counts?: Partial<Record<StatusFilter, number>>;
}

const FILTERS: StatusFilter[] = ['all', ...STATUSES];

export function FilterBar({
  status,
  query,
  onStatusChange,
  onQueryChange,
  counts,
}: FilterBarProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-1.5">
        {FILTERS.map((value) => {
          const isActive = value === status;
          const label = value === 'all' ? 'All' : STATUS_CONFIG[value].label;
          const count = counts?.[value];

          return (
            <button
              key={value}
              type="button"
              aria-pressed={isActive}
              onClick={() => onStatusChange(value)}
              className={`rounded-full px-3 py-1 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
                isActive
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50'
              }`}
            >
              {label}
              {count !== undefined && (
                <span className={`ml-1.5 ${isActive ? 'text-slate-300' : 'text-slate-400'}`}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <label className="relative block sm:w-64">
        <span className="sr-only">Search by company or role</span>
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search company or role…"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200"
        />
      </label>
    </div>
  );
}
