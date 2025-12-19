import React, { useMemo } from "react";
import { Loader } from "lucide-react";
import { cn } from "../../utils/cn";
import { ThemeProps } from "../../types/themeProps";
import { useThemeProps } from "../../hooks/useThemeProps";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, ThemeProps {
  readonly dataTestId: string; // Mandatory for reusability
  readonly children?: React.ReactNode;
  readonly variant?: 'contained' | 'text' | 'cell' | 'outline';
  readonly isLoading?: boolean;
  readonly leftElement?: React.ReactNode; // More flexible than just icons
  readonly rightElement?: React.ReactNode; // More flexible than just icons
}

const base =
  'py-[0.375rem] px-[var(--padding-md)] font-medium text-sm tracking-wider cursor-pointer disabled:opacity-[var(--opacity-disabled)] disabled:cursor-not-allowed disabled:pointer-events-none relative overflow-hidden';

const contained = cn(
  base,
  'bg-[var(--primary)] rounded-md hover:bg-[var(--primary-hover)] text-white active:bg-[var(--primary-active)] transition-all duration-[var(--transition-fast)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-opacity-50 focus:ring-offset-2 focus:ring-offset-[var(--bg-primary)]',
);
const text = cn(
  base,
  'text-[var(--primary)] hover:text-[var(--primary-hover)] disabled:text-[var(--text-disabled)] transition-all duration-[var(--transition-fast)] focus:outline-none',
);
const outline = cn(
  base,
  'border border-[var(--outline-border,var(--primary))] text-[var(--primary)] bg-transparent hover:bg-[var(--input-bg)] hover:text-[var(--primary-hover)] active:bg-[var(--input-bg)] active:text-[var(--primary-active)] transition-all duration-[var(--transition-fast)] focus:outline-none rounded-md',
);
const cell = cn(
  'py-[0.1875rem] px-[var(--padding-xs)] font-semibold text-sm tracking-wider cursor-pointer disabled:opacity-[var(--opacity-disabled)] disabled:cursor-default relative overflow-hidden rounded-md bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white active:bg-[var(--primary-active)] transition-all duration-[var(--transition-fast)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-opacity-50 focus:ring-offset-2 focus:ring-offset-[var(--bg-primary)]'
);

const variantClassNames = {
  contained: contained,
  text: text,
  outline: outline,
  cell: cell,
};

const Button = ({
  dataTestId,
  children,
  variant = 'contained',
  className,
  leftElement,
  rightElement,
  isLoading,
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
  style,
  ...props
}: ButtonProps) => {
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
  
  // Memoize the variant class name for performance
  const variantClassName = useMemo(() => variantClassNames[variant], [variant]);
  
  // Memoize the combined className for performance
  const combinedClassName = useMemo(() => cn(variantClassName, className), [variantClassName, className]);

  return (
    <button 
      data-testid={dataTestId}
      aria-disabled={isLoading}
      aria-label={isLoading ? "Loading..." : children ? undefined : "Button"}
      style={{ ...style, ...themeStyle }}
      {...props} 
      className={combinedClassName}
    >
      <div className="flex items-center gap-[var(--spacing-sm)]">
        {leftElement && (
          <span className="flex-shrink-0">
            {leftElement}
          </span>
        )}
        
        {children && (
          <span className="flex-shrink-0">
            {children}
          </span>
        )}
        
        {rightElement && (
          <span className="flex-shrink-0">
            {rightElement}
          </span>
        )}
      </div>
      
      {isLoading ? (
        <div className="absolute pointer-events-none z-10 inset-0 flex items-center justify-center bg-[var(--overlay-medium)] rounded-md">
          <Loader className="w-[var(--icon-size-sm)] h-[var(--icon-size-sm)] animate-spin" aria-hidden="true" />
          <span className="sr-only">Loading...</span>
        </div>
        ) : null}
    </button>
  );
};

export default Button;
