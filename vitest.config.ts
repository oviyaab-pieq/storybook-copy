import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/setup.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      include: ['src/components/**/*.tsx', 'src/utils/**/*.tsx'],
      exclude: [
        'src/story/**/*',
        'src/**/*.stories.tsx',
        'src/**/*.test.tsx',
        'src/**/*.spec.tsx',
        'src/main.tsx',
        'src/App.tsx',
        'src/index.ts',
        'node_modules/**',
        'dist/**',
        'storybook-static/**'
      ],
      thresholds: {
        global: {
          branches: 90,
          functions: 90,
          lines: 90,
          statements: 90
        }
      }
    },
    server: {
      deps: {
        inline: ['@pieq-insurance/api-lib']
      }
    }
  },
  resolve: {
    alias: {
      '@pieq-insurance/api-lib/errors': '@pieq-insurance/api-lib/dist/errors/index.js'
    }
  }
});
