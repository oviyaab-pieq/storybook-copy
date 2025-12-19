import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { applyTheme, getCurrentTheme } from '../contexts/themeUtils';

describe('Theme Utils', () => {
  beforeEach(() => {
    // Reset document theme before each test
    document.documentElement.removeAttribute('data-theme');
  });

  afterEach(() => {
    // Clean up after each test
    document.documentElement.removeAttribute('data-theme');
  });

  describe('applyTheme', () => {
    it('applies valid orange theme', () => {
      applyTheme('orange');
      expect(document.documentElement.getAttribute('data-theme')).toBe('orange');
    });

    it('applies valid black theme', () => {
      applyTheme('black');
      expect(document.documentElement.getAttribute('data-theme')).toBe('black');
    });

    it('falls back to orange for invalid theme', () => {
      // Mock console.warn to avoid noise in test output
      const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
      
      applyTheme('blue');
      expect(document.documentElement.getAttribute('data-theme')).toBe('orange');
      expect(consoleSpy).toHaveBeenCalledWith(
        'Invalid theme "blue". Falling back to "orange". Valid themes: orange, black'
      );
      
      consoleSpy.mockRestore();
    });

    it('falls back to orange for empty theme', () => {
      const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
      
      applyTheme('');
      expect(document.documentElement.getAttribute('data-theme')).toBe('orange');
      expect(consoleSpy).toHaveBeenCalledWith(
        'Invalid theme "". Falling back to "orange". Valid themes: orange, black'
      );
      
      consoleSpy.mockRestore();
    });

    it('falls back to orange for undefined theme', () => {
      const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
      
      // Test with a string that represents undefined
      applyTheme('undefined');
      expect(document.documentElement.getAttribute('data-theme')).toBe('orange');
      expect(consoleSpy).toHaveBeenCalledWith(
        'Invalid theme "undefined". Falling back to "orange". Valid themes: orange, black'
      );
      
      consoleSpy.mockRestore();
    });
  });

  describe('getCurrentTheme', () => {
    it('returns orange when no theme is set', () => {
      expect(getCurrentTheme()).toBe('orange');
    });

    it('returns orange when invalid theme is set', () => {
      document.documentElement.setAttribute('data-theme', 'blue');
      expect(getCurrentTheme()).toBe('orange');
    });

    it('returns orange when valid orange theme is set', () => {
      document.documentElement.setAttribute('data-theme', 'orange');
      expect(getCurrentTheme()).toBe('orange');
    });

    it('returns black when valid black theme is set', () => {
      document.documentElement.setAttribute('data-theme', 'black');
      expect(getCurrentTheme()).toBe('black');
    });
  });
});
