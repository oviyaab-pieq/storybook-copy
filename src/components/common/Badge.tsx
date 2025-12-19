import React from 'react';
import { ThemeProps } from '../../types/themeProps';
import { useThemeProps } from '../../hooks/useThemeProps';

/**
 * Badge component for displaying status indicators, codes, or labels
 * @param text - The text content to display in the badge
 * @param className - Additional CSS classes for styling (background, text, border colors)
 */
interface BadgeProps extends ThemeProps {
  /** The text content to display in the badge */
  text: string;
  /** Optional icon element to display alongside the text */
  icon?: React.ReactNode;
  /** Additional Tailwind CSS classes for custom styling */
  className?: string;
  /** Custom inline styles */
  style?: React.CSSProperties;
  /** Mandatory data-testid for testing purposes */
  dataTestId: string;
}

/**
 * A reusable Badge component with consistent styling
 * Base styles include: inline-flex, rounded-full, small padding, text-xs, font-medium, border
 */
const Badge: React.FC<BadgeProps> = ({
  text,
  icon,
  className = '',
  style,
  dataTestId,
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

  // Ensure we have valid text content
  const displayText = text || '';
  const hasText = displayText.length > 0;

  // Clean up className to avoid double spaces
  const cleanClassName = className.trim();

  return (
    <span
      data-testid={dataTestId}
      style={{ ...style, ...themeStyle }}
      className={`inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-medium border ${cleanClassName}`}
    >
      {icon && (
        <span className={`flex items-center${hasText ? ' mr-1' : ''}`}>
          {icon}
        </span>
      )}
      {displayText}
    </span>
  );
};

export default Badge;
