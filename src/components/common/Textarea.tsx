import React, { useMemo, useRef, useEffect, useCallback } from "react";
import { cn } from "../../utils/cn";
import { ThemeProps } from "../../types/themeProps";
import { useThemeProps } from "../../hooks/useThemeProps";

// Helper to find the nearest scrollable parent element
const findScrollableParent = (el: HTMLElement | null): HTMLElement | null => {
  if (!el) return null;
  let parent = el.parentElement;
  while (parent && parent !== document.body) {
    const style = window.getComputedStyle(parent);
    if (style.overflowY === 'auto' || style.overflowY === 'scroll') {
      return parent;
    }
    parent = parent.parentElement;
  }
  return null;
};

// Helper function to convert height/width to CSS string
const toCssSize = (value: string | number | undefined): string | undefined => {
  if (value === undefined) return undefined;
  if (typeof value === 'number') return `${value}px`;
  return value;
};

// Textarea sizes
type TextareaSize = "sm" | "md" | "lg";
type ResizeDirection = "both" | "vertical" | "horizontal" | "none";

// Size classes using CSS variables for white-labeling
const SIZES = {
  sm: "h-20 text-[var(--text-sm)] px-[var(--padding-sm)] py-[var(--padding-xs)]",
  md: "h-24 text-[var(--text-base)] px-[var(--padding-sm)] py-[var(--padding-xs)]", 
  lg: "h-32 text-[var(--text-lg)] px-[var(--padding-md)] py-[var(--padding-sm)]"
} as const;

// State-based styling with focus effects matching Input component
const STATE_STYLES = {
  default: "bg-[var(--input-bg,transparent)] focus:ring-0 hover:bg-[var(--bg-hover,transparent)] transition-colors",
  error: "bg-[var(--input-bg,transparent)] focus:shadow-[0_0_0_3px_var(--shadow-error)] focus:ring-0 hover:bg-[var(--bg-hover,transparent)] transition-colors",
  success: "bg-[var(--input-bg,transparent)] focus:shadow-[0_0_0_3px_var(--shadow-success)] focus:ring-0 hover:bg-[var(--bg-hover,transparent)] transition-colors",
  disabled: "bg-[var(--input-bg,transparent)] cursor-not-allowed opacity-[var(--opacity-disabled)]"
} as const;

interface TextareaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'>, ThemeProps {
  // Core props
  dataTestId: string; // Required: accepts "description-textarea", "comment-textarea", etc.
  label?: string;
  size?: TextareaSize;
  error?: boolean;
  success?: boolean;
  disabled?: boolean;
  
  // Icon customization - accepts any React element for dynamic content
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  
  // Styling
  className?: string;
  containerClassName?: string;
  backgroundColor?: string; // Optional background color (defaults to transparent)
  borderWidth?: number; // Optional border width (defaults to 1px)
  borderColor?: string; // Optional border color (defaults to CSS variable)
  showBorder?: boolean; // Optional flag to show/hide border (defaults to true if borderWidth is not 0)
  /** Allow manual resizing. Options: 'both', 'vertical', 'horizontal', or 'none'. */
  resizable?: ResizeDirection;
  /** Background fill color for the textarea (applies to entire area including padding) */
  backgroundFillColor?: string;
  /** Enable focus-grow behavior: fixed height/width when unfocused, grows to show all content when focused */
  focusGrow?: boolean;
  /** When focusGrow is true, this is the max height the textarea can grow to. e.g., "60vh" */
  focusGrowMaxHeight?: string | number;
  /** Explicit height for the textarea (e.g., "200px", 200). Takes precedence over size prop. */
  height?: string | number;
  /** Explicit width for the textarea (e.g., "500px", 500). Takes precedence over size prop. */
  width?: string | number;
  /** When focusGrow is true, this determines if scrolling is enabled. Defaults to true. */
  scrollEnable?: boolean;
  /** Enable auto-grow behavior: textarea automatically grows based on content while typing */
  autoGrow?: boolean;
  /** When autoGrow is true, this is the max height the textarea can grow to. e.g., "60vh" or 500 */
  autoGrowMaxHeight?: string | number;
  /** When autoGrow is true, this is the min height the textarea starts with. e.g., "250px" or 250 */
  autoGrowMinHeight?: string | number;
}

const Textarea: React.FC<TextareaProps> = ({
  // Core props
  dataTestId,
  label,
  size = "md",
  placeholder,
  error = false,
  success = false,
  disabled = false,
  
  // Icon props
  leftIcon,
  rightIcon,
  
  // Styling
  className,
  containerClassName,
  backgroundColor,
  borderWidth = 1,
  borderColor,
  showBorder,
  resizable = "none",
  backgroundFillColor,
  focusGrow = false,
  focusGrowMaxHeight = '60vh',
  height,
  width,
  scrollEnable = true,
  autoGrow = false,
  autoGrowMaxHeight,
  autoGrowMinHeight,
  
  // Theme props
  primaryColor,
  primaryHoverColor,
  primaryActiveColor,
  textColor,
  textSecondaryColor,
  textPlaceholderColor,
  textDisabledColor,
  backgroundHoverColor,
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
  
  // HTML textarea props
  ...props
}) => {
  const textareaId = `textarea-${dataTestId}`;
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Theme props handling
  const themeProps = useThemeProps({
    primaryColor,
    primaryHoverColor,
    primaryActiveColor,
    textColor,
    textSecondaryColor,
    textPlaceholderColor,
    textDisabledColor,
    backgroundColor,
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
  
  // Icon handling - memoized for performance
  const hasLeftIcon = useMemo(() => Boolean(leftIcon), [leftIcon]);
  const hasRightIcon = useMemo(() => Boolean(rightIcon), [rightIcon]);
  
  // Dynamic styling - memoized for performance
  const hasError = useMemo(() => error, [error]);
  // Required indicator derives from native required attribute
  const isFieldRequired = Boolean((props as { required?: boolean }).required);
  
  // State-based styling with focus effects matching Input component
  // When backgroundFillColor is used, don't change background on hover (keep it consistent)
  const stateStyle = disabled 
    ? STATE_STYLES.disabled 
    : hasError 
    ? STATE_STYLES.error 
    : success 
    ? STATE_STYLES.success 
    : backgroundFillColor
    ? `focus:shadow-[0_0_0_3px_var(--shadow-focus,rgba(156,13,175,0.35))] focus:outline-none bg-[var(--input-bg,transparent)] focus:ring-0 transition-colors`
    : `focus:shadow-[0_0_0_3px_var(--shadow-focus,rgba(156,13,175,0.35))] ${STATE_STYLES.default}`;
  
  // Icon styling matching Figma design
  const iconStyle = hasError 
    ? "text-[var(--error)]" 
    : success ? "text-[var(--success)]" 
    : "text-[var(--text-secondary)]";

  // Dynamic background color - use backgroundFillColor if provided, otherwise use backgroundColor or fallback to transparent (matching Input)
  const dynamicBackgroundColor = backgroundFillColor || backgroundColor;
  
  // Determine if border should be shown
  const shouldShowBorder = showBorder !== undefined ? showBorder : (borderWidth !== undefined && borderWidth > 0);
  const effectiveBorderWidth = shouldShowBorder ? (borderWidth ?? 1) : 0;
  
  // Dynamic border color - matches Input component behavior
  // Only use inline borderColor for custom colors, error, or success states
  // For default state, let Tailwind class handle it
  const getBorderColor = () => {
    if (borderColor) return borderColor;
    if (hasError) return 'var(--error)';
    if (success) return 'var(--success)';
    return null; // Use Tailwind class for default
  };
  const dynamicBorderColor = getBorderColor();

  // Apply explicit height/width with precedence: height/width > size > style
  const explicitHeight = toCssSize(height);
  const explicitWidth = toCssSize(width);

  // Auto-grow functionality: adjust height based on content
  const adjustAutoGrowHeight = useCallback(() => {
    if (!textareaRef.current || !autoGrow) return;
    const textarea = textareaRef.current;

    // --- SAVE SCROLL POSITION ---
    // Find the nearest scrollable parent container to preserve its scroll position.
    let scrollableParent: HTMLElement | null = textarea.parentElement;
    while (scrollableParent && scrollableParent !== document.body) {
        const style = window.getComputedStyle(scrollableParent);
        if (style.overflowY === 'auto' || style.overflowY === 'scroll') {
            break; // Found the scrolling container
        }
        scrollableParent = scrollableParent.parentElement;
    }

    // Store the container's current scroll position to prevent jumping.
    const containerScrollTop = scrollableParent ? scrollableParent.scrollTop : 0;
    // Check if the user is scrolled to the very bottom before the height change.
    const isScrolledToBottom = scrollableParent 
        ? Math.abs(scrollableParent.scrollHeight - scrollableParent.scrollTop - scrollableParent.clientHeight) < 1
        : false;

    // --- ADJUST TEXTAREA HEIGHT ---
    textarea.style.height = "auto";
    textarea.style.minHeight = toCssSize(autoGrowMinHeight) ?? "150px";
    textarea.style.overflow = "hidden"; // Always hide textarea's own scrollbar
    textarea.style.height = `${textarea.scrollHeight}px`; // Expand to fit content

    // --- RESTORE SCROLL POSITION ---
    // Restore the container's scroll position immediately after the height change.
    if (scrollableParent) {
      // If user was at the bottom, keep them at the new bottom.
      // Otherwise, restore their previous scroll position to prevent the jump.
      if (isScrolledToBottom) {
        scrollableParent.scrollTop = scrollableParent.scrollHeight;
      } else {
        scrollableParent.scrollTop = containerScrollTop;
      }
    }
  }, [autoGrow, autoGrowMinHeight]);

  // Initialize auto-grow on mount
  useEffect(() => {
    if (autoGrow && textareaRef.current) {
      requestAnimationFrame(() => {
        adjustAutoGrowHeight();
      });
    }
  }, [autoGrow, adjustAutoGrowHeight]);

  // Get resize CSS class based on resizable prop
  const getResizeClass = () => {
    if (resizable === "none") return "resize-none";
    if (resizable === "vertical") return "resize-y";
    if (resizable === "horizontal") return "resize-x";
    return "resize"; // both
  };

  // Handle keyboard accessibility for resizing
  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (disabled || resizable === "none") {
      props.onKeyDown?.(e);
      return;
    }

    const textarea = textareaRef.current;
    if (!textarea) {
      props.onKeyDown?.(e);
      return;
    }

    // Allow resizing with keyboard (Shift + Arrow keys)
    // But only if there's no text selection to allow normal text selection behavior
    if (e.shiftKey && (e.key === "ArrowUp" || e.key === "ArrowDown" || e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      const selectionStart = textarea.selectionStart;
      const selectionEnd = textarea.selectionEnd;
      const hasSelection = selectionStart !== selectionEnd;
      
      // If there's a text selection, always allow default text selection behavior
      if (hasSelection) {
        props.onKeyDown?.(e);
        return;
      }

      // Only allow resizing if cursor is at the absolute start or end of the textarea
      const isAtAbsoluteStart = selectionStart === 0;
      const isAtAbsoluteEnd = selectionStart === textarea.value.length;
      
      // Determine if we should resize based on cursor position and arrow direction
      const shouldResize = 
        (e.key === "ArrowUp" && isAtAbsoluteStart && (resizable === "both" || resizable === "vertical")) ||
        (e.key === "ArrowDown" && isAtAbsoluteEnd && (resizable === "both" || resizable === "vertical")) ||
        (e.key === "ArrowLeft" && isAtAbsoluteStart && (resizable === "both" || resizable === "horizontal")) ||
        (e.key === "ArrowRight" && isAtAbsoluteEnd && (resizable === "both" || resizable === "horizontal"));

      if (shouldResize) {
        e.preventDefault();
        const currentWidth = textarea.offsetWidth;
        const currentHeight = textarea.offsetHeight;
        const step = 10; // pixels per keypress

        if ((e.key === "ArrowUp" || e.key === "ArrowDown") && (resizable === "both" || resizable === "vertical")) {
          const newHeight = e.key === "ArrowUp" 
            ? Math.max(50, currentHeight - step) 
            : currentHeight + step;
          textarea.style.height = `${newHeight}px`;
        }

        if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && (resizable === "both" || resizable === "horizontal")) {
          const newWidth = e.key === "ArrowLeft" 
            ? Math.max(100, currentWidth - step) 
            : currentWidth + step;
          textarea.style.width = `${newWidth}px`;
        }
      } else {
        // Allow normal text selection behavior
        props.onKeyDown?.(e);
      }
    } else {
      props.onKeyDown?.(e);
    }
  }, [disabled, resizable, props]);

  // Detect manual resize using ResizeObserver
  useEffect(() => {
    if (!textareaRef.current || resizable === "none") return;

    const textarea = textareaRef.current;
    let initialWidth = textarea.offsetWidth;
    let initialHeight = textarea.offsetHeight;

    const resizeObserver = new ResizeObserver(() => {
      const currentWidth = textarea.offsetWidth;
      const currentHeight = textarea.offsetHeight;
      
      // Check if size changed (user manually resized)
      if (currentWidth !== initialWidth || currentHeight !== initialHeight) {
        initialWidth = currentWidth;
        initialHeight = currentHeight;
      }
    });

    resizeObserver.observe(textarea);

    return () => {
      resizeObserver.disconnect();
    };
  }, [resizable]);

  // Inline style to ensure border width/color are applied consistently (matching Input component)
  // Only apply borderColor inline for custom colors, error, or success states
  // For default state, use Tailwind classes instead
  const borderStyle = {
    ...(borderColor || hasError || success ? { borderColor: dynamicBorderColor } : {}),
    borderWidth: `${effectiveBorderWidth}px`,
    // Include backgroundColor for testing compatibility (matching Input)
    ...(dynamicBackgroundColor ? { backgroundColor: dynamicBackgroundColor } : { backgroundColor: 'var(--input-bg, transparent)' })
  } as React.CSSProperties;
  
  // Set fixed width for focusGrow (use explicit width if provided, otherwise use captured fixedWidth)
  const fixedWidthStyle = focusGrow && explicitWidth !== null 
    ? { width: explicitWidth }
    : explicitWidth 
    ? { width: explicitWidth }
    : {};
  
  // Apply explicit height/width with proper precedence
  // Don't apply height if autoGrow or focusGrow is enabled (they manage height dynamically)
  const explicitDimensionsStyle: React.CSSProperties = {
    ...(explicitHeight && !focusGrow && !autoGrow ? { height: explicitHeight } : {}),
    ...(explicitWidth && !focusGrow ? { width: explicitWidth } : {}),
  };
  
  const { style: userStyle, ...restHtmlProps } = props as { style?: React.CSSProperties } & typeof props;
  
  // These props are part of the API but not used in this component implementation
  // They are marked as intentionally unused
  void focusGrowMaxHeight;
  void autoGrowMaxHeight;
  
  // Default styles matching PromptsLibrary design when backgroundFillColor is used
  // Ensure box-sizing, padding, and width are properly set
  const defaultStylesWhenBackgroundFill: React.CSSProperties = backgroundFillColor && !userStyle?.padding && !userStyle?.boxSizing
    ? {
        padding: '10px',
        boxSizing: 'border-box',
        width: userStyle?.width || '100%',
        minWidth: userStyle?.minWidth || '100%',
        maxWidth: userStyle?.maxWidth || '100%',
      }
    : {};
  
  // Ensure no scrollbar on textarea when scrollEnable is false or autoGrow is enabled
  const overflowStyle: React.CSSProperties = 
    scrollEnable === false || autoGrow
      ? { overflowY: 'hidden', overflowX: 'hidden' }
      : {};
  
  const mergedStyle: React.CSSProperties = { 
    ...borderStyle, 
    ...themeProps, 
    ...fixedWidthStyle,
    ...explicitDimensionsStyle,
    ...defaultStylesWhenBackgroundFill,
    ...overflowStyle,
    boxSizing: 'border-box',
    ...(userStyle || {}) 
  };
  
  return (
    <div className={cn("w-full", containerClassName)}>
      {/* Dynamic Label - Fixed height container to prevent any movement */}
      {label && (
        <div className="h-[var(--label-height)] mb-[var(--label-margin-bottom)] flex items-center">
          <label
            htmlFor={textareaId}
            className={cn(
              "text-[var(--text-sm)] font-medium",
              hasError ? "text-[var(--error)]" : success ? "text-[var(--success)]" : "text-[var(--text-primary)]"
            )}
          >
            {label}
          </label>
          {isFieldRequired && (
            <span
              className="text-[var(--error)]"
              aria-hidden="true"
              style={{ marginLeft: 'var(--spacing-xs, 0.25rem)' }}
            >
              *
            </span>
          )}
        </div>
      )}

      {/* Textarea Container - Stable layout with fixed dimensions */}
      <div className="relative">
        {/* Left Icon */}
        {hasLeftIcon && leftIcon && (
          <span className={cn(
            "absolute left-[calc(var(--padding-icon)/2-var(--icon-size-sm)/2)] top-[var(--padding-xs)] z-10",
            iconStyle
          )}>
            {leftIcon}
          </span>
        )}

        {/* Textarea Field - EXACT DESIGN FROM IMAGE */}
        <textarea
          ref={textareaRef}
          id={textareaId}
          placeholder={placeholder}
          disabled={disabled}
          data-testid={dataTestId}
          aria-invalid={hasError ? "true" : "false"}
          aria-required={isFieldRequired ? true : undefined}
          aria-describedby={
            resizable !== "none" 
              ? `${textareaId}-resize-help` 
              : undefined
          }
          style={mergedStyle}
          {...restHtmlProps}
          onKeyDown={handleKeyDown}
          onFocus={(e: React.FocusEvent<HTMLTextAreaElement>) => {
            props.onFocus?.(e);
          }}
          onBlur={(e: React.FocusEvent<HTMLTextAreaElement>) => {
            const scrollableParent = findScrollableParent(e.target);
            if (scrollableParent) {
              scrollableParent.scrollTo({
                top: 0,
                behavior: 'smooth'
              });
            }
            props.onBlur?.(e);
          }}
          onInput={(e: React.FormEvent<HTMLTextAreaElement>) => {
            props.onInput?.(e);
            // Handle input events for auto-grow
            if (autoGrow) {
              adjustAutoGrowHeight();
            }
          }}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
            props.onChange?.(e);
            // Handle change events for auto-grow
            if (autoGrow) {
              adjustAutoGrowHeight();
            }
          }}
          onPaste={(e: React.ClipboardEvent<HTMLTextAreaElement>) => {
            props.onPaste?.(e);
            // Use setTimeout to ensure pasted content is processed
            setTimeout(() => {
              adjustAutoGrowHeight();
            }, 0);
          }}
          className={cn(
            "flex min-w-0 rounded-lg outline-none disabled:pointer-events-none disabled:cursor-not-allowed border",
            // Use w-full unless focusGrow is enabled or explicit width is provided (then width is controlled by style)
            focusGrow || explicitWidth ? '' : 'w-full',
            getResizeClass(),
            "placeholder:text-[var(--text-placeholder)]",
            // Text color based on state - applied before size to allow size to override
            disabled ? "text-[var(--text-disabled)]" : "text-[var(--text-primary)]",
            // Apply size classes only when not using explicit height or focusGrow
            // When focusGrow is enabled, these provide initial height which gets captured as fixed height
            !explicitHeight && SIZES[size],
            // Dynamic padding based on icons - ensure consistent spacing
            hasLeftIcon ? "pl-[var(--padding-icon)]" : "",
            hasRightIcon ? "pr-[var(--padding-icon)]" : "",
            // Border styles matching Input component
            !borderColor && (hasError
              ? "border-[var(--error)]"
              : success
                ? "border-[var(--success)]"
                : "border-gray-300 hover:border-[var(--border-focus)] focus:border-[var(--border-focus)]"),
            // State-based styling - EXACT COLORS FROM IMAGE
            stateStyle,
            // Overflow handling for focusGrow - controlled by inline styles
            className
          )}
        />
        
        {/* Resize help text for accessibility */}
        {resizable !== "none" && (
          <div
            id={`${textareaId}-resize-help`}
            className="sr-only"
            role="note"
            aria-live="polite"
          >
            {resizable === "both" && "This textarea can be resized. Use Shift + Arrow keys to resize, or drag the bottom-right corner."}
            {resizable === "vertical" && "This textarea can be resized vertically. Use Shift + Up/Down Arrow keys to resize, or drag the bottom edge."}
            {resizable === "horizontal" && "This textarea can be resized horizontally. Use Shift + Left/Right Arrow keys to resize, or drag the right edge."}
          </div>
        )}
        
        {/* Right Icon */}
        {hasRightIcon && rightIcon && (
          <div className="absolute right-[var(--padding-sm)] top-[var(--padding-xs)] z-10">
            <span className={cn(iconStyle, "p-1")}>
              {rightIcon}
            </span>
          </div>
        )}
        
      </div>
    </div>
  );
};

export default Textarea;
