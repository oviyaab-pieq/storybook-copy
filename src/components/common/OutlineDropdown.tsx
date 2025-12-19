import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, ChevronUp, Check, X, Search } from 'lucide-react';
import { cn } from '../../utils/cn';
import { ThemeProps } from '../../types/themeProps';
import { useThemeProps } from '../../hooks/useThemeProps';
import Checkbox from './Checkbox';
import Button from './Button';
import OutlineInput from './OutlineInput';


interface DropdownOption<T = string> {
  value?: T; // Optional - headers don't need values
  label: string;
  leftElement?: React.ReactNode;
  rightElement?: React.ReactNode;
  isHeader?: boolean; // Mark as section header (non-selectable)
}

interface PortalPosition {
  top: number;
  left: number;
  width: number;
  clipTop?: number;
}

// Z-index constants
const Z_INDEX_DROPDOWN = 50;
const Z_INDEX_DROPDOWN_MODAL = 10000;

// Positioning constants
const DROPDOWN_MARGIN = 4; // 4px margin between trigger and dropdown
const DROPDOWN_ESTIMATED_HEIGHT = 200; // Fallback height estimate in pixels
const DROPDOWN_AUTO_WIDTH_MAX = 200; // Max width for 'auto' dropdownWidth
const DROPDOWN_AUTO_WIDTH_PADDING = 20; // Viewport padding for auto width calculation
const POSITION_UPDATE_DEBOUNCE_MS = 16; // ~60fps debounce
const MODAL_Z_INDEX_THRESHOLD = 1000; // Minimum z-index to consider a modal (used in detectModal)

export interface OutlineDropdownProps<T = string> extends ThemeProps {
  dataTestId: string;
  label?: string;
  options: DropdownOption<T>[];
  value?: T | T[];
  onChange: (value: T | T[]) => void;
  placeholder?: string;
  variant?: 'default' | 'compact' | 'with-elements';
  elementPosition?: 'left' | 'right';
  className?: string;
  containerClassName?: string;
  style?: React.CSSProperties;
  disabled?: boolean;
  error?: boolean;
  size?: 'sm' | 'md' | 'lg';
  tagSize?: 'sm' | 'md' | 'lg'; // Size for tags (defaults to size prop if not provided)
  required?: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
  showSearchIcon?: boolean; // Show search icon in search input (default: false)
  searchIconPosition?: 'left' | 'right'; // Position of search icon in search input (only used when showSearchIcon is true)
  onSearch?: (searchTerm: string) => void;
  showAddNew?: boolean;
  addNewText?: string;
  onAddNew?: () => void;
  multiSelect?: boolean;
  maxTagsBeforeCount?: number; // Max number of tags to show before switching to count display (default: 3, set to 0 to always show count)
  showCheckbox?: boolean; // Show checkbox for multi-select options
  readonly labelAboveBorder?: boolean;
  dropdownWidth?: 'full' | 'auto' | string; // Width of the dropdown options panel: 'full' (matches input width), 'auto' (content-based), or custom CSS value (e.g., '300px', '20rem')
  showSelectAllClearAll?: boolean; // Show "Select All" and "Clear All" buttons in multi-select mode
  selectAllText?: string; // Text for the "Select All" button (default: "Select All")
  clearAllText?: string; // Text for the "Clear All" button (default: "Clear All")
  showTagsBelow?: boolean; // Show selected tags below the input field instead of inside it (default: false)
  selectedCountText?: string; // Custom text for selected count (e.g., "states selected", default: "selected")
  noResultsText?: string; // Custom text to display when no search results are found (default: "No results found")
  dropdownPosition?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'; // Position of the dropdown panel relative to the trigger (default: 'bottom-left')
  zIndex?: number; // Custom z-index for dropdown (default: 50, or 10000 in modal)
  themeStyle?: React.CSSProperties; // Optional theme style object to merge with generated theme styles
}

const sizeStyles = {
  sm: {
    input: 'h-8 px-2 py-1 text-sm',
    label: 'text-xs',
    menuItem: 'px-2 py-1 text-sm',
    tag: 'px-1 py-0.5 text-[10px] gap-0.5',
    tagIcon: 'w-2.5 h-2.5',
    button: 'px-1.5 py-0.5 text-xs'
  },
  md: {
    input: 'h-10 px-3 py-2 text-base',
    label: 'text-sm',
    menuItem: 'px-3 py-2 text-base',
    tag: 'px-1.5 py-0.5 text-xs gap-1',
    tagIcon: 'w-3 h-3',
    button: 'px-2 py-0.5 text-xs'
  },
  lg: {
    input: 'h-12 px-4 py-3 text-lg',
    label: 'text-base',
    menuItem: 'px-4 py-3 text-lg',
    tag: 'px-2 py-1 text-sm gap-1.5',
    tagIcon: 'w-3.5 h-3.5',
    button: 'px-2.5 py-1 text-xs'
  },
};

const widthStyles = {
  default: 'min-w-[var(--dropdown-min-width-default)]',
  compact: 'min-w-[var(--dropdown-min-width-compact)]',
  'with-elements': 'min-w-[var(--dropdown-min-width-icons)]'
};

const OutlineDropdown = <T = string,>({
  dataTestId,
  label,
  options,
  value,
  onChange,
  placeholder = 'Select',
  variant = 'default',
  elementPosition = 'left',
  className,
  containerClassName,
  style: userStyle,
  disabled = false,
  error = false,
  size = 'md',
  tagSize,
  required = false,
  searchable = false,
  searchPlaceholder = 'Search...',
  showSearchIcon = false,
  searchIconPosition = 'left',
  onSearch,
  showAddNew = false,
  addNewText = 'Add New',
  onAddNew,
  multiSelect = false,
  maxTagsBeforeCount = 3,
  showCheckbox = false,
  labelAboveBorder = true,
  dropdownWidth = 'full',
  showSelectAllClearAll = false,
  selectAllText = 'Select All',
  clearAllText = 'Clear All',
  showTagsBelow = false,
  selectedCountText = 'selected',
  noResultsText = 'No results found',
  dropdownPosition = 'bottom-left',
  zIndex,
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
}: OutlineDropdownProps<T>) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState<T | undefined>(value as T);
  const [currentValues, setCurrentValues] = useState<T[]>(Array.isArray(value) ? value : []);
  const [hoveredValue, setHoveredValue] = useState<T | undefined>(undefined);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const tagsContainerRef = useRef<HTMLDivElement>(null);
  const [portalPosition, setPortalPosition] = useState<PortalPosition>({ top: 0, left: 0, width: 0 });
  const [isInModal, setIsInModal] = useState(false);
  const triggerPositionRef = useRef<{ top: number; left: number; bottom: number; right: number } | null>(null);
  const isInitialPositionRef = useRef(true);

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
  const finalThemeStyle = useMemo(() => ({ ...generatedThemeStyle, ...themeStyle }), [generatedThemeStyle, themeStyle]);


  // Dynamic background color - use prop directly or fallback to CSS variable
  const dynamicBackgroundColor = backgroundColor || undefined;


  // Dynamic hover color - use prop or fallback to CSS variable
  const dynamicHoverColor = backgroundHoverColor || 'var(--bg-hover)';


  // Handle borderColor and backgroundColor props directly
  // Merge styles: finalThemeStyle (CSS variables), then direct props (borderColor, backgroundColor), then userStyle (highest priority)
  const directPropsStyle: React.CSSProperties = {
    ...(borderColor ? { borderColor } : {}),
    ...(dynamicBackgroundColor ? { backgroundColor: dynamicBackgroundColor } : {}),
  };
  const mergedStyle: React.CSSProperties = { ...finalThemeStyle, ...directPropsStyle, ...(userStyle || {}) };

  useEffect(() => {
    if (multiSelect) {
      const arrayValue = Array.isArray(value) ? value : [];
      setCurrentValues(arrayValue);
    } else {
      setSelectedValue(value as T);
    }
  }, [value, multiSelect]);

  /**
   * Calculates the portal position for the dropdown when inside a modal.
   * Measures actual dropdown height when available, otherwise uses estimate.
   * Handles viewport boundary detection and automatic position flipping.
   */
  const calculatePortalPosition = useCallback((forceRecalculate: boolean = false) => {
    try {
      // Edge case: trigger not yet mounted
      if (!triggerRef.current) {
        return;
      }

      const rect = triggerRef.current.getBoundingClientRect();
      // Handle edge case: trigger has zero dimensions or is not visible
      if (rect.width === 0 || rect.height === 0 || (rect.top === 0 && rect.left === 0 && rect.width === 0 && rect.height === 0)) {
        // Reset to safe defaults if trigger is not properly mounted
        setPortalPosition({ top: 0, left: 0, width: 0 });
        return;
      }

      // Check if trigger position actually changed (only recalculate if position changed or forced)
      const currentTriggerPos = { top: rect.top, left: rect.left, bottom: rect.bottom, right: rect.right };

      if (!forceRecalculate && triggerPositionRef.current) {
        const prevPos = triggerPositionRef.current;
        // Only recalculate if trigger position actually changed (with small threshold for rounding)
        const positionChanged =
          Math.abs(prevPos.top - currentTriggerPos.top) > 1 ||
          Math.abs(prevPos.left - currentTriggerPos.left) > 1 ||
          Math.abs(prevPos.bottom - currentTriggerPos.bottom) > 1 ||
          Math.abs(prevPos.right - currentTriggerPos.right) > 1;

        if (!positionChanged) {
          return; // Skip recalculation if trigger hasn't moved
        }
        isInitialPositionRef.current = false; // This is a reposition, not initial
      } else if (forceRecalculate) {
        isInitialPositionRef.current = true; // This is initial positioning
      }

      // Update trigger position reference
      triggerPositionRef.current = currentTriggerPos;

      // For modal mode (fixed positioning), use viewport coordinates directly
      // getBoundingClientRect() already returns viewport-relative coordinates
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      // Measure actual dropdown height if available, otherwise use estimate
      let estimatedDropdownHeight = DROPDOWN_ESTIMATED_HEIGHT;
      if (portalDropdownRef.current) {
        try {
          const dropdownRect = portalDropdownRef.current.getBoundingClientRect();
          if (dropdownRect.height > 0) {
            estimatedDropdownHeight = dropdownRect.height;
          }
        } catch (e) {
          // Fallback to estimate if measurement fails
          if (import.meta.env.DEV) {
            console.warn('Failed to measure dropdown height, using estimate:', e);
          }
        }
      }

      // Handle dropdownWidth edge cases
      let estimatedDropdownWidth = rect.width;
      if (dropdownWidth === 'full') {
        estimatedDropdownWidth = rect.width;
      } else if (dropdownWidth === 'auto') {
        estimatedDropdownWidth = Math.min(DROPDOWN_AUTO_WIDTH_MAX, viewportWidth - DROPDOWN_AUTO_WIDTH_PADDING);
      } else if (typeof dropdownWidth === 'string') {
        const parsed = parseFloat(dropdownWidth);
        if (!isNaN(parsed) && parsed > 0) {
          estimatedDropdownWidth = parsed;
        }
      }

      let top = 0;
      let left = 0;

      // Calculate position based on dropdownPosition prop
      // Always position relative to the trigger/input, not tags container
      // Use viewport coordinates (rect.top, rect.bottom) since dropdown uses fixed positioning
      if (dropdownPosition.startsWith('top-')) {
        // Position above the trigger
        const topPosition = rect.top - DROPDOWN_MARGIN;
        // Check if dropdown would overflow viewport top
        if (topPosition - estimatedDropdownHeight < 0) {
          // Flip to bottom if not enough space above
          top = rect.bottom + DROPDOWN_MARGIN;
        } else {
          top = topPosition;
        }
      } else {
        // Position below the trigger (bottom-*)
        // Always position directly below the input field, regardless of tags
        // Use rect.bottom directly (viewport coordinate) since dropdown is fixed positioned
        const bottomPosition = rect.bottom + DROPDOWN_MARGIN;
        // Check if dropdown would overflow viewport bottom
        if (bottomPosition + estimatedDropdownHeight > viewportHeight) {
          // Flip to top if not enough space below
          top = rect.top - DROPDOWN_MARGIN;
        } else {
          top = bottomPosition;
        }
      }

      if (dropdownPosition.endsWith('-right')) {
        // Align to right edge of trigger (dropdown extends left via translateX(-100%))
        const rightPosition = rect.right;
        // Check if dropdown would overflow viewport left (since it extends left from right edge)
        const dropdownLeftEdge = rightPosition - estimatedDropdownWidth;
        if (dropdownLeftEdge < 0) {
          // Adjust to stay within viewport - align left edge to viewport left
          left = estimatedDropdownWidth;
        } else {
          left = rightPosition;
        }
      } else {
        // Align to left edge of trigger (default)
        const leftPosition = rect.left;
        // Check if dropdown would overflow viewport right
        if (leftPosition + estimatedDropdownWidth > viewportWidth) {
          // Adjust to stay within viewport - align right edge to viewport right
          left = Math.max(0, viewportWidth - estimatedDropdownWidth);
        } else {
          left = leftPosition;
        }
      }

      // Check for scrollable ancestor to apply clipping at the top
      let clipTop = 0;
      let parent = triggerRef.current.parentElement;
      while (parent && parent !== document.body) {
        const style = window.getComputedStyle(parent);
        if (style.overflowY === 'auto' || style.overflowY === 'scroll') {
          const scrollRect = parent.getBoundingClientRect();
          // Clip if the top of the dropdown starts above the top of the scroll container
          // This prevents the dropdown from floating over the modal header
          if (top < scrollRect.top) {
            // Calculate how much to clip from the top
            clipTop = Math.max(0, scrollRect.top - top);
          }
          break;
        }
        parent = parent.parentElement;
      }

      setPortalPosition({
        top,
        left,
        width: rect.width,
        clipTop
      });
    } catch (error) {
      // Error handling for DOM measurements
      if (import.meta.env.DEV) {
        console.error('Error calculating portal position:', error);
      }
      // Set safe defaults on error
      setPortalPosition({ top: 0, left: 0, width: 0 });
    }
  }, [dropdownPosition, dropdownWidth]);

  // Detect if dropdown is inside a modal and calculate portal position
  useEffect(() => {
    if (isOpen && triggerRef.current) {
      // Primary check: Use closest() to traverse upward for modal attributes
      // This is more efficient than checking in a loop since closest() already traverses the tree
      const modalParent = triggerRef.current.closest('[role="dialog"], [data-modal]');
      let foundModal = !!modalParent;

      // Secondary check: Only use overflow/z-index as fallback if no modal role/attribute found
      // This prevents false positives from regular scrollable containers
      if (!foundModal) {
        let parent = triggerRef.current.parentElement;
        while (parent && parent !== document.body) {
          const computedStyle = window.getComputedStyle(parent);
          const hasOverflow = computedStyle.overflow !== 'visible' &&
            (computedStyle.overflowY === 'auto' ||
              computedStyle.overflowY === 'scroll');
          const zIndexValue = computedStyle.zIndex;
          const hasModalZIndex = zIndexValue !== 'auto' &&
            !isNaN(parseInt(zIndexValue)) &&
            parseInt(zIndexValue) > MODAL_Z_INDEX_THRESHOLD;

          // Only consider it a modal if both overflow AND high z-index are present
          // This reduces false positives from regular scrollable containers
          if (hasOverflow && hasModalZIndex) {
            foundModal = true;
            break;
          }

          parent = parent.parentElement;
        }
      }

      setIsInModal(foundModal);

      // Calculate position when dropdown opens
      if (foundModal) {
        // Reset initial position flag when dropdown opens
        isInitialPositionRef.current = true;
        // For modal mode, calculate portal position (always relative to trigger)
        // Use requestAnimationFrame to ensure DOM is ready
        // Force recalculation on initial open
        requestAnimationFrame(() => {
          calculatePortalPosition(true);
        });
      } else {
        // Reset when dropdown closes
        isInitialPositionRef.current = true;
      }
      // For non-modal mode, position is handled by CSS classes (absolute positioning)
      // No calculation needed as it automatically follows the trigger
    }
  }, [isOpen, calculatePortalPosition]);

  // Debounced position update function for Resize events
  // Use ReturnType<typeof setTimeout> for browser compatibility
  const debounceTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const debouncedUpdatePosition = useCallback(() => {
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }
    debounceTimeoutRef.current = setTimeout(() => {
      if (isInModal) {
        // For modal mode, recalculate portal position
        calculatePortalPosition(false);
      }
    }, POSITION_UPDATE_DEBOUNCE_MS);
  }, [calculatePortalPosition, isInModal]);

  // Immediate update for scroll events to prevent visual lag/jerking
  const updatePositionImmediate = useCallback(() => {
    // Clear any pending debounced updates to avoid double calculation
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
      debounceTimeoutRef.current = undefined;
    }

    // Use requestAnimationFrame to sync with browser paint cycle
    requestAnimationFrame(() => {
      if (isInModal) {
        calculatePortalPosition(false);
      }
    });
  }, [calculatePortalPosition, isInModal]);

  // Consolidated ResizeObserver for all elements that need position updates
  const resizeObserverRef = useRef<ResizeObserver | null>(null);

  // Update position when trigger element position changes (for both modal and non-modal)
  useEffect(() => {
    if (isOpen && triggerRef.current) {
      const updatePosition = debouncedUpdatePosition;
      const updatePositionImmediateRef = updatePositionImmediate;

      // Add scroll listeners to window and document to catch all scroll events
      const handleScroll = () => {
        // Use immediate update for scroll to prevent jerking
        updatePositionImmediateRef();
      };

      // Add scroll listener with capture to catch all scroll events (including nested scrollable containers)
      window.addEventListener('scroll', handleScroll, true);
      window.addEventListener('resize', updatePosition);
      document.addEventListener('scroll', handleScroll, true);

      // Create single ResizeObserver for all elements
      if (!resizeObserverRef.current) {
        resizeObserverRef.current = new ResizeObserver(() => {
          updatePosition();
        });
      }

      // Observe the trigger element and its container
      resizeObserverRef.current.observe(triggerRef.current);
      if (triggerRef.current.parentElement) {
        resizeObserverRef.current.observe(triggerRef.current.parentElement);
      }

      // Also observe tags container if it exists
      if (tagsContainerRef.current) {
        resizeObserverRef.current.observe(tagsContainerRef.current);
      }

      // Use MutationObserver to detect DOM changes that might affect position
      const mutationObserver = new MutationObserver(() => {
        updatePosition();
      });

      // Observe changes to the trigger's parent container
      if (triggerRef.current.parentElement) {
        mutationObserver.observe(triggerRef.current.parentElement, {
          attributes: true,
          attributeFilter: ['style', 'class'],
          childList: false,
          subtree: false
        });
      }

      return () => {
        // Clean up event listeners
        window.removeEventListener('scroll', handleScroll, true);
        window.removeEventListener('resize', updatePosition);
        document.removeEventListener('scroll', handleScroll, true);

        // Clean up observers
        if (resizeObserverRef.current) {
          resizeObserverRef.current.disconnect();
          resizeObserverRef.current = null;
        }
        mutationObserver.disconnect();

        // Clean up pending debounce timeout to prevent memory leaks
        if (debounceTimeoutRef.current) {
          clearTimeout(debounceTimeoutRef.current);
          debounceTimeoutRef.current = undefined;
        }
      };
    }
  }, [isOpen, debouncedUpdatePosition, updatePositionImmediate]);

  // Recalculate position when tags change (dropdown should always stay below input)
  // Only recalculate if trigger position actually changed, not just when tags change
  useEffect(() => {
    if (isOpen && isInModal) {
      // For modal mode, recalculate position to ensure it stays below input
      // Position is always relative to trigger, not tags container
      // Only recalculate if trigger position changed (tags don't affect trigger position)
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          calculatePortalPosition(false); // Don't force - only recalculate if trigger moved
        });
      });
    }
    // For non-modal mode, position is handled by CSS (absolute positioning relative to trigger)
    // No recalculation needed as it automatically follows the trigger
  }, [isOpen, isInModal, calculatePortalPosition]);

  // Tags container is now observed by the consolidated ResizeObserver above
  // This effect is kept for position recalculation when tags change
  // But we only recalculate if trigger position actually changed
  useEffect(() => {
    if (isOpen && isInModal && multiSelect && showTagsBelow) {
      // When tags change, check if trigger position changed
      // Position is relative to trigger, so if trigger didn't move, don't recalculate
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          calculatePortalPosition(false); // Don't force - only recalculate if trigger moved
        });
      });
    }
  }, [isOpen, isInModal, multiSelect, showTagsBelow, calculatePortalPosition]);

  const portalDropdownRef = useRef<HTMLDivElement>(null);

  const handleClickOutside = useCallback((event: MouseEvent) => {
    const target = event.target as Node;
    // Check if click is outside both the dropdown container and the portal dropdown menu
    const isOutsideContainer = dropdownRef.current && !dropdownRef.current.contains(target);
    const isOutsidePortal = !portalDropdownRef.current || !portalDropdownRef.current.contains(target);

    if (isOutsideContainer && isOutsidePortal) {
      setIsOpen(false);
      setHoveredValue(undefined);
    }
  }, []);

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [handleClickOutside]);

  // Clear search term when dropdown closes
  useEffect(() => {
    if (!isOpen) {
      setSearchTerm('');
    }
  }, [isOpen]);

  const handleSelect = useCallback((optionValue: T) => {
    if (multiSelect) {
      if (optionValue === ('ALL' as T)) {
        const newValues = ['ALL' as T];
        setCurrentValues(newValues);
        onChange(newValues as T[]);
      } else {
        const toggled = currentValues.includes(optionValue)
          ? currentValues.filter(v => v !== optionValue)
          : [...currentValues.filter(v => v !== ('ALL' as T)), optionValue];
        setCurrentValues(toggled);
        onChange(toggled as T[]);
      }
    } else {
      setSelectedValue(optionValue);
      onChange(optionValue);
      setIsOpen(false);
      setHoveredValue(undefined);
    }
  }, [onChange, multiSelect, currentValues]);

  const handleRemoveTag = useCallback((optionValue: T) => {
    if (multiSelect) {
      const newValues = currentValues.filter(v => v !== optionValue);
      setCurrentValues(newValues);
      onChange(newValues as T[]);
    }
  }, [multiSelect, currentValues, onChange]);

  const handleSelectAll = useCallback(() => {
    if (multiSelect) {
      // Filter options based on search term if searchable
      const filtered = searchable && searchTerm
        ? options.filter(option =>
          option.label.toLowerCase().includes(searchTerm.toLowerCase())
        )
        : options;

      // Get all selectable options (excluding headers and 'ALL' option)
      const selectableOptions = filtered
        .filter(opt => !opt.isHeader && opt.value !== undefined && opt.value !== ('ALL' as T))
        .map(opt => opt.value!);

      // Select all filtered options
      const newValues = [...selectableOptions];
      setCurrentValues(newValues);
      onChange(newValues as T[]);
    }
  }, [multiSelect, options, searchable, searchTerm, onChange]);

  const handleClearAll = useCallback(() => {
    if (multiSelect) {
      setCurrentValues([]);
      onChange([] as T[]);
    }
  }, [multiSelect, onChange]);

  const handleMouseEnter = useCallback((optionValue: T) => {
    setHoveredValue(optionValue);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setHoveredValue(undefined);
  }, []);

  // Empty callback to prevent hover state from clearing when mouse enters dropdown
  const handleDropdownMouseEnter = useCallback(() => {
    // Intentionally empty - prevents hoveredValue from being cleared when mouse enters dropdown
  }, []);

  const handleDropdownMouseLeave = useCallback(() => {
    setHoveredValue(undefined);
  }, []);

  const handleKeyDown = useCallback((event: React.KeyboardEvent) => {
    if (!isOpen) return;

    // Keyboard shortcuts for Select All / Clear All (Ctrl+A / Ctrl+Shift+A)
    if (multiSelect && showSelectAllClearAll && event.ctrlKey && !event.shiftKey && event.key === 'a') {
      event.preventDefault();
      handleSelectAll();
      return;
    }
    if (multiSelect && showSelectAllClearAll && event.ctrlKey && event.shiftKey && event.key === 'A') {
      event.preventDefault();
      handleClearAll();
      return;
    }

    // Helper to get selectable options (skip headers)
    const selectableOptions = options.filter(opt => !opt.isHeader);

    switch (event.key) {
      case 'ArrowDown': {
        event.preventDefault();
        const currentIndex = hoveredValue !== undefined
          ? selectableOptions.findIndex(option => option.value === hoveredValue)
          : -1;
        const nextIndex = currentIndex < selectableOptions.length - 1 ? currentIndex + 1 : 0;
        setHoveredValue(selectableOptions[nextIndex]?.value);
        break;
      }
      case 'ArrowUp': {
        event.preventDefault();
        const currentIndexUp = hoveredValue !== undefined
          ? selectableOptions.findIndex(option => option.value === hoveredValue)
          : -1;
        const prevIndex = currentIndexUp > 0 ? currentIndexUp - 1 : selectableOptions.length - 1;
        setHoveredValue(selectableOptions[prevIndex]?.value);
        break;
      }
      case 'Home': {
        event.preventDefault();
        setHoveredValue(selectableOptions[0]?.value);
        break;
      }
      case 'End': {
        event.preventDefault();
        setHoveredValue(selectableOptions[selectableOptions.length - 1]?.value);
        break;
      }
      case 'Enter':
      case ' ': {
        event.preventDefault();
        if (hoveredValue) {
          handleSelect(hoveredValue);
        }
        break;
      }
      case 'Escape': {
        event.preventDefault();
        setIsOpen(false);
        setHoveredValue(undefined);
        break;
      }
      default: {
        // Type-ahead search: find first selectable option starting with typed character
        if (event.key.length === 1 && !event.ctrlKey && !event.metaKey) {
          const typedChar = event.key.toLowerCase();
          const matchingOption = selectableOptions.find(option =>
            option.label.toLowerCase().startsWith(typedChar)
          );
          if (matchingOption) {
            setHoveredValue(matchingOption.value);
          }
        }
        break;
      }
    }
  }, [isOpen, hoveredValue, options, handleSelect, multiSelect, showSelectAllClearAll, handleSelectAll, handleClearAll]);

  const filteredOptions = searchable && searchTerm
    ? options.filter(option =>
      option.label.toLowerCase().includes(searchTerm.toLowerCase())
    )
    : options;

  // Memoize whether to show Select All/Clear All buttons
  const showSelectAllClearAllButtons = useMemo(() => {
    if (!multiSelect || !showSelectAllClearAll) return false;
    return filteredOptions.some(opt => !opt.isHeader && opt.value !== undefined);
  }, [multiSelect, showSelectAllClearAll, filteredOptions]);

  const selectedOption = options.find(option => option.value === selectedValue);
  const isAllSelected = currentValues.includes('ALL' as T);
  const hasIndividualStates = currentValues.some(v => v !== ('ALL' as T));
  const selectedOptions = options.filter(option => !option.isHeader && option.value !== undefined && currentValues.includes(option.value));

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newSearchTerm = e.target.value;
    setSearchTerm(newSearchTerm);
    onSearch?.(newSearchTerm);
  };

  // Helper function to format label (e.g., "CA California" -> "CA - California")
  const formatTagLabel = (label: string): string => {
    // Check if label matches pattern like "CA California" (2-4 letter code followed by space and name)
    // Case-insensitive matching, more flexible to handle various formats
    const match = label.match(/^([A-Za-z]{2,4})\s+(.+)$/i);
    if (match) {
      return `${match[1].toUpperCase()} - ${match[2]}`;
    }
    return label;
  };

  const currentSize = sizeStyles[size];
  // Use tagSize if provided, otherwise fallback to size for backward compatibility
  // TypeScript ensures tagSize is 'sm' | 'md' | 'lg' | undefined, but validate at runtime for extra safety
  const effectiveTagSize: 'sm' | 'md' | 'lg' = (tagSize && ['sm', 'md', 'lg'].includes(tagSize)) ? tagSize : size;
  const currentTagSize = sizeStyles[effectiveTagSize];

  // Get position classes based on dropdownPosition
  const getPositionClasses = () => {
    if (isInModal) {
      // For modals, positioning is handled via inline styles
      return '';
    }

    const margin = 'mt-1'; // Default margin
    const marginTop = 'mb-1'; // For top positions

    if (dropdownPosition === 'top-left') {
      return `${marginTop} bottom-full left-0 origin-bottom`;
    } else if (dropdownPosition === 'top-right') {
      return `${marginTop} bottom-full right-0 origin-bottom`;
    } else if (dropdownPosition === 'bottom-right') {
      return `${margin} top-full right-0 origin-top`;
    } else {
      // bottom-left (default)
      return `${margin} top-full left-0 origin-top`;
    }
  };

  const positionClasses = getPositionClasses();

  // Helper function to validate and normalize dropdown width
  const validateDropdownWidth = useCallback((width: 'full' | 'auto' | string): string | undefined => {
    if (width === 'full' || width === 'auto') {
      return undefined; // Handled by CSS classes
    }

    const widthValue = typeof width === 'string' ? width.trim() : '';
    if (!widthValue) {
      return undefined;
    }

    // Allow decimal numbers and various CSS units
    const validCSSWidthPattern = /^\d+(\.\d+)?(px|rem|em|%|vw|vh|ch|ex)$/;
    const validKeywords = ['auto', 'fit-content', 'max-content', 'min-content'];

    if (validCSSWidthPattern.test(widthValue) || validKeywords.includes(widthValue)) {
      return width;
    }

    // Fallback to auto if invalid - only warn in development
    if (import.meta.env.DEV) {
      console.warn(`Invalid dropdownWidth value: ${width}. Falling back to 'auto'.`);
    }
    return undefined;
  }, []);

  // Helper function to calculate portal positioning styles
  const getPortalPositionStyles = useCallback((): React.CSSProperties => {
    if (!isInModal || portalPosition.width <= 0) {
      return {};
    }

    const positionStyle: React.CSSProperties = {
      top: `${portalPosition.top}px`,
      left: `${portalPosition.left}px`,
    };

    // Apply clipping if the dropdown extends above the scrollable container (e.g. modal header)
    if (portalPosition.clipTop && portalPosition.clipTop > 0) {
      // Use polygon to clip the top while allowing full overflow on sides (for shadows) and bottom
      // Coordinates: Top-Left, Top-Right, Bottom-Right, Bottom-Left
      // Using large buffer values (-100%, 200%, 500vh) to ensure shadows and long content aren't cut
      positionStyle.clipPath = `polygon(-100% ${portalPosition.clipTop}px, 200% ${portalPosition.clipTop}px, 200% 500vh, -100% 500vh)`;
    }

    // Set width only if dropdownWidth is 'full'
    if (dropdownWidth === 'full') {
      positionStyle.width = `${portalPosition.width}px`;
    }

    // Apply transform for right-aligned dropdowns
    if (dropdownPosition.endsWith('-right')) {
      positionStyle.transform = 'translateX(-100%)';
    }

    return positionStyle;
  }, [isInModal, portalPosition, dropdownWidth, dropdownPosition]);

  // Helper function to calculate dropdown styles
  const getDropdownStyles = useCallback((): React.CSSProperties => {
    const baseStyle: React.CSSProperties = {
      ...finalThemeStyle,
    };

    // Handle dropdown width validation
    const validatedWidth = validateDropdownWidth(dropdownWidth);
    if (validatedWidth) {
      baseStyle.width = validatedWidth;
    }

    // Handle portal positioning when in modal
    if (isInModal) {
      const portalStyles = getPortalPositionStyles();
      return { ...baseStyle, ...portalStyles };
    }

    // For non-modal positioning, dropdown is always positioned directly below input
    // No margin adjustment needed - tags are displayed separately below the dropdown
    return baseStyle;
  }, [finalThemeStyle, dropdownWidth, isInModal, validateDropdownWidth, getPortalPositionStyles]);

  // Calculate z-index
  const dropdownZIndex = zIndex ?? (isInModal ? Z_INDEX_DROPDOWN_MODAL : Z_INDEX_DROPDOWN);

  return (
    <div className={cn('relative w-full', containerClassName)} ref={dropdownRef}>
      <div className={cn('relative w-full pt-2')} data-testid={dataTestId}>
        <button
          ref={triggerRef}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-labelledby={`${dataTestId}-label`}
          aria-required={required ? true : undefined}
          tabIndex={0}
          onClick={(event) => {
            event.preventDefault();
            const newIsOpen = !isOpen;
            setIsOpen(newIsOpen);
            if (!newIsOpen) {
              setHoveredValue(undefined);
              isInitialPositionRef.current = true; // Reset for next open
            } else {
              isInitialPositionRef.current = true; // Reset when opening
            }
          }}
          onKeyDown={handleKeyDown}
          style={mergedStyle}
          className={cn(
            'peer w-full rounded-md',
            !dynamicBackgroundColor && 'bg-transparent',
            'border',
            'focus:outline-none',
            'disabled:cursor-not-allowed disabled:opacity-50',
            'flex items-center justify-between text-left',
            disabled ? 'text-[var(--text-disabled)]' : 'text-[var(--text-primary)]',
            error
              ? 'border-[var(--error)]'
              : disabled
                ? 'border-gray-300'
                : 'border-gray-300',
            currentSize.input,
            widthStyles[variant],
            className
          )}
          disabled={disabled}
          aria-disabled={disabled}
          aria-invalid={error}
          aria-describedby={error ? `${dataTestId}-error` : undefined}
          aria-activedescendant={isOpen && hoveredValue ? `${dataTestId}-option-${String(hoveredValue)}` : undefined}
        >
          <div className="flex items-center gap-[var(--spacing-sm)] min-w-0 flex-1 overflow-hidden">
            {multiSelect ? (
              <div className="flex-1 min-w-0 flex items-center gap-1 overflow-x-auto overflow-y-hidden whitespace-nowrap pr-[var(--padding-sm)]">
                {selectedOptions.length === 0 ? (
                  <span className="text-[var(--text-placeholder)]">{placeholder}</span>
                ) : showTagsBelow ? (
                  // Show count when tags are displayed below
                  <span className="text-[var(--text-primary)]">
                    {selectedOptions.filter(option => option.value !== ('ALL' as T)).length} {selectedCountText}
                  </span>
                ) : isAllSelected && !hasIndividualStates ? (
                  <span className="text-[var(--text-primary)] font-medium">All states</span>
                ) : selectedOptions.filter(option => option.value !== ('ALL' as T)).length > maxTagsBeforeCount ? (
                  // Show count summary when more than maxTagsBeforeCount items selected
                  <span className="text-[var(--text-primary)] font-medium">
                    {selectedOptions.filter(option => option.value !== ('ALL' as T)).length} selected
                  </span>
                ) : (
                  // Show individual tags when maxTagsBeforeCount or fewer items selected
                  selectedOptions
                    .filter(option => option.value !== ('ALL' as T))
                    .map((option, index) => (
                      <span
                        key={`tag-${String(option.value)}-${index}`}
                        className={cn(
                          "inline-flex items-center bg-transparent border border-gray-300 text-[var(--text-primary)] rounded-md hover:bg-[var(--overlay-light)]",
                          currentTagSize.tag
                        )}
                      >
                        {option.label}
                        <div
                          role="button"
                          tabIndex={0}
                          data-testid={`${dataTestId}-remove-tag-${String(option.value)}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleRemoveTag(option.value!);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              e.stopPropagation();
                              handleRemoveTag(option.value!);
                            }
                          }}
                          className="hover:bg-[var(--overlay-medium)] rounded-full p-0.5 transition-colors duration-150 cursor-pointer"
                          aria-label={`Remove ${option.label}`}
                        >
                          <X className={cn(currentTagSize.tagIcon)} />
                        </div>
                      </span>
                    ))
                )}
              </div>
            ) : (
              <>
                {variant === 'with-elements' && elementPosition === 'left' && selectedOption?.leftElement && (
                  <span className="flex-shrink-0 flex items-center justify-center">
                    {selectedOption.leftElement}
                  </span>
                )}
                <span
                  id={`${dataTestId}-label`}
                  className={cn(
                    "block truncate",
                    selectedOption ? "text-[var(--text-primary)]" : "text-[var(--text-placeholder)]",
                    "min-w-0 flex-1 overflow-hidden text-ellipsis whitespace-nowrap"
                  )}
                >
                  {selectedOption ? selectedOption.label : placeholder}
                </span>
                {variant === 'with-elements' && elementPosition === 'right' && selectedOption?.rightElement && (
                  <span className="flex-shrink-0 flex items-center justify-center">
                    {selectedOption.rightElement}
                  </span>
                )}
              </>
            )}
          </div>
          {isOpen ? (
            <ChevronUp className="w-4 h-4 text-[var(--text-secondary)] transition-transform duration-200 ease-out" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[var(--text-secondary)] transition-transform duration-200 ease-out" />
          )}
        </button>
        {label && (
          <label
            className={cn(
              labelAboveBorder
                ? 'absolute -top-4 left-0'
                : 'absolute -top-0.5 px-1',
              currentSize.label,
              labelAboveBorder ? '' : 'left-2',
              disabled ? 'text-[var(--text-disabled)]' : 'text-[var(--text-primary)]'
            )}
            style={labelAboveBorder ? undefined : {
              backgroundColor: dynamicBackgroundColor || 'white',
            }}
          >
            {label}
            {required && <span className="text-[var(--error)] ml-1">*</span>}
          </label>
        )}

        {/* Dropdown positioned relative to button container, not affected by tags */}
        {isOpen && (() => {
          const dropdownContent = (
            <div
              ref={portalDropdownRef}
              role="listbox"
              aria-labelledby={`${dataTestId}-label`}
              className={cn(
                isInModal ? "fixed" : "absolute",
                !isInModal && positionClasses,
                "bg-white rounded-md shadow-lg transform scale-100 opacity-100",
                // Only apply transition and animation on initial open, not on repositioning
                isInitialPositionRef.current
                  ? "transition-all duration-300 ease-out animate-in slide-in-from-top-2 fade-in-0"
                  : "",
                dropdownPosition.startsWith('top-') && !isInModal && isInitialPositionRef.current ? "slide-in-from-bottom-2" : "",
                dropdownWidth === 'full' ? 'w-full' : dropdownWidth === 'auto' ? 'w-auto' : ''
              )}
              style={{
                ...getDropdownStyles(),
                zIndex: dropdownZIndex,
              }}
              onMouseEnter={handleDropdownMouseEnter}
              onMouseLeave={handleDropdownMouseLeave}
            >
              {searchable && (
                <div className="p-2 border-b border-gray-200">
                  <div className="-mt-3">
                    <OutlineInput
                      type="text"
                      placeholder={searchPlaceholder}
                      value={searchTerm}
                      onChange={handleSearchChange}
                      size="sm"
                      dataTestId={`${dataTestId}-search-input`}
                      aria-label={`Search ${label || 'options'}`}
                      aria-controls={`${dataTestId}-option-list`}
                      role="searchbox"
                      leftIcon={showSearchIcon && searchIconPosition === 'left' ? <Search className="w-4 h-4 text-gray-400" /> : undefined}
                      rightIcon={showSearchIcon && searchIconPosition === 'right' ? <Search className="w-4 h-4 text-gray-400" /> : undefined}
                      className="border-gray-300"
                      labelAboveBorder={false}
                    />
                  </div>
                </div>
              )}
              {showSelectAllClearAllButtons && (
                <div className="p-2 border-b border-gray-200 flex items-center justify-between gap-2" role="toolbar" aria-label="Selection controls">
                  <Button
                    dataTestId={`${dataTestId}-select-all-button`}
                    variant="outline"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectAll();
                    }}
                    className={cn(
                      currentSize.button,
                      "!font-medium !text-gray-600 !border-gray-300 hover:!border-gray-400 hover:!text-gray-700"
                    )}
                    style={{
                      '--primary': '#6b7280',
                      '--primary-hover': '#4b5563',
                      '--outline-border': '#d1d5db',
                    } as React.CSSProperties}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--dropdown-button-hover)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                    aria-label={`${selectAllText}. ${searchable && searchTerm ? 'Selects all filtered options currently visible.' : 'Selects all available options.'}`}
                    aria-describedby={searchable && searchTerm ? `${dataTestId}-select-all-hint` : undefined}
                    textColor="#6b7280"
                    borderColor="#d1d5db"
                  >
                    {selectAllText}
                  </Button>
                  {searchable && searchTerm && (
                    <span id={`${dataTestId}-select-all-hint`} className="sr-only">
                      Only filtered options will be selected
                    </span>
                  )}
                  <Button
                    dataTestId={`${dataTestId}-clear-all-button`}
                    variant="outline"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleClearAll();
                    }}
                    className={cn(
                      currentSize.button,
                      "!font-medium !text-gray-600 !border-gray-300 hover:!border-gray-400 hover:!text-gray-700"
                    )}
                    style={{
                      '--primary': '#6b7280',
                      '--primary-hover': '#4b5563',
                      '--outline-border': '#d1d5db',
                    } as React.CSSProperties}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--dropdown-button-hover)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                    aria-label={`${clearAllText}. Removes all currently selected options.`}
                    textColor="#6b7280"
                    borderColor="#d1d5db"
                  >
                    {clearAllText}
                  </Button>
                </div>
              )}
              <div id={`${dataTestId}-option-list`} className="max-h-48 overflow-y-auto">
                {filteredOptions.length === 0 ? (
                  <div className="p-4">
                    <div className={cn("text-[var(--text-secondary)] text-center", currentSize.menuItem)}>
                      <span className="text-sm">{noResultsText}</span>
                    </div>
                  </div>
                ) : (
                  filteredOptions.map((option, index) => {
                    // Handle headers
                    if (option.isHeader) {
                      return (
                        <div
                          key={`header-${index}-${String(option.label)}`}
                          className={cn("pt-4 pb-2 text-[var(--text-secondary)] text-xs font-semibold uppercase tracking-wide", size === 'sm' ? 'px-2' : size === 'lg' ? 'px-4' : 'px-3')}
                          role="presentation"
                        >
                          {option.label}
                        </div>
                      );
                    }

                    // Handle regular options
                    const isSelected = multiSelect ? currentValues.includes(option.value!) : option.value === selectedValue;
                    const isHovered = option.value === hoveredValue;

                    return (
                      <div
                        key={`option-${index}-${String(option.value)}`}
                        id={`${dataTestId}-option-${String(option.value)}`}
                        data-testid={`${dataTestId}-option-${String(option.value)}`}
                        role="option"
                        aria-selected={isSelected}
                        className={cn(
                          "relative flex items-center gap-2 cursor-pointer transition-all duration-200 ease-out hover:bg-[var(--bg-hover)]",
                          currentSize.menuItem
                        )}
                        onClick={() => handleSelect(option.value!)}
                        onMouseEnter={() => handleMouseEnter(option.value!)}
                        onMouseLeave={handleMouseLeave}
                        style={{
                          backgroundColor: isHovered
                            ? dynamicHoverColor
                            : 'transparent'
                        }}
                      >
                        {/* Show tick icon on left when showSelectAllClearAll is enabled, otherwise use checkbox if showCheckbox is enabled */}
                        {showSelectAllClearAll ? (
                          <div className="flex-shrink-0 w-4 h-4 flex items-center justify-center">
                            {isSelected && (
                              <Check className="w-4 h-4 text-[var(--text-secondary)]" />
                            )}
                          </div>
                        ) : showCheckbox ? (
                          <div className="flex-shrink-0">
                            <Checkbox
                              dataTestId={`${dataTestId}-checkbox-${String(option.value)}`}
                              checked={isSelected}
                              onChange={() => { }} // Handled by row click
                              className="pointer-events-none"
                              size="small"
                              borderColor={isSelected ? undefined : 'var(--text-secondary)'}
                            />
                          </div>
                        ) : null}

                        {variant === 'with-elements' && elementPosition === 'left' && option.leftElement && (
                          <span className="flex items-center justify-center flex-shrink-0">
                            {option.leftElement}
                          </span>
                        )}
                        <span className="truncate min-w-0 flex-1 overflow-hidden text-ellipsis whitespace-nowrap text-[var(--text-primary)]">
                          {option.label}
                        </span>
                        {variant === 'with-elements' && elementPosition === 'right' && option.rightElement && (
                          <span className="flex items-center justify-center flex-shrink-0">
                            {option.rightElement}
                          </span>
                        )}
                        {/* Show tick for selected item on right - ONLY if neither checkbox nor showSelectAllClearAll is shown */}
                        {isSelected && !showCheckbox && !showSelectAllClearAll && (
                          <Check className="w-4 h-4 text-[var(--text-secondary)] ml-2 flex-shrink-0" />
                        )}
                      </div>
                    );
                  })
                )}
              </div>
              {showAddNew && onAddNew && (
                <div className="p-2 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsOpen(false); // Close the dropdown immediately
                      onAddNew();
                    }}
                    className={cn("w-full flex items-center gap-2 text-[var(--primary)] rounded-md transition-colors duration-150 cursor-pointer", currentSize.menuItem)}
                    style={{
                      ...(backgroundHoverColor ? { '--bg-hover': backgroundHoverColor } as React.CSSProperties : {}),
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = dynamicHoverColor;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                    data-testid={`${dataTestId}-add-new-button`}
                  >
                    <div className="w-4 h-4 rounded-full border border-gray-300 flex items-center justify-center">
                      <span className="text-[var(--primary)] text-xs font-bold leading-none">+</span>
                    </div>
                    {addNewText}
                  </button>
                </div>
              )}
            </div>
          );

          return isInModal ? createPortal(dropdownContent, document.body) : dropdownContent;
        })()}
      </div>

      {/* Tags displayed below input field when showTagsBelow is true */}
      {multiSelect && showTagsBelow && selectedOptions.length > 0 && (
        <div ref={tagsContainerRef} className="mt-2 flex flex-wrap gap-2 relative z-0">
          {selectedOptions
            .filter(option => option.value !== ('ALL' as T))
            .map((option, index) => (
              <span
                key={`tag-below-${String(option.value)}-${index}`}
                className={cn(
                  "inline-flex items-center bg-gray-100 border border-gray-300 text-[var(--text-primary)] rounded-md",
                  currentTagSize.tag
                )}
              >
                <span>{formatTagLabel(option.label)}</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemoveTag(option.value!);
                  }}
                  className="hover:bg-gray-200 rounded-full p-0.5 transition-colors duration-150 cursor-pointer flex items-center justify-center"
                  aria-label={`Remove ${option.label}`}
                  data-testid={`${dataTestId}-remove-tag-${String(option.value)}`}
                >
                  <X className={cn("text-[var(--text-primary)]", currentTagSize.tagIcon)} />
                </button>
              </span>
            ))}
        </div>
      )}
    </div>
  );
};

export default OutlineDropdown;