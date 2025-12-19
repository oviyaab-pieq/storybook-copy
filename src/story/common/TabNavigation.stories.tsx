import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import TabNavigation from '../../components/common/TabNavigation';
import { User, FileText, Shield } from 'lucide-react';

// Wrapper component to manage tab state
const TabNavigationWrapper = (args: React.ComponentProps<typeof TabNavigation>) => {
  const [activeTab, setActiveTab] = useState(args.activeTab || 'tab1');
  
  return (
    <TabNavigation
      {...args}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    />
  );
};

const meta: Meta<typeof TabNavigationWrapper> = {
  title: 'Components/TabNavigation',
  component: TabNavigationWrapper,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A responsive tab navigation component with support for icons and custom styling. Perfect for organizing content into different sections or views.'
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    dataTestId: {
      control: 'text',
      description: 'Test ID for the tab navigation container',
    },
    tabs: {
      control: false,
      description: 'Array of tab objects with id, label, and optional icon',
    },
    activeTab: {
      control: 'text',
      description: 'ID of the currently active tab',
    },
    onTabChange: {
      action: 'tabChanged',
      description: 'Callback function called when a tab is clicked',
    },
    className: {
      control: 'text',
      description: 'Custom CSS class for the inner flex container',
    },
    containerClassName: {
      control: 'text',
      description: 'Custom CSS class for the outer container',
    },
    alignment: {
      control: 'select',
      options: ['Default', 'Right', 'Center'],
      description: 'Alignment of the tab navigation: Default (left), Right, or Center',
    },
  },
};

export default meta;
type Story = StoryObj<typeof TabNavigationWrapper>;

// Basic tabs without icons
const basicTabs = [
  { id: 'tab1', label: 'Tab 1' },
  { id: 'tab2', label: 'Tab 2' },
  { id: 'tab3', label: 'Tab 3' },
  { id: 'tab4', label: 'Tab 4' },
  { id: 'tab5', label: 'Tab 5' },
  { id: 'tab6', label: 'Tab 6' }
];

// Tabs with icons
const tabsWithIcons = [
  { id: 'tab1', label: 'Tab 1', icon: <User className="w-4 h-4" /> },
  { id: 'tab2', label: 'Tab 2', icon: <FileText className="w-4 h-4" /> },
  { id: 'tab3', label: 'Tab 3', icon: <Shield className="w-4 h-4" /> },
  { id: 'tab4', label: 'Tab 4', icon: <User className="w-4 h-4" /> },
  { id: 'tab5', label: 'Tab 5', icon: <FileText className="w-4 h-4" /> },
  { id: 'tab6', label: 'Tab 6', icon: <Shield className="w-4 h-4" /> }
];

export const WithIcons: Story = {
  render: (args) => <TabNavigationWrapper {...args} />,
  args: {
    dataTestId: 'icon-tab-navigation',
    tabs: tabsWithIcons,
    activeTab: 'tab1',
  },
  parameters: {
    docs: {
      description: {
        story: 'Example with 6 tabs including icons, demonstrating the component with visual indicators and multiple tabs.'
      }
    }
  },
};

export const Default: Story = {
  render: (args) => <TabNavigationWrapper {...args} />,
  args: {
    dataTestId: 'agent-tab-navigation',
    tabs: basicTabs,
    activeTab: 'tab1',
  },
  parameters: {
    docs: {
      description: {
        story: 'Default example with 6 tabs using simple naming convention, showing how the component handles multiple tabs.'
      }
    }
  },
};
  



export const FewTabs: Story = {
  render: (args) => <TabNavigationWrapper {...args} />,
  args: {
    dataTestId: 'few-tabs-navigation',
    tabs: [
      { id: 'tab1', label: 'Tab 1' },
      { id: 'tab2', label: 'Tab 2' }
    ],
    activeTab: 'tab1',
  },
  parameters: {
    docs: {
      description: {
        story: 'Example with only two tabs, showing how the component adapts to fewer items.'
      }
    }
  },
};

export const RightAligned: Story = {
  render: (args) => <TabNavigationWrapper {...args} />,
  args: {
    dataTestId: 'right-aligned-tab-navigation',
    tabs: basicTabs,
    activeTab: 'tab1',
    alignment: 'Right',
  },
  parameters: {
    docs: {
      description: {
        story: 'Example with tabs aligned to the right side of the screen.'
      }
    }
  },
};

export const CenterAligned: Story = {
  render: (args) => <TabNavigationWrapper {...args} />,
  args: {
    dataTestId: 'center-aligned-tab-navigation',
    tabs: basicTabs,
    activeTab: 'tab1',
    alignment: 'Center',
  },
  parameters: {
    docs: {
      description: {
        story: 'Example with tabs centered on the screen.'
      }
    }
  },
};

