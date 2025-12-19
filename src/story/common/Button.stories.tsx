import type { Meta, StoryObj } from '@storybook/react-vite';
import Button from '../../components/common/Button';
import { Download, Plus, Search, ArrowRight } from 'lucide-react';
import React from 'react';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'The visual style variant of the button'
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['contained', 'text', 'cell', 'outline'],
      description: 'The visual style variant of the button',
    },
    leftElement: {
      control: false,
      description: 'Element to display on the left side',
    },
    rightElement: {
      control: false,
      description: 'Element to display on the right side',
    },
    isLoading: {
      control: 'boolean',
      description: 'Shows loading spinner when true',
    },
    children: {
      control: 'text',
      description: 'Button text content',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the button when true',
    },

  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic variants
export const Contained: Story = {
  args: {
    variant: 'contained',
    children: 'Contained Button',
  },
};

export const Text: Story = {
  args: {
    variant: 'text',
    children: 'Text Button',
  },
};

export const Cell: Story = {
  args: {
    variant: 'cell',
    children: 'Cell Button',
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Outline Button',
  },
};

export const OutlineWithIcon: Story = {
  args: {
    variant: 'outline',
    children: 'Download',
    leftElement: <Download className="w-[var(--icon-size-sm)] h-[var(--icon-size-sm)]" />,
  },
};

// With icons - left position (default)
export const WithIcon: Story = {
  args: {
    variant: 'contained',
    children: 'Download',
    leftElement: <Download className="w-[var(--icon-size-sm)] h-[var(--icon-size-sm)]" />,
  },
};

// With icon on the right
export const WithIconRight: Story = {
  args: {
    variant: 'contained',
    children: 'Continue',
    rightElement: <ArrowRight className="w-[var(--icon-size-sm)] h-[var(--icon-size-sm)]" />,
  },
};

// Cell button with icon
export const CellWithIcon: Story = {
  args: {
    variant: 'cell',
    children: 'Add',
    leftElement: <Plus className="w-[var(--icon-size-xs)] h-[var(--icon-size-xs)]" />,
  },
};

export const IconOnly: Story = {
  args: {
    variant: 'contained',
    leftElement: <Plus className="w-[var(--icon-size-sm)] h-[var(--icon-size-sm)]" />,
    'aria-label': 'Add item',
  },
};

// Loading states
export const Loading: Story = {
  args: {
    variant: 'contained',
    children: 'Loading...',
    isLoading: true,
  },
};

export const LoadingWithIcon: Story = {
  args: {
    variant: 'contained',
    children: 'Search',
    leftElement: <Search className="w-[var(--icon-size-sm)] h-[var(--icon-size-sm)]" />,
    isLoading: true,
  },
};

// Disabled states
export const Disabled: Story = {
  args: {
    variant: 'contained',
    children: 'Disabled Button',
    disabled: true,
  },
};

export const DisabledText: Story = {
  args: {
    variant: 'text',
    children: 'Disabled Text Button',
    disabled: true,
  },
};

// Interactive example
export const Interactive: Story = {
  args: {
    variant: 'contained',
    children: 'Click me!',
    onClick: () => alert('Button clicked!'),
  },
};
