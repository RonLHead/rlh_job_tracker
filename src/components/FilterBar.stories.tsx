import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import type { StatusFilter } from '../types';
import { FilterBar } from './FilterBar';

const meta = {
  title: 'Components/FilterBar',
  component: FilterBar,
  tags: ['autodocs'],
  args: {
    status: 'all',
    query: '',
    onStatusChange: fn(),
    onQueryChange: fn(),
  },
  parameters: { layout: 'padded' },
} satisfies Meta<typeof FilterBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithCounts: Story = {
  args: {
    counts: { all: 6, applied: 2, interviewing: 1, offer: 1, rejected: 1, ghosted: 1 },
  },
};

export const ActiveFilter: Story = {
  args: { ...WithCounts.args, status: 'interviewing' },
};

export const WithSearchQuery: Story = {
  args: { query: 'Northwind' },
};

/** Fully interactive: local state wired up so you can click around. */
export const Interactive: Story = {
  render: (args) => {
    const [status, setStatus] = useState<StatusFilter>('all');
    const [query, setQuery] = useState('');
    return (
      <FilterBar
        {...args}
        status={status}
        query={query}
        onStatusChange={(s) => {
          setStatus(s);
          args.onStatusChange(s);
        }}
        onQueryChange={(q) => {
          setQuery(q);
          args.onQueryChange(q);
        }}
      />
    );
  },
};
