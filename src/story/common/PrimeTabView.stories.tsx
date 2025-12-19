import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import PrimeTabView from '../../components/common/PrimeTabView';
import { Home, FileText, Shield, Settings, Calendar, Users, BarChart3 } from 'lucide-react';

// Wrapper component to manage tab state
const PrimeTabViewWrapper = (args: React.ComponentProps<typeof PrimeTabView>) => {
  const [activeIndex, setActiveIndex] = useState(args.activeIndex || 0);
  
  return (
    <PrimeTabView
      {...args}
      activeIndex={activeIndex}
      onTabChange={(e) => {
        setActiveIndex(e.index);
        args.onTabChange?.(e);
      }}
    />
  );
};

const meta: Meta<typeof PrimeTabViewWrapper> = {
  title: 'Components/PrimeTabView',
  component: PrimeTabViewWrapper,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A reusable tab navigation component built on PrimeReact TabView. Supports tab panels with content, icons, custom headers, and full theming support. Perfect for organizing content into different sections or views with a more feature-rich interface than the basic TabNavigation component.'
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    dataTestId: {
      control: 'text',
      description: 'Test ID for the tab view container',
    },
    panels: {
      control: false,
      description: 'Array of tab panel objects with header, content, and optional properties',
    },
    activeIndex: {
      control: { type: 'number', min: 0 },
      description: 'Index of the currently active tab',
    },
    onTabChange: {
      action: 'tabChanged',
      description: 'Callback function called when a tab is clicked',
    },
    className: {
      control: 'text',
      description: 'Custom CSS class for the tab view container',
    },
    scrollable: {
      control: 'boolean',
      description: 'Enable scrolling when tabs overflow',
    },
    variant: {
      control: 'select',
      options: ['default', 'bordered', 'pills', 'minimal'],
      description: 'Visual variant of the tab view',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size variant of the tab view',
    },
  },
};

export default meta;
type Story = StoryObj<typeof PrimeTabViewWrapper>;

// Basic tabs with content
const basicPanels = [
  {
    header: 'Home',
    content: (
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">Home Tab</h3>
        <p>This is the home tab content. You can add any React components here.</p>
      </div>
    ),
  },
  {
    header: 'Documents',
    content: (
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">Documents Tab</h3>
        <p>This is the documents tab content. Display your document list here.</p>
      </div>
    ),
  },
  {
    header: 'Security',
    content: (
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">Security Tab</h3>
        <p>This is the security tab content. Manage your security settings here.</p>
      </div>
    ),
  },
];

// Tabs with icons (using Lucide icons)
const panelsWithIcons = [
  {
    header: 'Home',
    leftIcon: <Home className="w-4 h-4" />,
    content: (
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">Home Tab</h3>
        <p>This tab has a home icon on the left.</p>
      </div>
    ),
  },
  {
    header: 'Documents',
    leftIcon: <FileText className="w-4 h-4" />,
    content: (
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">Documents Tab</h3>
        <p>This tab has a file icon on the left.</p>
      </div>
    ),
  },
  {
    header: 'Security',
    leftIcon: <Shield className="w-4 h-4" />,
    content: (
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">Security Tab</h3>
        <p>This tab has a shield icon on the left.</p>
      </div>
    ),
  },
  {
    header: 'Settings',
    leftIcon: <Settings className="w-4 h-4" />,
    content: (
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">Settings Tab</h3>
        <p>This tab has a settings icon on the left.</p>
      </div>
    ),
  },
];

// Closable tabs
const closablePanels = [
  {
    header: 'Home',
    leftIcon: <Home className="w-4 h-4" />,
    closable: true,
    content: (
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">Home Tab</h3>
        <p>This tab can be closed. Click the X icon to close it.</p>
      </div>
    ),
  },
  {
    header: 'Documents',
    leftIcon: <FileText className="w-4 h-4" />,
    closable: true,
    content: (
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">Documents Tab</h3>
        <p>This tab can also be closed.</p>
      </div>
    ),
  },
  {
    header: 'Security',
    leftIcon: <Shield className="w-4 h-4" />,
    closable: true,
    content: (
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">Security Tab</h3>
        <p>This tab can be closed as well.</p>
      </div>
    ),
  },
];

// Disabled tab example
const panelsWithDisabled = [
  {
    header: 'Active Tab',
    content: (
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">Active Tab</h3>
        <p>This tab is active and enabled.</p>
      </div>
    ),
  },
  {
    header: 'Disabled Tab',
    disabled: true,
    content: (
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">Disabled Tab</h3>
        <p>This tab is disabled and cannot be clicked.</p>
      </div>
    ),
  },
  {
    header: 'Another Active Tab',
    content: (
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">Another Active Tab</h3>
        <p>This tab is also active and enabled.</p>
      </div>
    ),
  },
];

export const Default: Story = {
  render: (args) => <PrimeTabViewWrapper {...args} />,
  args: {
    dataTestId: 'prime-tab-view-default',
    panels: basicPanels,
    activeIndex: 0,
  },
  parameters: {
    docs: {
      description: {
        story: 'Default example with basic tab panels showing content. Each tab has a header and content area.'
      }
    }
  },
};

export const WithIcons: Story = {
  render: (args) => <PrimeTabViewWrapper {...args} />,
  args: {
    dataTestId: 'prime-tab-view-icons',
    panels: panelsWithIcons,
    activeIndex: 0,
  },
  parameters: {
    docs: {
      description: {
        story: 'Example with Lucide icons on the left side of each tab header. Icons are React components from the lucide-react library.'
      }
    }
  },
};

export const Closable: Story = {
  render: (args) => <PrimeTabViewWrapper {...args} />,
  args: {
    dataTestId: 'prime-tab-view-closable',
    panels: closablePanels,
    activeIndex: 0,
  },
  parameters: {
    docs: {
      description: {
        story: 'Example with closable tabs. Each tab has a close button (X icon) that can be used to close the tab. Handle the onClose event to manage tab removal.'
      }
    }
  },
};

export const WithDisabled: Story = {
  render: (args) => <PrimeTabViewWrapper {...args} />,
  args: {
    dataTestId: 'prime-tab-view-disabled',
    panels: panelsWithDisabled,
    activeIndex: 0,
  },
  parameters: {
    docs: {
      description: {
        story: 'Example with a disabled tab. Disabled tabs cannot be clicked and are visually indicated as disabled.'
      }
    }
  },
};

export const Scrollable: Story = {
  render: (args) => <PrimeTabViewWrapper {...args} />,
  args: {
    dataTestId: 'prime-tab-view-scrollable',
    panels: [
      ...panelsWithIcons,
      {
        header: 'Tab 5',
        leftIcon: <Calendar className="w-4 h-4" />,
        content: (
          <div className="p-4">
            <h3 className="text-lg font-semibold mb-2">Tab 5</h3>
            <p>This is the fifth tab.</p>
          </div>
        ),
      },
      {
        header: 'Tab 6',
        leftIcon: <Users className="w-4 h-4" />,
        content: (
          <div className="p-4">
            <h3 className="text-lg font-semibold mb-2">Tab 6</h3>
            <p>This is the sixth tab.</p>
          </div>
        ),
      },
      {
        header: 'Tab 7',
        leftIcon: <BarChart3 className="w-4 h-4" />,
        content: (
          <div className="p-4">
            <h3 className="text-lg font-semibold mb-2">Tab 7</h3>
            <p>This is the seventh tab.</p>
          </div>
        ),
      },
      {
        header: 'Tab 8',
        leftIcon: <Users className="w-4 h-4" />,
        content: (
          <div className="p-4">
            <h3 className="text-lg font-semibold mb-2">Tab 8</h3>
            <p>This is the eighth tab.</p>
          </div>
        ),
      },
      {
        header: 'Tab 9',
        leftIcon: <Users className="w-4 h-4" />,
        content: (
          <div className="p-4">
            <h3 className="text-lg font-semibold mb-2">Tab 9</h3>
            <p>This is the ninth tab.</p>
          </div>
        ),
      },
      {
        header: 'Tab 10',
        leftIcon: <Users className="w-4 h-4" />,
        content: (
          <div className="p-4">
            <h3 className="text-lg font-semibold mb-2">Tab 10</h3>
            <p>This is the tenth tab.</p>
          </div>
        ),
      },
    ],
    activeIndex: 0,
    scrollable: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Example with scrollable tabs. When there are many tabs, enable scrolling to navigate through them horizontally.'
      }
    }
  },
};

export const Variants: Story = {
  render: (args) => (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-medium mb-2">Default Variant</h3>
        <PrimeTabViewWrapper {...args} variant="default" />
      </div>
      <div>
        <h3 className="text-sm font-medium mb-2">Bordered Variant</h3>
        <PrimeTabViewWrapper {...args} variant="bordered" />
      </div>
      <div>
        <h3 className="text-sm font-medium mb-2">Pills Variant</h3>
        <PrimeTabViewWrapper {...args} variant="pills" />
      </div>
      <div>
        <h3 className="text-sm font-medium mb-2">Minimal Variant</h3>
        <PrimeTabViewWrapper {...args} variant="minimal" />
      </div>
    </div>
  ),
  args: {
    dataTestId: 'prime-tab-view-variants',
    panels: basicPanels,
    activeIndex: 0,
  },
  parameters: {
    docs: {
      description: {
        story: 'Different visual variants of the tab view component.'
      }
    }
  },
};

export const Sizes: Story = {
  render: (args) => (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-medium mb-2">Small Size</h3>
        <PrimeTabViewWrapper {...args} size="sm" />
      </div>
      <div>
        <h3 className="text-sm font-medium mb-2">Medium Size (Default)</h3>
        <PrimeTabViewWrapper {...args} size="md" />
      </div>
      <div>
        <h3 className="text-sm font-medium mb-2">Large Size</h3>
        <PrimeTabViewWrapper {...args} size="lg" />
      </div>
    </div>
  ),
  args: {
    dataTestId: 'prime-tab-view-sizes',
    panels: basicPanels,
    activeIndex: 0,
  },
  parameters: {
    docs: {
      description: {
        story: 'Different size variants of the tab view component.'
      }
    }
  },
};

