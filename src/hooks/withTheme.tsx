import React from 'react';
import { ThemeProps } from '../types/themeProps';
import { useThemeProps } from './useThemeProps';

// Enhanced higher-order component that automatically applies theme styles
export const withTheme = <P extends object>(
  Component: React.ComponentType<P & { themeStyle?: React.CSSProperties }>
) => {
  const ThemedComponent = React.memo((props: P & ThemeProps) => {
    const themeStyle = useThemeProps(props);
    
    // Extract theme props from the props object using rest syntax
    const {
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
      ...restProps
    } = props as P & ThemeProps;

    // Suppress unused variable warnings for theme props
    void primaryColor;
    void primaryHoverColor;
    void primaryActiveColor;
    void textColor;
    void textSecondaryColor;
    void textPlaceholderColor;
    void textDisabledColor;
    void backgroundColor;
    void backgroundHoverColor;
    void borderColor;
    void borderFocusColor;
    void errorColor;
    void successColor;
    void warningColor;
    void infoColor;
    void shadowFocusColor;
    void shadowErrorColor;
    void shadowSuccessColor;
    void overlayLightColor;
    void overlayMediumColor;
    void overlayDarkColor;

    return <Component {...(restProps as P)} themeStyle={themeStyle} />;
  });

  // Set display name for debugging
  ThemedComponent.displayName = `withTheme(${Component.displayName || Component.name})`;

  return ThemedComponent;
};

// Hook version for components that prefer hooks over HOCs
export const useTheme = (themeProps: ThemeProps) => {
  return useThemeProps(themeProps);
};

// Utility function to create themed components with better TypeScript support
export const createThemedComponent = <P extends object>(
  Component: React.ComponentType<P & { themeStyle?: React.CSSProperties }>
) => {
  return withTheme(Component);
};
