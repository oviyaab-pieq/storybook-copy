export interface Theme {
  name: string;
  colors: {
    // Brand Colors
    primary: string;
    primaryHover: string;
    primaryActive: string;
    
    // Input Colors
    inputBg: string;
    inputBorder: string;
    
    // Text Colors
    textPrimary: string;
    textSecondary: string;
    textPlaceholder: string;
    textDisabled: string;
    
    // State Colors
    error: string;
    errorFallback: string;
    errorText: string;
    errorTextFallback: string;
    success: string;
    warning: string;
    info: string;
    
    // Focus Colors
    borderFocus: string;
    shadowFocus: string;
    shadowError: string;
    shadowSuccess: string;
    
    // Background Colors
    bgPrimary: string;
    bgHover: string;
    borderLight: string;
    
    // Overlay Colors
    overlayLight: string;
    overlayMedium: string;
    overlayDark: string;
  };
}

export const orangeTheme: Theme = {
  name: 'orange',
  colors: {
    // Brand Colors
    primary: '#e06500',
    primaryHover: '#d65a00',
    primaryActive: '#cc4f00',
    
    // Input Colors
    inputBg: 'transparent',
    inputBorder: '#808080',
    
    // Text Colors
    textPrimary: '#0a0a0a',
    textSecondary: '#717182',
    textPlaceholder: '#7a7a8c',
    textDisabled: '#717182',
    
    // State Colors
    error: '#d4183d',
    errorFallback: '#dc2626',
    errorText: '#d4183d',
    errorTextFallback: '#dc2626',
    success: '#10b981',
    warning: '#f59e0b',
    info: '#3b82f6',
    
    // Focus Colors
    borderFocus: '#9ca3af',
    shadowFocus: 'rgba(156, 163, 175, 0.5)',
    shadowError: 'rgba(220, 38, 127, 0.5)',
    shadowSuccess: 'rgba(16, 185, 129, 0.5)',
    
    // Background Colors
    bgPrimary: '#ffffff',
    bgHover: '#FAF0E6',
    borderLight: 'rgba(0, 0, 0, 0.1)',
    
    // Overlay Colors
    overlayLight: 'rgba(0, 0, 0, 0.1)',
    overlayMedium: 'rgba(0, 0, 0, 0.2)',
    overlayDark: 'rgba(0, 0, 0, 0.3)',
  },
};

export const blackTheme: Theme = {
  name: 'black',
  colors: {
    // Brand Colors
    primary: '#000000',
    primaryHover: '#333333',
    primaryActive: '#1a1a1a',
    
    // Input Colors
    inputBg: 'transparent',
    inputBorder: '#808080',
    
    // Text Colors
    textPrimary: '#0a0a0a',
    textSecondary: '#717182',
    textPlaceholder: '#7a7a8c',
    textDisabled: '#717182',
    
    // State Colors
    error: '#d4183d',
    errorFallback: '#dc2626',
    errorText: '#d4183d',
    errorTextFallback: '#dc2626',
    success: '#10b981',
    warning: '#f59e0b',
    info: '#3b82f6',
    
    // Focus Colors
    borderFocus: '#9ca3af',
    shadowFocus: 'rgba(156, 163, 175, 0.5)',
    shadowError: 'rgba(220, 38, 127, 0.5)',
    shadowSuccess: 'rgba(16, 185, 129, 0.5)',
    
    // Background Colors
    bgPrimary: '#ffffff',
    bgHover: '#f5f5f5',
    borderLight: 'rgba(0, 0, 0, 0.1)',
    
    // Overlay Colors
    overlayLight: 'rgba(0, 0, 0, 0.1)',
    overlayMedium: 'rgba(0, 0, 0, 0.2)',
    overlayDark: 'rgba(0, 0, 0, 0.3)',
  },
};

export const purpleTheme: Theme = {
  name: 'purple',
  colors: {
    // Brand Colors
    primary: '#5F22D9',
    primaryHover: '#2C016D',
    primaryActive: '#1A0141',

    // Input Colors
    inputBg: 'transparent',
    inputBorder: '#808080',

    // Text Colors
    textPrimary: '#0a0a0a',
    textSecondary: '#717182',
    textPlaceholder: '#7a7a8c',
    textDisabled: '#717182',

    // State Colors
    error: '#d4183d',
    errorFallback: '#dc2626',
    errorText: '#d4183d',
    errorTextFallback: '#dc2626',
    success: '#10b981',
    warning: '#f59e0b',
    info: '#3b82f6',

    // Focus Colors
    borderFocus: '#9ca3af',
    shadowFocus: 'rgba(156, 163, 175, 0.5)',
    shadowError: 'rgba(220, 38, 127, 0.5)',
    shadowSuccess: 'rgba(16, 185, 129, 0.5)',

    // Background Colors
    bgPrimary: '#ffffff',
    bgHover: '#ede9fe',
    borderLight: 'rgba(0, 0, 0, 0.1)',

    // Overlay Colors
    overlayLight: 'rgba(0, 0, 0, 0.1)',
    overlayMedium: 'rgba(0, 0, 0, 0.2)',
    overlayDark: 'rgba(0, 0, 0, 0.3)',
  },
};

export const themes: Record<string, Theme> = {
  orange: orangeTheme,
  black: blackTheme,
  purple: purpleTheme,
};

export const defaultTheme = 'orange';
