import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { themes, defaultTheme, Theme } from '../themes/themes';

// Valid themes that users are allowed to use
const validThemes = ['orange', 'black', 'purple'];

export interface ThemeContextType {
  theme: string;
  setTheme: (theme: string) => void;
  availableThemes: string[];
  currentTheme: Theme;
}

// eslint-disable-next-line react-refresh/only-export-components
export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
  defaultThemeName?: string;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ 
  children, 
  defaultThemeName = defaultTheme 
}) => {
  // Validate the default theme name and fallback to orange if invalid
  const validatedDefaultTheme = validThemes.includes(defaultThemeName) ? defaultThemeName : 'orange';
  
  const [theme, setThemeState] = useState<string>(validatedDefaultTheme);
  const availableThemes = validThemes; // Only expose valid themes
  const currentTheme = themes[theme] || themes[defaultTheme];

  const setTheme = (newTheme: string) => {
    // Validate theme before setting
    if (validThemes.includes(newTheme)) {
      setThemeState(newTheme);
      // Apply theme to document for CSS variable inheritance
      document.documentElement.setAttribute('data-theme', newTheme);
    } else {
      console.warn(`Invalid theme "${newTheme}". Valid themes: ${validThemes.join(', ')}`);
      // Fallback to orange if invalid theme is provided
      setThemeState('orange');
      document.documentElement.setAttribute('data-theme', 'orange');
    }
  };

  // Initialize theme on mount
  useEffect(() => {
    // Set initial theme
    document.documentElement.setAttribute('data-theme', theme);
    
    // Listen for theme changes from Storybook or other sources
    const handleThemeChange = (event: CustomEvent) => {
      const newTheme = event.detail?.theme;
      if (newTheme && themes[newTheme]) {
        setThemeState(newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);
      }
    };

    window.addEventListener('theme-change', handleThemeChange as EventListener);
    
    return () => {
      window.removeEventListener('theme-change', handleThemeChange as EventListener);
    };
  }, [theme]);

  // Update document when theme changes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const value: ThemeContextType = {
    theme,
    setTheme,
    availableThemes,
    currentTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

