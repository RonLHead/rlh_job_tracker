import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { applications, FIXTURE_TODAY } from '../fixtures';
import { ApplicationList } from './ApplicationList';

const meta = {
  title: 'Components/ApplicationList',
  component: ApplicationList,
  tags: ['autodocs'],
  args: {
    applications,
    today: FIXTURE_TODAY,
    onEdit: fn(),
    onAddClick: fn(),
    onClearFilters: fn(),
  },
  parameters: { layout: 'padded' },
} satisfies Meta<typeof ApplicationList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Populated: Story = {};

export const Loading: Story = {
  args: { isLoading: true },
};

export const Empty: Story = {
  args: { applications: [] },
};

export const NoFilterResults: Story = {
  args: { applications: [], isFiltered: true },
};

export const SingleItem: Story = {
  args: { applications: applications.slice(0, 1) },
};
