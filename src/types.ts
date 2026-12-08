export type ApplicationStatus =
  | 'applied'
  | 'interviewing'
  | 'offer'
  | 'rejected'
  | 'ghosted';

export type StatusFilter = ApplicationStatus | 'all';

export interface JobApplication {
  id: string;
  company: string;
  role: string;
  status: ApplicationStatus;
  /** ISO date, e.g. "2026-11-02" */
  appliedOn: string;
  location?: string;
  salaryRange?: string;
  notes?: string;
  /** ISO date for the next follow-up */
  followUpOn?: string;
  url?: string;
}

export type ApplicationFormValues = Omit<JobApplication, 'id'>;
