import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { themeHashPlugin } from './vite-plugin-theme-hash';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), themeHashPlugin()],
  build: {
    lib: {
      entry: 'src/index.ts',
      name: 'PieqStorybookComponents',
      fileName: (format) => `index.${format}.js`,
    },
    rollupOptions: {
      external: ['react', 'react-dom'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
        },
      },
    },
    // Preserve TypeScript declarations
    emptyOutDir: false,
  },
});
