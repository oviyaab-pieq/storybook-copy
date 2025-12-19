// Sidebar.tsx

import React, { useState, ReactNode, useCallback, useEffect, useMemo, useRef } from "react";
import { cn } from '../../utils/cn';
import { ChevronDown, ChevronRight, Building2, Bell } from "lucide-react";
import ProfileDropdown, { MenuItem } from "./ProfileDropdown";
import { ThemeProps } from "../../types/themeProps";
import { useThemeProps } from "../../hooks/useThemeProps";


// Types for navigation items
export interface NavigationItem {
  id: string;
  title: string;
  icon?: React.ComponentType<{ className?: string }>;
  url?: string;
  badge?: string | number;
  children?: NavigationItem[];
  isSubheading?: boolean;
}

export interface UserProfile {
  name: string;
  role: string;
  email?: string;
  avatar?: string;
  initials?: string;
}

export interface SidebarProps extends ThemeProps {
  logo?: ReactNode | null;
  title: string;
  subtitle?: string;
  navigationItems: NavigationItem[];
  activeItem?: string;
  onItemClick?: (item: NavigationItem) => void;
  className?: string;
  collapsed?: boolean;
  onCollapseChange?: (collapsed: boolean) => void;
  user?: UserProfile;
  enableNotification?: boolean;
  onLogout?: () => void;
  /** Custom menu items for ProfileDropdown (excluding Sign Out which is always included by default) */
  profileMenuItems?: MenuItem[];
  dataTestId: string;
  /** Enable state persistence using localStorage */
  enablePersistence?: boolean;
  /** Storage key prefix for persistence (default: 'sidebar') */
  storageKeyPrefix?: string;
  /** Delay in milliseconds for navigation after sidebar expansion (default: 100) */
  navigationDelay?: number;
}

// Helper function to find primary navigation target (first child URL or item URL)
const getPrimaryNavigationTarget = (item: NavigationItem): NavigationItem | null => {
  if (item.url) {
    return item;
  }
  if (item.children && item.children.length > 0) {
    // Find first child with URL, or recursively find first child with URL
    for (const child of item.children) {
      const target = getPrimaryNavigationTarget(child);
      if (target) return target;
    }
  }
  return null;
};

// Helper function to get all parent IDs for an active item
const getParentIds = (items: NavigationItem[], targetId: string, parents: string[] = []): string[] => {
  for (const item of items) {
    if (item.id === targetId) {
      return parents;
    }
    if (item.children) {
      const found = getParentIds(item.children, targetId, [...parents, item.id]);
      if (found.length > 0 || item.children.some(child => child.id === targetId)) {
        return [...parents, item.id];
      }
    }
  }
  return [];
};

// Helper function to check if an item or any of its children is active
const isItemOrChildActive = (item: NavigationItem, activeItem: string): boolean => {
  if (item.id === activeItem) {
    return true;
  }
  if (item.children && item.children.length > 0) {
    return item.children.some(child => isItemOrChildActive(child, activeItem));
  }
  return false;
};

// Sidebar Header Component
const SidebarHeader: React.FC<{
  logo?: ReactNode | null;
  title: string;
  subtitle?: string;
  className?: string;
  onHamburgerClick?: () => void;
  collapsed: boolean;
}> = ({ logo, title, subtitle, className, onHamburgerClick, collapsed }) => {
  const showLogo = logo !== null;
  const hasLogo = logo !== null && logo !== undefined;

  return (
    <div
      className={cn(
        "relative",
        collapsed ? "h-[var(--sidebar-header-height)]" : "p-4 min-h-[var(--sidebar-header-height)]",
        className
      )}
      style={{
        transition: 'height 300ms cubic-bezier(0.4, 0, 0.2, 1), padding 300ms cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      <div
        className={cn(
          "flex overflow-hidden",
          showLogo && "gap-3",
          !subtitle ? "items-center" : "items-start",
          collapsed ? "opacity-0 pointer-events-none max-w-0 pr-0" : "opacity-100 pointer-events-auto max-w-full pr-8"
        )}
        style={{
          transition: 'opacity 300ms cubic-bezier(0.4, 0, 0.2, 1), max-width 300ms cubic-bezier(0.4, 0, 0.2, 1), padding-right 300ms cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        {showLogo && (
          <div
            className="flex-shrink-0"
            style={{
              minWidth: collapsed ? 0 : 'var(--sidebar-logo-size)',
              transition: 'min-width 300ms cubic-bezier(0.4, 0, 0.2, 1)',
              overflow: 'hidden',
            }}
          >
            {hasLogo ? logo : (
              <div className="flex h-[var(--sidebar-logo-size)] w-[var(--sidebar-logo-size)] items-center justify-center rounded-lg bg-[var(--primary)]">
                <Building2 className="h-[var(--sidebar-nav-icon-size)] w-[var(--sidebar-nav-icon-size)] text-white" />
              </div>
            )}
          </div>
        )}
        <div 
          className={cn("flex-1 min-w-0", !subtitle && "flex flex-col justify-center h-full")}
          style={{
            opacity: collapsed ? 0 : 1,
            transition: collapsed 
              ? 'opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms' 
              : 'opacity 200ms cubic-bezier(0.4, 0, 0.2, 1) 100ms',
          }}
        >
          <h1 data-testid="sidebar-title" className="leading-tight text-sm leading-7 text-[var(--text-primary)] break-words text-semibold">
            {title}
          </h1>
          {subtitle && (
            <p data-testid="sidebar-subtitle" className="text-xs text-[var(--color-gray-500)] break-words">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {onHamburgerClick && (
        <button
          data-testid="sidebar-hamburger-menu-button"
          onClick={onHamburgerClick}
          className={cn(
            "absolute cursor-pointer rounded-md p-1 hover:bg-[var(--bg-hover)] transition-all duration-300 ease-in-out border border-[var(--color-gray-200)]",
            collapsed
              ? "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              : "right-4 top-4",
          )}
        >
          <svg className="h-[var(--sidebar-hamburger-size)] w-[var(--sidebar-hamburger-size)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      )}
    </div>
  );
};

// Navigation Item Component
const NavigationItemComponent: React.FC<{
  item: NavigationItem;
  level?: number;
  onItemClick?: (item: NavigationItem) => void;
  activeItem?: string;
  expandedItems?: string[];
  collapsed?: boolean;
  navigationItems?: NavigationItem[];
}> = React.memo(({ item, level = 0, onItemClick, activeItem, expandedItems = [], collapsed = false, navigationItems = [] }) => {
  const isExpanded = expandedItems.includes(item.id);
  const isActive = activeItem === item.id;
  const hasChildren = item.children && item.children.length > 0;
  // Check if this item or any of its children is active (for parent highlighting)
  const isItemOrChildActiveFlag = activeItem ? isItemOrChildActive(item, activeItem) : false;
  // Parent is highlighted when a child is active (but not the item itself)
  const isParentOfActiveChild = isItemOrChildActiveFlag && !isActive && hasChildren;

  const handleClick = useCallback(() => {
    if (hasChildren) {
      onItemClick?.(item);
    } else if (item.url) {
      onItemClick?.(item);
    } else {
      onItemClick?.(item);
    }
  }, [hasChildren, item, onItemClick]);

  if (item.isSubheading) {
    if (collapsed) return null;
    return (
      <div className="pt-4 pb-2 px-4 text-xs text-[var(--color-gray-500)]">
        {item.title}
      </div>
    );
  }

  // In collapsed state, only show top-level items (level 0) or items with children
  if (collapsed && level > 0) {
    return null;
  }

  return (
    <div>
      <button
        data-testid={`sidebar-nav-item-${item.id}`}
        onClick={handleClick}
        className={cn(
          "flex items-center text-left transition-colors duration-150 rounded-md cursor-pointer relative",
          { "hover:bg-[var(--color-gray-100)]": !isActive && !collapsed },
          {
            'bg-[var(--bg-hover)] text-[var(--primary)]': isActive && !collapsed,
            'bg-[var(--primary)] text-white': (isActive && collapsed) || (isParentOfActiveChild && collapsed),
            'text-[var(--text-primary)]': !isActive && !isParentOfActiveChild,
          },
          collapsed
            ? 'justify-center w-[var(--sidebar-nav-item-size)] h-[var(--sidebar-nav-item-size)] mx-auto'
            : [
                'w-full',
                level === 0
                  ? 'pl-4 pr-3 py-2'
                  : 'pl-10 pr-3 py-2',
              ],
        )}
        style={{
          gap: collapsed ? "0" : "var(--sidebar-nav-gap)",
        }}
        title={collapsed ? item.title : undefined}
      >
        {isActive && !collapsed && (
          <div className="absolute left-0 top-0 bottom-0 w-[var(--sidebar-nav-indicator-width)] bg-[var(--primary)] rounded-r-full" />
        )}
        {item.icon && (
          <item.icon
            data-testid={`sidebar-nav-icon-${item.id}`}
            className={cn(
              "flex-shrink-0",
              `w-[var(--sidebar-nav-icon-size)] h-[var(--sidebar-nav-icon-size)]`,
              {
                "text-white": (isActive && collapsed) || (isParentOfActiveChild && collapsed),
                "text-[var(--primary)]": isActive && !collapsed,
                "text-[var(--text-primary)]": !isActive && !isParentOfActiveChild,
              }
            )}
          />
        )}
        {!collapsed && (
          <>
            <span
              data-testid={`sidebar-nav-title-${item.id}`}
              className="flex-1 truncate text-sm font-normal"
            >
              {item.title}
            </span>
            {hasChildren && (
              <div className="ml-auto">
                {isExpanded ? (
                  <ChevronDown className="w-[var(--sidebar-nav-chevron-size)] h-[var(--sidebar-nav-chevron-size)]" />
                ) : (
                  <ChevronRight className="w-[var(--sidebar-nav-chevron-size)] h-[var(--sidebar-nav-chevron-size)]" />
                )}
              </div>
            )}
          </>
        )}
      </button>

      {hasChildren && isExpanded && !collapsed && (
        <div className="space-y-1 mt-1">
          {item.children && item.children.map((child) => (
            <NavigationItemComponent
              key={child.id}
              item={child}
              level={level + 1}
              onItemClick={onItemClick}
              activeItem={activeItem}
              expandedItems={expandedItems}
              collapsed={collapsed}
              navigationItems={navigationItems}
            />
          ))}
        </div>
      )}
    </div>
  );
});

// User Profile Section Component
const UserProfileSection: React.FC<{
  user?: UserProfile;
  onLogout?: () => void;
  collapsed?: boolean;
  enableNotification?: boolean;
  profileMenuItems?: MenuItem[];
}> = React.memo(({ user, onLogout, collapsed = false, enableNotification = true, profileMenuItems }) => {
  if (!user) return null;

  const profileDropdownUser = {
    name: user.name,
    email: user.email || '',
    role: user.role,
    avatar: user.avatar,
  };

  const showNotification = enableNotification === true;

  return (
    <div
      className={cn(
        "border-t transition-all duration-300 ease-in-out",
        collapsed ? "px-2 py-3" : "px-4 py-4",
      )}
      style={{
        borderTop: "var(--sidebar-border-width) solid var(--overlay-light)",
      }}
    >
      {collapsed ? (
        <div className="flex flex-col items-center space-y-4">

          {/* Notification in collapsed mode */}
          {showNotification && (
            <div className="relative">
              <Bell
                className="cursor-pointer text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                style={{ width: 'var(--sidebar-bell-icon-size)', height: 'var(--sidebar-bell-icon-size)' }}
                data-testid="sidebar-notification-icon-collapsed"
              />
              <span
                className="absolute -top-1 -right-1 flex h-[var(--sidebar-notification-badge-size)] w-[var(--sidebar-notification-badge-size)] items-center justify-center rounded-full bg-[var(--error)] text-xs font-medium text-white"
              >
                3
              </span>
            </div>
          )}
          
          {/* Profile dropdown in collapsed mode - shows only Sign Out, positioned to the right */}
          <div>
            <ProfileDropdown
              user={profileDropdownUser}
              onLogoutClick={onLogout}
              menuItems={[]}
              position="right"
              alignment="start"
              avatarSize="md"
              showOnlineIndicator={false}
              showProfile={false}
              showUserInfo={false}
              usePortal={true}
              customWidth={150}
              className="[&>button]:p-0 [&>button]:hover:bg-transparent [&>button]:space-x-0"
            />
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-2">

          {/* Profile dropdown expands fully if no notification */}
          <div className={cn("min-w-0", showNotification ? "flex-1" : "w-full")}>
            <ProfileDropdown
              user={profileDropdownUser}
              onLogoutClick={onLogout}
              menuItems={profileMenuItems}
              position="top"
              alignment="start"
              avatarSize="md"
              showOnlineIndicator={false}
              fullWidthTrigger={true}
              customHeight="auto"
              customWidth={190}
              className={cn(
                "[&_li:last-child]:pl-4",
                "[&_li:last-child]:h-9",
                "[&_li:last-child]:flex",
                "[&_li:last-child]:items-center"
              )}
            />
          </div>

          {/* Notification icon only when enabled */}
          {showNotification && (
            <div className="relative">
              <Bell
                className="cursor-pointer text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                style={{ width: 'var(--sidebar-bell-icon-size)', height: 'var(--sidebar-bell-icon-size)' }}
                data-testid="sidebar-notification-icon"
              />
              <span
                className="absolute -top-1 -right-1 flex h-[var(--sidebar-notification-badge-size)] w-[var(--sidebar-notification-badge-size)] items-center justify-center rounded-full bg-[var(--error)] text-xs font-medium text-white"
              >
                3
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
});

// Main Sidebar Component
const Sidebar: React.FC<SidebarProps> = React.memo(({
    logo,
    title,
    subtitle,
    navigationItems,
    activeItem = "",
    onItemClick,
    enableNotification = true,
    className,
    collapsed: collapsedProp = false,
    onCollapseChange,
    user,
    onLogout,
    profileMenuItems,
    dataTestId,
    enablePersistence = false,
    storageKeyPrefix = 'sidebar',
    navigationDelay = 100,
    ...themeProps
  }) => {
    const themeStyle = useThemeProps(themeProps);
    
    // Storage keys
    const storageKeys = useMemo(() => ({
      collapsed: `${storageKeyPrefix}-collapsed`,
      expandedItems: `${storageKeyPrefix}-expanded-items`,
      activeItem: `${storageKeyPrefix}-active-item`,
    }), [storageKeyPrefix]);

    // Initialize state from localStorage if persistence is enabled
    // Hybrid approach: respect props when provided, fall back to localStorage when props are undefined
    const getInitialCollapsed = useCallback(() => {
      // If prop is explicitly provided (not undefined), use it (controlled component)
      if (collapsedProp !== undefined) {
        return collapsedProp;
      }
      // If persistence is enabled and no prop provided, use localStorage (uncontrolled with persistence)
      if (enablePersistence && typeof window !== 'undefined') {
        const stored = localStorage.getItem(storageKeys.collapsed);
        if (stored !== null) {
          return stored === 'true';
        }
      }
      // Default fallback
      return false;
    }, [enablePersistence, storageKeys.collapsed, collapsedProp]);

    const getInitialExpandedItems = useCallback(() => {
      if (enablePersistence && typeof window !== 'undefined') {
        const stored = localStorage.getItem(storageKeys.expandedItems);
        if (stored) {
          try {
            return JSON.parse(stored);
          } catch {
            return [];
          }
        }
      }
      // Auto-expand parent items of active item
      if (activeItem) {
        return getParentIds(navigationItems, activeItem);
      }
      return [];
    }, [enablePersistence, storageKeys.expandedItems, activeItem, navigationItems]);

    const [collapsed, setCollapsed] = useState(getInitialCollapsed);
    const [expandedItems, setExpandedItems] = useState<string[]>(getInitialExpandedItems);
    // Track which item is being expanded to prevent race conditions
    const expandingItemRef = useRef<string | null>(null);

    // Sync collapsed state with prop changes (hybrid approach: respect props when provided)
    useEffect(() => {
      // Only update from prop if it's explicitly provided (controlled component)
      // If prop is undefined, component is uncontrolled and uses internal state
      if (collapsedProp !== undefined) {
        setCollapsed(collapsedProp);
      }
    }, [collapsedProp]);

    // Persist collapsed state
    useEffect(() => {
      if (enablePersistence && typeof window !== 'undefined') {
        localStorage.setItem(storageKeys.collapsed, String(collapsed));
      }
    }, [collapsed, enablePersistence, storageKeys.collapsed]);

    // Persist expanded items
    useEffect(() => {
      if (enablePersistence && typeof window !== 'undefined') {
        localStorage.setItem(storageKeys.expandedItems, JSON.stringify(expandedItems));
      }
    }, [expandedItems, enablePersistence, storageKeys.expandedItems]);

    // Persist active item
    useEffect(() => {
      if (enablePersistence && activeItem && typeof window !== 'undefined') {
        localStorage.setItem(storageKeys.activeItem, activeItem);
      }
    }, [activeItem, enablePersistence, storageKeys.activeItem]);

    // Auto-expand parent items when activeItem changes (only if sidebar is not collapsed)
    // This ensures active item's parent is visible when sidebar is expanded
    // Skip auto-expand if we're in the process of expanding a specific item from collapsed state
    useEffect(() => {
      if (activeItem && !collapsed && expandingItemRef.current === null) {
        const parentIds = getParentIds(navigationItems, activeItem);
        if (parentIds.length > 0) {
          setExpandedItems((prev) => {
            const newExpanded = [...new Set([...prev, ...parentIds])];
            return newExpanded;
          });
        }
      }
      // Clear the expanding item ref when activeItem changes (item expansion is complete)
      if (expandingItemRef.current && activeItem) {
        expandingItemRef.current = null;
      }
    }, [activeItem, navigationItems, collapsed]);

    const handleItemClick = useCallback((item: NavigationItem) => {
      const wasCollapsed = collapsed;
      
      // If sidebar is collapsed and this is a top-level item with children, expand sidebar
      if (wasCollapsed && item.children && item.children.length > 0) {
        // Track which item is being expanded to prevent auto-expand race conditions
        expandingItemRef.current = item.id;
        setCollapsed(false);
        onCollapseChange?.(false);
        // Expand ONLY this item and collapse all others
        setExpandedItems([item.id]);
        
        // Navigate to primary target
        const primaryTarget = getPrimaryNavigationTarget(item);
        if (primaryTarget) {
          // Use requestAnimationFrame for better timing, with configurable delay fallback
          requestAnimationFrame(() => {
            if (navigationDelay > 0) {
              setTimeout(() => {
                onItemClick?.(primaryTarget);
                expandingItemRef.current = null;
              }, navigationDelay);
            } else {
              onItemClick?.(primaryTarget);
              expandingItemRef.current = null;
            }
          });
          return;
        } else {
          // Clear ref if no navigation target
          expandingItemRef.current = null;
        }
      }

      // Handle expansion/collapse of menu items when sidebar is already expanded
      if (item.children && item.children.length > 0 && !wasCollapsed) {
        // Normal toggle behavior when sidebar is already expanded
        setExpandedItems((prev) => {
          const isCurrentlyExpanded = prev.includes(item.id);
          if (isCurrentlyExpanded) {
            return prev.filter((id) => id !== item.id);
          } else {
            return [...prev, item.id];
          }
        });
      }

      // Navigate to item (if not already handled above)
      if (!wasCollapsed || !item.children || item.children.length === 0) {
        onItemClick?.(item);
      }
    }, [collapsed, onItemClick, onCollapseChange , navigationDelay]);

    const handleCollapseChange = useCallback((newCollapsed: boolean) => {
      setCollapsed(newCollapsed);
      onCollapseChange?.(newCollapsed);
    }, [onCollapseChange]);

    return (
      <div
        data-testid={dataTestId}
        className={cn(
          "flex flex-col h-full bg-[var(--bg-primary)] border-r border-[var(--overlay-light)] overflow-hidden",
          collapsed ? "w-[var(--sidebar-width-collapsed)]" : "w-[var(--sidebar-width-expanded)]",
          className,
        )}
        style={{
          ...themeStyle,
          transition: 'width 300ms cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <SidebarHeader 
          logo={logo}
          title={title}
          subtitle={subtitle}
          collapsed={collapsed}
          onHamburgerClick={onCollapseChange ? () => handleCollapseChange(!collapsed) : undefined}
        />

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <nav className="px-2 pb-2 space-y-1">
            {navigationItems.map((item) => (
              <NavigationItemComponent
                key={item.id}
                item={item}
                onItemClick={handleItemClick}
                activeItem={activeItem}
                expandedItems={expandedItems}
                collapsed={collapsed}
                navigationItems={navigationItems}
              />
            ))}
          </nav>
        </div>

        <UserProfileSection 
          user={user}
          onLogout={onLogout}
          collapsed={collapsed}
          enableNotification={enableNotification}
          profileMenuItems={profileMenuItems}
        />
      </div>
    );
});

// Mobile Sidebar Drawer
export const MobileSidebar = React.memo<
  SidebarProps & { isOpen: boolean; onClose: () => void }
>(({ isOpen, onClose, collapsed = false, user, onLogout, enableNotification = true, profileMenuItems, ...props }) => {
  return (
    <>
      {isOpen && (
        <div
          data-testid="mobile-sidebar-overlay"
          className="fixed inset-0 block sm:hidden"
          onClick={onClose}
          style={{
            backgroundColor: "var(--overlay-medium)",
            zIndex: "var(--sidebar-overlay-z-index)",
          }}
        />
      )}

      <div
        className={cn(
          "fixed top-0 left-0 h-full transform transition-all duration-300 ease-in-out block sm:hidden",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
        style={{
          height: "100vh",
          width: collapsed ? "var(--sidebar-width-collapsed)" : "var(--sidebar-width-expanded)",
          backgroundColor: "var(--color-white)",
          borderRight: "var(--sidebar-border-width) solid var(--color-gray-200)",
        }}
      >
        <Sidebar
          {...props}
          collapsed={collapsed}
          user={user}
          enableNotification={enableNotification}
          onLogout={onLogout}
          profileMenuItems={profileMenuItems}
        />
      </div>
    </>
  );
});

export default Sidebar;
