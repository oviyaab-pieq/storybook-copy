import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { cn } from '../../utils/cn';
import { ThemeProps } from '../../types/themeProps';
import { useThemeProps } from '../../hooks/useThemeProps';

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';
export type TooltipAlignment = 'start' | 'center' | 'end';
export type ArrowType = 'none' | 'solid' | 'outline';
export type ArrowSize = 'sm' | 'md' | 'lg';

export interface TooltipProps extends ThemeProps {
  /** Test ID for the tooltip */
  dataTestId: string;
  /** The element that triggers the tooltip */
  children: React.ReactElement<{
    ref?: React.Ref<HTMLElement>;
    onMouseEnter?: (e: React.MouseEvent) => void;
    onMouseLeave?: (e: React.MouseEvent) => void;
    onFocus?: (e: React.FocusEvent) => void;
    onBlur?: (e: React.FocusEvent) => void;
  }>;
  /** Tooltip content - can be a string or React node */
  content?: React.ReactNode;
  /** Optional header content */
  header?: React.ReactNode;
  /** Optional action element (button, logo, etc.) */
  action?: React.ReactNode;
  /** Placement of the tooltip relative to the trigger */
  placement?: TooltipPlacement;
  /** Alignment of the tooltip along the placement axis (deprecated: use arrowPosition instead) */
  alignment?: TooltipAlignment;
  /** Dynamic arrow position - can be a number (pixels) or string (percentage like "50%"). Defaults to center. */
  arrowPosition?: number | string;
  /** Type of arrow to display */
  arrowType?: ArrowType;
  /** Size of the arrow */
  arrowSize?: ArrowSize;
  /** Show delay in milliseconds */
  showDelay?: number;
  /** Hide delay in milliseconds */
  hideDelay?: number;
  /** Whether the tooltip is interactive (can be hovered) */
  interactive?: boolean;
  /** Background color of the tooltip */
  backgroundColor?: string;
  /** Text color of the tooltip content */
  textColor?: string;
  /** Header text color */
  headerColor?: string;
  /** Custom arrow color - overrides default arrow color (background color for solid, text color for outline) */
  customArrowColor?: string;
  /** Controlled visibility state */
  open?: boolean;
  /** Callback when visibility changes */
  onOpenChange?: (open: boolean) => void;
  /** Custom className for the tooltip */
  className?: string;
  /** Custom style for the tooltip */
  style?: React.CSSProperties;
  /** Offset from the trigger element in pixels */
  offset?: number;
  /** Content alignment within the tooltip */
  contentAlignment?: 'left' | 'center' | 'right';
  /** Message text size in pixels */
  messageSize?: number;
  /** Header text size in pixels */
  headerSize?: number;
  /** Whether to disable the tooltip */
  disabled?: boolean;
}

const arrowSizeMap: Record<ArrowSize, number> = {
  sm: 6,
  md: 8,
  lg: 12,
};

const Tooltip: React.FC<TooltipProps> = ({
  dataTestId,
  children,
  content,
  header,
  action,
  placement = 'bottom',
  alignment = 'center',
  arrowPosition,
  arrowType = 'solid',
  arrowSize = 'md',
  showDelay = 0,
  hideDelay = 0,
  interactive = false,
  backgroundColor,
  textColor,
  headerColor,
  customArrowColor,
  open: controlledOpen,
  onOpenChange,
  className,
  style,
  offset = 8,
  contentAlignment = 'left',
  messageSize,
  headerSize,
  disabled = false,
  // Theme props
  primaryColor,
  primaryHoverColor,
  primaryActiveColor,
  textColor: themeTextColor,
  textSecondaryColor,
  textPlaceholderColor,
  textDisabledColor,
  backgroundColor: themeBackgroundColor,
  backgroundHoverColor,
  borderColor,
  borderFocusColor,
  errorColor,
  successColor,
  warningColor,
  infoColor,
  shadowFocusColor,
  shadowErrorColor,
  shadowSuccessColor,
  overlayLightColor,
  overlayMediumColor,
  overlayDarkColor,
}) => {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const [arrowPositionState, setArrowPositionState] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const showTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const hideTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isHoveringTooltipRef = useRef(false);

  // Determine if controlled or uncontrolled
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : uncontrolledOpen;

  // Generate theme styles
  const themeStyle = useThemeProps({
    primaryColor,
    primaryHoverColor,
    primaryActiveColor,
    textColor: themeTextColor,
    textSecondaryColor,
    textPlaceholderColor,
    textDisabledColor,
    backgroundColor: themeBackgroundColor,
    backgroundHoverColor,
    borderColor,
    borderFocusColor,
    errorColor,
    successColor,
    warningColor,
    infoColor,
    shadowFocusColor,
    shadowErrorColor,
    shadowSuccessColor,
    overlayLightColor,
    overlayMediumColor,
    overlayDarkColor,
  });

  // Calculate tooltip position
  const calculatePosition = useCallback(() => {
    if (!triggerRef.current || !tooltipRef.current) return;

    const triggerRect = triggerRef.current.getBoundingClientRect();
    const tooltipRect = tooltipRef.current.getBoundingClientRect();
    const scrollX = window.scrollX || window.pageXOffset;
    const scrollY = window.scrollY || window.pageYOffset;

    let top = 0;
    let left = 0;
    let arrowHorizontal = 0; // For top/bottom placement, horizontal position
    let arrowVertical = 0; // For left/right placement, vertical position

    const arrowSizeValue = arrowType !== 'none' ? arrowSizeMap[arrowSize] : 0;

    // Calculate tooltip position based on placement
    switch (placement) {
      case 'top':
        top = triggerRect.top + scrollY - tooltipRect.height - offset - arrowSizeValue;
        break;
      case 'bottom':
        top = triggerRect.bottom + scrollY + offset + arrowSizeValue;
        break;
      case 'left':
        left = triggerRect.left + scrollX - tooltipRect.width - offset - arrowSizeValue;
        break;
      case 'right':
        left = triggerRect.right + scrollX + offset + arrowSizeValue;
        break;
    }

    // Calculate alignment and arrow position
    // Helper function to parse arrowPosition (number or percentage string)
    // Returns the position from the left/top edge where the arrow center should be
    const parseArrowPosition = (value: number | string | undefined, dimension: number): number => {
      if (value === undefined) {
        // Default to center if not provided
        return dimension / 2;
      }
      if (typeof value === 'number') {
        // Direct pixel value - represents distance from left/top edge
        return value;
      }
      if (typeof value === 'string' && value.endsWith('%')) {
        // Percentage value
        const percentage = parseFloat(value);
        if (isNaN(percentage)) {
          if (process.env.NODE_ENV !== 'production') {
            console.warn(
              `Tooltip: Invalid arrowPosition percentage "${value}". Falling back to center position.`
            );
          }
          return dimension / 2;
        }
        return (dimension * percentage) / 100;
      }
      // Fallback to center
      if (process.env.NODE_ENV !== 'production' && value !== undefined) {
        console.warn(
          `Tooltip: Invalid arrowPosition value "${value}". Expected a number or percentage string (e.g., "50%"). Falling back to center position.`
        );
      }
      return dimension / 2;
    };

    switch (placement) {
      case 'top':
      case 'bottom':
        // For top/bottom, align horizontally and position arrow horizontally
        if (arrowPosition !== undefined) {
          // Use arrowPosition if provided
          const arrowCenterX = parseArrowPosition(arrowPosition, tooltipRect.width);
          arrowHorizontal = arrowCenterX - arrowSizeValue;
          // Calculate left position so arrow center aligns with trigger center
          const triggerCenterX = triggerRect.left + scrollX + triggerRect.width / 2;
          left = triggerCenterX - arrowCenterX;
        } else {
          // Fall back to alignment prop for backward compatibility
          switch (alignment) {
            case 'start':
              left = triggerRect.left + scrollX;
              arrowHorizontal = arrowSizeValue * 2;
              break;
            case 'center':
              left = triggerRect.left + scrollX + triggerRect.width / 2 - tooltipRect.width / 2;
              arrowHorizontal = tooltipRect.width / 2 - arrowSizeValue;
              break;
            case 'end':
              left = triggerRect.right + scrollX - tooltipRect.width;
              arrowHorizontal = tooltipRect.width - arrowSizeValue * 3;
              break;
          }
        }
        break;
      case 'left':
      case 'right':
        // For left/right, align vertically and position arrow vertically
        if (arrowPosition !== undefined) {
          // Use arrowPosition if provided
          const arrowCenterY = parseArrowPosition(arrowPosition, tooltipRect.height);
          arrowVertical = arrowCenterY - arrowSizeValue;
          // Calculate top position so arrow center aligns with trigger center
          const triggerCenterY = triggerRect.top + scrollY + triggerRect.height / 2;
          top = triggerCenterY - arrowCenterY;
        } else {
          // Fall back to alignment prop for backward compatibility
          switch (alignment) {
            case 'start':
              top = triggerRect.top + scrollY;
              arrowVertical = arrowSizeValue * 2;
              break;
            case 'center':
              top = triggerRect.top + scrollY + triggerRect.height / 2 - tooltipRect.height / 2;
              arrowVertical = tooltipRect.height / 2 - arrowSizeValue;
              break;
            case 'end':
              top = triggerRect.bottom + scrollY - tooltipRect.height;
              arrowVertical = tooltipRect.height - arrowSizeValue * 3;
              break;
          }
        }
        break;
    }

    // Keep tooltip within viewport
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    if (left < scrollX) {
      left = scrollX + 8;
    } else if (left + tooltipRect.width > scrollX + viewportWidth) {
      left = scrollX + viewportWidth - tooltipRect.width - 8;
    }

    if (top < scrollY) {
      top = scrollY + 8;
    } else if (top + tooltipRect.height > scrollY + viewportHeight) {
      top = scrollY + viewportHeight - tooltipRect.height - 8;
    }

    setPosition({ top, left });
    setArrowPositionState({ top: arrowVertical, left: arrowHorizontal });
  }, [placement, alignment, arrowPosition, offset, arrowType, arrowSize]);

  // Update position when tooltip opens or window resizes
  useEffect(() => {
    if (isOpen && !disabled) {
      // Small delay to ensure tooltip is rendered
      const timeout = setTimeout(() => {
        calculatePosition();
      }, 0);

      const handleResize = () => calculatePosition();
      window.addEventListener('resize', handleResize);
      window.addEventListener('scroll', handleResize, true);

      return () => {
        clearTimeout(timeout);
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('scroll', handleResize, true);
      };
    }
  }, [isOpen, disabled, calculatePosition]);

  // Handle show/hide with delays
  const handleShow = useCallback(() => {
    if (disabled) return;

    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }

    if (showTimeoutRef.current) return;

    showTimeoutRef.current = setTimeout(() => {
      if (isControlled) {
        onOpenChange?.(true);
      } else {
        setUncontrolledOpen(true);
      }
      showTimeoutRef.current = null;
    }, showDelay);
  }, [disabled, showDelay, isControlled, onOpenChange]);

  const handleHide = useCallback(() => {
    if (showTimeoutRef.current) {
      clearTimeout(showTimeoutRef.current);
      showTimeoutRef.current = null;
    }

    if (hideTimeoutRef.current) return;

    hideTimeoutRef.current = setTimeout(() => {
      if (!interactive || !isHoveringTooltipRef.current) {
        if (isControlled) {
          onOpenChange?.(false);
        } else {
          setUncontrolledOpen(false);
        }
      }
      hideTimeoutRef.current = null;
    }, hideDelay);
  }, [hideDelay, interactive, isControlled, onOpenChange]);

  // Handle tooltip hover for interactive mode
  const handleTooltipMouseEnter = useCallback(() => {
    if (interactive) {
      isHoveringTooltipRef.current = true;
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
        hideTimeoutRef.current = null;
      }
    }
  }, [interactive]);

  const handleTooltipMouseLeave = useCallback(() => {
    if (interactive) {
      isHoveringTooltipRef.current = false;
      handleHide();
    }
  }, [interactive, handleHide]);

  // Clone children with ref and event handlers
  const triggerElement = useMemo(() => {
    return React.cloneElement(children, {
      ref: (node: HTMLElement) => {
        triggerRef.current = node;
        // Handle original ref if it exists
        // Handle original ref if it exists
        // Accessing element.ref was removed in React 19. ref is now a regular prop.
        const originalRef = children.props.ref;
        if (typeof originalRef === 'function') {
          originalRef(node);
        } else if (originalRef) {
          originalRef.current = node;
        }
      },
      onMouseEnter: (e: React.MouseEvent) => {
        handleShow();
        children.props.onMouseEnter?.(e);
      },
      onMouseLeave: (e: React.MouseEvent) => {
        handleHide();
        children.props.onMouseLeave?.(e);
      },
      onFocus: (e: React.FocusEvent) => {
        handleShow();
        children.props.onFocus?.(e);
      },
      onBlur: (e: React.FocusEvent) => {
        handleHide();
        children.props.onBlur?.(e);
      },
    });
  }, [children, handleShow, handleHide]);

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      if (showTimeoutRef.current) {
        clearTimeout(showTimeoutRef.current);
      }
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
      }
    };
  }, []);

  // Don't render if disabled or no content
  if (disabled || (!content && !header && !action)) {
    return triggerElement;
  }

  const arrowSizeValue = arrowType !== 'none' ? arrowSizeMap[arrowSize] : 0;
  const bgColor = backgroundColor || 'var(--bg-primary, #6b46c1)';
  const txtColor = textColor || 'var(--text-primary, #ffffff)';
  const hdrColor = headerColor || textColor || 'var(--text-primary, #ffffff)';

  // Arrow styles
  const getArrowStyles = (): React.CSSProperties => {
    const baseStyle: React.CSSProperties = {
      position: 'absolute',
      width: 0,
      height: 0,
    };

    // Use customArrowColor if provided, otherwise use default logic
    const arrowColor = customArrowColor 
      ? (arrowType === 'outline' ? 'transparent' : customArrowColor)
      : (arrowType === 'outline' ? 'transparent' : bgColor);
    const borderColor = customArrowColor 
      ? (arrowType === 'outline' ? customArrowColor : 'transparent')
      : (arrowType === 'outline' ? txtColor : 'transparent');

    switch (placement) {
      case 'top':
        // Arrow at bottom of tooltip, pointing down
        return {
          ...baseStyle,
          bottom: `${-arrowSizeValue}px`,
          left: `${arrowPositionState.left}px`,
          borderLeft: `${arrowSizeValue}px solid transparent`,
          borderRight: `${arrowSizeValue}px solid transparent`,
          borderTop: `${arrowSizeValue}px solid ${arrowColor}`,
          borderBottom: 'none',
          ...(arrowType === 'outline' && {
            borderTopColor: borderColor,
            marginBottom: '-1px',
          }),
        };
      case 'bottom':
        // Arrow at top of tooltip, pointing up
        return {
          ...baseStyle,
          top: `${-arrowSizeValue}px`,
          left: `${arrowPositionState.left}px`,
          borderLeft: `${arrowSizeValue}px solid transparent`,
          borderRight: `${arrowSizeValue}px solid transparent`,
          borderBottom: `${arrowSizeValue}px solid ${arrowColor}`,
          borderTop: 'none',
          ...(arrowType === 'outline' && {
            borderBottomColor: borderColor,
            marginTop: '-1px',
          }),
        };
      case 'left':
        // Arrow at right of tooltip, pointing right
        return {
          ...baseStyle,
          right: `${-arrowSizeValue}px`,
          top: `${arrowPositionState.top}px`,
          borderTop: `${arrowSizeValue}px solid transparent`,
          borderBottom: `${arrowSizeValue}px solid transparent`,
          borderLeft: `${arrowSizeValue}px solid ${arrowColor}`,
          borderRight: 'none',
          ...(arrowType === 'outline' && {
            borderLeftColor: borderColor,
            marginRight: '-1px',
          }),
        };
      case 'right':
        // Arrow at left of tooltip, pointing left
        return {
          ...baseStyle,
          left: `${-arrowSizeValue}px`,
          top: `${arrowPositionState.top}px`,
          borderTop: `${arrowSizeValue}px solid transparent`,
          borderBottom: `${arrowSizeValue}px solid transparent`,
          borderRight: `${arrowSizeValue}px solid ${arrowColor}`,
          borderLeft: 'none',
          ...(arrowType === 'outline' && {
            borderRightColor: borderColor,
            marginLeft: '-1px',
          }),
        };
      default:
        return baseStyle;
    }
  };

  const contentAlignmentClass = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  }[contentAlignment];

  const tooltipContent = (
    <div
      ref={tooltipRef}
      data-testid={dataTestId}
      className={cn(
        'fixed z-[9999] rounded-lg px-3 py-2 shadow-lg max-w-xs',
        contentAlignmentClass,
        className
      )}
      style={{
        top: `${position.top}px`,
        left: `${position.left}px`,
        backgroundColor: bgColor,
        color: txtColor,
        ...style,
        ...themeStyle,
      }}
      onMouseEnter={handleTooltipMouseEnter}
      onMouseLeave={handleTooltipMouseLeave}
      role="tooltip"
    >
      {arrowType !== 'none' && (
        <div
          data-testid={`${dataTestId}-arrow`}
          style={getArrowStyles()}
          aria-hidden="true"
        />
      )}
      {header && (
        <div
          className={cn('font-semibold mb-1', contentAlignmentClass)}
          style={{ 
            color: hdrColor,
            ...(headerSize && { 
              fontSize: `${Math.max(headerSize, 8)}px` 
            })
          }}
          data-testid={`${dataTestId}-header`}
        >
          {header}
        </div>
      )}
      {content && (
        <div
          className={contentAlignmentClass}
          style={{ 
            color: txtColor,
            ...(messageSize && { 
              fontSize: `${Math.max(messageSize, 8)}px` 
            })
          }}
          data-testid={`${dataTestId}-content`}
        >
          {content}
        </div>
      )}
      {action && (
        <div
          className={cn('mt-2', contentAlignmentClass)}
          data-testid={`${dataTestId}-action`}
        >
          {action}
        </div>
      )}
    </div>
  );

  return (
    <>
      {triggerElement}
      {isOpen && !disabled && createPortal(tooltipContent, document.body)}
    </>
  );
};

export default Tooltip;

