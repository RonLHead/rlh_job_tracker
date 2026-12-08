import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn, userEvent, within } from 'storybook/test';
import { interviewingApp } from '../fixtures';
import { AddApplicationForm } from './AddApplicationForm';

const meta = {
  title: 'Components/AddApplicationForm',
  component: AddApplicationForm,
  tags: ['autodocs'],
  args: {
    onSubmit: fn(),
    onCancel: fn(),
  },
  decorators: [
    (Story) => (
      <div className="max-w-2xl">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AddApplicationForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const Prefilled: Story = {
  args: {
    initialValues: {
      company: interviewingApp.company,
      role: interviewingApp.role,
      status: interviewingApp.status,
      appliedOn: interviewingApp.appliedOn,
      location: interviewingApp.location,
      salaryRange: interviewingApp.salaryRange,
      url: interviewingApp.url,
      followUpOn: interviewingApp.followUpOn,
      notes: interviewingApp.notes,
    },
  },
};

/** Submits an empty form, then checks that errors appear and onSubmit isn't called. */
export const ValidationErrors: Story = {
  args: {
    initialValues: { url: 'not-a-url' },
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: /save application/i }));

    await expect(canvas.getByRole('alert')).toBeInTheDocument();
    await expect(canvas.getByText('Company is required.', { selector: 'p' })).toBeVisible();
    await expect(canvas.getByLabelText(/company/i)).toHaveAttribute('aria-invalid', 'true');
    await expect(args.onSubmit).not.toHaveBeenCalled();
  },
};

/** Fills the form and submits; onSubmit never resolves so the "Saving…" state stays visible. */
export const Submitting: Story = {
  args: {
    onSubmit: fn(() => new Promise<void>(() => {})),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByLabelText(/company/i), 'Front Range Labs');
    await userEvent.type(canvas.getByLabelText(/^role/i), 'Design Systems Engineer');
    await userEvent.click(canvas.getByRole('button', { name: /save application/i }));

    await expect(args.onSubmit).toHaveBeenCalledOnce();
    await expect(canvas.getByRole('button', { name: /saving/i })).toBeDisabled();
  },
};

export const WithoutCancel: Story = {
  args: { onCancel: undefined },
};
