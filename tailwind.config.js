/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./.storybook/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Theme-aware colors using CSS variables
        primary: 'var(--primary)',
        'primary-hover': 'var(--primary-hover)',
        'primary-active': 'var(--primary-active)',
        
        // Input colors
        'input-bg': 'var(--input-bg)',
        'input-border': 'var(--input-border)',
        
        // Text colors
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'text-placeholder': 'var(--text-placeholder)',
        'text-disabled': 'var(--text-disabled)',
        
        // State colors
        error: 'var(--error)',
        'error-fallback': 'var(--error-fallback)',
        'error-text': 'var(--error-text)',
        'error-text-fallback': 'var(--error-text-fallback)',
        success: 'var(--success)',
        warning: 'var(--warning)',
        info: 'var(--info)',
        
        // Focus colors
        'border-focus': 'var(--border-focus)',
        'shadow-focus': 'var(--shadow-focus)',
        'shadow-error': 'var(--shadow-error)',
        'shadow-success': 'var(--shadow-success)',
        
        // Background colors
        'bg-primary': 'var(--bg-primary)',
        'bg-hover': 'var(--bg-hover)',
        'border-light': 'var(--border-light)',
        
        // Overlay colors
        'overlay-light': 'var(--overlay-light)',
        'overlay-medium': 'var(--overlay-medium)',
        'overlay-dark': 'var(--overlay-dark)',
      },
    },
  },
  plugins: [],
}
