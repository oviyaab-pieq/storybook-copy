/**
 * Theme loader utility for resolving theme CSS URLs from CDN.
 * 
 * Themes are hosted on CDN and loaded dynamically at runtime.
 * This ensures themes work correctly in:
 * - Development (Vite dev server / Storybook)
 * - Production builds
 * - External projects consuming this library package
 */

// CDN base URL for PrimeReact themes
const THEME_CDN_BASE_URL = 'https://cdn.pieq.ai/preprod/prime-react-themes';

// Import theme hash (generated during build by vite-plugin-theme-hash)
// This file is created during the build process with the hashed theme filename
import { themeFileName } from '../themes/custom-orange/theme-hash';

/**
 * Gets the CDN URL for a theme CSS file based on the theme name.
 * 
 * Themes are loaded from CDN, allowing for independent updates and better caching.
 * The theme filename includes a build hash for cache busting (e.g., theme.abc12345.css).
 * 
 * @param themeName - The theme name ('orange' or 'black')
 * @returns The CDN URL path to the theme CSS file
 */
export function getThemeCssUrl(themeName: 'orange' | 'black'): string {
  // For orange theme, use the hashed filename; for others, use default theme.css
  if (themeName === 'orange') {
    // console.log(`${THEME_CDN_BASE_URL}/custom-${themeName}/${themeFileName}`);
    return `${THEME_CDN_BASE_URL}/custom-${themeName}/${themeFileName}`;
  }
  return `${THEME_CDN_BASE_URL}/custom-${themeName}/theme.css`;
}

export default getThemeCssUrl;

