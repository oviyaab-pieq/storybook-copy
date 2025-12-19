import React from 'react';
import { cn } from '../../utils/cn';

// Define allowed status types
type ProgressStatus = 'below par' | 'par' | 'above par';

// Define allowed text sizes
type TextSize = 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl';

// Define allowed thickness sizes for the progress bar
type ThicknessSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface ProgressBarProps {
  label: string;
  value: number;
  target?: number;
  status?: ProgressStatus;
  color?: string;
  showDot?: boolean;
  showValue?: boolean;
  className?: string;
  labelSize?: TextSize;
  valueSize?: TextSize;
  targetSize?: TextSize;
  /** Integer percentage width for the bar (1-100). If not set, will default to 100%. */
  width?: number;
  /** Set a custom color for the status badge (overrides status color if set) */
  badgeColor?: string;
  dataTestId: string;

  // New props
  /** Thickness of the progress bar */
  thickness?: ThicknessSize; // default sm
  /** Custom element to display on the left side of the label */
  leftElement?: React.ReactNode;
  /** Show a dot to the left of the label (fallback) */
  showLeftDot?: boolean;
  /** Color of the left dot */
  leftDotColor?: string;
  /** Custom color for the main label */
  labelColor?: string;

  /** Subtitle text displayed below the bar */
  subtitle?: string;
  /** Alignment of the subtitle */
  subtitleAlignment?: 'left' | 'center' | 'right';
  /** Size of the subtitle text */
  subtitleSize?: TextSize;
  /** Color of the subtitle text */
  subtitleColor?: string;

  /** Helper text displayed at the top right (e.g., value percentage) */
  helperText?: string;
  /** Size of the helper text */
  helperTextSize?: TextSize;
  /** Color of the helper text */
  helperTextColor?: string;
}

// Map size prop to Tailwind classes
const textSizeClasses: Record<TextSize, string> = {
  xs: 'text-xs',
  sm: 'text-sm',
  base: 'text-base',
  lg: 'text-lg',
  xl: 'text-xl',
  '2xl': 'text-2xl',
};

const valueSizeClasses: Record<TextSize, string> = {
  xs: 'text-lg',
  sm: 'text-xl',
  base: 'text-2xl',
  lg: 'text-3xl',
  xl: 'text-4xl',
  '2xl': 'text-5xl',
};

const thicknessClasses: Record<ThicknessSize, string> = {
  xs: 'h-1',
  sm: 'h-2',
  md: 'h-3',
  lg: 'h-4',
  xl: 'h-6',
};

const getStatusConfig = (): Record<ProgressStatus, { color: string; text: string }> => ({
  'below par': { color: 'var(--progress-bar-status-below-par, #ef4444)', text: 'Below Par' },
  par: { color: 'var(--progress-bar-status-par, #f59e0b)', text: 'Par' },
  'above par': { color: 'var(--progress-bar-status-above-par, #10b981)', text: 'Above Par' },
});

const ProgressBar: React.FC<ProgressBarProps> = ({
  label,
  value,
  target,
  status,
  color,
  showDot = false,
  showValue = true,
  className = '',
  labelSize = 'base',
  valueSize = 'base',
  targetSize = 'sm',
  width = 100,
  badgeColor,
  dataTestId,
  // new defaults
  thickness = 'sm',
  leftElement,
  showLeftDot = false,
  leftDotColor,
  labelColor,
  subtitle,
  subtitleAlignment = 'left',
  subtitleSize = 'sm',
  subtitleColor = '#6b7280',
  helperText,
  helperTextSize = 'base',
  helperTextColor = '#1f2937',
}) => {
  const statusConfig = getStatusConfig();

  const percentageWidth = target !== undefined && target > 0 ? Math.min((value / target) * 100, 100) : Math.min(Math.max(value, 0), 100);
  const displayValue = Math.min(Math.max(value, 0), 100);

  const baseColor = status ? statusConfig[status].color : 'var(--progress-bar-default, #3b82f6)';
  const barColor = color !== undefined ? color : baseColor;

  const statusText = status ? statusConfig[status].text : null;
  const statusBadgeColor = badgeColor ? badgeColor : status ? statusConfig[status].color : 'var(--progress-bar-badge-default, #6b7280)';

  const resolvedLeftDotColor = leftDotColor || barColor;

  return (
    <div className={cn('p-4 bg-white rounded-lg shadow-sm', className)} style={{ width: `${width}%`, minWidth: 0 }} data-testid={dataTestId}>
      {/* Header */}
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-3">
          {leftElement ? (
            <div className="flex-shrink-0">{leftElement}</div>
          ) : (
            showLeftDot && (
              <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: resolvedLeftDotColor }} />
            )
          )}
          <span className={cn('font-medium', textSizeClasses[labelSize])} style={{ color: labelColor }}>
            {label}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {helperText && (
            <span className={cn('font-medium', textSizeClasses[helperTextSize])} style={{ color: helperTextColor }}>
              {helperText}
            </span>
          )}
          {statusText && (
            <span className="px-2.5 py-0.5 text-xs font-semibold text-white rounded" style={{ backgroundColor: statusBadgeColor }}>
              {statusText}
            </span>
          )}
        </div>
      </div>

      {/* Value / Target */}
      {showValue && (
        <div className="flex items-baseline mb-2 space-x-2">
          <span className={cn('font-bold', valueSizeClasses[valueSize])}>{displayValue.toFixed(1)}%</span>
          {target !== undefined && (
            <span className={cn('text-gray-500', textSizeClasses[targetSize])}>Target: {target.toFixed(1)}%</span>
          )}
        </div>
      )}

      {/* Bar */}
      <div className={cn('relative w-full rounded-full', thicknessClasses[thickness])} style={{ backgroundColor: 'var(--progress-bar-bg, #e5e7eb)' }}>
        <div className="h-full rounded-full transition-all duration-300 ease-out" style={{ width: `${percentageWidth}%`, backgroundColor: barColor }} />
        {showDot && (
          <div
            className="absolute top-1/2 w-4 h-4 rounded-full border-2 border-white shadow"
            style={{
              left: `${percentageWidth}%`,
              transform: 'translate(-50%, -50%)',
              backgroundColor: barColor,
              transition: 'left 0.3s ease-out',
            }}
          />
        )}
      </div>

      {/* Subtitle */}
      {subtitle && (
        <div className={cn('mt-2', textSizeClasses[subtitleSize])} style={{ color: subtitleColor, textAlign: subtitleAlignment }}>
          {subtitle}
        </div>
      )}
    </div>
  );
};

export default ProgressBar;