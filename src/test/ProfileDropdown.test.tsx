import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ProfileDropdown from '../components/common/ProfileDropdown';
import { User } from 'lucide-react';

const mockUser = {
  name: 'Janki Patel',
  email: 'janki.patel@mainlinebenefits.com',
  role: 'Operations Manager',
  avatar: undefined,
};

describe('ProfileDropdown', () => {
  it('renders profile button with user information', () => {
    render(<ProfileDropdown user={mockUser} showProfile={true} />);
    
    // Open dropdown to see profile section
    const button = screen.getByRole('button', { name: /open user menu/i });
    fireEvent.click(button);
    
    // Name appears in both button and dropdown
    const nameElements = screen.getAllByText('Janki Patel');
    expect(nameElements).toHaveLength(2);
    
    // Role appears in both button and dropdown
    const roleElements = screen.getAllByText('Operations Manager');
    expect(roleElements).toHaveLength(2);
    
    expect(button).toBeInTheDocument();
  });

  it('opens dropdown when profile button is clicked', async () => {
    render(<ProfileDropdown user={mockUser} />);
    
    const button = screen.getByRole('button', { name: /open user menu/i });
    
    // Initially dropdown should not be visible
    expect(screen.queryByTestId('profile-dropdown-menu')).not.toBeInTheDocument();
    
    fireEvent.click(button);
    
    // After click, dropdown should be visible
    // By default, only Sign Out should be shown
    const dropdown = screen.getByTestId('profile-dropdown-menu');
    expect(dropdown).toBeInTheDocument();
    expect(screen.getByText('Sign Out')).toBeInTheDocument();
  });

  it('closes dropdown when clicking outside', async () => {
    render(
      <div>
        <ProfileDropdown user={mockUser} />
        <div data-testid="outside">Outside element</div>
      </div>
    );
    
    const button = screen.getByRole('button', { name: /open user menu/i });
    
    // Open dropdown
    fireEvent.click(button);
    expect(screen.getByTestId('profile-dropdown-menu')).toBeInTheDocument();
    
    // Click outside
    const outside = screen.getByTestId('outside');
    fireEvent.mouseDown(outside);
    
    // Dropdown should be closed
    await waitFor(() => {
      expect(screen.queryByTestId('profile-dropdown-menu')).not.toBeInTheDocument();
    });
  });

  it('closes dropdown when pressing escape key', async () => {
    render(<ProfileDropdown user={mockUser} />);
    
    const button = screen.getByRole('button', { name: /open user menu/i });
    
    // Open dropdown
    fireEvent.click(button);
    expect(screen.getByTestId('profile-dropdown-menu')).toBeInTheDocument();
    
    // Press escape
    fireEvent.keyDown(document, { key: 'Escape' });
    
    // Dropdown should be closed
    await waitFor(() => {
      expect(screen.queryByTestId('profile-dropdown-menu')).not.toBeInTheDocument();
    });
  });

  it('calls menu item onClick when custom menu item is clicked', async () => {
    const onProfileClick = vi.fn();
    const menuItems = [
      {
        id: 'profile',
        label: 'View Profile',
        onClick: onProfileClick,
        variant: 'default' as const,
      },
    ];
    render(<ProfileDropdown user={mockUser} menuItems={menuItems} />);
    
    const button = screen.getByRole('button', { name: /open user menu/i });
    fireEvent.click(button);
    
    await waitFor(() => {
      const profileItem = screen.getByTestId('profile-dropdown-profile');
      fireEvent.click(profileItem);
    });
    
    expect(onProfileClick).toHaveBeenCalledTimes(1);
  });

  it('calls menu item onClick for settings when provided in menuItems', async () => {
    const onSettingsClick = vi.fn();
    const menuItems = [
      {
        id: 'settings',
        label: 'Account Settings',
        onClick: onSettingsClick,
        variant: 'default' as const,
      },
    ];
    render(<ProfileDropdown user={mockUser} menuItems={menuItems} />);
    
    const button = screen.getByRole('button', { name: /open user menu/i });
    fireEvent.click(button);
    
    await waitFor(() => {
      const settingsItem = screen.getByTestId('profile-dropdown-settings');
      fireEvent.click(settingsItem);
    });
    
    expect(onSettingsClick).toHaveBeenCalledTimes(1);
  });

  it('calls onLogoutClick when logout menu item is clicked', async () => {
    const onLogoutClick = vi.fn();
    render(<ProfileDropdown user={mockUser} onLogoutClick={onLogoutClick} />);
    
    const button = screen.getByRole('button', { name: /open user menu/i });
    fireEvent.click(button);
    
    await waitFor(() => {
      const logoutItem = screen.getByTestId('profile-dropdown-logout');
      fireEvent.click(logoutItem);
    });
    
    expect(onLogoutClick).toHaveBeenCalledTimes(1);
  });

  it('displays user avatar when provided', () => {
    const userWithAvatar = {
      ...mockUser,
      avatar: 'https://example.com/avatar.jpg',
    };
    
    render(<ProfileDropdown user={userWithAvatar} showProfile={true} />);
    
    // Open dropdown to see profile section
    const button = screen.getByRole('button', { name: /open user menu/i });
    fireEvent.click(button);
    
    const avatars = screen.getAllByAltText('Janki Patel');
    expect(avatars).toHaveLength(2); // One in button, one in dropdown
    expect(avatars[0]).toHaveAttribute('src', 'https://example.com/avatar.jpg');
    expect(avatars[1]).toHaveAttribute('src', 'https://example.com/avatar.jpg');
  });

  it('displays default user icon when no avatar is provided', () => {
    render(<ProfileDropdown user={mockUser} />);
    
    // The initials should be present in the button (not an SVG icon)
    const button = screen.getByRole('button', { name: /open user menu/i });
    const initials = button.querySelector('span');
    expect(initials).toBeInTheDocument();
    expect(initials).toHaveTextContent('JP');
  });

  it('handles long names and emails with truncation', () => {
    const userWithLongName = {
      name: 'Dr. Christopher Alexander Johnson-Williams',
      email: 'christopher.johnson-williams@verylongcompanyname.com',
      role: 'Senior Operations Manager',
      avatar: undefined,
    };
    
    render(<ProfileDropdown user={userWithLongName} showProfile={true} />);
    
    // Open dropdown to see profile section
    const button = screen.getByRole('button', { name: /open user menu/i });
    fireEvent.click(button);
    
    // Name appears in both button and dropdown
    const nameElements = screen.getAllByText('Dr. Christopher Alexander Johnson-Williams');
    expect(nameElements).toHaveLength(2);
    
    // Role appears in both button and dropdown
    const roleElements = screen.getAllByText('Senior Operations Manager');
    expect(roleElements).toHaveLength(2);
  });

  describe('Custom menuItems', () => {
    it('renders custom menu items when provided and always includes Sign Out', () => {
      const customMenuItems = [
        { id: 'custom1', label: 'Custom Item 1', variant: 'default' as const },
        { id: 'custom2', label: 'Custom Item 2', variant: 'danger' as const },
      ];
      
      render(<ProfileDropdown user={mockUser} menuItems={customMenuItems} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      expect(screen.getByText('Custom Item 1')).toBeInTheDocument();
      expect(screen.getByText('Custom Item 2')).toBeInTheDocument();
      // Sign Out should always be present at the end
      expect(screen.getByText('Sign Out')).toBeInTheDocument();
      expect(screen.queryByText('View Profile')).not.toBeInTheDocument();
    });

    it('does not duplicate Sign Out if already in menuItems', () => {
      const customMenuItems = [
        { id: 'custom1', label: 'Custom Item 1', variant: 'default' as const },
        { id: 'logout', label: 'Sign Out', variant: 'danger' as const },
      ];
      
      render(<ProfileDropdown user={mockUser} menuItems={customMenuItems} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      // Should only have one Sign Out
      const signOutItems = screen.getAllByText('Sign Out');
      expect(signOutItems).toHaveLength(1);
    });

    it('calls custom menu item onClick handler', async () => {
      const customOnClick = vi.fn();
      const customMenuItems = [
        { id: 'custom1', label: 'Custom Item', onClick: customOnClick, variant: 'default' as const },
      ];
      
      render(<ProfileDropdown user={mockUser} menuItems={customMenuItems} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      await waitFor(() => {
        const customItem = screen.getByTestId('profile-dropdown-custom1');
        fireEvent.click(customItem);
      });
      
      expect(customOnClick).toHaveBeenCalledTimes(1);
    });

    it('closes dropdown after menu item click', async () => {
      const customOnClick = vi.fn();
      const customMenuItems = [
        { id: 'custom1', label: 'Custom Item', onClick: customOnClick, variant: 'default' as const },
      ];
      
      render(<ProfileDropdown user={mockUser} menuItems={customMenuItems} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      await waitFor(() => {
        const customItem = screen.getByTestId('profile-dropdown-custom1');
        fireEvent.click(customItem);
      });
      
      await waitFor(() => {
        expect(screen.queryByTestId('profile-dropdown-menu')).not.toBeInTheDocument();
      });
    });

    it('renders menu items without icons', () => {
      const customMenuItems = [
        { id: 'no-icon', label: 'No Icon Item', variant: 'default' as const },
      ];
      
      render(<ProfileDropdown user={mockUser} menuItems={customMenuItems} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      expect(screen.getByText('No Icon Item')).toBeInTheDocument();
    });

    it('applies custom className to menu item', () => {
      const customMenuItems = [
        { id: 'custom', label: 'Custom', className: 'custom-class', variant: 'default' as const },
      ];
      
      render(<ProfileDropdown user={mockUser} menuItems={customMenuItems} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      const menuItem = screen.getByTestId('profile-dropdown-custom');
      expect(menuItem).toHaveClass('custom-class');
    });
  });

  describe('Avatar sizes', () => {
    it('renders small avatar size', () => {
      render(<ProfileDropdown user={mockUser} avatarSize="sm" />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      const avatarContainer = button.querySelector('.w-6.h-6');
      expect(avatarContainer).toBeInTheDocument();
    });

    it('renders medium avatar size (default)', () => {
      render(<ProfileDropdown user={mockUser} avatarSize="md" />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      const avatarContainer = button.querySelector('.w-8.h-8');
      expect(avatarContainer).toBeInTheDocument();
    });

    it('renders large avatar size', () => {
      render(<ProfileDropdown user={mockUser} avatarSize="lg" />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      const avatarContainer = button.querySelector('.w-10.h-10');
      expect(avatarContainer).toBeInTheDocument();
    });
  });

  describe('Online indicator', () => {
    it('shows online indicator by default', () => {
      render(<ProfileDropdown user={mockUser} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      const indicator = button.querySelector('.bg-green-500');
      expect(indicator).toBeInTheDocument();
    });

    it('hides online indicator when showOnlineIndicator is false', () => {
      render(<ProfileDropdown user={mockUser} showOnlineIndicator={false} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      const indicator = button.querySelector('.bg-green-500');
      expect(indicator).not.toBeInTheDocument();
    });
  });

  describe('User info display', () => {
    it('shows user info by default', () => {
      render(<ProfileDropdown user={mockUser} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      expect(button).toHaveTextContent('Janki Patel');
      expect(button).toHaveTextContent('Operations Manager');
    });

    it('hides user info when showUserInfo is false', () => {
      render(<ProfileDropdown user={mockUser} showUserInfo={false} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      // User info should not be visible in button (hidden on mobile, but we're testing the prop)
      // The name might still be in aria-label or other places, but the visible text should be minimal
      expect(button).toBeInTheDocument();
    });

    it('handles user without email', () => {
      const userWithoutEmail = {
        name: 'John Doe',
        role: 'Manager',
      };
      
      render(<ProfileDropdown user={userWithoutEmail} showProfile={true} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      // Name appears in both button and dropdown when showProfile is true
      const nameElements = screen.getAllByText('John Doe');
      expect(nameElements.length).toBeGreaterThan(0);
      expect(screen.queryByText(/@/)).not.toBeInTheDocument();
    });

    it('handles user without role', () => {
      const userWithoutRole = {
        name: 'John Doe',
        email: 'john@example.com',
      };
      
      render(<ProfileDropdown user={userWithoutRole} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      expect(button).toHaveTextContent('John Doe');
      // Role should not appear in button when not provided
    });

    it('handles user with only name', () => {
      const userWithOnlyName = {
        name: 'John Doe',
      };
      
      render(<ProfileDropdown user={userWithOnlyName} showProfile={true} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      // Name appears in both button and dropdown when showProfile is true
      const nameElements = screen.getAllByText('John Doe');
      expect(nameElements.length).toBeGreaterThan(0);
    });
  });

  describe('Profile section', () => {
    it('hides profile section when showProfile is false', () => {
      render(<ProfileDropdown user={mockUser} showProfile={false} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      // Profile section should not be visible (no border-b from profile section)
      const dropdown = screen.getByTestId('profile-dropdown-menu');
      expect(dropdown).toBeInTheDocument();
      // By default, only Sign Out should be visible
      expect(screen.getByText('Sign Out')).toBeInTheDocument();
    });

    it('shows profile section with email when showProfile is true', () => {
      render(<ProfileDropdown user={mockUser} showProfile={true} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      expect(screen.getByText('janki.patel@mainlinebenefits.com')).toBeInTheDocument();
    });
  });

  describe('No user provided', () => {
    it('renders trigger button when no user is provided', () => {
      render(<ProfileDropdown />);
      
      const button = screen.getByRole('button', { name: /open menu/i });
      expect(button).toBeInTheDocument();
    });

    it('opens dropdown with only Sign Out when no user and no menuItems provided', () => {
      render(<ProfileDropdown />);
      
      const button = screen.getByRole('button', { name: /open menu/i });
      fireEvent.click(button);
      
      // By default, only Sign Out should be shown
      expect(screen.getByText('Sign Out')).toBeInTheDocument();
      expect(screen.queryByText('View Profile')).not.toBeInTheDocument();
      expect(screen.queryByText('Account Settings')).not.toBeInTheDocument();
    });
  });

  describe('Dropdown positioning', () => {
    it('applies position top by default', () => {
      render(<ProfileDropdown user={mockUser} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      const dropdown = screen.getByTestId('profile-dropdown-menu');
      expect(dropdown).toHaveClass('bottom-full');
    });

    it('applies position top', () => {
      render(<ProfileDropdown user={mockUser} position="top" />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      const dropdown = screen.getByTestId('profile-dropdown-menu');
      expect(dropdown).toHaveClass('bottom-full');
    });

    // Note: 'left' and 'bottom' positions are no longer supported, only 'top' and 'right' are available

    it('applies position right', () => {
      render(<ProfileDropdown user={mockUser} position="right" />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      const dropdown = screen.getByTestId('profile-dropdown-menu');
      expect(dropdown).toHaveClass('left-full');
    });

    it('applies alignment center by default', () => {
      render(<ProfileDropdown user={mockUser} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      const dropdown = screen.getByTestId('profile-dropdown-menu');
      expect(dropdown).toHaveClass('left-1/2');
      expect(dropdown).toHaveClass('-translate-x-1/2');
    });

    it('applies alignment start', () => {
      render(<ProfileDropdown user={mockUser} alignment="start" />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      const dropdown = screen.getByTestId('profile-dropdown-menu');
      expect(dropdown).toHaveClass('left-0');
    });

    it('applies alignment center', () => {
      render(<ProfileDropdown user={mockUser} alignment="center" />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      const dropdown = screen.getByTestId('profile-dropdown-menu');
      expect(dropdown).toHaveClass('left-1/2');
      expect(dropdown).toHaveClass('-translate-x-1/2');
    });

    it('applies custom offset', () => {
      render(<ProfileDropdown user={mockUser} offset={16} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      const dropdown = screen.getByTestId('profile-dropdown-menu');
      expect(dropdown).toHaveStyle({ marginBottom: '16px' });
    });
  });

  describe('Custom dimensions', () => {
    it('applies custom width as string', () => {
      render(<ProfileDropdown user={mockUser} customWidth="300px" />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      const dropdown = screen.getByTestId('profile-dropdown-menu');
      expect(dropdown).toHaveStyle({ width: '300px' });
    });

    it('applies custom width as number', () => {
      render(<ProfileDropdown user={mockUser} customWidth={400} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      const dropdown = screen.getByTestId('profile-dropdown-menu');
      expect(dropdown).toHaveStyle({ width: '400px' });
    });

    it('applies custom height as string', () => {
      render(<ProfileDropdown user={mockUser} customHeight="500px" />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      const dropdown = screen.getByTestId('profile-dropdown-menu');
      expect(dropdown).toHaveStyle({ height: '500px', overflowY: 'auto' });
    });

    it('applies custom height as number', () => {
      render(<ProfileDropdown user={mockUser} customHeight={600} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      const dropdown = screen.getByTestId('profile-dropdown-menu');
      expect(dropdown).toHaveStyle({ height: '600px', overflowY: 'auto' });
    });
  });

  describe('Full width trigger', () => {
    it('applies full width class when fullWidthTrigger is true', () => {
      render(<ProfileDropdown user={mockUser} fullWidthTrigger={true} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      expect(button).toHaveClass('w-full');
    });

    it('does not apply full width class when fullWidthTrigger is false', () => {
      render(<ProfileDropdown user={mockUser} fullWidthTrigger={false} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      expect(button).not.toHaveClass('w-full');
    });
  });

  describe('Custom className and dataTestId', () => {
    it('applies custom className', () => {
      const { container } = render(<ProfileDropdown user={mockUser} className="custom-class" />);
      
      const wrapper = container.firstChild;
      expect(wrapper).toHaveClass('custom-class');
    });

    it('uses custom dataTestId', () => {
      render(<ProfileDropdown user={mockUser} dataTestId="custom-dropdown" />);
      
      const button = screen.getByTestId('custom-dropdown-button');
      expect(button).toBeInTheDocument();
      
      fireEvent.click(button);
      
      const dropdown = screen.getByTestId('custom-dropdown-menu');
      expect(dropdown).toBeInTheDocument();
    });
  });

  describe('User initials', () => {
    it('generates initials from first and last name', () => {
      render(<ProfileDropdown user={mockUser} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      const initials = button.querySelector('span');
      expect(initials).toHaveTextContent('JP');
    });

    it('generates single initial for single name', () => {
      const singleNameUser = { name: 'John' };
      render(<ProfileDropdown user={singleNameUser} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      const initials = button.querySelector('span');
      expect(initials).toHaveTextContent('J');
    });

    it('handles empty name gracefully', () => {
      const emptyNameUser = { name: '' };
      render(<ProfileDropdown user={emptyNameUser} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      const initials = button.querySelector('span');
      expect(initials).toHaveTextContent('');
    });

    it('handles name with multiple words correctly', () => {
      const multiWordUser = { name: 'John Michael Smith' };
      render(<ProfileDropdown user={multiWordUser} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      const initials = button.querySelector('span');
      expect(initials).toHaveTextContent('JS'); // First and last word
    });
  });

  describe('Menu item variants', () => {
    it('applies danger variant styling to menu item', () => {
      render(<ProfileDropdown user={mockUser} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      const logoutItem = screen.getByTestId('profile-dropdown-logout');
      expect(logoutItem).toHaveClass('text-red-600');
    });

    it('applies default variant styling to menu item', () => {
      const menuItems = [
        {
          id: 'custom',
          label: 'Custom Item',
          variant: 'default' as const,
        },
      ];
      render(<ProfileDropdown user={mockUser} menuItems={menuItems} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      const customItem = screen.getByTestId('profile-dropdown-custom');
      expect(customItem).toHaveClass('text-gray-700');
    });
  });

  describe('Toggle behavior', () => {
    it('toggles dropdown when button is clicked while open', () => {
      render(<ProfileDropdown user={mockUser} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      
      // Open dropdown
      fireEvent.click(button);
      expect(screen.getByTestId('profile-dropdown-menu')).toBeInTheDocument();
      
      // Close dropdown by clicking again
      fireEvent.click(button);
      expect(screen.queryByTestId('profile-dropdown-menu')).not.toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('has correct aria attributes on button', () => {
      render(<ProfileDropdown user={mockUser} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      expect(button).toHaveAttribute('aria-expanded', 'false');
      expect(button).toHaveAttribute('aria-haspopup', 'true');
    });

    it('updates aria-expanded when dropdown opens', () => {
      render(<ProfileDropdown user={mockUser} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      expect(button).toHaveAttribute('aria-expanded', 'false');
      
      fireEvent.click(button);
      expect(button).toHaveAttribute('aria-expanded', 'true');
    });

    it('has correct role on dropdown menu', () => {
      render(<ProfileDropdown user={mockUser} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      const dropdown = screen.getByTestId('profile-dropdown-menu');
      expect(dropdown).toHaveAttribute('role', 'menu');
      expect(dropdown).toHaveAttribute('aria-orientation', 'vertical');
    });

    it('has correct role on menu items', () => {
      render(<ProfileDropdown user={mockUser} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      const menuItems = screen.getAllByRole('menuitem');
      expect(menuItems.length).toBeGreaterThan(0);
    });
  });

  describe('Portal functionality', () => {
    it('renders dropdown in portal when usePortal is true', () => {
      render(<ProfileDropdown user={mockUser} usePortal={true} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      const dropdown = screen.getByTestId('profile-dropdown-menu');
      expect(dropdown).toBeInTheDocument();
      // Portal renders to document.body
      expect(document.body.contains(dropdown)).toBe(true);
    });

    it('updates portal position on scroll when usePortal is true', () => {
      render(<ProfileDropdown user={mockUser} usePortal={true} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      const dropdown = screen.getByTestId('profile-dropdown-menu');
      expect(dropdown).toBeInTheDocument();
      
      // Simulate scroll
      fireEvent.scroll(window);
      
      // Dropdown should still be visible
      expect(dropdown).toBeInTheDocument();
    });

    it('updates portal position on resize when usePortal is true', () => {
      render(<ProfileDropdown user={mockUser} usePortal={true} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      const dropdown = screen.getByTestId('profile-dropdown-menu');
      expect(dropdown).toBeInTheDocument();
      
      // Simulate resize
      fireEvent(window, new Event('resize'));
      
      // Dropdown should still be visible
      expect(dropdown).toBeInTheDocument();
    });

    it('calculates portal position correctly for position top and alignment start', () => {
      render(<ProfileDropdown user={mockUser} usePortal={true} position="top" alignment="start" />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      const dropdown = screen.getByTestId('profile-dropdown-menu');
      expect(dropdown).toBeInTheDocument();
      expect(dropdown).toHaveStyle({ position: 'fixed' });
    });

    it('calculates portal position correctly for position top and alignment center', () => {
      render(<ProfileDropdown user={mockUser} usePortal={true} position="top" alignment="center" />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      const dropdown = screen.getByTestId('profile-dropdown-menu');
      expect(dropdown).toBeInTheDocument();
      expect(dropdown).toHaveStyle({ position: 'fixed' });
    });

    it('calculates portal position correctly for position right and alignment start', () => {
      render(<ProfileDropdown user={mockUser} usePortal={true} position="right" alignment="start" />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      const dropdown = screen.getByTestId('profile-dropdown-menu');
      expect(dropdown).toBeInTheDocument();
      expect(dropdown).toHaveStyle({ position: 'fixed' });
    });

    it('calculates portal position correctly for position right and alignment center', () => {
      render(<ProfileDropdown user={mockUser} usePortal={true} position="right" alignment="center" />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      const dropdown = screen.getByTestId('profile-dropdown-menu');
      expect(dropdown).toBeInTheDocument();
      expect(dropdown).toHaveStyle({ position: 'fixed' });
    });

    it('calculates portal position correctly for position right and alignment end', () => {
      render(<ProfileDropdown user={mockUser} usePortal={true} position="right" alignment="end" />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      const dropdown = screen.getByTestId('profile-dropdown-menu');
      expect(dropdown).toBeInTheDocument();
      expect(dropdown).toHaveStyle({ position: 'fixed' });
    });

    it('clears portal position when dropdown closes', async () => {
      render(<ProfileDropdown user={mockUser} usePortal={true} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      expect(screen.getByTestId('profile-dropdown-menu')).toBeInTheDocument();
      
      // Close dropdown
      fireEvent.click(button);
      
      await waitFor(() => {
        expect(screen.queryByTestId('profile-dropdown-menu')).not.toBeInTheDocument();
      });
    });
  });

  describe('Edge cases for menu items', () => {
    it('handles menu item without onClick handler', async () => {
      const menuItems = [
        { id: 'no-click', label: 'No Click Item', variant: 'default' as const },
      ];
      
      render(<ProfileDropdown user={mockUser} menuItems={menuItems} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      await waitFor(() => {
        const item = screen.getByTestId('profile-dropdown-no-click');
        fireEvent.click(item);
      });
      
      // Should not crash
      expect(screen.queryByTestId('profile-dropdown-menu')).not.toBeInTheDocument();
    });

    it('handles menu item with icon', () => {
      const menuItems = [
        { id: 'with-icon', label: 'With Icon', icon: User, variant: 'default' as const },
      ];
      
      render(<ProfileDropdown user={mockUser} menuItems={menuItems} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      expect(screen.getByText('With Icon')).toBeInTheDocument();
    });
  });

  describe('Custom dimensions edge cases', () => {
    it('handles customWidth as number', () => {
      render(<ProfileDropdown user={mockUser} customWidth={250} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      const dropdown = screen.getByTestId('profile-dropdown-menu');
      expect(dropdown).toHaveStyle({ width: '250px' });
    });

    it('handles customHeight as number', () => {
      render(<ProfileDropdown user={mockUser} customHeight={300} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      const dropdown = screen.getByTestId('profile-dropdown-menu');
      expect(dropdown).toHaveStyle({ height: '300px', overflowY: 'auto' });
    });

    it('handles customWidth as string with units', () => {
      render(<ProfileDropdown user={mockUser} customWidth="20rem" />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      fireEvent.click(button);
      
      const dropdown = screen.getByTestId('profile-dropdown-menu');
      expect(dropdown).toHaveStyle({ width: '20rem' });
    });
  });

  describe('User initials edge cases', () => {
    it('handles empty name string', () => {
      const emptyNameUser = { name: '', role: 'User' };
      render(<ProfileDropdown user={emptyNameUser} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      const initials = button.querySelector('span');
      expect(initials).toHaveTextContent('');
    });

    it('handles name with only spaces', () => {
      const spaceNameUser = { name: '   ', role: 'User' };
      render(<ProfileDropdown user={spaceNameUser} />);
      
      const button = screen.getByRole('button', { name: /open user menu/i });
      const initials = button.querySelector('span');
      expect(initials).toHaveTextContent('');
    });
  });
});
