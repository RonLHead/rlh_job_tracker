import type { JobApplication } from '../types';
import { ApplicationCard } from './ApplicationCard';

export interface ApplicationListProps {
  applications: JobApplication[];
  isLoading?: boolean;
  today?: string;
  /** Shown in the empty state when filters hide everything. */
  isFiltered?: boolean;
  onEdit?: (application: JobApplication) => void;
  onAddClick?: () => void;
  onClearFilters?: () => void;
}

function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex justify-between gap-3">
        <div className="flex-1 space-y-2">
          <div className="h-4 w-2/3 rounded bg-slate-200" />
          <div className="h-3 w-1/2 rounded bg-slate-200" />
        </div>
        <div className="h-5 w-20 rounded-full bg-slate-200" />
      </div>
      <div className="mt-4 h-3 w-1/3 rounded bg-slate-200" />
    </div>
  );
}

export function ApplicationList({
  applications,
  isLoading = false,
  today,
  isFiltered = false,
  onEdit,
  onAddClick,
  onClearFilters,
}: ApplicationListProps) {
  if (isLoading) {
    return (
      <div className="grid gap-3 sm:grid-cols-2" aria-busy="true" aria-label="Loading applications">
        {Array.from({ length: 4 }, (_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (applications.length === 0) {
    return (
      <div className="rounded-xl border-2 border-dashed border-slate-200 p-10 text-center">
        <p className="text-3xl" aria-hidden="true">
          {isFiltered ? '🔍' : '📭'}
        </p>
        <h3 className="mt-2 text-base font-semibold text-slate-900">
          {isFiltered ? 'No matching applications' : 'No applications yet'}
        </h3>
        <p className="mt-1 text-sm text-slate-500">
          {isFiltered
            ? 'Try a different status or search term.'
            : 'Track your first application to get started.'}
        </p>
        {isFiltered && onClearFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="mt-4 rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Clear filters
          </button>
        )}
        {!isFiltered && onAddClick && (
          <button
            type="button"
            onClick={onAddClick}
            className="mt-4 rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-500"
          >
            + Add application
          </button>
        )}
      </div>
    );
  }

  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {applications.map((app) => (
        <li key={app.id}>
          <ApplicationCard application={app} today={today} onEdit={onEdit} />
        </li>
      ))}
    </ul>
  );
}
