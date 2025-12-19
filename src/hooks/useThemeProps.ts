import { useMemo } from 'react';
import { ThemeProps } from '../types/themeProps';

export const useThemeProps = (themeProps: ThemeProps) => {
  return useMemo(() => {
    const style: React.CSSProperties & Record<string, string> = {};
    
    // Primary colors
    if (themeProps.primaryColor) {
      style['--primary'] = themeProps.primaryColor;
    }
    if (themeProps.primaryHoverColor) {
      style['--primary-hover'] = themeProps.primaryHoverColor;
    }
    if (themeProps.primaryActiveColor) {
      style['--primary-active'] = themeProps.primaryActiveColor;
    }
    
    // Text colors
    if (themeProps.textColor) {
      style['--text-primary'] = themeProps.textColor;
    }
    if (themeProps.textSecondaryColor) {
      style['--text-secondary'] = themeProps.textSecondaryColor;
    }
    if (themeProps.textPlaceholderColor) {
      style['--text-placeholder'] = themeProps.textPlaceholderColor;
    }
    if (themeProps.textDisabledColor) {
      style['--text-disabled'] = themeProps.textDisabledColor;
    }
    
    // Background colors
    if (themeProps.backgroundColor) {
      style['--bg-primary'] = themeProps.backgroundColor;
    }
    if (themeProps.backgroundHoverColor) {
      style['--bg-hover'] = themeProps.backgroundHoverColor;
    }
    
    // Border colors
    if (themeProps.borderColor) {
      style['--input-border'] = themeProps.borderColor;
    }
    if (themeProps.borderFocusColor) {
      style['--border-focus'] = themeProps.borderFocusColor;
    }
    
    // State colors
    if (themeProps.errorColor) {
      style['--error'] = themeProps.errorColor;
    }
    if (themeProps.successColor) {
      style['--success'] = themeProps.successColor;
    }
    if (themeProps.warningColor) {
      style['--warning'] = themeProps.warningColor;
    }
    if (themeProps.infoColor) {
      style['--info'] = themeProps.infoColor;
    }
    
    // Shadow colors
    if (themeProps.shadowFocusColor) {
      style['--shadow-focus'] = themeProps.shadowFocusColor;
    }
    if (themeProps.shadowErrorColor) {
      style['--shadow-error'] = themeProps.shadowErrorColor;
    }
    if (themeProps.shadowSuccessColor) {
      style['--shadow-success'] = themeProps.shadowSuccessColor;
    }
    
    // Overlay colors
    if (themeProps.overlayLightColor) {
      style['--overlay-light'] = themeProps.overlayLightColor;
    }
    if (themeProps.overlayMediumColor) {
      style['--overlay-medium'] = themeProps.overlayMediumColor;
    }
    if (themeProps.overlayDarkColor) {
      style['--overlay-dark'] = themeProps.overlayDarkColor;
    }
    
    return style;
  }, [
    themeProps.primaryColor,
    themeProps.primaryHoverColor,
    themeProps.primaryActiveColor,
    themeProps.textColor,
    themeProps.textSecondaryColor,
    themeProps.textPlaceholderColor,
    themeProps.textDisabledColor,
    themeProps.backgroundColor,
    themeProps.backgroundHoverColor,
    themeProps.borderColor,
    themeProps.borderFocusColor,
    themeProps.errorColor,
    themeProps.successColor,
    themeProps.warningColor,
    themeProps.infoColor,
    themeProps.shadowFocusColor,
    themeProps.shadowErrorColor,
    themeProps.shadowSuccessColor,
    themeProps.overlayLightColor,
    themeProps.overlayMediumColor,
    themeProps.overlayDarkColor,
  ]);
};
