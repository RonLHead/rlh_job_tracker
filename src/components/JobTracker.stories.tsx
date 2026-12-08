import type { Meta, StoryObj } from '@storybook/react-vite';
import { applications, FIXTURE_TODAY } from '../fixtures';
import { JobTracker } from './JobTracker';

const meta = {
  title: 'Pages/JobTracker',
  component: JobTracker,
  args: {
    initialApplications: applications,
    today: FIXTURE_TODAY,
  },
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof JobTracker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const FirstVisit: Story = {
  args: { initialApplications: [] },
};

export const Loading: Story = {
  args: { isLoading: true },
};
