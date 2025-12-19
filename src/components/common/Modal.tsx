import React, { useEffect, useRef, useCallback, createContext, useContext } from 'react';
import { X, AlertTriangle, CheckCircle } from 'lucide-react';
import { cn } from '../../utils/cn';
import { ThemeProps } from '../../types/themeProps';
import Button from './Button';
import OutlineInput from './OutlineInput';
import { useFocusManagement } from '../../utils/focusUtils';
import { useThemeProps } from '../../hooks/useThemeProps';

// Context for sharing showBorder prop with child components
const ModalContext = createContext<{ showBorder: boolean }>({ showBorder: true });

// Base Modal Props
interface ModalProps extends ThemeProps {
  isOpen: boolean;
  onClose: () => void;
  dataTestId: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
  position?: 'center' | 'left' | 'right';
  closeOnBackdropClick?: boolean;
  autoFocus?: boolean;
  children?: React.ReactNode;
  style?: React.CSSProperties;
  themeStyle?: React.CSSProperties;
  height?: string;
  width?: string;
  
  // Simple props for common cases
  title?: string;
  message?: string;
  type?: 'alert' | 'confirmation' | 'form' | 'custom';
  
  // Alert props
  alertType?: 'success' | 'error' | 'warning' | 'info';
  alertIcon?: React.ReactNode;
  
  // Confirmation props
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  confirmIcon?: React.ReactNode;
  
  // Form props
  formFields?: Array<{
    name: string;
    label: string;
    type: 'text' | 'textarea';
    placeholder: string;
    required?: boolean;
  }>;
  submitText?: string;
  onSubmit?: (data: Record<string, unknown>) => Promise<void>;
  isLoading?: boolean;
  
  // Border control
  showBorder?: boolean;
}

// Main Modal Component
const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  dataTestId,
  size = 'md',
  position = 'center',
  closeOnBackdropClick = false,
  autoFocus = false,
  children,
  style,
  title,
  message,
  type = 'custom',
  alertType = 'info',
  alertIcon,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  confirmIcon,
  formFields = [],
  submitText = 'Submit',
  onSubmit,
  isLoading = false,
  height,
  width,
  showBorder = true,
  // Theme props
  themeStyle,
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
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const { saveFocus, restoreFocus, trapFocus } = useFocusManagement();
  const cleanupFocusTrap = useRef<(() => void) | null>(null);
  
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

  // Focus trap implementation
  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (!isOpen || !dialogRef.current) return;
    
    if (event.key === 'Escape') {
      onClose();
      return;
    }
  }, [isOpen, onClose]);

  // Handle click outside
  const handleBackdropClick = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
    if (!closeOnBackdropClick) return;
    
    // Check if click is on the backdrop or container, but not on the modal content
    const target = event.target as HTMLElement;
    const isClickOnModal = dialogRef.current && dialogRef.current.contains(target);
    
    // Close if click is not on the modal content
    if (!isClickOnModal) {
      onClose();
    }
  }, [closeOnBackdropClick, onClose]);

  // Focus management - optimized to prevent stealing focus from inputs
  useEffect(() => {
    if (isOpen) {
      saveFocus();
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
      
      // Use requestAnimationFrame to ensure focus is set after DOM updates
      requestAnimationFrame(() => {
        if (dialogRef.current) {
          // Set up focus trap
          cleanupFocusTrap.current = trapFocus(dialogRef.current);
          
          // Only focus the dialog if autoFocus is enabled and no input is already focused
          if (autoFocus) {
            const activeElement = document.activeElement;
            const isInputFocused = activeElement && (
              activeElement.tagName === 'INPUT' ||
              activeElement.tagName === 'TEXTAREA' ||
              activeElement.getAttribute('contenteditable') === 'true'
            );

            if (!isInputFocused) {
              dialogRef.current.focus();
            }
          }
        }
      });
    } else {
      // Restore focus when closing - restoreFocus handles async behavior internally
      // This prevents focus issues with inputs after modal closes
      restoreFocus(false);
      if (cleanupFocusTrap.current) {
        cleanupFocusTrap.current();
        cleanupFocusTrap.current = null;
      }
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    }

    return () => {
      // Cleanup on unmount
      if (cleanupFocusTrap.current) {
        cleanupFocusTrap.current();
      }
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, autoFocus, handleKeyDown, saveFocus, restoreFocus, trapFocus]);

  // Validate height and width props
  useEffect(() => {
    if (height !== undefined && height !== null) {
      const trimmedHeight = typeof height === 'string' ? height.trim() : String(height);
      if (!trimmedHeight) {
        console.warn('Modal: height prop should not be empty. Please provide a valid CSS dimension value (e.g., "50%", "60vh", "500px").');
      }
    }
    if (width !== undefined && width !== null) {
      const trimmedWidth = typeof width === 'string' ? width.trim() : String(width);
      if (!trimmedWidth) {
        console.warn('Modal: width prop should not be empty. Please provide a valid CSS dimension value (e.g., "80%", "90vw", "800px").');
      }
    }
  }, [height, width]);

  // Render content based on type
  const renderContent = () => {
    // If children are provided, use composition pattern
    if (children) {
      return children;
    }

    // Otherwise, use props pattern based on type
    switch (type) {
      case 'alert':
        return (
          <>
            <ModalHeader onClose={onClose} showBorder={showBorder}>
              <ModalTitle id={`${dataTestId}-title`}>{title}</ModalTitle>
            </ModalHeader>
            <ModalBody>
              <div className="flex items-center gap-[var(--spacing-sm)]">
                {alertIcon || getAlertIcon(alertType)}
                <p id={`${dataTestId}-description`} className="text-[var(--text-sm)] text-[var(--text-primary)]">
                  {message}
                </p>
              </div>
            </ModalBody>
            <ModalFooter showBorder={showBorder}>
              <Button dataTestId="alert-ok-button" onClick={onClose}>OK</Button>
            </ModalFooter>
          </>
        );

      case 'confirmation':
        return (
          <>
            <ModalHeader onClose={onClose} showBorder={showBorder}>
              <ModalTitle id={`${dataTestId}-title`}>{title}</ModalTitle>
            </ModalHeader>
            <ModalBody>
              <div className="flex items-center gap-[var(--spacing-sm)]">
                {confirmIcon || <AlertTriangle className="w-[var(--icon-size-lg)] h-[var(--icon-size-lg)] text-[var(--error)]" />}
                <p id={`${dataTestId}-description`} className="text-[var(--text-sm)] text-[var(--text-primary)]">
                  {message}
                </p>
              </div>
            </ModalBody>
            <ModalFooter showBorder={showBorder}>
              <Button dataTestId="confirmation-cancel-button" variant="outline" onClick={onClose}>{cancelText}</Button>
              <Button dataTestId="confirmation-confirm-button" variant="contained" onClick={onConfirm || onClose}>
                {confirmText}
              </Button>
            </ModalFooter>
          </>
        );

      case 'form':
        return (
          <>
            <ModalHeader onClose={onClose} showBorder={showBorder}>
              <ModalTitle id={`${dataTestId}-title`}>{title}</ModalTitle>
            </ModalHeader>
            <ModalBody>
              <FormContent 
                fields={formFields}
                onSubmit={onSubmit}
                onClose={onClose}
                submitText={submitText}
                isLoading={isLoading}
              />
            </ModalBody>
          </>
        );

      case 'custom':
      default:
        return children;
    }
  };

  // Helper function to get alert icons
  const getAlertIcon = (alertType: string) => {
    switch (alertType) {
      case 'success':
        return <CheckCircle className="w-[var(--icon-size-lg)] h-[var(--icon-size-lg)] text-[var(--success)]" />;
      case 'error':
        return <AlertTriangle className="w-[var(--icon-size-lg)] h-[var(--icon-size-lg)] text-[var(--error)]" />;
      case 'warning':
        return <AlertTriangle className="w-[var(--icon-size-lg)] h-[var(--icon-size-lg)] text-[var(--warning)]" />;
      case 'info':
      default:
        return <AlertTriangle className="w-[var(--icon-size-lg)] h-[var(--icon-size-lg)] text-[var(--info)]" />;
    }
  };

  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-xs w-full min-w-0', // 320px - very small
    md: 'max-w-lg w-full min-w-0', // 512px - medium
    lg: 'max-w-2xl w-full min-w-0', // 672px - large
    xl: 'max-w-4xl w-full min-w-0', // 896px - extra large
    '2xl': 'max-w-6xl w-full min-w-0', // 1152px - 2xl
    '3xl': 'w-full h-full min-w-0 min-h-0' // Full page - 3xl
  };

  const isFullPage = size === '3xl';
  const isRightPosition = position === 'right';
  const isLeftPosition = position === 'left';
  const isSidePanel = isRightPosition || isLeftPosition;

  // Helper function to calculate modal styles
  const getModalStyles = (): React.CSSProperties => {
    const styles: React.CSSProperties = {};

    if (height) {
      styles.height = height;
    } else {
      if (isSidePanel) {
        styles.maxHeight = '100vh';
        styles.minHeight = '100vh';
      } else if (isFullPage) {
        styles.maxHeight = '100vh';
        styles.minHeight = '100vh';
      } else {
        styles.maxHeight = '90vh';
        styles.minHeight = size === 'sm' ? '155px' : '400px';
      }
    }

    if (width) {
      styles.width = width;
    } else {
      if (isSidePanel) {
        // Side panel width based on size
        const sidePanelWidths: Record<string, string> = {
          sm: '30%',
          md: '40%',
          lg: '50%',
          xl: '60%',
          '2xl': '70%',
          '3xl': '80%'
        };
        styles.maxWidth = sidePanelWidths[size];
        styles.minWidth = size === 'sm' ? '300px' : size === 'md' ? '400px' : size === 'lg' ? '500px' : size === 'xl' ? '600px' : size === '2xl' ? '700px' : '800px';
      } else if (isFullPage) {
        styles.maxWidth = '100vw';
        styles.minWidth = '100vw';
      } else {
        // Center modal width based on size
        const centerWidths: Record<string, string> = {
          sm: '30%',
          md: '40%',
          lg: '55%',
          xl: '70%',
          '2xl': '95%',
          '3xl': '95%'
        };
        styles.maxWidth = centerWidths[size];
        styles.minWidth = size === 'sm' ? '155px' : size === 'md' ? '200px' : size === 'lg' ? '300px' : size === 'xl' ? '400px' : size === '2xl' ? '500px' : '500px';
      }
    }

    // Set explicit width/height for side panels and full page when not provided
    if (!width) {
      if (isFullPage) {
        styles.width = '100vw';
      }
    }

    if (!height) {
      if (isSidePanel || isFullPage) {
        styles.height = '100vh';
      }
    }

    return styles;
  };

  return (
    <ModalContext.Provider value={{ showBorder }}>
      <div
        data-testid={dataTestId}
        className={cn(
          "fixed inset-0 z-[var(--z-modal)]",
          isRightPosition ? "flex justify-end" : isLeftPosition ? "flex justify-start" : isFullPage ? "flex" : "flex items-center justify-center p-[var(--padding-md)]"
        )}
        onClick={closeOnBackdropClick ? handleBackdropClick : undefined}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? `${dataTestId}-title` : undefined}
        aria-describedby={message ? `${dataTestId}-description` : undefined}
        style={{ ...finalThemeStyle, ...(style || {}) }}
      >
        {/* Backdrop */}
        <div 
          ref={backdropRef}
          className="absolute inset-0 bg-[var(--overlay-dark)] transition-opacity duration-[var(--transition-fast)]"
          aria-hidden="true"
        />
        
        {/* Modal */}
        <div
          ref={dialogRef}
          className={cn(
            "relative w-full bg-[var(--bg-primary)] shadow-[var(--shadow-md)] transform transition-all duration-[var(--transition-slow)] ease-out",
            isRightPosition ? "animate-in slide-in-from-right fade-in-0" : isLeftPosition ? "animate-in slide-in-from-left fade-in-0" : "animate-in slide-in-from-top-2 fade-in-0 scale-100",
            "flex flex-col overflow-y-auto overflow-x-auto",
            "scrollbar-thin scrollbar-thumb-[var(--border-light)] scrollbar-track-transparent",
            "hover:scrollbar-thumb-[var(--text-secondary)]",
            "focus-within:scrollbar-thumb-[var(--primary)]",
            !isFullPage && !isSidePanel && "rounded-[var(--radius-xl)] max-h-[90vh] min-h-0",
            isFullPage && "h-full",
            isSidePanel && "h-full",
            sizeClasses[size]
          )}
          tabIndex={-1}
          style={getModalStyles()}
        >
          {renderContent()}
        </div>
      </div>
    </ModalContext.Provider>
  );
};

// Modal Header Component
const ModalHeader: React.FC<{
  children: React.ReactNode;
  onClose?: () => void;
  showCloseButton?: boolean;
  showBorder?: boolean;
}> = ({ children, onClose, showCloseButton = true, showBorder: showBorderProp }) => {
  const context = useContext(ModalContext);
  const showBorder = showBorderProp !== undefined ? showBorderProp : context.showBorder;
  
  return (
    <div className={cn(
      "flex items-center justify-between flex-shrink-0",
      "px-[var(--padding-lg)] pt-[var(--padding-lg)]",
      showBorder ? "pb-[var(--padding-lg)] border-b border-[var(--border-light)]" : "pb-0"
    )}>
      <div className="flex-1">
        {children}
      </div>
      {showCloseButton && onClose && (
        <button
          data-testid="modal-close-button"
          onClick={onClose}
          className="p-1 rounded-md text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors duration-[var(--transition-fast)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-opacity-50 cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-[var(--icon-size-md)] h-[var(--icon-size-md)]" />
        </button>
      )}
    </div>
  );
};

// Modal Body Component
const ModalBody: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => (
  <div className={cn(
    "p-[var(--padding-lg)] flex-1",
    className
  )}>
    {children}
  </div>
);

// Enhanced Modal Body for Data Tables
const ModalDataBody: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => (
  <div className={cn(
    "flex-1",
    className
  )}>
    <div className="p-[var(--padding-lg)]">
      {children}
    </div>
  </div>
);

// Modal Footer Component
const ModalFooter: React.FC<{
  children: React.ReactNode;
  className?: string;
  showBorder?: boolean;
}> = ({ children, className, showBorder: showBorderProp }) => {
  const context = useContext(ModalContext);
  const showBorder = showBorderProp !== undefined ? showBorderProp : context.showBorder;
  
  return (
    <div className={cn(
      "flex justify-end gap-[var(--spacing-sm)] flex-shrink-0",
      "px-[var(--padding-lg)] pb-[var(--padding-lg)]",
      showBorder ? "pt-[var(--padding-lg)] border-t border-[var(--border-light)]" : "pt-0",
      className
    )}>
      {children}
    </div>
  );
};

// Modal Title Component
const ModalTitle: React.FC<{
  children: React.ReactNode;
  className?: string;
  id?: string;
}> = ({ children, className, id }) => (
  <h2 id={id} className={cn("text-[var(--text-lg)] font-semibold text-[var(--text-primary)]", className)}>
    {children}
  </h2>
);

// Modal Description Component
const ModalDescription: React.FC<{
  children: React.ReactNode;
  className?: string;
  id?: string;
}> = ({ children, className, id }) => (
  <p id={id} className={cn("text-[var(--text-sm)] text-[var(--text-secondary)] mt-1", className)}>
    {children}
  </p>
);

// Form Content Component for props-based forms
const FormContent: React.FC<{
  fields: Array<{
    name: string;
    label: string;
    type: 'text' | 'textarea';
    placeholder: string;
    required?: boolean;
  }>;
  onSubmit?: (data: Record<string, unknown>) => Promise<void>;
  onClose: () => void;
  submitText: string;
  isLoading: boolean;
}> = ({ fields, onSubmit, onClose, submitText, isLoading }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSubmit) {
      const formData = new FormData(e.currentTarget as HTMLFormElement);
      const data = Object.fromEntries(formData.entries());
      onSubmit(data);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-[var(--spacing-md)]">
      {fields.map((field) => (
        <div key={field.name} className="space-y-[var(--spacing-sm)]">
          <label className="block text-[var(--text-sm)] font-medium text-[var(--text-primary)]">
            {field.label} {field.required && <span className="text-[var(--error)]">*</span>}
          </label>
          {field.type === 'textarea' ? (
            <textarea
              name={field.name}
              placeholder={field.placeholder}
              className={cn(
                "w-full px-[var(--padding-sm)] py-[var(--padding-vertical-sm)] rounded-[var(--radius-xl)] outline-none",
                "bg-[var(--input-bg)] border-2 border-transparent",
                "focus:border-[var(--border-focus)] focus:shadow-md focus:shadow-[var(--shadow-focus)] focus:ring-0",
                "placeholder:text-[var(--text-placeholder)] text-[var(--text-primary)]",
                "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-[var(--opacity-disabled)]"
              )}
              rows={3}
              required={field.required}
            />
          ) : (
            <OutlineInput
              dataTestId={`${field.name}-input`}
              name={field.name}
              placeholder={field.placeholder}
              required={field.required}
            />
          )}
        </div>
      ))}

      <div className="flex justify-end gap-[var(--spacing-sm)] pt-[var(--padding-md)]">
        <Button
          dataTestId="form-cancel-button"
          variant="outline"
          onClick={onClose}
          disabled={isLoading}
        >
          Cancel
        </Button>
        <Button
          dataTestId="form-submit-button"
          variant="contained"
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? 'Processing...' : submitText}
        </Button>
      </div>
    </form>
  );
};

// Create a compound component type
interface ModalComponent extends React.FC<ModalProps> {
  Header: typeof ModalHeader;
  Body: typeof ModalBody;
  DataBody: typeof ModalDataBody;
  Footer: typeof ModalFooter;
  Title: typeof ModalTitle;
  Description: typeof ModalDescription;
}

// Attach sub-components to Modal
const ModalWithSubComponents = Modal as ModalComponent;
ModalWithSubComponents.Header = ModalHeader;
ModalWithSubComponents.Body = ModalBody;
ModalWithSubComponents.DataBody = ModalDataBody;
ModalWithSubComponents.Footer = ModalFooter;
ModalWithSubComponents.Title = ModalTitle;
ModalWithSubComponents.Description = ModalDescription;


export default ModalWithSubComponents;