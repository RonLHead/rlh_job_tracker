import type { JobApplication } from '../types';
import { formatDate, isBefore, toISODate } from '../utils/date';
import { StatusBadge } from './StatusBadge';

export interface ApplicationCardProps {
  application: JobApplication;
  /** Override "today" (ISO date) — handy for stories and tests. */
  today?: string;
  onEdit?: (application: JobApplication) => void;
}

const ACTIVE_STATUSES = new Set(['applied', 'interviewing']);

export function ApplicationCard({
  application,
  today = toISODate(),
  onEdit,
}: ApplicationCardProps) {
  const { company, role, status, appliedOn, location, salaryRange, notes, followUpOn, url } =
    application;

  const isClosed = status === 'rejected' || status === 'ghosted';
  const isOverdue =
    !!followUpOn && ACTIVE_STATUSES.has(status) && isBefore(followUpOn, today);

  return (
    <article
      className={`rounded-xl border bg-white p-4 shadow-sm transition hover:shadow-md ${
        isOverdue ? 'border-amber-300' : 'border-slate-200'
      } ${isClosed ? 'opacity-70' : ''}`}
    >
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold text-slate-900">{role}</h3>
          <p className="truncate text-sm text-slate-600">
            {url ? (
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="underline-offset-2 hover:underline"
              >
                {company}
              </a>
            ) : (
              company
            )}
            {location && <span className="text-slate-400"> · {location}</span>}
          </p>
        </div>
        <StatusBadge status={status} />
      </header>

      <dl className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
        <div>
          <dt className="sr-only">Applied on</dt>
          <dd>Applied {formatDate(appliedOn)}</dd>
        </div>
        {salaryRange && (
          <div>
            <dt className="sr-only">Salary range</dt>
            <dd>{salaryRange}</dd>
          </div>
        )}
        {followUpOn && ACTIVE_STATUSES.has(status) && (
          <div>
            <dt className="sr-only">Follow up</dt>
            <dd className={isOverdue ? 'font-medium text-amber-700' : ''}>
              {isOverdue ? '⚠ Follow-up overdue · ' : 'Follow up '}
              {formatDate(followUpOn)}
            </dd>
          </div>
        )}
      </dl>

      {notes && (
        <p className="mt-3 line-clamp-2 rounded-lg bg-slate-50 p-2 text-sm text-slate-700">
          {notes}
        </p>
      )}

      {onEdit && (
        <footer className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={() => onEdit(application)}
            className="rounded-md px-2 py-1 text-sm font-medium text-indigo-600 hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-indigo-600"
          >
            Edit<span className="sr-only"> {role} at {company}</span>
          </button>
        </footer>
      )}
    </article>
  );
}
