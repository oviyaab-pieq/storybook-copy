import React, { useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { MoreHorizontal, MoreVertical } from 'lucide-react';
import Button from './Button';
import Badge from './Badge';

/**
 * Configuration for a single action item in the dropdown
 */
export interface ActionItem {
  /** Text label for the action */
  text: string;
  /** Optional icon to display next to the text */
  icon?: React.ReactNode;
  /** Function to call when the action is clicked */
  onClick: () => void;
  /** Additional CSS classes for styling */
  className?: string;
}

/**
 * Props for the ActionsCellRenderer component
 */
interface ActionsCellRendererProps {
  /** Array of actions to display in the dropdown */
  actions: ActionItem[];
  /** Optional icon for the trigger button (defaults to MoreVertical) */
  buttonIcon?: React.ReactNode;
  /** Icon orientation - 'horizontal' or 'vertical' (defaults to 'horizontal') */
  iconOrientation?: 'horizontal' | 'vertical';
  /** Color for the icon (e.g., '#000000', 'red', 'rgb(255, 0, 0)') */
  iconColor?: string;
  /** Additional CSS classes for the trigger button */
  buttonClassName?: string;
  /** Test ID for the trigger button */
  dataTestId?: string;
  /** Optional header title displayed at the top of the dropdown */
  headerTitle?: string;
  /** Optional header badge displayed on the right side of the header */
  headerBadge?: string | number;
  /** Optional header logo displayed on the right side of the header (takes priority over badge) */
  headerLogo?: React.ReactNode;
  /** Optional header padding class (defaults to 'px-3 py-2') */
  headerPadding?: string;
  /** Optional gap between header title and badge/logo (e.g., 'gap-4') */
  headerGap?: string;
  /** Optional max height for the dropdown list */
  maxHeight?: string | number;
  /** Optional width for the dropdown menu */
  dropdownWidth?: string | number;
  /** Menu alignment relative to the trigger button - 'left', 'center', or 'right' (defaults to 'right') */
  menuAlignment?: 'left' | 'center' | 'right';
  /** Controls border-radius of the hover background (defaults to 'none') */
  hoverBgRadius?: 'none' | 'rounded' | 'curved' | 'circular';
  /** Controls padding applied when the hover background appears */
  hoverBgPadding?: 'p-1' | 'p-2' | 'p-3';
  /** Controls the background color + opacity during hover */
  hoverBgColor?: string;
}

/**
 * Reusable ActionsCellRenderer component for AG Grid cells
 * Displays a button that opens a dropdown menu with configurable actions
 */
const ActionsCellRenderer: React.FC<ActionsCellRendererProps> = ({
  actions,
  buttonIcon,
  iconOrientation = 'horizontal',
  iconColor,
  buttonClassName = "!p-1 !min-w-0 !h-auto !bg-transparent hover:!bg-transparent focus:!bg-transparent active:!bg-transparent focus:!ring-0 focus:!ring-offset-0 !border-transparent !shadow-none !text-black",
  dataTestId = "actions-cell-button",
  headerTitle,
  headerBadge,
  headerLogo,
  headerPadding = "px-3 pt-2",
  headerGap,
  maxHeight,
  dropdownWidth,
  menuAlignment = 'right',
  hoverBgRadius = 'none',
  hoverBgPadding,
  hoverBgColor
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [buttonPosition, setButtonPosition] = useState({ top: 0, left: 0, width: 0 });

  const handleButtonClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();

    // Get button position for portal positioning
    // Use currentTarget to ensure we get the button element, not the icon inside it
    const buttonElement = e.currentTarget as HTMLElement;
    const rect = buttonElement.getBoundingClientRect();
    setButtonPosition({
      top: rect.bottom + window.scrollY,
      left: rect.left + window.scrollX,
      width: rect.width,
    });

    setIsMenuOpen(!isMenuOpen);
  }, [isMenuOpen]);

  const handleActionClick = useCallback((action: ActionItem) => {
    action.onClick();
    setIsMenuOpen(false);
  }, []);

  const handleCloseMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  // Determine if header should be rendered
  const hasHeader = headerTitle || headerBadge !== undefined || headerLogo !== undefined;

  // Determine which icon to use based on iconOrientation prop or buttonIcon override
  const defaultIcon = iconOrientation === 'vertical'
    ? <MoreVertical className="w-4 h-4" color={iconColor} />
    : <MoreHorizontal className="w-4 h-4" color={iconColor} />;

  const displayIcon = buttonIcon !== undefined ? buttonIcon : defaultIcon;

  // Calculate menu position based on alignment
  const getMenuPosition = () => {
    const baseLeft = buttonPosition.left;
    const buttonWidth = buttonPosition.width;

    switch (menuAlignment) {
      case 'left':
        // Menu right edge aligns with button left edge
        return {
          left: baseLeft,
          transform: 'translateX(-75%)'
        };
      case 'center':
        // Menu center aligns with button center
        return {
          left: baseLeft + buttonWidth / 2,
          transform: 'translateX(-50%)'
        };
      case 'right':
      default:
        // Menu left edge aligns with button left edge (current behavior)
        return {
          left: baseLeft,
          transform: 'translateX(0)'
        };
    }
  };

  const menuPosition = getMenuPosition();

  // Check if hover should be enabled - only if radius is not 'none'
  // If radius is 'none', no hover background should appear even if padding/color are provided
  const hasHoverProps = hoverBgRadius !== 'none';

  const getHoverStyles = () => {
    if (!hasHoverProps || !isHovered) return {};

    const styles: React.CSSProperties = {};
    if (hoverBgColor && !hoverBgColor.startsWith('bg-')) {
      styles.backgroundColor = hoverBgColor;
    }
    return styles;
  };

  const getHoverClasses = () => {
    if (!hasHoverProps) return '';

    let classes = 'transition-all duration-200';

    if (hoverBgRadius === 'rounded') classes += ' rounded-md';
    else if (hoverBgRadius === 'curved') classes += ' rounded-lg';
    else if (hoverBgRadius === 'circular') classes += ' rounded-full';
    // 'none' doesn't add any radius class and prevents hover background

    if (hoverBgPadding) classes += ` ${hoverBgPadding}`;

    if (isHovered && hoverBgColor && hoverBgColor.startsWith('bg-')) {
      classes += ` ${hoverBgColor}`;
    }

    return classes;
  };

  return (
    <div className="flex items-center justify-center h-full relative">
      <Button
        dataTestId={dataTestId}
        variant="text"
        className={buttonClassName}
        onClick={handleButtonClick}
      >
        <div
          data-testid="actions-hover-wrapper"
          className={getHoverClasses()}
          style={getHoverStyles()}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {displayIcon}
        </div>
      </Button>

      {isMenuOpen && createPortal(
        <>
          {/* Overlay to close menu when clicking outside */}
          <div
            className="fixed inset-0 z-[9999]"
            onClick={handleCloseMenu}
          />

          {/* Dropdown menu - positioned with portal */}
          <div
            className="fixed z-[10000] data-grid-actions-menu"
            style={{
              top: buttonPosition.top + 4,
              left: menuPosition.left,
              transform: menuPosition.transform,
              width: dropdownWidth
            }}
          >
            {hasHeader && (
              <div className={`${headerPadding}`}>
                <div className={`flex items-center justify-between${headerGap ? ` ${headerGap}` : ''} border-b border-gray-200 pb-2`}>
                  {headerTitle && (
                    <span className="text-sm font-medium text-[var(--primary)]">
                      {headerTitle}
                    </span>
                  )}
                  <div className="flex items-center">
                    {headerLogo ? (
                      headerLogo
                    ) : headerBadge !== undefined ? (
                      <Badge
                        dataTestId="header-badge"
                        text={String(headerBadge)}
                        className="bg-gray-100 text-gray-700 border-gray-200"
                      />
                    ) : null}
                  </div>
                </div>
              </div>
            )}
            <div
              className="py-1 overflow-y-auto"
              style={{ maxHeight: maxHeight }}
            >
              {actions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => handleActionClick(action)}
                  className={`w-full px-3 py-2 text-left text-xs text-gray-700 hover:bg-[var(--bg-hover)] hover:text-[var(--primary)] transition-colors duration-150 flex items-center gap-2 ${action.className || ''}`}

                >
                  {action.icon}
                  {action.text}
                </button>
              ))}
            </div>
          </div>
        </>,
        document.body
      )}
    </div>
  );
};

export default ActionsCellRenderer;
