import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import {
  FIXTURE_TODAY,
  ghostedApp,
  interviewingApp,
  offerApp,
  overdueApp,
  rejectedApp,
} from '../fixtures';
import { ApplicationCard } from './ApplicationCard';

const meta = {
  title: 'Components/ApplicationCard',
  component: ApplicationCard,
  tags: ['autodocs'],
  args: {
    application: interviewingApp,
    today: FIXTURE_TODAY,
    onEdit: fn(),
  },
  decorators: [
    (Story) => (
      <div className="max-w-md">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ApplicationCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithNotes: Story = {};

export const Minimal: Story = {
  args: {
    application: {
      id: 'min',
      company: 'Small Startup',
      role: 'Frontend Developer',
      status: 'applied',
      appliedOn: '2026-12-05',
    },
  },
};

export const OverdueFollowUp: Story = {
  args: { application: overdueApp },
};

export const Offer: Story = {
  args: { application: offerApp },
};

export const Rejected: Story = {
  args: { application: rejectedApp },
};

export const Ghosted: Story = {
  args: { application: ghostedApp },
};

export const LongText: Story = {
  args: {
    application: {
      ...interviewingApp,
      role: 'Senior Staff Principal Frontend Platform Engineer, Design Systems & Accessibility',
      company: 'An Extremely Long Company Name Incorporated International',
      notes:
        'This note is intentionally long to check line clamping. '.repeat(6),
    },
  },
};

export const ReadOnly: Story = {
  args: { onEdit: undefined },
};
