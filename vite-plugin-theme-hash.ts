import { readFileSync, writeFileSync, copyFileSync } from 'fs';
import { join, dirname } from 'path';
import { createHash } from 'crypto';
import type { Plugin } from 'vite';

/**
 * Vite plugin to hash theme CSS files and generate a manifest file
 * that can be imported by themeLoader.ts
 */
export function themeHashPlugin(): Plugin {
  return {
    name: 'theme-hash',
    apply: 'build',
    buildStart() {
      // Generate hash file at build start to ensure it's available during the build
      const themePath = join(process.cwd(), 'src/themes/custom-orange/theme.css');
      const themeDir = dirname(themePath);
      const manifestPath = join(themeDir, 'theme-hash.ts');
      
      try {
        // Read the theme CSS file
        const themeContent = readFileSync(themePath, 'utf-8');
        
        // Generate hash using Vite's approach (content-based, short hash)
        // Vite typically uses the first 8 characters of a hash
        const hash = createHash('sha256')
          .update(themeContent)
          .digest('hex')
          .substring(0, 8);
        
        // Create hashed filename
        const hashedFileName = `theme.${hash}.css`;
        
        // Generate TypeScript file with the hash
        const manifestContent = `// Auto-generated during build - do not edit manually
export const themeHash = '${hash}';
export const themeFileName = '${hashedFileName}';
`;
        
        writeFileSync(manifestPath, manifestContent, 'utf-8');
        console.log(`✓ Theme hash generated: ${hash}`);
      } catch {
        // If theme file doesn't exist, create a default hash file
        const defaultContent = `// Auto-generated during build - do not edit manually
export const themeHash = '';
export const themeFileName = 'theme.css';
`;
        writeFileSync(manifestPath, defaultContent, 'utf-8');
        console.warn('Warning: Theme file not found, using default hash');
      }
    },
    writeBundle() {
      const themePath = join(process.cwd(), 'src/themes/custom-orange/theme.css');
      const themeDir = dirname(themePath);
      
      try {
        // Read the theme CSS file
        const themeContent = readFileSync(themePath, 'utf-8');
        
        // Generate hash using Vite's approach (content-based, short hash)
        const hash = createHash('sha256')
          .update(themeContent)
          .digest('hex')
          .substring(0, 8);
        
        // Create hashed filename
        const hashedFileName = `theme.${hash}.css`;
        const hashedFilePath = join(themeDir, hashedFileName);
        
        // Copy theme.css to the hashed filename
        copyFileSync(themePath, hashedFilePath);
        
        // Update the hash file with the final hash
        const manifestContent = `// Auto-generated during build - do not edit manually
export const themeHash = '${hash}';
export const themeFileName = '${hashedFileName}';
`;
        
        const manifestPath = join(themeDir, 'theme-hash.ts');
        writeFileSync(manifestPath, manifestContent, 'utf-8');
        
        console.log(`✓ Theme hashed: ${hashedFileName}`);
        console.log(`✓ Theme manifest updated: theme-hash.ts`);
      } catch (error) {
        console.error('Error hashing theme file:', error);
        throw error;
      }
    },
  };
}

