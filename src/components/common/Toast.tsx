/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useCallback, useEffect, useMemo, ReactNode } from 'react';
import { CheckCircle, XCircle, AlertTriangle, Info } from 'lucide-react';
import { cn } from '../../utils/cn';
import { ThemeProps } from '../../types/themeProps';
import { useThemeProps } from '../../hooks/useThemeProps';

// Types
export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastData {
  id: string;
  type: ToastType;
  title?: string;
  message: string;
  duration?: number;
  customTitleTextColor?: string;
  customMessageTextColor?: string;
  customIcon?: ReactNode;
  iconStyle?: React.CSSProperties;
  customCloseIconColor?: string;
  closeIconStyle?: React.CSSProperties;
  customBorderColor?: string;
  messageAlignment?: 'left' | 'center' | 'right';
  hideIcon?: boolean;
  hideLeftBorder?: boolean;
}

export interface ToastProps extends ThemeProps {
  readonly dataTestId?: string;
  readonly id: string;
  readonly type: ToastType;
  readonly title?: string;
  readonly message: string;
  readonly duration?: number;
  readonly onClose?: (id: string) => void;
  readonly className?: string;
  readonly style?: React.CSSProperties;
  readonly customTitleTextColor?: string;
  readonly customMessageTextColor?: string;
  readonly customIcon?: ReactNode;
  readonly iconStyle?: React.CSSProperties;
  readonly customCloseIconColor?: string;
  readonly closeIconStyle?: React.CSSProperties;
  readonly customBorderColor?: string;
  readonly messageAlignment?: 'left' | 'center' | 'right';
  readonly hideIcon?: boolean;
  readonly hideLeftBorder?: boolean;
}

export interface ToastContainerProps {
  readonly dataTestId?: string;
  readonly toasts: ToastData[];
  readonly onClose: (id: string) => void;
  readonly position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';
  readonly className?: string;
}

export interface ToastProviderProps {
  readonly dataTestId?: string;
  readonly children: ReactNode;
  readonly position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';
  readonly maxToasts?: number;
  readonly className?: string;
}

export interface ToastTriggerProps {
  readonly dataTestId?: string;
  readonly type: ToastType;
  readonly title?: string;
  readonly message: string;
  readonly duration?: number;
  readonly className?: string;
}

// Context
interface ToastContextType {
  toasts: ToastData[];
  addToast: (toast: Omit<ToastData, 'id'>) => string;
  removeToast: (id: string) => void;
  clearAllToasts: () => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

// Hook
export const useToast = () => {
  const { addToast, removeToast, clearAllToasts } = useToastContext();

  const showToast = useCallback((
    type: ToastType,
    message: string,
    title?: string,
    options?: { duration?: number }
  ) => {
    return addToast({
      type,
      title,
      message,
      duration: options?.duration,
    });
  }, [addToast]);

  const success = useCallback((
    message: string,
    title?: string,
    options?: { duration?: number }
  ) => {
    return showToast('success', message, title, options);
  }, [showToast]);

  const error = useCallback((
    message: string,
    title?: string,
    options?: { duration?: number }
  ) => {
    return showToast('error', message, title, options);
  }, [showToast]);

  const warning = useCallback((
    message: string,
    title?: string,
    options?: { duration?: number }
  ) => {
    return showToast('warning', message, title, options);
  }, [showToast]);

  const info = useCallback((
    message: string,
    title?: string,
    options?: { duration?: number }
  ) => {
    return showToast('info', message, title, options);
  }, [showToast]);

  return {
    success,
    error,
    warning,
    info,
    show: showToast,
    dismiss: removeToast,
    clearAll: clearAllToasts,
  };
};

export const useToastContext = (): ToastContextType => {
  const context = useContext(ToastContext);
  if (context === undefined) {
    throw new Error('useToastContext must be used within a ToastProvider');
  }
  return context;
};

// Individual Toast Component
const Toast: React.FC<ToastProps> = ({
  dataTestId,
  id,
  type,
  title,
  message,
  duration = 5000,
  onClose = () => {},
  className,
  style,
  customTitleTextColor,
  customMessageTextColor,
  customIcon,
  iconStyle,
  customCloseIconColor,
  closeIconStyle,
  customBorderColor,
  messageAlignment,
  hideIcon = false,
  hideLeftBorder = false,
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
  overlayDarkColor
}) => {
  // Generate theme styles from props
  const themeStyle = useThemeProps({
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
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const handleClose = useCallback(() => {
    setIsExiting(true);
    setTimeout(() => {
      onClose(id);
    }, 300); // Match animation duration
  }, [onClose, id]);

  useEffect(() => {
    // Trigger entrance animation
    const timer = setTimeout(() => setIsVisible(true), 10);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        setIsExiting(true);
        setTimeout(() => {
          onClose(id);
        }, 300); // Match animation duration
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose, id]);

  const toastStyles = useMemo(() => {
    const baseStyles = {
      backgroundColor: 'var(--bg-primary, #ffffff)',
      color: 'var(--text-primary, #0a0a0a)',
    };

    const borderLeftStyle = hideLeftBorder ? {} : (() => {
      // If custom border color is provided, use it
      if (customBorderColor) {
        return { borderLeft: `4px solid ${customBorderColor}` };
      }
      // Otherwise use default type-based colors
      switch (type) {
        case 'success':
          return { borderLeft: '4px solid var(--success, #10b981)' };
        case 'error':
          return { borderLeft: '4px solid var(--error, #d4183d)' };
        case 'warning':
          return { borderLeft: '4px solid var(--warning, #f59e0b)' };
        case 'info':
          return { borderLeft: '4px solid var(--info, #3b82f6)' };
        default:
          return {};
      }
    })();

    switch (type) {
      case 'success':
        return {
          ...baseStyles,
          backgroundColor: 'var(--bg-primary, #ffffff)',
          ...borderLeftStyle,
          color: 'var(--text-primary, #0a0a0a)',
        };
      case 'error':
        return {
          ...baseStyles,
          backgroundColor: 'var(--bg-primary, #ffffff)',
          ...borderLeftStyle,
          color: 'var(--text-primary, #0a0a0a)',
        };
      case 'warning':
        return {
          ...baseStyles,
          backgroundColor: 'var(--bg-primary, #ffffff)',
          ...borderLeftStyle,
          color: 'var(--text-primary, #0a0a0a)',
        };
      case 'info':
        return {
          ...baseStyles,
          backgroundColor: 'var(--bg-primary, #ffffff)',
          ...borderLeftStyle,
          color: 'var(--text-primary, #0a0a0a)',
        };
      default:
        return baseStyles;
    }
  }, [type, hideLeftBorder, customBorderColor]);

  const messageColor = useMemo(() => {
    if (customMessageTextColor) {
      return customMessageTextColor;
    }
    switch (type) {
      case 'success':
        return 'var(--success, #10b981)';
      case 'error':
        return 'var(--error-text, #d4183d)';
      case 'warning':
        return 'var(--warning, #f59e0b)';
      case 'info':
        return 'var(--info, #3b82f6)';
      default:
        return 'var(--success, #10b981)';
    }
  }, [type, customMessageTextColor]);

  const closeColor = useMemo(() => {
    if (customCloseIconColor) {
      return customCloseIconColor;
    }
    switch (type) {
      case 'success':
        return 'var(--success, #10b981)';
      case 'error':
        return 'var(--error-text, #d4183d)';
      case 'warning':
        return 'var(--warning, #f59e0b)';
      case 'info':
        return 'var(--info, #3b82f6)';
      default:
        return 'var(--success, #10b981)';
    }
  }, [type, customCloseIconColor]);

  const titleColor = useMemo(() => {
    if (customTitleTextColor) {
      return customTitleTextColor;
    }
    switch (type) {
      case 'success':
        return 'var(--success, #10b981)';
      case 'error':
        return 'var(--error-text, #d4183d)';
      case 'warning':
        return 'var(--warning, #f59e0b)';
      case 'info':
        return 'var(--info, #3b82f6)';
      default:
        return 'var(--success, #10b981)';
    }
  }, [type, customTitleTextColor]);

  const icon = useMemo(() => {
    if (customIcon) {
      return customIcon;
    }

    const getIconColor = () => {
      switch (type) {
        case 'success':
          return 'var(--success, #10b981)';
        case 'error':
          return 'var(--error, #d4183d)';
        case 'warning':
          return 'var(--warning, #f59e0b)';
        case 'info':
          return 'var(--info, #3b82f6)';
        default:
          return 'var(--success, #10b981)';
      }
    };

    const iconProps = {
      size: 20,
      className: "flex-shrink-0",
      style: { color: getIconColor() }
    };

    switch (type) {
      case 'success':
        return <CheckCircle {...iconProps} />;
      case 'error':
        return <XCircle {...iconProps} />;
      case 'warning':
        return <AlertTriangle {...iconProps} />;
      case 'info':
        return <Info {...iconProps} />;
      default:
        return <CheckCircle {...iconProps} />;
    }
  }, [type, customIcon]);

  return (
    <div
      data-testid={dataTestId}
      className={cn(
        'flex items-start p-4 rounded-lg shadow-md w-80 transition-all duration-300 ease-in-out',
        !hideIcon && 'gap-3',
        hideIcon && 'gap-3', // Ensure gap between content and close button when icon is hidden
        isVisible && !isExiting ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full',
        className
      )}
      style={{ ...toastStyles, ...style, ...themeStyle }}
    >
      {/* Icon */}
      {!hideIcon && (
        <div className="flex-shrink-0 mt-0.5" style={iconStyle}>
          {icon}
        </div>
      )}

      {/* Content */}
      <div className={cn('flex-1 min-w-0', hideIcon && '-ml-3')}>
        {title ? (
          <div className="space-y-1">
            <div 
              className="font-semibold text-sm"
              style={{ color: titleColor }}
            >
              {title}
            </div>
            <div 
              className={cn(
                'text-sm break-words',
                messageAlignment === 'center' && 'text-center',
                messageAlignment === 'right' && 'text-right',
                !messageAlignment && 'text-left'
              )}
              style={{ color: messageColor }}
            >
              {message}
            </div>
          </div>
        ) : (
          <div 
            className={cn(
              'text-sm break-words',
              messageAlignment === 'center' && 'text-center',
              messageAlignment === 'right' && 'text-right',
              messageAlignment === 'left' && 'text-left',
              !messageAlignment && 'text-center' // Default to center when no title
            )}
            style={{ color: messageColor }}
          >
            {message}
          </div>
        )}
      </div>

      {/* Close Button */}
      <button
        data-testid={`${dataTestId}-close`}
        onClick={handleClose}
        className="flex-shrink-0 p-1 hover:bg-gray-100 rounded transition-colors duration-200"
        style={{ color: closeColor, cursor: 'pointer', ...closeIconStyle }}
        aria-label="Close notification"
      >
        <span className="text-lg font-bold leading-none">×</span>
      </button>
    </div>
  );
};

// ToastContainer Component
const ToastContainer: React.FC<ToastContainerProps> = ({
  dataTestId,
  toasts,
  onClose,
  position = 'top-right',
  className
}) => {
  const positionClasses = useMemo(() => {
    switch (position) {
      case 'top-right':
        return 'top-4 right-4';
      case 'top-left':
        return 'top-4 left-4';
      case 'bottom-right':
        return 'bottom-4 right-4';
      case 'bottom-left':
        return 'bottom-4 left-4';
      case 'top-center':
        return 'top-4 left-1/2 transform -translate-x-1/2';
      case 'bottom-center':
        return 'bottom-4 left-1/2 transform -translate-x-1/2';
      default:
        return 'top-4 right-4';
    }
  }, [position]);

  if (toasts.length === 0) {
    return null;
  }

  return (
    <div
      data-testid={dataTestId}
        className={cn(
        'fixed z-50 flex flex-col gap-3 pointer-events-none',
        positionClasses,
        className
      )}
    >
      {toasts.map((toast, index) => (
        <div
          key={toast.id}
          className="pointer-events-auto"
          style={{
            zIndex: 50 + index,
          }}
        >
          <Toast
            dataTestId={`${dataTestId}-toast-${toast.id}`}
            id={toast.id}
            type={toast.type}
            title={toast.title}
            message={toast.message}
            duration={toast.duration}
            onClose={onClose}
            customTitleTextColor={toast.customTitleTextColor}
            customMessageTextColor={toast.customMessageTextColor}
            customIcon={toast.customIcon}
            iconStyle={toast.iconStyle}
            customCloseIconColor={toast.customCloseIconColor}
            closeIconStyle={toast.closeIconStyle}
            customBorderColor={toast.customBorderColor}
            messageAlignment={toast.messageAlignment}
            hideIcon={toast.hideIcon}
            hideLeftBorder={toast.hideLeftBorder}
          />
        </div>
      ))}
    </div>
  );
};

// ToastProvider Component
const ToastProvider: React.FC<ToastProviderProps> = ({
  dataTestId,
  children,
  position = 'top-right',
  maxToasts = 5,
  className
}) => {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const addToast = useCallback((toast: Omit<ToastData, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newToast: ToastData = {
      ...toast,
      id,
    };

    setToasts(prevToasts => {
      const updatedToasts = [newToast, ...prevToasts];
      // Keep only the most recent toasts up to maxToasts
      return updatedToasts.slice(0, maxToasts);
    });

    return id;
  }, [maxToasts]);

  const removeToast = useCallback((id: string) => {
    setToasts(prevToasts => prevToasts.filter(toast => toast.id !== id));
  }, []);

  const clearAllToasts = useCallback(() => {
    setToasts([]);
  }, []);

  const contextValue = useMemo<ToastContextType>(() => ({
    toasts,
    addToast,
    removeToast,
    clearAllToasts,
  }), [toasts, addToast, removeToast, clearAllToasts]);

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      <ToastContainer
        dataTestId={dataTestId}
        toasts={toasts}
        onClose={removeToast}
        position={position}
        className={className}
      />
    </ToastContext.Provider>
  );
};

// ToastTrigger Component
const ToastTrigger: React.FC<ToastTriggerProps> = ({
  dataTestId,
  type,
  title,
  message,
  duration,
  className
}) => {
  const toast = useToast();

  const handleClick = () => {
    toast[type](message, title, { duration });
  };

  const getButtonStyles = () => {
    const baseStyles = 'px-4 py-2 rounded font-medium transition-colors duration-200';
    
    switch (type) {
      case 'success':
        return cn(
          baseStyles,
          'text-white',
          'hover:opacity-90',
          'active:opacity-80',
          className
        );
      case 'error':
        return cn(
          baseStyles,
          'text-white',
          'hover:opacity-90',
          'active:opacity-80',
          className
        );
      case 'info':
        return cn(
          baseStyles,
          'text-white',
          'hover:opacity-90',
          'active:opacity-80',
          className
        );
      case 'warning':
        return cn(
          baseStyles,
          'text-black',
          'hover:opacity-90',
          'active:opacity-80',
          className
        );
      default:
        return cn(baseStyles, className);
    }
  };

  const getButtonStyle = () => {
    const baseStyle = {
      padding: 'var(--padding-sm, 0.75rem) var(--padding-md, 1rem)',
      borderRadius: 'var(--radius-md, 0.375rem)',
      fontSize: 'var(--text-sm, 0.875rem)',
      fontWeight: '500',
      fontFamily: 'Inter, sans-serif',
      border: 'none',
      cursor: 'pointer',
      transition: 'all var(--transition-fast, 150ms) ease-in-out',
    };

    switch (type) {
      case 'success':
        return {
          ...baseStyle,
          backgroundColor: 'var(--success, #10b981)',
          color: 'var(--color-white, #ffffff)',
        };
      case 'error':
        return {
          ...baseStyle,
          backgroundColor: 'var(--error, #d4183d)',
          color: 'var(--color-white, #ffffff)',
        };
      case 'info':
        return {
          ...baseStyle,
          backgroundColor: 'var(--info, #3b82f6)',
          color: 'var(--color-white, #ffffff)',
        };
      case 'warning':
        return {
          ...baseStyle,
          backgroundColor: 'var(--warning, #f59e0b)',
          color: 'var(--text-primary, #0a0a0a)',
        };
      default:
        return baseStyle;
    }
  };

  return (
    <button
      data-testid={dataTestId}
      onClick={handleClick}
      className={getButtonStyles()}
      style={getButtonStyle()}
    >
      Show {type} Toast
    </button>
  );
};

// Export all components and hooks
export default Toast;
export { ToastContainer, ToastProvider, ToastTrigger };