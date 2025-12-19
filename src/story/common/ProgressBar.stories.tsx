import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import ProgressBar, { ProgressBarProps } from '../../components/common/ProgressBar';

const meta: Meta<typeof ProgressBar> = {
  title: 'Components/ProgressBar',
  component: ProgressBar,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    value: { control: { type: 'range', min: 0, max: 100, step: 0.1 } },
    target: { control: 'number' },
    status: { control: 'select', options: ['below par', 'par', 'above par', undefined] },
    color: { control: 'color' },
    showDot: { control: 'boolean' },
    showValue: { control: 'boolean' },
    labelSize: { control: 'select', options: ['xs', 'sm', 'base', 'lg', 'xl', '2xl'] },
    valueSize: { control: 'select', options: ['xs', 'sm', 'base', 'lg', 'xl', '2xl'] },
    targetSize: { control: 'select', options: ['xs', 'sm', 'base', 'lg', 'xl', '2xl'] },
    width: { control: { type: 'range', min: 1, max: 100, step: 1 } },
    badgeColor: { control: 'color' },
    // New Props Controls
    thickness: { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
    leftElement: {
      control: 'select',
      options: ['dot', 'none', 'button', 'icon', 'badge'],
      mapping: {
        dot: <div className="w-3 h-3 rounded-full bg-blue-600" />,
        button: <button className="px-2 py-1 bg-blue-500 text-white rounded">Btn</button>,
        icon: <span role="img" aria-label="star">⭐️</span>,
        badge: <span className="px-2 py-0.5 bg-gray-200 text-gray-800 rounded">Badge</span>,
        none: null,
      },
    },
    labelColor: { control: 'color' },
    subtitle: { control: 'text' },
    subtitleAlignment: { control: 'select', options: ['left', 'center', 'right'] },
    subtitleSize: { control: 'select', options: ['xs', 'sm', 'base', 'lg', 'xl', '2xl'] },
    subtitleColor: { control: 'color' },
    helperText: { control: 'text' },
    helperTextSize: { control: 'select', options: ['xs', 'sm', 'base', 'lg', 'xl', '2xl'] },
    helperTextColor: { control: 'color' },
  },
};

export default meta;

type Story = StoryObj<typeof ProgressBar>;

export const SingleFull: Story = {
  args: {
    label: 'Food Cost %',
    value: 24.6,
    target: 30.0,
    status: 'par',
    color: '#2563eb',
    width: 100,
    showDot: false,
    badgeColor: undefined,
    dataTestId: 'progress-bar-story-1',
    thickness: 'sm',
    leftElement: 'dot',
  } as ProgressBarProps,
};

export const TwoSideBySide: Story = {
  render: (args) => (
    <div className="flex gap-8">
      <ProgressBar {...args} label="Food Cost %" value={24.6} target={30.0} status="par" width={50} dataTestId="progress-bar-story-2a" />
      <ProgressBar
        {...args}
        label="Labor Cost %"
        value={32.1}
        target={30.0}
        status="below par"
        color="#e11d48"
        width={50}
        badgeColor="#d32f2f"
        dataTestId="progress-bar-story-2b"
      />
    </div>
  ),
  args: {
    showDot: false,
    showValue: true,
    badgeColor: undefined,
    dataTestId: 'progress-bar-story-2',
    thickness: 'sm',
    leftElement: 'dot',
  } as ProgressBarProps,
};

export const WithSubtitleAndHelper: Story = {
  args: {
    label: 'Dine-In',
    value: 64.1,
    color: '#7c3aed', // Purple
    showValue: false, // Hide default value display
    leftElement: 'dot',
    labelColor: '#4b5563', // Gray-600
    helperText: '64.1%',
    helperTextColor: '#4c1d95', // Darker purple
    subtitle: '45% of total revenue',
    subtitleColor: '#9ca3af', // Gray-400
    subtitleSize: 'sm',
    dataTestId: 'progress-bar-story-3',
    thickness: 'sm',
  } as ProgressBarProps,
};
