import React, { useState, useRef, useEffect, useCallback, memo } from 'react';
import { createPortal } from 'react-dom';
import { LogOut, LucideIcon } from 'lucide-react';
import { cn } from '../../utils/cn';

interface User {
  name: string;
  email?: string;
  role?: string;
  avatar?: string;
}

export interface MenuItem {
  id: string;
  label: string;
  icon?: LucideIcon;
  onClick?: () => void;
  className?: string;
  variant?: 'default' | 'danger';
}

type DropdownPosition = 'top' | 'right' | 'bottom' | 'left';
type DropdownAlignment = 'start' | 'center' | 'end';

interface ProfileDropdownProps {
  user?: User;
  /** Custom menu items (excluding Sign Out which is always included by default) */
  menuItems?: MenuItem[];
  onLogoutClick?: () => void;
  className?: string;
  dataTestId?: string;
  showOnlineIndicator?: boolean;
  avatarSize?: 'sm' | 'md' | 'lg';
  dropdownWidth?: 'sm' | 'md' | 'lg' | 'xl';
  /** Position of dropdown relative to trigger: 'top', 'bottom', 'left', or 'right' */
  position?: DropdownPosition;
  /** Alignment of dropdown: 'start', 'center', 'end' */
  alignment?: DropdownAlignment;
  /** Custom offset from trigger (in pixels) */
  offset?: number;
  /** Custom width for dropdown (e.g., '300px', '20rem', or number in pixels) */
  customWidth?: string | number;
  /** Custom height for dropdown (e.g., '400px', '25rem', or number in pixels) */
  customHeight?: string | number;
  /** Show profile section at the top of dropdown (default: true) */
  showProfile?: boolean;
  /** Show user name and role next to avatar (default: true) */
  showUserInfo?: boolean;
  /** Make the trigger button full width */
  fullWidthTrigger?: boolean;
  /** Use portal to render dropdown outside parent container (useful for overflow:hidden parents) */
  usePortal?: boolean;
}

const ProfileDropdown: React.FC<ProfileDropdownProps> = ({
  user,
  menuItems,
  onLogoutClick,
  className,
  dataTestId = 'profile-dropdown',
  showOnlineIndicator = true,
  avatarSize = 'md',
  dropdownWidth: _dropdownWidth, // Kept for backward compatibility but not used (default is auto-size)
  position = 'top',
  alignment = 'center',
  offset = 8,
  customWidth,
  customHeight,
  showProfile = false,
  showUserInfo = true,
  fullWidthTrigger = false,
  usePortal = false,
}) => {
  // Explicitly mark as unused for backward compatibility
  void _dropdownWidth;
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Default Sign Out menu item (always included)
  const defaultSignOutItem: MenuItem = {
    id: 'logout',
    label: 'Sign Out',
    icon: LogOut,
    onClick: onLogoutClick,
    variant: 'danger',
  };

  // Combine user-defined menu items with default Sign Out
  // If menuItems is provided, use it and append Sign Out if not already present
  // If menuItems is not provided, only show Sign Out
  const items: MenuItem[] = menuItems && menuItems.length > 0
    ? [
        ...menuItems,
        // Only add Sign Out if it's not already in the menuItems
        ...(menuItems.some(item => item.id === 'logout') ? [] : [defaultSignOutItem])
      ]
    : [defaultSignOutItem];

  // Size configurations
  const sizeConfig = {
    sm: {
      avatar: 'w-6 h-6',
      avatarIcon: 'w-4 h-4',
      dropdownAvatar: 'w-10 h-10',
      dropdownAvatarIcon: 'w-6 h-6',
      indicator: 'w-2 h-2',
    },
    md: {
      avatar: 'w-8 h-8',
      avatarIcon: 'w-5 h-5',
      dropdownAvatar: 'w-12 h-12',
      dropdownAvatarIcon: 'w-8 h-8',
      indicator: 'w-3 h-3',
    },
    lg: {
      avatar: 'w-10 h-10',
      avatarIcon: 'w-6 h-6',
      dropdownAvatar: 'w-16 h-16',
      dropdownAvatarIcon: 'w-10 h-10',
      indicator: 'w-4 h-4',
    },
  };

  const currentSize = sizeConfig[avatarSize];

  // Convert custom width/height to CSS string
  const getCustomDimension = (value: string | number | undefined): string | undefined => {
    if (value === undefined) return undefined;
    if (typeof value === 'number') return `${value}px`;
    return value;
  };

  const customWidthStyle = getCustomDimension(customWidth);
  const customHeightStyle = getCustomDimension(customHeight);

  // Determine width class: use custom width if provided, otherwise auto-size to match profile content
  const getWidthClass = (): string => {
    if (customWidthStyle) return ''; // Custom width handled via inline style
    // Default: auto-size to match profile content, with minimum width
    return 'w-auto min-w-[200px]';
  };

  // Get user initials for avatar fallback
  const getUserInitials = (name: string): string => {
    if (!name) return '';
    const parts = name.trim().split(' ').filter(part => part.length > 0);
    if (parts.length === 0) return '';
    if (parts.length === 1) return parts[0][0].toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  // Calculate dropdown position
  const getPosition = useCallback((): { classes: string; style: React.CSSProperties } => {
    if (usePortal && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const style: React.CSSProperties = { position: 'fixed', zIndex: 9999 };
      
      if (position === 'top') {
        style.bottom = window.innerHeight - rect.top + offset;
        if (alignment === 'start') style.left = rect.left;
        else if (alignment === 'center') { style.left = rect.left + rect.width / 2; style.transform = 'translateX(-50%)'; }
        else style.right = window.innerWidth - rect.right;
      } else if (position === 'bottom') {
        style.top = rect.bottom + offset;
        if (alignment === 'start') style.left = rect.left;
        else if (alignment === 'center') { style.left = rect.left + rect.width / 2; style.transform = 'translateX(-50%)'; }
        else style.right = window.innerWidth - rect.right;
      } else if (position === 'right') {
        style.left = rect.right + offset;
        if (alignment === 'start') style.top = rect.top;
        else if (alignment === 'center') { style.top = rect.top + rect.height / 2; style.transform = 'translateY(-50%)'; }
        else style.bottom = window.innerHeight - rect.bottom;
      } else if (position === 'left') {
        style.right = window.innerWidth - rect.left - offset;
        if (alignment === 'start') style.top = rect.top;
        else if (alignment === 'center') { 
          style.top = rect.top + rect.height / 2; 
          style.transform = 'translateY(-50%)'; 
        }
        else style.bottom = window.innerHeight - rect.bottom;
      }
      return { classes: '', style };
    }
    
    // Non-portal positioning with CSS classes
    if (!buttonRef.current) {
      return { classes: '', style: {} };
    }
    
    const positionClasses = {
      top: 'bottom-full',
      bottom: 'top-full',
      right: 'left-full',
      left: 'right-full'
    };
    
    const alignClasses = {
      top: { start: 'left-0', center: 'left-1/2 -translate-x-1/2', end: 'right-0' },
      bottom: { start: 'left-0', center: 'left-1/2 -translate-x-1/2', end: 'right-0' },
      right: { start: 'top-0', center: 'top-1/2 -translate-y-1/2', end: 'bottom-0' },
      left: { start: 'top-0', center: 'top-1/2 -translate-y-1/2', end: 'bottom-0' }
    };
    
    const marginProps = {
      top: 'marginBottom',
      bottom: 'marginTop',
      right: 'marginLeft',
      left: 'marginRight'
    };
    
    return {
      classes: `absolute z-50 ${positionClasses[position]} ${alignClasses[position][alignment]}`,
      style: { [marginProps[position]]: `${offset}px` }
    };
  }, [position, alignment, offset, usePortal]);

  // Close dropdown when clicking outside
  const handleClickOutside = useCallback((event: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(event.target as Node) &&
      buttonRef.current &&
      !buttonRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false);
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, handleClickOutside]);

  // Close dropdown on escape key
  const handleEscape = useCallback((event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      setIsOpen(false);
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, handleEscape]);

  // Update portal position on scroll/resize when using portal
  const [portalPosition, setPortalPosition] = useState<React.CSSProperties>({});
  
  useEffect(() => {
    if (isOpen && usePortal) {
      const updatePosition = () => {
        const pos = getPosition();
        if (pos.style) setPortalPosition(pos.style);
      };
      updatePosition();
      window.addEventListener('scroll', updatePosition, true);
      window.addEventListener('resize', updatePosition);
      return () => {
        window.removeEventListener('scroll', updatePosition, true);
        window.removeEventListener('resize', updatePosition);
      };
    } else if (!isOpen) {
      setPortalPosition({});
    }
  }, [isOpen, usePortal, getPosition]);

  const handleToggle = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  const handleMenuItemClick = useCallback((item: MenuItem) => {
    item.onClick?.();
    setIsOpen(false);
  }, []);

  return (
    <div className={cn('relative', className)}>
      {/* Profile Button - Only show if user is provided */}
      {user && (
        <button
          ref={buttonRef}
          onClick={handleToggle}
          className={cn(
            "flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 cursor-pointer",
            fullWidthTrigger && "w-full"
          )}
          aria-expanded={isOpen}
          aria-haspopup="true"
          aria-label="Open user menu"
          data-testid={`${dataTestId}-button`}
        >
          {/* Avatar */}
          <div className="relative">
            <div 
              className={cn(
                'rounded-full flex items-center justify-center font-semibold',
                currentSize.avatar
              )}
              style={{
                backgroundColor: 'var(--avatar-bg, #d1d5db)',
                color: 'var(--avatar-text, #374151)',
              }}
            >
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name || 'User'}
                  className={cn('rounded-full object-cover', currentSize.avatar)}
                />
              ) : (
                <span className={cn('text-xs', currentSize.avatar === 'w-6 h-6' ? 'text-[10px]' : currentSize.avatar === 'w-8 h-8' ? 'text-xs' : 'text-sm')}>
                  {getUserInitials(user.name || '')}
                </span>
              )}
            </div>
            {/* Online indicator */}
            {showOnlineIndicator && (
              <div className={cn(
                'absolute -bottom-0.5 -right-0.5 bg-green-500 rounded-full border-2 border-white',
                currentSize.indicator
              )}></div>
            )}
          </div>

          {/* User Info - Hidden on mobile, visible on tablet+ */}
          {showUserInfo && (
            <div className="hidden sm:block text-left">
              <p className="text-sm font-semibold text-gray-900">{user.name}</p>
              {user.role && <p className="text-xs text-gray-500">{user.role}</p>}
            </div>
          )}
        </button>
      )}
      
      {/* Trigger Button - For dropdowns without profile button */}
      {!user && (
        <button
          ref={buttonRef}
          onClick={handleToggle}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
          aria-expanded={isOpen}
          aria-haspopup="true"
          aria-label="Open menu"
          data-testid={`${dataTestId}-button`}
        >
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      )}

      {/* Dropdown Menu */}
      {isOpen && (() => {
        const pos = getPosition();
        const dropdownContent = (
          <div
            ref={dropdownRef}
            className={cn(
              pos.classes,
              'bg-white rounded-lg shadow-lg border border-gray-200 transition-all duration-200 ease-out',
              getWidthClass()
            )}
            style={{
              ...(usePortal ? portalPosition : pos.style),
              ...(customWidthStyle && { width: customWidthStyle }),
              ...(customHeightStyle && { height: customHeightStyle, overflowY: 'auto' }),
            }}
            role="menu"
            aria-orientation="vertical"
            data-testid={`${dataTestId}-menu`}
          >
          {/* User Details Section - Only show if showProfile is true and user is provided */}
          {showProfile && user && (
            <div className="p-4 border-b border-gray-200">
              <div className="flex flex-col items-center space-y-2">
                {/* Large Avatar */}
                <div className="relative flex-shrink-0">
                  <div 
                    className={cn(
                      'rounded-full flex items-center justify-center font-semibold',
                      currentSize.dropdownAvatar
                    )}
                    style={{
                      backgroundColor: 'var(--avatar-bg, #d1d5db)',
                      color: 'var(--avatar-text, #374151)',
                    }}
                  >
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.name || 'User'}
                        className={cn('rounded-full object-cover', currentSize.dropdownAvatar)}
                      />
                    ) : (
                      <span className={cn(
                        'font-bold',
                        currentSize.dropdownAvatar === 'w-10 h-10' ? 'text-lg' : 
                        currentSize.dropdownAvatar === 'w-12 h-12' ? 'text-xl' : 'text-2xl'
                      )}>
                        {getUserInitials(user.name || '')}
                      </span>
                    )}
                  </div>
                  {/* Online indicator */}
                  {showOnlineIndicator && (
                    <div className={cn(
                      'absolute -bottom-0.5 -right-0.5 bg-green-500 rounded-full border-2 border-white',
                      currentSize.indicator
                    )}></div>
                  )}
                </div>

                {/* User Info - Large name, email, role - Centered */}
                <div className="flex flex-col items-center text-center min-w-0">
                  <p className="text-lg font-bold text-gray-900">
                    {user.name}
                  </p>
                  {user.email && (
                    <p className="text-sm text-gray-600 mt-0.5">
                      {user.email}
                    </p>
                  )}
                  {user.role && (
                    <p className="text-sm text-gray-600">
                      {user.role}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Menu Items - Matching exact design */}
          <div className="py-1">
            {items.map((item) => {
              const IconComponent = item.icon;
              const isDanger = item.variant === 'danger';
              
              return (
                <button
                  key={item.id}
                  onClick={() => handleMenuItemClick(item)}
                  className={cn(
                    'w-full flex items-center text-left px-4 text-sm transition-colors duration-150 focus:outline-none cursor-pointer',
                    isDanger
                      ? 'text-red-600 [&:hover]:bg-[var(--bg-hover)] [&:focus]:bg-[var(--bg-hover)]'
                      : 'text-gray-700 hover:bg-gray-100 focus:bg-gray-100',
                    item.id === 'logout' ? 'py-1.5' : 'py-2.5',
                    item.className
                  )}
                  role="menuitem"
                  data-testid={`${dataTestId}-${item.id}`}
                  style={item.id === 'logout' ? { width: '100%', minWidth: '140px' } : undefined}
                >
                  {IconComponent && (
                    <IconComponent className={cn(
                      'w-4 h-4 flex-shrink-0',
                      isDanger ? 'text-red-600' : 'text-gray-500',
                      item.label ? 'mr-3' : ''
                    )} />
                  )}
                  {item.label && (
                    <span>{item.label}</span>
                  )}
                </button>
              );
            })}
          </div>
          </div>
        );
        
        return usePortal && typeof document !== 'undefined'
          ? createPortal(dropdownContent, document.body)
          : dropdownContent;
      })()}
    </div>
  );
};

export default memo(ProfileDropdown);
