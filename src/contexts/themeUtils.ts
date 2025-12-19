import { themes, defaultTheme } from '../themes/themes';

// Valid themes that users are allowed to use
const validThemes = ['orange', 'black'];

// Export theme utilities
export const applyTheme = (themeName: string) => {
  // Validate theme name - only allow orange and black
  if (!validThemes.includes(themeName)) {
    console.warn(`Invalid theme "${themeName}". Falling back to "orange". Valid themes: ${validThemes.join(', ')}`);
    themeName = 'orange';
  }
  
  // Apply the theme (either the requested one or fallback to orange)
  if (themes[themeName]) {
    document.documentElement.setAttribute('data-theme', themeName);
    // Dispatch custom event for other components to listen to
    window.dispatchEvent(new CustomEvent('theme-change', { 
      detail: { theme: themeName } 
    }));
  } else {
    // Fallback to orange if theme doesn't exist
    document.documentElement.setAttribute('data-theme', 'orange');
    window.dispatchEvent(new CustomEvent('theme-change', { 
      detail: { theme: 'orange' } 
    }));
  }
};

export const getCurrentTheme = (): string => {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  
  // If no theme is set or invalid theme is set, return default (orange)
  if (!currentTheme || !validThemes.includes(currentTheme)) {
    return defaultTheme; // 'orange'
  }
  
  return currentTheme;
};
