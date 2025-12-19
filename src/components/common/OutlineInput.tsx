import React, { forwardRef, InputHTMLAttributes, useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Eye, EyeOff, Calendar as CalendarIcon, Image } from 'lucide-react';
import { cn } from '../../utils/cn';
import { ThemeProps } from '../../types/themeProps';
import { useThemeProps } from '../../hooks/useThemeProps';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { applyMasking, MaskType } from '../../utils/maskingUtils';
export type InputSize = 'sm' | 'md' | 'lg';
export interface OutlineInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>, ThemeProps {
  readonly label?: string;
  readonly dataTestId?: string;
  readonly containerClassName?: string;
  readonly leftIcon?: React.ReactNode;
  readonly rightIcon?: React.ReactNode;
  readonly onRightIconClick?: () => void;
  readonly error?: boolean;
  readonly size?: InputSize;
  readonly helperText?: string;
  readonly helperTextSize?: string;
  readonly helperTextColor?: string;
  readonly calendarAccentColor?: string;
  readonly calendarSize?: 'sm' | 'md' | 'lg';
  readonly isFileUpload?: boolean;
  readonly maxFileSizeKB?: number;
  readonly imageMaxWidth?: number;
  readonly imageMaxHeight?: number;
  readonly mask?: MaskType;
  readonly labelClassName?: string;
  readonly labelStyle?: React.CSSProperties;
  readonly labelAboveBorder?: boolean;
  readonly inputWidth?: string; // Custom width for input (e.g., '80%', '200px', '10rem')
  readonly themeStyle?: React.CSSProperties; // Optional theme style object to merge with generated theme styles
}
// Constants
const CALENDAR_Z_INDEX = 9999;
const CALENDAR_OFFSET = 8;
const MAX_CALENDAR_WIDTH = 320;

const sizeStyles = {
  sm: { input: 'h-8 px-2 py-1 text-sm', label: 'text-xs', leftIcon: 'pl-8', rightIcon: 'pr-8' },
  md: { input: 'h-10 px-3 py-2 text-base', label: 'text-sm', leftIcon: 'pl-10', rightIcon: 'pr-10' },
  lg: { input: 'h-12 px-4 py-3 text-lg', label: 'text-base', leftIcon: 'pl-12', rightIcon: 'pr-12' },
};
const OutlineInput = forwardRef<HTMLInputElement, OutlineInputProps>(
  (
    { 
      className, 
      containerClassName, 
      dataTestId, 
      label, 
      labelClassName,
      labelStyle,
      inputWidth,
      leftIcon, 
      rightIcon, 
      onRightIconClick, 
      type, 
      error = false, 
      size = 'md', 
      helperText, 
      helperTextSize, 
      helperTextColor, 
      calendarAccentColor, 
      calendarSize = 'md',
      isFileUpload = false,
      maxFileSizeKB = 20,
      imageMaxWidth = 50,
      imageMaxHeight = 50,
      mask = 'none',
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
      onChange,
      style: userStyle,
      ...props 
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const [isCalendarOpen, setIsCalendarOpen] = useState(false);
    
    // Memoize type checks to prevent recalculation on every render
    const isPassword = useMemo(() => type === 'password', [type]);
    const isDate = useMemo(() => type === 'date', [type]);
    const containerRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const fileUploadDivRef = useRef<HTMLDivElement>(null);
    const [fileName, setFileName] = useState('');
    const [internalError, setInternalError] = useState(false);
    const [internalHelperText, setInternalHelperText] = useState<string | undefined>(undefined);
    const [isInDataGrid, setIsInDataGrid] = useState(false);
    const [portalPosition, setPortalPosition] = useState({ top: 0, left: 0 });
    const [calendarWidth, setCalendarWidth] = useState<number | undefined>();
    const isControlled = props.value !== undefined;
    const lastPropsValue = useRef<string>('');
    
    // Initialize masked value from props.value if provided
    // Note: We intentionally exclude props.value from deps - this is only for initial state setup
    // Subsequent value changes for controlled components are handled by the useEffect below
    const initialMaskedValue = useMemo(() => {
      if (mask !== 'none' && props.value) {
        return applyMasking(String(props.value), mask).formattedValue;
      }
      return '';
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [mask]);
    
    const [maskedValue, setMaskedValue] = useState<string>(initialMaskedValue);
    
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
    
    // Merge theme styles - memoize to prevent unnecessary re-renders
    const finalThemeStyle = useMemo(() => {
      return { ...generatedThemeStyle, ...themeStyle };
    }, [generatedThemeStyle, themeStyle]);
    
    // Handle borderColor prop if provided, otherwise let Tailwind classes with CSS variables handle it
    // Merge styles like Button component: userStyle, then finalThemeStyle
    // Memoize to prevent style object recreation on every render (which can cause focus loss)
    const mergedStyle: React.CSSProperties = useMemo(() => {
      const borderStyle = borderColor ? { borderColor } : {};
      return { ...borderStyle, ...(userStyle || {}) };
    }, [borderColor, userStyle]);
    
    // Memoize the final combined style to prevent input re-renders that cause focus loss
    const inputStyle = useMemo(() => {
      const customDimensions: React.CSSProperties = {};
      if (inputWidth) {
        customDimensions.width = inputWidth;
      }
      return { ...mergedStyle, ...finalThemeStyle, ...customDimensions };
    }, [mergedStyle, finalThemeStyle, inputWidth]);
    
    // Mask formatting function
    const getMaskedValue = useCallback((value: string, maskType: MaskType) => {
      const result = applyMasking(value, maskType);
      return result.formattedValue;
    }, []);

    // Get current input value - format values appropriately
    // Memoize to prevent unnecessary recalculations
    const currentValue = useMemo(() => {
      if (mask !== 'none') {
        // For masked inputs, always use maskedValue (formatted value)
        // This works for both controlled and uncontrolled because useEffect syncs them
        return maskedValue;
      }
      // For regular inputs, use props.value
      return props.value;
    }, [mask, maskedValue, props.value]);

    // Sync controlled values with masked inputs
    useEffect(() => {
      if (!isControlled) return;
      
      const valueStr = (props.value as string) || '';
      if (valueStr === lastPropsValue.current) return;
      lastPropsValue.current = valueStr;
      
      if (mask !== 'none') {
        const formatted = getMaskedValue(valueStr, mask);
        setMaskedValue(formatted);
      }
    }, [props.value, isControlled, mask, getMaskedValue]);

    // Optimize isInDataGrid detection - only run once on mount
    useEffect(() => {
      if (!containerRef.current) {
        setIsInDataGrid(false);
        return;
      }

      try {
        let element: HTMLElement | null = containerRef.current;
        while (element && element !== document.body) {
          if (element.classList.contains('ag-theme-alpine')) {
            setIsInDataGrid(true);
            return;
          }
          element = element.parentElement;
        }
        setIsInDataGrid(false);
      } catch (error) {
        if (import.meta.env.DEV) {
          console.error('Error detecting DataGrid context:', error);
        }
        setIsInDataGrid(false);
      }
    }, []); // Only run once on mount - intentionally empty deps
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
          setIsCalendarOpen(false);
        }
      };
      if (isCalendarOpen) {
        document.addEventListener('mousedown', handleClickOutside);
      }
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, [isCalendarOpen]);

    // Memoize file upload handler
    const handleFileUploadClick = useCallback(() => {
      if (props.disabled) return;
      fileInputRef.current?.click();
    }, [props.disabled]);

    // Memoize image dimension getter to prevent recreation
    const getImageDimensions = useCallback((file: File): Promise<{ width: number; height: number }> => {
      return new Promise((resolve, reject) => {
        const img = new window.Image();
        let url: string | null = null;
        
        try {
          url = URL.createObjectURL(file);
          img.src = url;
          
          img.onload = () => {
            try {
              resolve({ width: img.width, height: img.height });
            } finally {
              if (url) URL.revokeObjectURL(url);
            }
          };
          
          img.onerror = (err) => {
            try {
              reject(err);
            } finally {
              if (url) URL.revokeObjectURL(url);
            }
          };
        } catch (error) {
          if (url) URL.revokeObjectURL(url);
          reject(error);
        }
      });
    }, []);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];

      setInternalError(false);
      setInternalHelperText(undefined);
      setFileName('');
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }

      if (!file) {
        const event = {
          target: { value: '', name: props.name, files: null },
        } as unknown as React.ChangeEvent<HTMLInputElement>;
        onChange?.(event);
        return;
      }

      const fileSizeKB = file.size / 1024;
      if (fileSizeKB > maxFileSizeKB) {
        setInternalError(true);
        setInternalHelperText(
          `Upload a file size less than ${maxFileSizeKB}KB and your current size ${fileSizeKB.toFixed(2)}KB`
        );
        return;
      }

      if (file.type.startsWith('image/')) {
        try {
          const { width, height } = await getImageDimensions(file);
          if (width > imageMaxWidth || height > imageMaxHeight) {
            setInternalError(true);
            setInternalHelperText(
              `Image must be ${imageMaxWidth}x${imageMaxHeight}px or smaller. Yours is ${width}x${height}px.`
            );
            return;
          }
        } catch {
          setInternalError(true);
          setInternalHelperText('Could not read image dimensions.');
          return;
        }
      }

      setFileName(file.name);
      const event = {
        target: {
          value: file.name,
          name: props.name,
          files: e.target.files,
        },
      } as unknown as React.ChangeEvent<HTMLInputElement>;
      onChange?.(event);
      fileUploadDivRef.current?.blur();
    };

    // Memoize date parser to prevent recreation
    const parseDateFromStringLocal = useCallback((dateString: string): Date | null => {
      if (!dateString) return null;
      const parts = dateString.split('/');
      if (parts.length !== 3) return null;
      const month = Number(parts[0]) - 1;
      const day = Number(parts[1]);
      const year = Number(parts[2]);
      if (isNaN(month) || isNaN(day) || isNaN(year) || year < 1000 || year > 3000) return null;
      const parsed = new Date(year, month, day);
      if (isNaN(parsed.getTime()) || parsed.getFullYear() !== year || parsed.getMonth() !== month || parsed.getDate() !== day) {
        return null;
      }
      return parsed;
    }, []);
    // Memoize calendar select handler
    const handleCalendarSelect = useCallback((value: Date | Date[] | null) => {
      const selected = Array.isArray(value) ? value[0] : value;
      let formattedDate = '';
      if (selected instanceof Date) {
        const month = String(selected.getMonth() + 1).padStart(2, '0');
        const day = String(selected.getDate()).padStart(2, '0');
        const year = selected.getFullYear();
        formattedDate = `${month}/${day}/${year}`;
      }
      const event = { target: { value: formattedDate, name: props.name } } as React.ChangeEvent<HTMLInputElement>;
      onChange?.(event);
      setIsCalendarOpen(false);
    }, [onChange, props.name]);
    // Memoize date formatter
    const formatDateInput = useCallback((value: string): string => {
      const cleanValue = value.replace(/\D/g, '');
      if (cleanValue.length <= 2) return cleanValue;
      if (cleanValue.length <= 4) return `${cleanValue.slice(0, 2)}/${cleanValue.slice(2)}`;
      return `${cleanValue.slice(0, 2)}/${cleanValue.slice(2, 4)}/${cleanValue.slice(4, 8)}`;
    }, []);
    // Memoize handlers to prevent unnecessary re-renders that could cause focus issues
    const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      const originalEvent = e;

      // Handle date formatting for date type (manual typing fallback)
      if (isDate) {
        const formattedValue = formatDateInput(value);
        const newEvent = { ...originalEvent, target: { ...originalEvent.target, value: formattedValue } };
        onChange?.(newEvent);
        return;
      }

      // Handle mask formatting for masked inputs
      if (mask !== 'none') {
        const result = applyMasking(value, mask);
        const formattedValue = result.formattedValue;
        setMaskedValue(formattedValue);

        // Create a custom event with both values - preserve original event structure
        const customEvent = {
          ...originalEvent,
          target: {
            ...originalEvent.target,
            value: formattedValue
          },
          currentTarget: {
            ...originalEvent.currentTarget,
            value: formattedValue
          }
        };

        // Add custom properties directly to the event object
        const eventWithCustomProps = customEvent as typeof customEvent & {
          value: string;
          maskedValue: string;
        };
        eventWithCustomProps.value = result.unmaskedValue;
        eventWithCustomProps.maskedValue = formattedValue;

        // Call the original onChange if provided
        if (onChange) {
          onChange(eventWithCustomProps);
        }
        return;
      }

      // Regular input handling
      onChange?.(e);
    }, [isDate, mask, onChange, formatDateInput]);
    // Memoize right icon click handler
    const handleRightIconClick = useCallback(() => {
      if (isPassword) {
        setShowPassword(prev => !prev);
      }
      onRightIconClick?.();
    }, [isPassword, onRightIconClick]);
    
    // Memoize calendar icon click handler with optimized positioning
    const handleCalendarIconClick = useCallback(() => {
      if (!isDate) return;
      
      if (containerRef.current) {
        try {
          const rect = containerRef.current.getBoundingClientRect();
          setCalendarWidth(Math.min(rect.width, MAX_CALENDAR_WIDTH));
          if (isInDataGrid) {
            setPortalPosition({ 
              top: rect.bottom + window.scrollY + CALENDAR_OFFSET, 
              left: rect.left + window.scrollX 
            });
          }
        } catch (error) {
          if (import.meta.env.DEV) {
            console.error('Error calculating calendar position:', error);
          }
        }
      }
      setIsCalendarOpen(prev => !prev);
    }, [isDate, isInDataGrid]);
    // Memoize size styles lookup
    const currentSize = useMemo(() => sizeStyles[size], [size]);
    
    // Memoize left icon to prevent recreation
    const finalLeftIcon = useMemo(() => {
      return isDate ? <CalendarIcon className="text-[var(--text-secondary)]" size={20} /> : leftIcon;
    }, [isDate, leftIcon]);
    
    // Memoize calendar style calculation
    const calendarStyle = useMemo((): React.CSSProperties => {
      const style: Record<string, string> = {
        '--react-calendar-tile-active-hover-background': 'var(--react-calendar-tile-active-background)',
      };
      if (calendarAccentColor) {
        style['--react-calendar-tile-active-background'] = calendarAccentColor;
        style['--react-calendar-navigation-arrow-color'] = calendarAccentColor;
        style['--react-calendar-navigation-label-color'] = calendarAccentColor;
      }
      return style;
    }, [calendarAccentColor]);
    // Memoize calendar popup JSX to prevent recreation on every render
    const calendarPopup = useMemo(() => {
      const currentDateValue = parseDateFromStringLocal(String(props.value || ""));
      
      return (
        <div className="app-calendar-wrapper bg-white border rounded-lg shadow-lg">
          <div
            className={cn('app-calendar', `app-calendar-size-${calendarSize}`)}
            style={calendarStyle}
          >
            <Calendar
              onChange={(v) => handleCalendarSelect(v as Date | Date[] | null)}
              value={currentDateValue}
              locale="en-US"
              next2Label="»"
              prev2Label="«"
            />
          </div>
          <div className="flex items-center justify-between px-4 py-2 calendar-actions border-t">
            <button 
              type="button" 
              onClick={() => handleCalendarSelect(null)} 
              className="calendar-action-btn text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]" 
              aria-label="Clear date" 
              data-testid={`${dataTestId}-calendar-clear`}
            >
              Clear
            </button>
            <button 
              type="button" 
              onClick={() => handleCalendarSelect(new Date())} 
              className="calendar-action-btn text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]" 
              aria-label="Select today" 
              data-testid={`${dataTestId}-calendar-today`}
            >
              Today
            </button>
          </div>
        </div>
      );
    }, [calendarSize, calendarStyle, handleCalendarSelect, parseDateFromStringLocal, props.value, dataTestId]);
    return (
      <div className={cn('relative w-full', containerClassName)} ref={containerRef}>
        {isFileUpload ? (
          <div className={cn('relative w-full pt-2')} data-testid={dataTestId}>
            <div
              ref={fileUploadDivRef}
              tabIndex={props.disabled ? -1 : 0}
              className={cn(
                'group peer w-full bg-transparent rounded-md flex items-center justify-center',
                'border focus:outline-none',
                error || internalError
                  ? 'border-[var(--error)] focus:shadow-[0_0_0_3px_var(--shadow-error)]'
                  : 'border-gray-300 hover:border-[var(--border-focus)] focus:border-[var(--border-focus)] focus:shadow-[0_0_0_3px_var(--shadow-focus)]',
                currentSize.input,
                props.disabled
                  ? 'text-[var(--text-disabled)] cursor-not-allowed opacity-50'
                  : 'cursor-pointer',
                'placeholder:text-[var(--text-placeholder)]',
                className
              )}
              onClick={handleFileUploadClick}
              style={{ ...mergedStyle, ...finalThemeStyle, ...inputStyle }}
            >
              {fileName ? (
                <span className="text-[var(--text-primary)] group-hover:text-[var(--primary-hover)]">{fileName}</span>
              ) : (
                <div className="flex items-center text-[var(--text-placeholder)] group-hover:text-[var(--primary-hover)]">
                  <Image className="mr-2" size={15} />
                  <span>{props.placeholder || 'Upload a file'}</span>
                </div>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              onChange={handleFileChange}
              disabled={props.disabled}
              name={props.name}
              accept={props.accept}
            />
            {label && (
              <label
                className={cn(
                  labelAboveBorder 
                    ? 'absolute -top-4 left-0' 
                    : 'absolute -top-0.5 px-1 bg-white left-2',
                  currentSize.label,
                  props.disabled ? 'text-[var(--text-disabled)]' : 'text-[var(--text-primary)]',
                  labelClassName
                )}
                style={labelStyle}
              >
                {label}
                {props.required && <span className="text-[var(--error)] ml-1">*</span>}
              </label>
            )}
          </div>
        ) : (
          <div className={cn('relative w-full pt-2')} data-testid={dataTestId}>
            {finalLeftIcon && (
              <div
                className="absolute top-2 bottom-0 left-0 flex items-center pl-3"
                onClick={handleCalendarIconClick}
                style={{ cursor: isDate ? 'pointer' : 'default' }}
              >
                {finalLeftIcon}
              </div>
            )}
            <input
              ref={ref}
              type={isPassword && showPassword ? 'text' : isDate ? 'text' : type}
              className={cn(
                'peer w-full bg-transparent rounded-md',
                'border',
                'focus:outline-none',
                'disabled:cursor-not-allowed disabled:opacity-50',
                props.disabled ? 'text-[var(--text-disabled)]' : 'text-[var(--text-primary)]',
                error
                  ? 'border-[var(--error)] focus:shadow-[0_0_0_3px_var(--shadow-error)]'
                  : 'border-gray-300 hover:border-[var(--border-focus)] focus:border-[var(--border-focus)] focus:shadow-[0_0_0_3px_var(--shadow-focus)]',
                'placeholder:text-[var(--text-placeholder)]',
                currentSize.input,
                finalLeftIcon ? currentSize.leftIcon : '',
                rightIcon || isPassword ? currentSize.rightIcon : '',
                className
              )}
              onChange={handleInputChange}
              maxLength={isDate ? 10 : mask !== 'none' ? applyMasking('', mask).maxLength : undefined}
              value={currentValue}
              style={{ ...mergedStyle, ...finalThemeStyle, ...inputStyle }}
              {...(mask !== 'none' ? (() => {
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                const { value, ...restProps } = props;
                return restProps;
              })() : props)}
            />
            {rightIcon && !isPassword && (
              <div
                className="absolute top-2 bottom-0 right-0 flex items-center pr-3 cursor-pointer"
                onClick={onRightIconClick}
              >
                {rightIcon}
              </div>
            )}
            {isPassword && (
              <div
                className="absolute top-2 bottom-0 right-0 flex items-center pr-3 cursor-pointer"
                onClick={handleRightIconClick}
              >
                {showPassword ? (
                  <Eye className="text-[var(--text-secondary)]" size={20} />
                ) : (
                  <EyeOff className="text-[var(--text-secondary)]" size={20} />
                )}
              </div>
            )}
            {label && (
              <label
                className={cn(
                  labelAboveBorder 
                    ? 'absolute -top-4 left-0' 
                    : 'absolute -top-0.5 px-1 bg-white',
                  currentSize.label,
                  labelAboveBorder ? '' : (finalLeftIcon ? 'left-9' : 'left-2'),
                  props.disabled ? 'text-[var(--text-disabled)]' : 'text-[var(--text-primary)]',
                  labelClassName
                )}
                style={labelStyle}
              >
                {label}
                {props.required && <span className="text-[var(--error)] ml-1">*</span>}
              </label>
            )}
          </div>
        )}
        {isDate && isCalendarOpen && (
          isInDataGrid
            ? createPortal(
                <div
                  className="fixed"
                  style={{
                    zIndex: CALENDAR_Z_INDEX,
                    top: `${portalPosition.top}px`,
                    left: `${portalPosition.left}px`,
                    width: calendarWidth,
                  }}
                  data-testid={`${dataTestId}-calendar-popup`}
                >
                  {calendarPopup}
                </div>,
                document.body
              )
            : (
              <div
                className="absolute left-0 top-full mt-2 z-10"
                style={{ width: calendarWidth }}
                data-testid={`${dataTestId}-calendar-popup`}
              >
                {calendarPopup}
              </div>
            )
        )}
        {(helperText || internalHelperText) && (
          <p
            className={cn(
              'mt-1',
              helperTextSize || 'text-xs',
              error || internalError ? 'text-[var(--error)]' : ''
            )}
            style={{ color: error || internalError ? '' : helperTextColor }}
          >
            {internalHelperText || helperText}
          </p>
        )}
      </div>
    );
  }
);
OutlineInput.displayName = 'OutlineInput';
export default OutlineInput;





