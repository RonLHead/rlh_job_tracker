import type { JobApplication } from './types';

/** Fixed "today" so overdue states render the same every time in Storybook. */
export const FIXTURE_TODAY = '2026-12-08';

export const applications: JobApplication[] = [
  {
    id: '1',
    company: 'Northwind Health',
    role: 'Frontend Engineer',
    status: 'interviewing',
    appliedOn: '2026-11-10',
    location: 'Remote',
    salaryRange: '$110k–$130k',
    notes: 'Recruiter screen went well. Technical round is a take-home in React + TS.',
    followUpOn: '2026-12-12',
    url: 'https://example.com/jobs/northwind',
  },
  {
    id: '2',
    company: 'Pikes Peak Software',
    role: 'UI Developer',
    status: 'applied',
    appliedOn: '2026-11-18',
    location: 'Colorado Springs, CO',
    followUpOn: '2026-12-01',
  },
  {
    id: '3',
    company: 'Brightline Civic Tech',
    role: 'React Developer (508 / Accessibility)',
    status: 'offer',
    appliedOn: '2026-10-22',
    location: 'Hybrid · Denver, CO',
    salaryRange: '$105k–$120k',
    notes: 'Offer letter due Friday.',
  },
  {
    id: '4',
    company: 'Acme Analytics',
    role: 'Software Engineer II',
    status: 'rejected',
    appliedOn: '2026-10-05',
    location: 'Remote',
    notes: 'Wanted more backend experience.',
  },
  {
    id: '5',
    company: 'Summit Logistics',
    role: 'Junior Frontend Engineer',
    status: 'ghosted',
    appliedOn: '2026-09-28',
    location: 'Remote',
  },
  {
    id: '6',
    company: 'Front Range Labs',
    role: 'Design Systems Engineer',
    status: 'applied',
    appliedOn: '2026-12-02',
    location: 'Boulder, CO',
    salaryRange: '$120k–$140k',
    followUpOn: '2026-12-16',
  },
];

export const [interviewingApp, overdueApp, offerApp, rejectedApp, ghostedApp] =
  applications;
