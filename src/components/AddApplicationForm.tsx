import { useId, useState, type FormEvent, type ReactNode } from 'react';
import type { ApplicationFormValues, ApplicationStatus } from '../types';
import { toISODate } from '../utils/date';
import { STATUS_CONFIG, STATUSES } from './StatusBadge';

type Errors = Partial<Record<keyof ApplicationFormValues, string>>;

export interface AddApplicationFormProps {
  onSubmit: (values: ApplicationFormValues) => void | Promise<void>;
  onCancel?: () => void;
  initialValues?: Partial<ApplicationFormValues>;
}

const emptyValues = (): ApplicationFormValues => ({
  company: '',
  role: '',
  status: 'applied',
  appliedOn: toISODate(),
  location: '',
  salaryRange: '',
  notes: '',
  followUpOn: '',
  url: '',
});

export function validate(values: ApplicationFormValues): Errors {
  const errors: Errors = {};
  if (!values.company.trim()) errors.company = 'Company is required.';
  if (!values.role.trim()) errors.role = 'Role is required.';
  if (!values.appliedOn) errors.appliedOn = 'Applied date is required.';
  if (values.url) {
    try {
      new URL(values.url);
    } catch {
      errors.url = 'Enter a full URL, including https://';
    }
  }
  if (values.followUpOn && values.appliedOn && values.followUpOn < values.appliedOn) {
    errors.followUpOn = 'Follow-up can’t be before the applied date.';
  }
  return errors;
}

/** Strips empty optional strings so stored data stays clean. */
function clean(values: ApplicationFormValues): ApplicationFormValues {
  return Object.fromEntries(
    Object.entries(values).filter(([, v]) => v !== '')
  ) as ApplicationFormValues;
}

const inputClass = (hasError: boolean) =>
  `mt-1 block w-full rounded-lg border bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 ${
    hasError
      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
      : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-200'
  }`;

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  children: (props: {
    id: string;
    'aria-invalid': boolean;
    'aria-describedby'?: string;
    className: string;
  }) => ReactNode;
}

function Field({ id, label, error, required, children }: FieldProps) {
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
        {required && (
          <span className="text-rose-600" aria-hidden="true">
            {' '}*
          </span>
        )}
      </label>
      {children({
        id,
        'aria-invalid': !!error,
        'aria-describedby': error ? errorId : undefined,
        className: inputClass(!!error),
      })}
      {error && (
        <p id={errorId} className="mt-1 text-xs text-rose-600">
          {error}
        </p>
      )}
    </div>
  );
}

export function AddApplicationForm({
  onSubmit,
  onCancel,
  initialValues,
}: AddApplicationFormProps) {
  const uid = useId();
  const [values, setValues] = useState<ApplicationFormValues>({
    ...emptyValues(),
    ...initialValues,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const set =
    <K extends keyof ApplicationFormValues>(key: K) =>
    (e: { target: { value: string } }) => {
      setValues((v) => ({ ...v, [key]: e.target.value as ApplicationFormValues[K] }));
      if (errors[key]) setErrors((errs) => ({ ...errs, [key]: undefined }));
    };

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      await onSubmit(clean(values));
    } finally {
      setIsSubmitting(false);
    }
  }

  const errorList = Object.values(errors).filter(Boolean);
  const fid = (name: string) => `${uid}-${name}`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <h2 className="text-lg font-semibold text-slate-900">Add application</h2>

      {errorList.length > 0 && (
        <div role="alert" className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">
          <p className="font-medium">Please fix {errorList.length === 1 ? 'this' : 'these'}:</p>
          <ul className="mt-1 list-inside list-disc">
            {errorList.map((msg) => (
              <li key={msg}>{msg}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={fid('company')} label="Company" required error={errors.company}>
          {(p) => <input {...p} value={values.company} onChange={set('company')} />}
        </Field>
        <Field id={fid('role')} label="Role" required error={errors.role}>
          {(p) => <input {...p} value={values.role} onChange={set('role')} />}
        </Field>
        <Field id={fid('status')} label="Status" error={errors.status}>
          {(p) => (
            <select {...p} value={values.status} onChange={set('status')}>
              {STATUSES.map((s: ApplicationStatus) => (
                <option key={s} value={s}>
                  {STATUS_CONFIG[s].label}
                </option>
              ))}
            </select>
          )}
        </Field>
        <Field id={fid('appliedOn')} label="Applied on" required error={errors.appliedOn}>
          {(p) => <input {...p} type="date" value={values.appliedOn} onChange={set('appliedOn')} />}
        </Field>
        <Field id={fid('location')} label="Location" error={errors.location}>
          {(p) => (
            <input {...p} value={values.location} onChange={set('location')} placeholder="Remote" />
          )}
        </Field>
        <Field id={fid('salaryRange')} label="Salary range" error={errors.salaryRange}>
          {(p) => (
            <input
              {...p}
              value={values.salaryRange}
              onChange={set('salaryRange')}
              placeholder="$100k–$120k"
            />
          )}
        </Field>
        <Field id={fid('url')} label="Job posting URL" error={errors.url}>
          {(p) => (
            <input
              {...p}
              type="url"
              value={values.url}
              onChange={set('url')}
              placeholder="https://"
            />
          )}
        </Field>
        <Field id={fid('followUpOn')} label="Follow up on" error={errors.followUpOn}>
          {(p) => (
            <input {...p} type="date" value={values.followUpOn} onChange={set('followUpOn')} />
          )}
        </Field>
      </div>

      <Field id={fid('notes')} label="Notes" error={errors.notes}>
        {(p) => <textarea {...p} rows={3} value={values.notes} onChange={set('notes')} />}
      </Field>

      <div className="flex justify-end gap-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? 'Saving…' : 'Save application'}
        </button>
      </div>
    </form>
  );
}
