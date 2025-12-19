import type { Preview } from '@storybook/react-vite';
import React from 'react';
import { ThemeProvider } from '../src/contexts/ThemeContext';
import '../src/index.css';
// PrimeReact CSS moved into component-level import to scope styling to components

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'light',
      values: [
        {
          name: 'light',
          value: '#ffffff',
        },
        {
          name: 'dark',
          value: '#1a1a1a',
        },
      ],
    },
  },
  globalTypes: {
    theme: {
      description: 'Global theme for components',
      defaultValue: 'orange',
      toolbar: {
        title: 'Theme',
        icon: 'paintbrush',
        items: [
          { value: 'orange', title: 'Orange Theme', icon: 'circle' },
          { value: 'black', title: 'Black Theme', icon: 'circle' },
          { value: 'purple', title: 'Purple Theme', icon: 'circle' },
        ],
        dynamicTitle: true,
      },
    },
  },
      decorators: [
        (Story, context) => {
          const theme = context.globals.theme || 'orange';
          
          // Apply theme to document
          document.documentElement.setAttribute('data-theme', theme);
          
          // Keep background white for all themes
          document.body.style.backgroundColor = '#ffffff';
          
          return React.createElement(ThemeProvider, {
            defaultThemeName: theme,
            children: React.createElement('div', {
              style: {
                minHeight: '100vh',
                backgroundColor: '#ffffff',
                padding: '20px'
              }
            }, React.createElement(Story))
          });
        },
      ],
};

export default preview;
