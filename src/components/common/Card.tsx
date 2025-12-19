import React, { useState } from 'react';
import { cn } from '../../utils/cn';
import { ThemeProps } from '../../types/themeProps';
import { useThemeProps } from '../../hooks/useThemeProps';
import Toggle from './Toggle';
import Badge from './Badge';
import { ChevronRight, ChevronDown } from 'lucide-react';

type TextSize = 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl';
type Spacing = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | string;
type CardVariant = 'default' | 'withToggle' | 'withBadge' | 'withDot' | 'withRightText';

interface ToggleConfig {
  readonly checked?: boolean;
  readonly defaultChecked?: boolean;
  readonly onChange?: (checked: boolean) => void;
  readonly disabled?: boolean;
  readonly size?: 'sm' | 'md' | 'lg';
  readonly dataTestId?: string;
}

interface BadgeConfig {
  readonly text: string;
  readonly className?: string;
  readonly style?: React.CSSProperties;
}

interface CardProps extends ThemeProps {
  readonly dataTestId: string; // Mandatory for reusability
  readonly title: string;
  readonly value?: string | number;
  readonly subtitle?: string;
  readonly subtitleColor?: string;
  readonly subtitles?: Array<{ readonly text: string; readonly size?: TextSize; readonly color?: string; readonly value?: string | number }>;
  readonly titleSize?: TextSize;
  readonly valueSize?: TextSize;
  readonly subtitleSize?: TextSize;
  readonly icon?: React.ReactNode;
  readonly iconSize?: TextSize;
  readonly className?: string;
  readonly style?: React.CSSProperties;
  readonly children?: React.ReactNode;
  readonly spacing?: Spacing; // Controls vertical spacing between internal elements
  readonly titleSubtitleSpacing?: Spacing; // Controls spacing between title and subtitle (defaults to 'xs' for closer spacing)
  readonly width?: string | number; // Custom card width (e.g., '300px', '50%', or 300)
  readonly height?: string | number; // Custom card height (e.g., '200px', 'auto', or 200)
  readonly shadowOnHover?: boolean; // Controls whether the card has a shadow on hover
  readonly leftBorder?: boolean; // Controls whether the card has a left border
  readonly leftBorderColor?: string; // Custom color for left border (defaults to grey)
  readonly variant?: CardVariant; // Card variant type
  readonly toggle?: ToggleConfig; // Toggle configuration for 'withToggle' variant
  readonly badge?: BadgeConfig; // Badge configuration for 'withBadge' variant
  readonly dotColor?: string; // Color for the dot indicator (for 'withDot' variant)
  readonly showToggle?: boolean; // Boolean to show/hide toggle
  readonly showBadge?: boolean; // Boolean to show/hide badge
  readonly showDot?: boolean; // Boolean to show/hide dot
  readonly rightText?: string; // Text to display on the right side (for 'withRightText' variant)
  readonly rightTextSize?: TextSize; // Size of the right text (defaults to 'base')
  readonly rightTextColor?: string; // Color of the right text (defaults to purple)
  readonly rightTextAlign?: 'top' | 'center' | 'bottom'; // Vertical alignment of the right text (defaults to 'center')
  readonly enableRightTextBorder?: boolean; // Enable border around right text
  readonly rightTextBorderColor?: string; // Color of the right text border (defaults to grey)
  readonly rightTextBorderThickness?: string; // Thickness of the right text border (defaults to '1px')
  readonly rightTextBorderRadius?: 'none' | 'sm' | 'md' | 'lg' | 'full'; // Border radius of the right text border (defaults to 'md')
  readonly cardBackgroundColor?: string; // Background color of the card (defaults to white)
  readonly cardBackgroundOpacity?: number; // Opacity of the card background (0-1, defaults to 1)
  readonly expandedBackgroundColor?: string; // Background color when expanded (defaults to white if cardBackgroundColor is set, otherwise uses cardBackgroundColor)
  readonly hoverBackgroundColor?: string; // Background color on hover (optional)
  readonly leftElement?: React.ReactNode; // Custom element to display on the left (replaces dot)
  // Expandable card props
  readonly isExpanded?: boolean; // Controlled mode - whether the card is expanded
  readonly defaultExpanded?: boolean; // Uncontrolled mode - initial expanded state
  readonly onExpandChange?: (expanded: boolean) => void; // Callback when expand state changes
  readonly expandableContent?: React.ReactNode; // Content to show when expanded
  readonly showExpandIcon?: boolean; // Show chevron icon to indicate expandable state (defaults to true)
  readonly expandIconPosition?: 'left' | 'right'; // Position of the expand icon (defaults to 'left')
  readonly expandOnClick?: boolean; // Allow clicking anywhere on card to expand (defaults to true)
  readonly collapseOnClick?: boolean; // Allow clicking to collapse when expanded (defaults to true)
}

interface CardContainerProps {
  readonly children: React.ReactNode;
  readonly className?: string;
  readonly autoFill?: boolean; // New prop to enable auto-fill feature
}

const Card: React.FC<CardProps> = ({
  dataTestId,
  title,
  value,
  subtitle,
  subtitleColor,
  subtitles,
  titleSize = 'sm',
  valueSize = '2xl',
  subtitleSize = 'sm',
  icon,
  iconSize,
  className,
  style,
  children,
  spacing = 'md',
  titleSubtitleSpacing = 'xs', // Default to 'xs' for closer title/subtitle spacing
  width,
  height,
  shadowOnHover = false,
  leftBorder = false,
  leftBorderColor = '#e6e6e6', // Default to grey-400
  variant = 'default',
  toggle,
  badge,
  dotColor,
  showToggle = true, // Default to true for backward compatibility
  showBadge = true, // Default to true for backward compatibility
  showDot = true, // Default to true for backward compatibility
  rightText,
  rightTextSize = 'base',
  rightTextColor = '#8b5cf6', // Default purple color
  rightTextAlign = 'center', // Default to center for backward compatibility
  enableRightTextBorder = false,
  rightTextBorderColor = '#e5e7eb', // Default grey border
  rightTextBorderThickness = '1px', // Default 1px border
  rightTextBorderRadius = 'md', // Default medium border radius
  cardBackgroundColor = '#ffffff', // Default white background
  cardBackgroundOpacity = 1, // Default full opacity
  expandedBackgroundColor, // Background color when expanded
  hoverBackgroundColor, // Background color on hover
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
  leftElement,
  // Expandable props
  isExpanded: controlledExpanded,
  defaultExpanded = false,
  onExpandChange,
  expandableContent,
  showExpandIcon = true,
  expandIconPosition = 'left',
  expandOnClick = true,
  collapseOnClick = true
}) => {
  // Expandable state management
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
  const isControlled = controlledExpanded !== undefined;
  const expanded = isControlled ? controlledExpanded : internalExpanded;
  const isExpandable = expandableContent !== undefined;

  const handleExpandToggle = () => {
    if (!isExpandable) return;
    
    const newExpanded = !expanded;
    
    if (!isControlled) {
      setInternalExpanded(newExpanded);
    }
    
    onExpandChange?.(newExpanded);
  };

  const handleCardClick = (e: React.MouseEvent) => {
    if (!isExpandable) return;
    
    // Don't expand if clicking on interactive elements
    const target = e.target as HTMLElement;
    if (target.closest('button, a, input, select, textarea, [role="button"]')) {
      return;
    }

    if (expanded && collapseOnClick) {
      handleExpandToggle();
    } else if (!expanded && expandOnClick) {
      handleExpandToggle();
    }
  };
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

  // Map spacing values to Tailwind margin classes
  const getSpacingClass = (spacingValue: Spacing): string => {
    switch (spacingValue) {
      case 'xs':
        return 'mb-1';
      case 'sm':
        return 'mb-2';
      case 'md':
        return 'mb-4';
      case 'lg':
        return 'mb-6';
      case 'xl':
        return 'mb-8';
      default:
        // Allow custom Tailwind spacing classes (e.g., 'mb-3', 'mb-8')
        // If it starts with 'mb-', use it directly; otherwise default to 'mb-4'
        return spacingValue.startsWith('mb-') ? spacingValue : 'mb-4';
    }
  };

  const spacingClass = getSpacingClass(spacing);
  const titleSubtitleSpacingClass = getSpacingClass(titleSubtitleSpacing);

  // Get spacing value for CSS variable (convert Tailwind classes to rem values)
  const getSpacingValue = (spacingValue: Spacing): string => {
    switch (spacingValue) {
      case 'xs':
        return '0.25rem'; // mb-1 = 0.25rem
      case 'sm':
        return '0.5rem'; // mb-2 = 0.5rem
      case 'md':
        return '1rem'; // mb-4 = 1rem
      case 'lg':
        return '1.5rem'; // mb-6 = 1.5rem
      case 'xl':
        return '2rem'; // mb-8 = 2rem
      default: {
        // For custom classes, try to extract the number and convert
        // This is a simple fallback - users can override with CSS if needed
        const match = spacingValue.match(/mb-(\d+)/);
        if (match) {
          const num = parseInt(match[1], 10);
          return `${num * 0.25}rem`; // Tailwind spacing scale: 1 = 0.25rem
        }
        return '1rem'; // default
      }
    }
  };

  const spacingValue = getSpacingValue(spacing);

  // Convert width/height to CSS values
  const getSizeValue = (size: string | number | undefined): string | undefined => {
    if (size === undefined) return undefined;
    if (typeof size === 'number') {
      return `${size}px`;
    }
    return size;
  };

  // Check if this is a toggle/badge/dot/rightText variant
  const isSpecialVariant = variant === 'withToggle' || variant === 'withBadge' || variant === 'withDot' || variant === 'withRightText';

  // Set default width for specific variants if not provided
  const getDefaultWidth = (): string | number | undefined => {
    if (width !== undefined) return width;
    if (isSpecialVariant) {
      return 400;
    }
    return undefined;
  };

  // Set default height for specific variants if not provided
  const getDefaultHeight = (): string | number | undefined => {
    if (height !== undefined) return height;
    if (isSpecialVariant) {
      return 70;
    }
    return undefined;
  };

  const cardWidth = getSizeValue(getDefaultWidth());
  const cardHeight = getSizeValue(getDefaultHeight());


  // Helper function to get text size classes
  const getTextSizeClass = (size: TextSize): string => {
    switch (size) {
      case 'xs':
        return 'text-xs';
      case 'sm':
        return 'text-sm';
      case 'base':
        return 'text-base';
      case 'lg':
        return 'text-lg';
      case 'xl':
        return 'text-xl';
      case '2xl':
        return 'text-2xl';
      default:
        return 'text-sm';
    }
  };

  // Helper function to convert hex color to rgba with opacity
  const getBackgroundColorWithOpacity = (): string => {
    // Determine base color: use expandedBackgroundColor if expanded and provided,
    // otherwise use cardBackgroundColor
    let baseColor: string;
    
    if (expanded && expandedBackgroundColor) {
      // Use expanded background color if provided
      baseColor = expandedBackgroundColor;
    } else if (expanded && !expandedBackgroundColor && cardBackgroundColor !== '#ffffff') {
      // If expanded and no expandedBackgroundColor set, but custom cardBackgroundColor exists,
      // default to white
      baseColor = '#ffffff';
    } else {
      // Use card background color (default or custom)
      baseColor = cardBackgroundColor;
    }

    if (cardBackgroundOpacity === 1) {
      return baseColor;
    }

    // Convert hex to rgba
    const color = baseColor;
    if (color.startsWith('#')) {
      const hex = color.replace('#', '');
      const r = parseInt(hex.substring(0, 2), 16);
      const g = parseInt(hex.substring(2, 4), 16);
      const b = parseInt(hex.substring(4, 6), 16);
      return `rgba(${r}, ${g}, ${b}, ${cardBackgroundOpacity})`;
    }

    // If already rgba or rgb, try to add opacity
    if (color.startsWith('rgb')) {
      const match = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (match) {
        return `rgba(${match[1]}, ${match[2]}, ${match[3]}, ${cardBackgroundOpacity})`;
      }
    }

    // Fallback: return as is
    return color;
  };

  // Render expand icon
  const renderExpandIcon = () => {
    if (!isExpandable || !showExpandIcon) return null;
    
    const IconComponent = expanded ? ChevronDown : ChevronRight;
    return (
      <IconComponent
        className={cn(
          'w-4 h-4 text-gray-500 transition-transform duration-200 flex-shrink-0',
          expanded && 'transform rotate-0'
        )}
        data-testid={`${dataTestId}-expand-icon`}
      />
    );
  };

  return (
    <>
      {hoverBackgroundColor && (
        <style>{`
          [data-testid="${dataTestId}"]:hover:not([data-expanded="true"]) {
            background-color: ${hoverBackgroundColor} !important;
          }
        `}</style>
      )}
      <div
        data-testid={dataTestId}
        data-expanded={expanded ? 'true' : 'false'}
        style={{
          ...style,
          ...themeStyle,
          '--card-spacing': spacingValue,
          backgroundColor: getBackgroundColorWithOpacity(),
          ...(cardWidth && { width: cardWidth }),
          ...(cardHeight && !expanded && { height: cardHeight }),
          ...(leftBorder && {
            borderLeftWidth: '4px',
            borderLeftColor: leftBorderColor,
          }),
        } as React.CSSProperties}
        className={cn(
          'rounded-lg border border-gray-200 transition-all duration-200',
          'flex flex-col',
          // Reduce padding for toggle/badge/dot variants
          isSpecialVariant ? 'p-4' : 'p-6',
          { 'hover:shadow-md': shadowOnHover },
          { 'cursor-pointer': isExpandable && (expandOnClick || collapseOnClick) },
          className
        )}
        onClick={isExpandable ? handleCardClick : undefined}
      >
      {children ? (
        children
      ) : (
        <>
          {/* Variant-specific layouts */}
          {variant === 'withToggle' || variant === 'withBadge' || variant === 'withDot' || variant === 'withRightText' ? (
            <div className="flex items-center justify-between flex-1 -my-2">
              {/* Left side: Expand Icon, Dot, Title, and Subtitle */}
              <div className="flex items-center gap-3 flex-1 min-w-0">
                {/* Expand icon on left */}
                {expandIconPosition === 'left' && renderExpandIcon()}
                {/* Left Element or Colorful dot indicator */}
                {leftElement ? (
                  <div className="flex-shrink-0">
                    {leftElement}
                  </div>
                ) : (
                  dotColor && showDot && (
                    <div
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ backgroundColor: dotColor }}
                    />
                  )
                )}
                <div className={cn(
                  'flex flex-col flex-1 min-w-0',
                  titleSubtitleSpacing === 'xs' ? '-space-y-1' : 'space-y-1'
                )}>
                  <h3 className={cn(
                    'font-medium text-gray-900 break-words',
                    getTextSizeClass(titleSize),
                    titleSubtitleSpacing !== 'xs' && titleSubtitleSpacingClass
                  )}>
                    {title}
                  </h3>
                  {Array.isArray(subtitles) && subtitles.length > 0 ? (
                    <div className={cn(
                      'flex flex-col',
                      titleSubtitleSpacing === 'xs' ? 'gap-0.5' : 
                      titleSubtitleSpacing === 'sm' ? 'gap-1' :
                      titleSubtitleSpacing === 'md' ? 'gap-2' :
                      titleSubtitleSpacing === 'lg' ? 'gap-3' :
                      titleSubtitleSpacing === 'xl' ? 'gap-4' : 'gap-1'
                    )}>
                      {subtitles.map((s, idx) => (
                        <p
                          key={idx}
                          className={cn('text-gray-500 break-words', getTextSizeClass(s.size || subtitleSize))}
                          style={{ ...(s.color ? { color: s.color } : {}), wordBreak: 'break-word', overflowWrap: 'anywhere' }}
                        >
                          {s.text}
                        </p>
                      ))}
                    </div>
                  ) : subtitle ? (
                    <p className={cn(
                      'text-gray-500 break-words',
                      getTextSizeClass(subtitleSize),
                      titleSubtitleSpacing !== 'xs' && titleSubtitleSpacingClass
                    )} style={{ ...(subtitleColor ? { color: subtitleColor } : {}), wordBreak: 'break-word', overflowWrap: 'anywhere' }}>
                      {subtitle}
                    </p>
                  ) : null}
                </div>
              </div>
              {/* Right side: Toggle, Badge, Right Text, Expand Icon */}
              <div className={cn(
                'flex gap-2 flex-shrink-0',
                rightTextAlign === 'top' ? 'items-start self-start pt-0.5' : 
                rightTextAlign === 'bottom' ? 'items-end self-end' : 
                'items-center'
              )}>
                {variant === 'withToggle' && toggle && showToggle && (
                  <Toggle
                    dataTestId={toggle.dataTestId || `${dataTestId}-toggle`}
                    checked={toggle.checked}
                    defaultChecked={toggle.defaultChecked}
                    onChange={toggle.onChange}
                    disabled={toggle.disabled}
                    size={toggle.size || 'md'}
                  />
                )}
                {variant === 'withBadge' && badge && showBadge && (
                  <Badge
                    dataTestId={`${dataTestId}-badge`}
                    text={badge.text}
                    className={badge.className}
                    style={badge.style}
                  />
                )}
                {variant === 'withRightText' && rightText && (
                  <span
                    className={cn('font-medium', getTextSizeClass(rightTextSize))}
                    style={{
                      color: rightTextColor,
                      ...(enableRightTextBorder && {
                        border: `${rightTextBorderThickness} solid ${rightTextBorderColor}`,
                        padding: '4px 12px',
                        borderRadius: rightTextBorderRadius === 'none' ? '0' :
                          rightTextBorderRadius === 'sm' ? '4px' :
                            rightTextBorderRadius === 'md' ? '6px' :
                              rightTextBorderRadius === 'lg' ? '8px' :
                                rightTextBorderRadius === 'full' ? '9999px' : '6px',
                      })
                    }}
                  >
                    {rightText}
                  </span>
                )}
                {icon && (
                  <div className={cn('flex items-center', iconSize && getTextSizeClass(iconSize))}>
                    {icon}
                  </div>
                )}
                {/* Expand icon on right */}
                {expandIconPosition === 'right' && renderExpandIcon()}
              </div>
            </div>
          ) : (
            <>
              {/* ===== CARD HEADER ===== */}
              <div className={cn('flex items-center justify-between flex-shrink-0', spacingClass)}>
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  {/* Expand icon on left */}
                  {expandIconPosition === 'left' && renderExpandIcon()}
                  {/* Left Element or Colorful dot indicator */}
                  {leftElement ? (
                    <div className="flex-shrink-0">
                      {leftElement}
                    </div>
                  ) : (
                    dotColor && showDot && (
                      <div
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: dotColor }}
                      />
                    )
                  )}
                  <h3 className={cn('font-medium text-gray-900 break-words flex-1 min-w-0', getTextSizeClass(titleSize))}>
                    {title}
                  </h3>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {icon && (
                    <div className={cn('flex-shrink-0 ml-2 flex items-center', iconSize && getTextSizeClass(iconSize))}>
                      {icon}
                    </div>
                  )}
                  {/* Expand icon on right */}
                  {expandIconPosition === 'right' && renderExpandIcon()}
                </div>
              </div>

              {/* ===== CARD BODY ===== */}
              {value !== undefined && (
                <div className={cn('flex-grow flex items-center', spacingClass)}>
                  <span className={cn('font-bold text-gray-900', getTextSizeClass(valueSize))}>
                    {value}
                  </span>
                </div>
              )}

              {/* ===== CARD FOOTER ===== */}
              {Array.isArray(subtitles) && subtitles.length > 0 ? (
                <div className={cn('flex-shrink-0', titleSubtitleSpacingClass)}>
                  {subtitles.map((s, idx) => (
                    <div
                      key={idx}
                      className={cn('flex items-baseline w-full justify-between', idx < subtitles.length - 1 && 'mb-1')}
                    >
                      <p
                        className={cn('text-gray-500 break-words', getTextSizeClass(s.size || subtitleSize))}
                        style={{ ...(s.color ? { color: s.color } : {}), wordBreak: 'break-word', overflowWrap: 'anywhere' }}
                      >
                        {s.text}
                      </p>
                      {s.value !== undefined && (
                        <span
                          className={cn('ml-2', getTextSizeClass(s.size || subtitleSize))}
                          style={{ color: s.color || undefined, minWidth: 32, textAlign: 'right' }}
                        >
                          {s.value}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                subtitle && (
                  <p className={cn('text-gray-500 flex-shrink-0 break-words', titleSubtitleSpacingClass, getTextSizeClass(subtitleSize))} style={{ ...(subtitleColor ? { color: subtitleColor } : {}), wordBreak: 'break-word', overflowWrap: 'anywhere' }}>
                    {subtitle}
                  </p>
                )
              )}
            </>
          )
          }
        </>
      )}
      {/* Expandable Content */}
      {isExpandable && expandableContent && (
        <div
          className={cn(
            'overflow-hidden transition-all duration-300 ease-in-out',
            expanded ? 'max-h-[5000px] opacity-100 mt-4' : 'max-h-0 opacity-0'
          )}
          data-testid={`${dataTestId}-expandable-content`}
          style={{
            '--expanded-bg-color': expandedBackgroundColor || getBackgroundColorWithOpacity(),
          } as React.CSSProperties}
        >
          <div className="pt-4 border-t border-gray-200">
            {expandableContent}
          </div>
        </div>
      )}
      </div>
    </>
  );
};

const CardContainer: React.FC<CardContainerProps> = ({
  children,
  className,
  autoFill = true,
}) => {
  // Count the number of cards
  const cardCount = React.Children.count(children);

  // Auto-fill grid classes based on number of cards
  const getAutoFillClasses = () => {
    if (!autoFill) {
      return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';
    }

    switch (cardCount) {
      case 1:
        return 'grid-cols-1 max-w-sm mx-auto'; // Single card centered
      case 2:
        return 'grid-cols-1 sm:grid-cols-2'; // Two cards side by side
      case 3:
        return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'; // Three cards in a row
      case 4:
        return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'; // Four cards in a row
      default:
        // For more than 4 cards, use responsive grid
        return 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5';
    }
  };

  return (
    <div className={cn('grid gap-6', getAutoFillClasses(), className)}>
      {children}
    </div>
  );
};

// Refactor: Wrap export with withTheme, remove local theme props logic, and accept themeStyle prop.
export default Card;
export { CardContainer };
