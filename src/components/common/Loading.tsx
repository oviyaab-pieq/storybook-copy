import React from 'react';
import { cn } from '../../utils/cn';

export interface LoadingProps {
  dataTestId?: string;
  text?: string;
  spinnerColor?: string;
  textColor?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  spinnerSize?: number;
  fullScreen?: boolean;
  backgroundColor?: string;
  className?: string;
  spinnerClassName?: string;
  textClassName?: string;
  borderWidth?: number;
  centered?: boolean;
  position?: 'top' | 'bottom' | 'left' | 'right' | 'center';
}

const sizeMap = {
  sm: 16,
  md: 32,
  lg: 48,
  xl: 64,
};

const textSizeMap = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
  xl: 'text-xl',
};

const Loading: React.FC<LoadingProps> = ({
  dataTestId,
  text = 'Loading...',
  spinnerColor,
  textColor,
  size = 'md',
  spinnerSize,
  fullScreen = false,
  backgroundColor,
  className,
  spinnerClassName,
  textClassName,
  borderWidth = 2,
  centered = true,
  position = 'center',
}) => {
  const actualSpinnerSize = spinnerSize || sizeMap[size];
  const spinnerColorValue = spinnerColor || 'var(--primary, #f97316)';
  const textColorValue = textColor || 'var(--text-secondary, #717182)';
  const backgroundColorValue = backgroundColor || 'var(--bg-primary, #ffffff)';

  // Position mapping for flexbox alignment
  const positionMap = {
    top: 'justify-center items-start',
    bottom: 'justify-center items-end',
    left: 'justify-start items-center',
    right: 'justify-end items-center',
    center: 'justify-center items-center',
  };

  const positionClasses = positionMap[position] || positionMap.center;

  // Determine if we should apply positioning (fullScreen or centered)
  const shouldApplyPosition = fullScreen || centered;

  const containerClasses = cn(
    fullScreen ? 'min-h-screen' : '',
    shouldApplyPosition ? 'flex' : '',
    shouldApplyPosition ? positionClasses : '',
    className
  );

  const spinnerClasses = cn(
    'animate-spin rounded-full border-b-2 mx-auto',
    size === 'sm' ? 'mb-2' : size === 'md' ? 'mb-4' : size === 'lg' ? 'mb-5' : 'mb-6',
    spinnerClassName
  );

  const textClasses = cn(
    textSizeMap[size],
    textClassName
  );

  const spinnerStyle: React.CSSProperties = {
    width: `${actualSpinnerSize}px`,
    height: `${actualSpinnerSize}px`,
    borderBottomWidth: `${borderWidth}px`,
    borderBottomStyle: 'solid',
    borderBottomColor: spinnerColorValue,
  };

  const containerStyle: React.CSSProperties = fullScreen 
    ? { backgroundColor: backgroundColorValue }
    : {};

  return (
    <div
      data-testid={dataTestId}
      className={containerClasses}
      style={containerStyle}
    >
      <div className={centered ? 'text-center' : ''}>
        <div
          className={spinnerClasses}
          style={spinnerStyle}
          aria-label="Loading"
          role="status"
        />
        {text && (
          <p 
            className={textClasses}
            style={{ color: textColorValue }}
          >
            {text}
          </p>
        )}
      </div>
    </div>
  );
};

export default Loading;

