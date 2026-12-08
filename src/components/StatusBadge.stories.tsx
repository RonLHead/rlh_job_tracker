import type { Meta, StoryObj } from '@storybook/react-vite';
import { StatusBadge, STATUSES } from './StatusBadge';

const meta = {
  title: 'Components/StatusBadge',
  component: StatusBadge,
  tags: ['autodocs'],
  args: { status: 'applied' },
  argTypes: {
    status: { control: 'select', options: STATUSES },
  },
} satisfies Meta<typeof StatusBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Applied: Story = { args: { status: 'applied' } };
export const Interviewing: Story = { args: { status: 'interviewing' } };
export const Offer: Story = { args: { status: 'offer' } };
export const Rejected: Story = { args: { status: 'rejected' } };
export const Ghosted: Story = { args: { status: 'ghosted' } };

export const AllStatuses: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      {STATUSES.map((status) => (
        <StatusBadge key={status} status={status} />
      ))}
    </div>
  ),
};
