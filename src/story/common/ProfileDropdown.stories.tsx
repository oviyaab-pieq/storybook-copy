import type { Meta, StoryObj } from '@storybook/react-vite';
import { User, Settings, LogOut } from 'lucide-react';
import ProfileDropdown from '../../components/common/ProfileDropdown';
import React from 'react';

const meta: Meta<typeof ProfileDropdown> = {
  title: 'Components/ProfileDropdown',
  component: ProfileDropdown,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onLogoutClick: { action: 'logout clicked' },
    avatarSize: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    dropdownWidth: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg', 'xl'],
    },
    showOnlineIndicator: {
      control: { type: 'boolean' },
    },
    position: {
      control: { type: 'select' },
      options: ['top', 'bottom', 'left', 'right'],
      description: 'Position of dropdown relative to trigger',
    },
    alignment: {
      control: { type: 'select' },
      options: ['start', 'center', 'end'],
      description: 'Alignment of dropdown',
    },
    offset: {
      control: { type: 'number' },
      description: 'Offset from trigger in pixels',
    },
    customWidth: {
      control: { type: 'text' },
      description: 'Custom width (e.g., "300px", "20rem", or number)',
    },
    customHeight: {
      control: { type: 'text' },
      description: 'Custom height (e.g., "400px", "25rem", or number)',
    },
    showProfile: {
      control: { type: 'boolean' },
      description: 'Show profile section at the top of dropdown',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleUser = {
  name: 'S',
  email: 's@insurance.com',
  role: 'Operations Manager',
  avatar: undefined,
};

export const Default: Story = {
  render: (args) => (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',     // vertical center
        justifyContent: 'center' ,
        transform: 'translateY(-24px)', 
      }}
    >
      <ProfileDropdown {...args} />
    </div>
  ),
  args: {
    user: sampleUser,
    dataTestId: 'storybook-profile-dropdown',
    position: 'top',
    alignment: 'center',
    offset: 8,
  },
};

export const WithAvatar: Story = {
  render: (args) => (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',     // vertical center
        justifyContent: 'center',
        transform: 'translateY(-24px)', 
      }}
    >
      <ProfileDropdown {...args} />
    </div>
  ),
  args: {
    user: {
      name: 'S',
      email: 's@insurance.com',
      role: 'Operations Manager',
      avatar: 'https://i.pravatar.cc/150?img=12',
    },
    dataTestId: 'storybook-profile-dropdown-avatar',
    position: 'top',
    alignment: 'center',
  },
};

export const MenuOnly: Story = {
  render: (args) => (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',     // vertical center
        justifyContent: 'center',
        transform: 'translateY(-8px)'
      }}
    >
      <ProfileDropdown {...args} />
    </div>
  ),
  args: {
    dataTestId: 'storybook-profile-dropdown-menu-only',
    showProfile: false,
    menuItems: [
      {
        id: 'option1',
        label: 'Option 1',
        icon: User,
        onClick: () => {},
      },
      {
        id: 'option2',
        label: 'Option 2',
        icon: Settings,
        onClick: () => {},
      },
      {
        id: 'option3',
        label: 'Delete',
        icon: LogOut,
        variant: 'danger',
        onClick: () => {},
      },
    ],
    position: 'top',
    alignment: 'center',
  },
};


export const WithCustomMenuItems: Story = {
  render: (args) => (
    <div
      style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',     // vertical center
        justifyContent: 'center',
        transform: 'translateY(-8px)'
      }}
    >
      <ProfileDropdown {...args} />
    </div>
  ),
  args: {
    user: sampleUser,
    dataTestId: 'storybook-profile-dropdown-custom',
    menuItems: [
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
    ],
    position: 'top',
    alignment: 'center',
  },
  parameters: {
    docs: {
      description: {
        story: 'Example with custom menu items. Sign Out is automatically added at the end.',
      },
    },
  },
};


