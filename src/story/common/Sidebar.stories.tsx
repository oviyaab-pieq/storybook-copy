// Sidebar.stories.tsx

import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Sidebar, { NavigationItem, UserProfile } from '../../components/common/Sidebar';
import { Home, Users, Settings, Folder, FileText, BarChart2, User, Shield, DollarSign, CreditCard, Receipt, FileCheck, Calculator, Database } from 'lucide-react';
import { MenuItem } from '../../components/common/ProfileDropdown';

const meta: Meta<typeof Sidebar> = {
  title: 'Components/Sidebar',
  component: Sidebar,
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    title: { control: 'text' },
    subtitle: { control: 'text' },
    collapsed: { control: 'boolean' },
    activeItem: { control: 'text' },
    enableNotification: { control: 'boolean' }, // 🔥 NEW CONTROL
    enablePersistence: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Sidebar>;

const navigationItems: NavigationItem[] = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    icon: Home,
    url: '/dashboard',
  },
  {
    id: 'master-data-management',
    title: 'Master Data Management',
    icon: Folder,
    children: [
      { id: 'products', title: 'Products', url: '/products', icon: FileText },
      { id: 'carriers', title: 'Carriers', url: '/carriers', icon: FileText },
      { id: 'policies', title: 'Policies', url: '/policies', icon: FileText },
    ],
  },
  { id: 'user-management', title: 'User Management', icon: Users, url: '/users' },
  { id: 'reports', title: 'Reports', icon: BarChart2, url: '/reports' },
  { id: 'settings', title: 'Settings', icon: Settings, url: '/settings' },
];

const userProfile: UserProfile = {
  name: 'John Doe',
  role: 'Administrator',
  email: 'john.doe@example.com',
};

export const Default: Story = {
  render: function Render(args) {
    const [collapsed, setCollapsed] = useState(args.collapsed);
    const [activeItem, setActiveItem] = useState(args.activeItem);

    const handleItemClick = (item: NavigationItem) => {
      if (!item.children) setActiveItem(item.id);
      args.onItemClick?.(item);
    };

    return (
      <div className="h-screen">
        <Sidebar
          {...args}
          collapsed={collapsed}
          activeItem={activeItem}
          onCollapseChange={setCollapsed}
          onItemClick={handleItemClick}
          dataTestId={args.dataTestId}
        />
      </div>
    );
  },
  args: {
    title: 'PIEQ',
    subtitle: 'Insurance Operations',
    navigationItems,
    user: userProfile,
    activeItem: 'dashboard',
    collapsed: false,
    enableNotification: false, // 🔥 DEFAULT
    onItemClick: () => {},
    onCollapseChange: () => {},
    onLogout: () => {},
    dataTestId: 'sidebar-story-default',
  },
};

// Navigation items matching the exact structure from the image
const collapsedStoryNavigationItems: NavigationItem[] = [
  {
    id: 'master-data-management',
    title: 'Master Data Management',
    icon: Database,
    children: [
      { id: 'user-management', title: 'User Management', url: '/master-data/user-management' },
      { id: 'carriers', title: 'Carriers', url: '/master-data/carriers' },
      { id: 'agents', title: 'Agents', url: '/master-data/agents'},
      { id: 'products', title: 'Products', url: '/master-data/products'},
    ],
  },
  {
    id: 'policy-management',
    title: 'Policy Management',
    icon: FileText,
    children: [
      { id: 'policy', title: 'Policy', url: '/policy-management/policy'},
    ],
  },
];

// User profile matching the image - "Tech Admin" with "TA" initials
const techAdminProfile: UserProfile = {
  name: 'Tech Admin',
  role: 'Administrator',
  email: 'tech.admin@example.com',
};

export const Collapsed: Story = {
  render: function Render(args) {
    const [collapsed, setCollapsed] = useState(args.collapsed ?? true);
    const [activeItem, setActiveItem] = useState(args.activeItem || 'policy');

    const handleItemClick = (item: NavigationItem) => {
      if (!item.children) {
        setActiveItem(item.id);
      }
      args.onItemClick?.(item);
    };

    return (
      <div className="h-screen">
        <Sidebar
          {...args}
          collapsed={collapsed}
          activeItem={activeItem}
          onCollapseChange={setCollapsed}
          onItemClick={handleItemClick}
          dataTestId={args.dataTestId}
        />
      </div>
    );
  },
  args: {
    title: 'PieQ',
    subtitle: 'Insurance Operations',
    navigationItems: collapsedStoryNavigationItems,
    user: techAdminProfile,
    activeItem: 'user-management',
    collapsed: true,
    enableNotification: false,
    enablePersistence: false,
    onItemClick: (item) => {
      console.log('Navigated to:', item.title, item.url);
    },
    onCollapseChange: (collapsed) => {
      console.log('Sidebar collapsed:', collapsed);
    },
    onLogout: () => {
      console.log('Logout clicked');
    },
    dataTestId: 'sidebar-story-collapsed',
  },
  parameters: {
    docs: {
      description: {
        story: 'Collapsed sidebar state showing only icons for main navigation categories. Click any icon to expand the sidebar and see the full menu structure. The sidebar matches the exact structure from the design with Master Data Management and Policy Management sections. When expanded, the parent menus auto-expand to show the active item (Policy).',
      },
    },
  },
};

export const NoUser: Story = {
  render: Default.render,
  args: {
    ...Default.args,
    user: undefined,
    dataTestId: 'sidebar-story-no-user',
  },
};

export const NoLogo: Story = {
  render: Default.render,
  args: {
    ...Default.args,
    logo: null,
    dataTestId: 'sidebar-story-no-logo',
  },
};

export const NoNotification: Story = {
  render: Default.render,
  args: {
    ...Default.args,
    enableNotification: false, // 🔥 DISABLE NOTIFICATION
    dataTestId: 'sidebar-story-no-notification',
  },
};

export const WithCustomProfileMenu: Story = {
  render: Default.render,
  args: {
    ...Default.args,
    profileMenuItems: [
      {
        id: 'profile',
        label: 'View Profile',
        icon: User,
        onClick: () => console.log('View Profile clicked'),
      },
      {
        id: 'settings',
        label: 'Account Settings',
        icon: Settings,
        onClick: () => console.log('Account Settings clicked'),
      },
    ] as MenuItem[],
    dataTestId: 'sidebar-story-custom-menu',
  },
  parameters: {
    docs: {
      description: {
        story: 'Example with custom profile menu items. Sign Out is automatically added at the end.',
      },
    },
  },
};

// Navigation items for Policy Management and Commission Management story
const insuranceNavigationItems: NavigationItem[] = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    icon: Home,
    url: '/dashboard',
  },
  {
    id: 'policy-management',
    title: 'Policy Management',
    icon: Shield,
    children: [
      { 
        id: 'policy-master', 
        title: 'Policy Master', 
        url: '/policy-management/policy-master', 
        icon: FileCheck 
      },
      { 
        id: 'policy-enquiry', 
        title: 'Policy Enquiry', 
        url: '/policy-management/policy-enquiry', 
        icon: FileText 
      },
      { 
        id: 'policy-renewal', 
        title: 'Policy Renewal', 
        url: '/policy-management/policy-renewal', 
        icon: CreditCard 
      },
    ],
  },
  {
    id: 'commission-management',
    title: 'Commission Management',
    icon: DollarSign,
    children: [
      { 
        id: 'commission-calculation', 
        title: 'Commission Calculation', 
        url: '/commission-management/calculation', 
        icon: Calculator 
      },
      { 
        id: 'commission-payment', 
        title: 'Commission Payment', 
        url: '/commission-management/payment', 
        icon: Receipt 
      },
      { 
        id: 'commission-reports', 
        title: 'Commission Reports', 
        url: '/commission-management/reports', 
        icon: BarChart2 
      },
    ],
  },
  {
    id: 'master-data-management',
    title: 'Master Data Management',
    icon: Folder,
    children: [
      { id: 'products', title: 'Products', url: '/products', icon: FileText },
      { id: 'carriers', title: 'Carriers', url: '/carriers', icon: FileText },
    ],
  },
  { id: 'user-management', title: 'User Management', icon: Users, url: '/users' },
  { id: 'reports', title: 'Reports', icon: BarChart2, url: '/reports' },
  { id: 'settings', title: 'Settings', icon: Settings, url: '/settings' },
];

export const WithSingleClickNavigation: Story = {
  render: function Render(args) {
    const [collapsed, setCollapsed] = useState(args.collapsed ?? true);
    const [activeItem, setActiveItem] = useState(args.activeItem || 'policy-master');
    const [lastNavigatedItem, setLastNavigatedItem] = useState<string>('');

    const handleItemClick = (item: NavigationItem) => {
      setLastNavigatedItem(item.id);
      if (!item.children) {
        setActiveItem(item.id);
      }
      args.onItemClick?.(item);
    };

    return (
      <div className="h-screen flex">
        <Sidebar
          {...args}
          collapsed={collapsed}
          activeItem={activeItem}
          onCollapseChange={setCollapsed}
          onItemClick={handleItemClick}
          dataTestId={args.dataTestId}
        />
        <div className="flex-1 p-8 bg-gray-50">
          <div className="max-w-4xl">
            <h1 className="text-2xl font-bold mb-4">Sidebar Navigation Demo</h1>
            <div className="bg-white p-6 rounded-lg shadow-sm space-y-4">
              <div>
                <h2 className="text-lg font-semibold mb-2">Features Demonstrated:</h2>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                  <li><strong>Collapsed State View:</strong> Only icons for main navigation categories are displayed</li>
                  <li><strong>Single-Click Navigation:</strong> Click any icon in collapsed state to expand sidebar, auto-expand menu, and navigate</li>
                  <li><strong>Active Link Highlighting:</strong> Current page link is highlighted (try clicking different items)</li>
                  <li><strong>State Persistence:</strong> Sidebar state is saved to localStorage and restored on reload</li>
                </ul>
              </div>
              <div className="mt-4 p-4 bg-blue-50 rounded border border-blue-200">
                <p className="text-sm font-medium text-blue-900 mb-2">Try this:</p>
                <ol className="list-decimal list-inside space-y-1 text-sm text-blue-800">
                  <li>Start with sidebar collapsed (default state)</li>
                  <li>Click the "Policy Management" icon (Shield icon)</li>
                  <li>Notice: Sidebar expands, menu auto-expands, and navigates to Policy Master</li>
                  <li>Click the "Commission Management" icon (Dollar icon) from collapsed state</li>
                  <li>Notice: Same behavior - expands and navigates to first child</li>
                  <li>Refresh the page - state is persisted!</li>
                </ol>
              </div>
              <div className="mt-4 p-4 bg-gray-100 rounded">
                <p className="text-sm font-medium mb-2">Current State:</p>
                <ul className="text-xs space-y-1">
                  <li><strong>Collapsed:</strong> {collapsed ? 'Yes' : 'No'}</li>
                  <li><strong>Active Item:</strong> {activeItem}</li>
                  <li><strong>Last Clicked:</strong> {lastNavigatedItem || 'None'}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  },
  args: {
    title: 'PIEQ',
    subtitle: 'Insurance Operations',
    navigationItems: insuranceNavigationItems,
    user: userProfile,
    activeItem: 'policy-master',
    collapsed: true,
    enableNotification: false,
    enablePersistence: true,
    onItemClick: (item) => {
      console.log('Navigated to:', item.title, item.url);
    },
    onCollapseChange: (collapsed) => {
      console.log('Sidebar collapsed:', collapsed);
    },
    onLogout: () => {
      console.log('Logout clicked');
    },
    dataTestId: 'sidebar-story-single-click-nav',
  },
  parameters: {
    docs: {
      description: {
        story: `
**Enhanced Sidebar with Single-Click Navigation and State Persistence**

This story demonstrates the new sidebar features:

1. **Collapsed State View**: In collapsed state, only icons for main navigation categories (Policy Management, Commission Management) are displayed.

2. **Single-Click Navigation**: When clicking an icon in collapsed state:
   - Sidebar immediately expands to full width
   - The clicked menu automatically expands to show child links
   - System navigates to the primary page (first child or item URL)

3. **Active Link Highlighting**: The current page link is clearly highlighted, including child items.

4. **State Persistence**: The sidebar remembers:
   - Collapsed/expanded state
   - Expanded menu items
   - Last selected menu item
   
   State is saved to localStorage and restored when revisiting the application.

Try collapsing the sidebar and clicking the Policy Management or Commission Management icons to see the feature in action!
        `,
      },
    },
  },
};
