export interface ThemeProps {
  // Primary colors
  primaryColor?: string;
  primaryHoverColor?: string;
  primaryActiveColor?: string;
  
  // Text colors
  textColor?: string;
  textSecondaryColor?: string;
  textPlaceholderColor?: string;
  textDisabledColor?: string;
  
  // Background colors
  backgroundColor?: string;
  backgroundHoverColor?: string;
  
  // Border colors
  borderColor?: string;
  borderFocusColor?: string;
  
  // State colors
  errorColor?: string;
  successColor?: string;
  warningColor?: string;
  infoColor?: string;
  
  // Shadow colors
  shadowFocusColor?: string;
  shadowErrorColor?: string;
  shadowSuccessColor?: string;
  
  // Overlay colors
  overlayLightColor?: string;
  overlayMediumColor?: string;
  overlayDarkColor?: string;
}
