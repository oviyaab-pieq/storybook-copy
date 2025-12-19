import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  typescript: {
    check: false,
    reactDocgen: 'react-docgen-typescript',
    reactDocgenTypescriptOptions: {
      shouldExtractLiteralValuesFromEnum: true,
      propFilter: (prop) => (prop.parent ? !/node_modules/.test(prop.parent.fileName) : true),
    },
  },
  docs: {
    defaultName: 'Documentation',
  },
  viteFinal: async (config) => {
    if (config.build && config.build.rollupOptions) {
      // Enhanced chunking strategy for better code splitting
      config.build.rollupOptions.output = {
        ...config.build.rollupOptions.output,
        manualChunks: (id) => {
          if (id.includes('node_modules')) {
            const vendors = [
              'react',
              'react-dom',
              'ag-grid',
              'primereact',
              'recharts',
              'lucide-react',
              'react-calendar',
              'react-date-picker',
              '@storybook',
              '@sentry',
              'zustand',
              'clsx',
              'tailwind-merge'
            ];
            const vendor = vendors.find((v) => id.includes(`node_modules/${v}`));
            if (vendor) {
              return `${vendor.replace('@', '')}-vendor`;
            }
            return 'vendor';
          }

          if (id.includes('/src/components/')) {
            const componentMatch = id.match(/\/src\/components\/([^/]+)/);
            if (componentMatch) {
              const componentName = componentMatch[1];
              const largeComponents = ['DataGrid', 'Tree', 'PrimeTabView'];
              if (componentName === 'common') {
                const specificMatch = id.match(/\/components\/common\/([^/]+)/);
                if (specificMatch) {
                  const specificComponent = specificMatch[1].replace(/\.(tsx?|jsx?)$/, '');
                  if (largeComponents.includes(specificComponent)) {
                    return `component-${specificComponent.toLowerCase()}`;
                  }
                }
                return 'components-common';
              }
              return `components-${componentName}`;
            }
          }

          if (id.includes('/src/story/')) {
            const storyMatch = id.match(/\/src\/story\/[^/]+\/([^/]+)\.stories/);
            if (storyMatch) {
              return `story-${storyMatch[1].toLowerCase()}`;
            }
            return 'stories';
          }
          if (id.includes('storybook-components')) {
            return 'storybook-components';
          }
        },
        // Better chunk file naming for cache busting and debugging
        chunkFileNames: (chunkInfo) => {
          const facadeModuleId = chunkInfo.facadeModuleId
            ? chunkInfo.facadeModuleId.split('/').pop().replace(/\.[^/.]+$/, '')
            : 'chunk';
          return `assets/${facadeModuleId}-[hash].js`;
        },
        // Entry file naming
        entryFileNames: 'assets/[name]-[hash].js',
        // Asset file naming
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name.split('.');
          const ext = info[info.length - 1];
          if (/png|jpe?g|svg|gif|tiff|bmp|ico/i.test(ext)) {
            return `assets/images/[name]-[hash][extname]`;
          }
          if (/woff2?|eot|ttf|otf/i.test(ext)) {
            return `assets/fonts/[name]-[hash][extname]`;
          }
          return `assets/[name]-[hash][extname]`;
        },
      };
      
      // Optimize chunk splitting with better defaults
      config.build.chunkSizeWarningLimit = 500;
      
      // Enable source maps for better debugging (optional, can be disabled for production)
      if (config.build.sourcemap !== false) {
        config.build.sourcemap = 'hidden'; // Generate source maps but don't include them in the bundle
      }
      
      // Optimize dependencies
      config.optimizeDeps = {
        ...config.optimizeDeps,
        include: [
          'react',
          'react-dom',
          '@storybook/react-vite',
        ],
        exclude: ['storybook-static'],
      };
    }
    return config;
  }
};

export default config;
