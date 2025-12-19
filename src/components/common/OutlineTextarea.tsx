import React, { useMemo, useRef, useEffect, useState, useCallback } from "react";
import { cn } from "../../utils/cn";
import { ThemeProps } from "../../types/themeProps";
import { useThemeProps } from "../../hooks/useThemeProps";

type TextareaSize = "sm" | "md" | "lg";
type ResizeDirection = "both" | "vertical" | "horizontal" | "none";

const SIZES = {
  sm: { input: "h-20 text-sm px-2 py-1", label: "text-xs" },
  md: { input: "h-24 text-base px-3 py-2", label: "text-sm" },
  lg: { input: "h-32 text-lg px-4 py-3", label: "text-base" },
} as const;

export interface OutlineTextareaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'>, ThemeProps {
  dataTestId: string;
  label?: string;
  size?: TextareaSize;
  error?: boolean;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  className?: string;
  containerClassName?: string;
  /** Enable auto-resize based on content. If user manually resizes, scrollbars will appear. */
  autoResize?: boolean;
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
  /** Internal prop for theme styles - not meant to be used directly */
  themeStyle?: React.CSSProperties;
  readonly labelAboveBorder?: boolean;
}

const OutlineTextarea: React.FC<OutlineTextareaProps> = ({
  dataTestId,
  label,
  size = "md",
  placeholder,
  error = false,
  disabled = false,
  leftIcon,
  rightIcon,
  className,
  containerClassName,
  autoResize = false,
  resizable = "none",
  backgroundFillColor,
  focusGrow = false,
  focusGrowMaxHeight = '60vh',
  height,
  width,
  labelAboveBorder = true,
  // Theme props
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
  themeStyle,
  style: userStyle,
  ...props
}) => {
  const textareaId = `textarea-${dataTestId}`;
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [hasBeenManuallyResized, setHasBeenManuallyResized] = useState(false);
  const [initialHeight, setInitialHeight] = useState<number | null>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [fixedHeight, setFixedHeight] = useState<number | null>(null);
  const [fixedWidth, setFixedWidth] = useState<number | null>(null);
  const focusGrowTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const adjustHeightTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const hasLeftIcon = useMemo(() => Boolean(leftIcon), [leftIcon]);
  const hasRightIcon = useMemo(() => Boolean(rightIcon), [rightIcon]);
  const hasError = useMemo(() => error, [error]);
  const isFieldRequired = Boolean((props as { required?: boolean }).required);
  
  const currentSize = SIZES[size as TextareaSize];

  // Function to move the cursor to the end of the content
  const moveCursorToEnd = useCallback((el: HTMLTextAreaElement) => {
    if (!el) return;
    setTimeout(() => {
      const length = el.value.length;
      el.setSelectionRange(length, length); // Move cursor to the end
    }, 0);
  }, []);

  // Generate theme styles from props
  const generatedThemeStyle = useThemeProps({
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
  
  // Merge theme styles
  const finalThemeStyle = { ...generatedThemeStyle, ...themeStyle };
  
  // Helper function to convert height/width to CSS string
  const toCssSize = (value: string | number | undefined): string | undefined => {
    if (value === undefined) return undefined;
    if (typeof value === 'number') return `${value}px`;
    return value;
  };
  
  // Apply explicit height/width with precedence: height/width > size > style
  const explicitHeight = toCssSize(height);
  const explicitWidth = toCssSize(width);
  
  // Focus-grow functionality: adjust height based on focus state
  const adjustFocusGrowHeight = useCallback((immediate = false) => {
    if (!textareaRef.current || !focusGrow) return;
    
    const performAdjust = () => {
      if (!textareaRef.current) return;
      
      const textarea = textareaRef.current;
      const minHeightMap: Record<TextareaSize, number> = { sm: 80, md: 96, lg: 128 };
      const baseHeight = minHeightMap[size as TextareaSize];
      
      // Ensure width stays fixed (use explicit width if provided, otherwise use captured fixedWidth)
      if (explicitWidth) {
        textarea.style.width = explicitWidth;
      } else if (fixedWidth !== null) {
        textarea.style.width = `${fixedWidth}px`;
      }
      
      if (isFocused) {
        // When focused, grow to show all content, but don't shrink below fixed height
        textarea.style.height = 'auto';
        textarea.style.overflowY = 'auto';
        textarea.style.maxHeight = toCssSize(focusGrowMaxHeight) ?? '60vh';
        void textarea.offsetHeight; // Force reflow
        const scrollHeight = textarea.scrollHeight;
        // Use fixedHeight if available, otherwise use baseHeight as minimum
        const minHeight = fixedHeight !== null ? fixedHeight : baseHeight;
        const newHeight = Math.max(scrollHeight, minHeight);
        textarea.style.height = `${newHeight}px`;
        textarea.style.minHeight = `${baseHeight}px`;
      } else {
        // When unfocused, return to fixed height
        if (fixedHeight !== null) {
          textarea.style.height = `${fixedHeight}px`;
          textarea.style.minHeight = `${baseHeight}px`;
          textarea.style.overflow = 'auto';
          textarea.style.maxHeight = 'none';
        }
      }
    };
    
    if (immediate) {
      performAdjust();
      requestAnimationFrame(() => {
        performAdjust();
      });
      // Clear any existing timeout
      if (focusGrowTimeoutRef.current) {
        clearTimeout(focusGrowTimeoutRef.current);
      }
      focusGrowTimeoutRef.current = setTimeout(() => {
        performAdjust();
        focusGrowTimeoutRef.current = null;
      }, 10);
    } else {
      requestAnimationFrame(performAdjust);
    }
  }, [focusGrow, isFocused, fixedHeight, fixedWidth, size, explicitWidth, focusGrowMaxHeight]);

  // Auto-resize functionality
  const adjustHeight = useCallback((immediate = false) => {
    if (!textareaRef.current || !autoResize || hasBeenManuallyResized) return;
    
    const performAdjust = () => {
      if (!textareaRef.current) return;
      
      const textarea = textareaRef.current;
      // Get minimum height based on size
      const minHeightMap: Record<TextareaSize, number> = { sm: 80, md: 96, lg: 128 };
      const minHeight = minHeightMap[size as TextareaSize];
      
      // Temporarily set height to auto and overflow to hidden to get accurate scrollHeight
      // This ensures scrollHeight reflects the actual content height
      textarea.style.height = 'auto';
      textarea.style.overflow = 'hidden';
      textarea.style.minHeight = '0';
      
      // Force a reflow to ensure scrollHeight is calculated correctly
      void textarea.offsetHeight;
      
      // Get the scrollHeight (content height including padding)
      const scrollHeight = textarea.scrollHeight;
      
      // Set height to scrollHeight to fit content, but not less than minHeight
      const newHeight = Math.max(scrollHeight, minHeight);
      textarea.style.height = `${newHeight}px`;
      textarea.style.minHeight = `${minHeight}px`;
      
      // Restore overflow based on manual resize state
      if (hasBeenManuallyResized) {
        textarea.style.overflow = 'auto';
      } else {
        textarea.style.overflow = 'hidden';
      }
    };
    
    // Use requestAnimationFrame to ensure DOM is updated, unless immediate is true
    if (immediate) {
      performAdjust();
      // Also schedule a follow-up to catch any delayed updates (especially for paste events)
      requestAnimationFrame(() => {
        performAdjust();
      });
      // Double-check after a short delay for large content
      // Clear any existing timeout
      if (adjustHeightTimeoutRef.current) {
        clearTimeout(adjustHeightTimeoutRef.current);
      }
      adjustHeightTimeoutRef.current = setTimeout(() => {
        performAdjust();
        adjustHeightTimeoutRef.current = null;
      }, 10);
    } else {
      requestAnimationFrame(performAdjust);
    }
  }, [autoResize, hasBeenManuallyResized, size]);

  // Handle value changes for auto-resize (when value is set programmatically)
  useEffect(() => {
    if (autoResize && !hasBeenManuallyResized && (props.value !== undefined || props.defaultValue !== undefined)) {
      // Use a small delay to ensure DOM is updated
      const timeoutId = setTimeout(() => {
        adjustHeight(true);
      }, 0);
      return () => clearTimeout(timeoutId);
    }
  }, [props.value, props.defaultValue, autoResize, hasBeenManuallyResized, adjustHeight]);

  // Initialize height on mount and when autoResize changes
  useEffect(() => {
    if (textareaRef.current && autoResize && !hasBeenManuallyResized) {
      const textarea = textareaRef.current;
      // Set initial height from the current offsetHeight or use minHeight
      const minHeightMap: Record<TextareaSize, number> = { sm: 80, md: 96, lg: 128 };
      const currentHeight = textarea.offsetHeight || minHeightMap[size as TextareaSize];
      setInitialHeight(currentHeight);
      // Adjust height after a brief delay to ensure DOM is ready
      const timeoutId = setTimeout(() => {
        adjustHeight();
      }, 0);
      return () => clearTimeout(timeoutId);
    }
  }, [autoResize, adjustHeight, hasBeenManuallyResized, size]);

  // Cleanup timeouts on unmount
  useEffect(() => {
    return () => {
      if (focusGrowTimeoutRef.current) {
        clearTimeout(focusGrowTimeoutRef.current);
      }
      if (adjustHeightTimeoutRef.current) {
        clearTimeout(adjustHeightTimeoutRef.current);
      }
    };
  }, []);

  // Initialize fixed dimensions for focusGrow on mount
  useEffect(() => {
    if (textareaRef.current && focusGrow && fixedHeight === null) {
      const minHeightMap: Record<TextareaSize, number> = { sm: 80, md: 96, lg: 128 };
      const baseHeight = minHeightMap[size as TextareaSize];
      
      // Use requestAnimationFrame to ensure DOM is ready
      requestAnimationFrame(() => {
        if (!textareaRef.current) return;
        
        // Use explicit height if provided, otherwise use offsetHeight or baseHeight
        const initialHeight = explicitHeight 
          ? parseFloat(explicitHeight) 
          : (textareaRef.current.offsetHeight || baseHeight);
        
        // Use explicit width if provided, otherwise use offsetWidth
        const initialWidth = explicitWidth
          ? parseFloat(explicitWidth)
          : textareaRef.current.offsetWidth;
        
        // Store fixed dimensions
        setFixedHeight(initialHeight);
        setFixedWidth(initialWidth);
        
        // Set initial fixed height
        textareaRef.current.style.height = `${initialHeight}px`;
        textareaRef.current.style.minHeight = `${baseHeight}px`;
        textareaRef.current.style.overflow = 'auto';
      });
    }
  }, [focusGrow, size, fixedHeight, explicitHeight, explicitWidth]);

  // Adjust height when focus state changes
  useEffect(() => {
    if (focusGrow) {
      adjustFocusGrowHeight(true);
    }
  }, [isFocused, focusGrow, adjustFocusGrowHeight]);

  // Handle manual resize detection using ResizeObserver
  useEffect(() => {
    if (!textareaRef.current || resizable === "none") return;

    const textarea = textareaRef.current;
    let lastHeight = textarea.offsetHeight;
    let lastWidth = textarea.offsetWidth;
    let isUserResizing = false;

    // Track mouse down on resize handle area (bottom-right corner)
    const handleMouseDown = (e: MouseEvent) => {
      const rect = textarea.getBoundingClientRect();
      const cornerSize = 20; // Size of resize handle area
      const isInResizeArea = 
        e.clientX >= rect.right - cornerSize && 
        e.clientY >= rect.bottom - cornerSize;
      
      if (isInResizeArea && (resizable === "both" || resizable === "vertical" || resizable === "horizontal")) {
        isUserResizing = true;
      }
    };

    const handleMouseUp = () => {
      if (isUserResizing) {
        // Check if size changed due to user resize
        const currentHeight = textarea.offsetHeight;
        const currentWidth = textarea.offsetWidth;
        if (currentHeight !== lastHeight || currentWidth !== lastWidth) {
          setHasBeenManuallyResized(true);
          // If textarea shrinks, reset scroll position
          if (currentHeight < lastHeight) {
            textarea.scrollTop = 0;
          }
          // Ensure overflow is set to auto for scrollbars when manually resized
          if (textarea.scrollHeight > currentHeight || textarea.scrollWidth > currentWidth) {
            textarea.style.overflow = 'auto';
          }
        }
        isUserResizing = false;
      }
    };

    // Use ResizeObserver to detect size changes
    const resizeObserver = new ResizeObserver((entries) => {
      if (!isUserResizing || hasBeenManuallyResized) return;
      
      for (const entry of entries) {
        const currentHeight = entry.contentRect.height;
        const currentWidth = entry.contentRect.width;
        const scrollHeight = textarea.scrollHeight;
        const scrollWidth = textarea.scrollWidth;
        
        // If user manually resized and content overflows, mark as manually resized and show scrollbars
        if ((currentHeight < scrollHeight || currentWidth < scrollWidth) && 
            (currentHeight !== lastHeight || currentWidth !== lastWidth) && 
            initialHeight !== null) {
          setHasBeenManuallyResized(true);
          // Ensure overflow is set to auto for scrollbars
          textarea.style.overflow = 'auto';
        }
        lastHeight = currentHeight;
        lastWidth = currentWidth;
      }
    });

    resizeObserver.observe(textarea);
    textarea.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      resizeObserver.disconnect();
      textarea.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [resizable, hasBeenManuallyResized, initialHeight]);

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
      // This prevents interfering with normal text selection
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
          if (autoResize) {
            setHasBeenManuallyResized(true);
          }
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
  }, [disabled, resizable, autoResize, props]);

  // Handle borderColor prop if provided, otherwise let Tailwind classes with CSS variables handle it
  // Merge styles like Button component: userStyle, then finalThemeStyle
  const borderStyle = borderColor ? { borderColor } : {};
  const backgroundStyle = backgroundFillColor ? { backgroundColor: backgroundFillColor } : {};
  
  // Set initial min-height for auto-resize
  const minHeightMap: Record<TextareaSize, number> = { sm: 80, md: 96, lg: 128 };
  const minHeightStyle = autoResize ? { minHeight: `${minHeightMap[size as TextareaSize]}px` } : {};
  
  // Set fixed width for focusGrow (use explicit width if provided, otherwise use captured fixedWidth)
  const fixedWidthStyle = focusGrow && fixedWidth !== null 
    ? { width: explicitWidth || `${fixedWidth}px` }
    : explicitWidth 
    ? { width: explicitWidth }
    : {};
  
  // Apply explicit height/width with proper precedence
  const explicitDimensionsStyle: React.CSSProperties = {
    ...(explicitHeight && !focusGrow ? { height: explicitHeight } : {}),
    ...(explicitWidth && !focusGrow ? { width: explicitWidth } : {}),
  };
  
  const mergedStyle: React.CSSProperties = { 
    ...borderStyle, 
    ...backgroundStyle,
    ...minHeightStyle,
    ...fixedWidthStyle,
    ...explicitDimensionsStyle,
    ...(userStyle || {}) 
  };

  return (
    <div className={cn("relative w-full", containerClassName)}>
      <div className={cn('relative w-full pt-2')} data-testid={dataTestId}>
        {hasLeftIcon && leftIcon && (
          <span className={cn(
            "absolute left-3 top-1/2 -translate-y-1/2 z-10",
            hasError ? "text-[var(--error)]" : "text-[var(--text-secondary)]"
          )}>
            {leftIcon}
          </span>
        )}
        <textarea
          ref={textareaRef}
          id={textareaId}
          placeholder={placeholder}
          disabled={disabled}
          wrap="soft"
          aria-invalid={hasError ? "true" : "false"}
          aria-required={isFieldRequired ? true : undefined}
          aria-label={label || placeholder || `Textarea ${dataTestId}`}
          aria-describedby={
            resizable !== "none" 
              ? `${textareaId}-resize-help` 
              : undefined
          }
          style={{ ...mergedStyle, ...finalThemeStyle, wordWrap: 'break-word', whiteSpace: 'pre-wrap' }}
          {...props}
          onKeyDown={handleKeyDown}
          onFocus={(e: React.FocusEvent<HTMLTextAreaElement>) => {
            props.onFocus?.(e);
            if (focusGrow) {
              e.preventDefault();
              moveCursorToEnd(e.target);
              setIsFocused(true);
            }
          }}
          onBlur={(e: React.FocusEvent<HTMLTextAreaElement>) => {
            props.onBlur?.(e);
            if (focusGrow) {
              setIsFocused(false);
              if (textareaRef.current) {
                textareaRef.current.scrollTop = 0; // Reset scroll on blur
              }
            }
          }}
          onInput={(e: React.FormEvent<HTMLTextAreaElement>) => {
            props.onInput?.(e);

            if (autoResize && !hasBeenManuallyResized) {
              adjustHeight(true);
            }
            // Handle input events for focus-grow
            if (focusGrow && isFocused) {
              adjustFocusGrowHeight(true);
            }
          }}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => {
            props.onChange?.(e);
            if (autoResize && !hasBeenManuallyResized) {
              adjustHeight(true);
            }
            // Handle change events for focus-grow
            if (focusGrow && isFocused) {
              adjustFocusGrowHeight(true);
            }
          }}
          className={cn(
            'peer rounded-md',
            // Use w-full unless focusGrow is enabled or explicit width is provided (then width is controlled by style)
            focusGrow || explicitWidth ? '' : 'w-full',
            backgroundFillColor ? '' : 'bg-transparent',
            'border',
            'focus:outline-none',
            'disabled:cursor-not-allowed disabled:opacity-50',
            getResizeClass(),
            // Show scrollbars when manually resized (regardless of autoResize) or when resizable and content overflows
            // For focusGrow, show scrollbars when unfocused, hidden when focused
            hasBeenManuallyResized ? 'overflow-auto' : (focusGrow ? (isFocused ? 'overflow-hidden' : 'overflow-auto') : (autoResize ? 'overflow-hidden' : 'overflow-auto')),
            disabled ? 'text-[var(--text-disabled)]' : 'text-[var(--text-primary)]',
            hasError ? 'border-[var(--error)]' : 'border-gray-300 hover:border-[var(--border-focus)] focus:border-[var(--border-focus)] focus:shadow-[0_0_0_3px_var(--shadow-focus)]',
            'placeholder:text-[var(--text-placeholder)]',
            // Apply fixed size classes only when not using autoResize, focusGrow, or explicit height
            !autoResize && !focusGrow && !explicitHeight && currentSize.input,
            // Add padding-top when label exists to prevent label overlap with content
            label ? 'pt-2' : '',
            hasLeftIcon ? "pl-10" : "",
            hasRightIcon ? "pr-10" : "",
            className
          )}
        />
        {hasRightIcon && rightIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 z-10">
            <span className={cn(hasError ? "text-[var(--error)]" : "text-[var(--text-secondary)]", "p-1")}>
              {rightIcon}
            </span>
          </div>
        )}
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
        {label && (
          <label
            htmlFor={textareaId}
            className={cn(
              labelAboveBorder 
                ? 'absolute -top-4 left-0' 
                : 'absolute -top-0.5 px-1',
              labelAboveBorder ? '' : (backgroundFillColor ? '' : 'bg-white'),
              currentSize.label, 
              labelAboveBorder ? '' : (hasLeftIcon ? 'left-9' : 'left-2'), 
              disabled ? 'text-[var(--text-disabled)]' : 'text-[var(--text-primary)]'
            )}
            style={labelAboveBorder ? undefined : (backgroundFillColor ? { backgroundColor: backgroundFillColor } : undefined)}
          >
            {label}
            {isFieldRequired && (
              <span className="text-[var(--error)] ml-1" aria-hidden="true">*</span>
            )}
          </label>
        )}
      </div>
    </div>
  );
};

export default OutlineTextarea;
