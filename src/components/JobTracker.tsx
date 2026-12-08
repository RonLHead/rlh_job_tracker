import { useMemo, useState } from 'react';
import type { ApplicationFormValues, JobApplication, StatusFilter } from '../types';
import { AddApplicationForm } from './AddApplicationForm';
import { ApplicationList } from './ApplicationList';
import { FilterBar } from './FilterBar';

export interface JobTrackerProps {
  initialApplications?: JobApplication[];
  isLoading?: boolean;
  today?: string;
}

/** Composes every component into a working page with local state. */
export function JobTracker({ initialApplications = [], isLoading, today }: JobTrackerProps) {
  const [applications, setApplications] = useState(initialApplications);
  const [status, setStatus] = useState<StatusFilter>('all');
  const [query, setQuery] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const counts = useMemo(() => {
    const c: Partial<Record<StatusFilter, number>> = { all: applications.length };
    for (const app of applications) c[app.status] = (c[app.status] ?? 0) + 1;
    return c;
  }, [applications]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return applications
      .filter((a) => status === 'all' || a.status === status)
      .filter((a) => !q || `${a.company} ${a.role}`.toLowerCase().includes(q))
      .sort((a, b) => b.appliedOn.localeCompare(a.appliedOn));
  }, [applications, status, query]);

  function handleAdd(values: ApplicationFormValues) {
    setApplications((apps) => [{ ...values, id: crypto.randomUUID() }, ...apps]);
    setIsAdding(false);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Job search</h1>
          <p className="text-sm text-slate-500">{applications.length} applications tracked</p>
        </div>
        {!isAdding && (
          <button
            type="button"
            onClick={() => setIsAdding(true)}
            className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-500"
          >
            + Add application
          </button>
        )}
      </header>

      {isAdding && (
        <AddApplicationForm onSubmit={handleAdd} onCancel={() => setIsAdding(false)} />
      )}

      <FilterBar
        status={status}
        query={query}
        onStatusChange={setStatus}
        onQueryChange={setQuery}
        counts={counts}
      />

      <ApplicationList
        applications={visible}
        isLoading={isLoading}
        today={today}
        isFiltered={applications.length > 0 && (status !== 'all' || query !== '')}
        onAddClick={() => setIsAdding(true)}
        onClearFilters={() => {
          setStatus('all');
          setQuery('');
        }}
      />
    </div>
  );
}
