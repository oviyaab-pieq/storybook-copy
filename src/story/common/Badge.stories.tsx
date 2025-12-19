import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';
import { Star } from 'lucide-react';
import Badge from '../../components/common/Badge';

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A reusable Badge component with consistent styling. Base styles include: inline-flex, rounded-full, small padding, text-xs, font-medium, border. Colors are customized through the className prop.'
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    text: {
      description: 'The text content to display in the badge',
      control: 'text'
    },
    className: {
      description: 'Additional Tailwind CSS classes for custom styling',
      control: 'text'
    },
    icon: {
      description: 'Optional icon element rendered before the text',
      control: false
    },
    dataTestId: {
      description: 'Mandatory data-testid for testing purposes',
      control: 'text'
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    text: 'Default',
    className: 'bg-gray-100 text-gray-800 border-gray-200',
    dataTestId: 'badge-default'
  }
};

export const StatusActive: Story = {
  args: {
    text: 'Active',
    className: "bg-orange-100 text-orange-800 border-orange-200",
    dataTestId: 'badge-active'
  }
};


export const StatusPending: Story = {
  args: {
    text: 'Pending',
    className: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    dataTestId: 'badge-pending'
  }
};

export const CodeBadge: Story = {
  args: {
    text: 'AETNA',
    className: 'bg-white text-gray-700 border-gray-300 font-normal',
    dataTestId: 'badge-code'
  }
};

export const WithIcon: Story = {
  args: {
    text: 'Approved',
    className: 'bg-green-100 text-green-800 border-green-200',
    icon: <Star className="w-3 h-3" aria-hidden="true" />,
    dataTestId: 'badge-with-icon'
  }
};
