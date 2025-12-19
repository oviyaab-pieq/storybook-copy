import type { Meta, StoryObj } from '@storybook/react';
import Loading from '../../components/common/Loading';

const meta: Meta<typeof Loading> = {
  title: 'Components/Loading',
  component: Loading,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A flexible loading component with spinner and text. Supports theme colors (orange, black, purple) via CSS variables and customizable props for colors, sizes, and text.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    dataTestId: {
      description: 'Test ID for the loading component',
      control: 'text',
    },
    text: {
      description: 'Loading text to display below the spinner',
      control: 'text',
    },
    spinnerColor: {
      description: 'Custom spinner color (overrides theme). Can use CSS variables like var(--primary) or hex colors.',
      control: 'color',
    },
    textColor: {
      description: 'Custom text color',
      control: 'color',
    },
    size: {
      description: 'Size of the spinner',
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl'],
    },
    spinnerSize: {
      description: 'Custom spinner size in pixels (overrides size prop)',
      control: 'number',
    },
    fullScreen: {
      description: 'Whether to show full screen layout',
      control: 'boolean',
    },
    backgroundColor: {
      description: 'Custom background color (only applies when fullScreen is true)',
      control: 'color',
    },
    className: {
      description: 'Additional CSS classes for the container',
      control: 'text',
    },
    spinnerClassName: {
      description: 'Additional CSS classes for the spinner',
      control: 'text',
    },
    textClassName: {
      description: 'Additional CSS classes for the text',
      control: 'text',
    },
    borderWidth: {
      description: 'Spinner border width in pixels',
      control: 'number',
    },
    centered: {
      description: 'Whether to center the loading component',
      control: 'boolean',
    },
    position: {
      description: 'Position of the loading component (top, bottom, left, right, center). Only applies when fullScreen is true or centered is true.',
      control: 'select',
      options: ['top', 'bottom', 'left', 'right', 'center'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    dataTestId: 'loading-default',
    text: 'Loading agent details...',
    fullScreen: true,
    size: 'md',
    position: 'center',
  },
  parameters: {
    layout: 'fullscreen',
  },
};

export const WithCustomText: Story = {
  args: {
    dataTestId: 'loading-custom-text',
    text: 'Loading agent details...',
    fullScreen: true,
    position: 'center',
    size: 'md',
  },
  parameters: {
    layout: 'fullscreen',
  },
};

export const Small: Story = {
  args: {
    dataTestId: 'loading-small',
    text: 'Loading...',
    fullScreen: true,
    position: 'center',
    size: 'sm',
  },
  parameters: {
    layout: 'fullscreen',
  },
};

export const Large: Story = {
  args: {
    dataTestId: 'loading-large',
    text: 'Loading...',
    fullScreen: true,
    position: 'center',
    size: 'lg',
  },
  parameters: {
    layout: 'fullscreen',
  },
};

export const WithCustomColor: Story = {
  args: {
    dataTestId: 'loading-custom-color',
    text: 'Loading...',
    spinnerColor: '#3b82f6',
    textColor: '#1f2937',
    fullScreen: true,
    position: 'center',
    size: 'md',
  },
  parameters: {
    layout: 'fullscreen',
  },
};

export const WithoutText: Story = {
  args: {
    dataTestId: 'loading-no-text',
    text: '',
    fullScreen: true,
    position: 'center',
    size: 'md',
  },
  parameters: {
    layout: 'fullscreen',
  },
};

export const ThickBorder: Story = {
  args: {
    dataTestId: 'loading-thick-border',
    text: 'Loading...',
    borderWidth: 4,
    fullScreen: true,
    position: 'center',
    size: 'md',
  },
  parameters: {
    layout: 'fullscreen',
  },
};

export const ThinBorder: Story = {
  args: {
    dataTestId: 'loading-thin-border',
    text: 'Loading...',
    borderWidth: 1,
    fullScreen: true,
    position: 'center',
    size: 'md',
  },
  parameters: {
    layout: 'fullscreen',
  },
};


