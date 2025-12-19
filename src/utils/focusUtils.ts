/**
 * Focus management utilities for better accessibility and performance
 */

import React from 'react';

export interface FocusManager {
  readonly trapFocus: (container: HTMLElement) => () => void;
  readonly restoreFocus: (element: HTMLElement | null) => void;
  readonly getFocusableElements: (container: HTMLElement) => HTMLElement[];
  readonly focusFirstElement: (container: HTMLElement) => boolean;
  readonly focusLastElement: (container: HTMLElement) => boolean;
}

/**
 * Get all focusable elements within a container
 */
export const getFocusableElements = (container: HTMLElement): HTMLElement[] => {
  const focusableSelectors = [
    'button:not([disabled])',
    'input:not([disabled])',
    'textarea:not([disabled])',
    'select:not([disabled])',
    'a[href]',
    '[tabindex]:not([tabindex="-1"])',
    '[contenteditable="true"]',
    'details summary',
    'audio[controls]',
    'video[controls]',
  ].join(', ');
  
  return Array.from(container.querySelectorAll(focusableSelectors)) as HTMLElement[];
};

/**
 * Focus the first focusable element in a container
 */
export const focusFirstElement = (container: HTMLElement): boolean => {
  const focusableElements = getFocusableElements(container);
  if (focusableElements.length > 0) {
    focusableElements[0].focus();
    return true;
  }
  return false;
};

/**
 * Focus the last focusable element in a container
 */
export const focusLastElement = (container: HTMLElement): boolean => {
  const focusableElements = getFocusableElements(container);
  if (focusableElements.length > 0) {
    focusableElements[focusableElements.length - 1].focus();
    return true;
  }
  return false;
};

/**
 * Create a focus trap for a container element
 */
export const createFocusTrap = (container: HTMLElement): (() => void) => {
  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Tab') return;
    
    const focusableElements = getFocusableElements(container);
    if (focusableElements.length === 0) return;
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    if (event.shiftKey) {
      // Shift + Tab: going backwards
      if (document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      }
    } else {
      // Tab: going forwards
      if (document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }
  };
  
  document.addEventListener('keydown', handleKeyDown);
  
  // Return cleanup function
  return () => {
    document.removeEventListener('keydown', handleKeyDown);
  };
};

/**
 * Restore focus to a previously focused element
 */
export const restoreFocus = (element: HTMLElement | null, sync: boolean = false): void => {
  if (!element || typeof element.focus !== 'function') return;
  
  // Verify element is still in the DOM and focusable
  if (!document.body.contains(element)) return;
  
  // Check if element is disabled or hidden
  if (element instanceof HTMLInputElement || element instanceof HTMLButtonElement || element instanceof HTMLTextAreaElement) {
    if (element.disabled) return;
  }
  
  // Don't restore focus if element is already focused or user has moved focus elsewhere
  const currentActiveElement = document.activeElement;
  if (currentActiveElement === element) {
    // Already focused, no need to restore
    return;
  }
  
  if (sync) {
    // Synchronous focus restoration (for tests)
    element.focus({ preventScroll: true });
  } else {
    // Use requestAnimationFrame to ensure DOM is ready and React has finished rendering
    // This prevents focus issues with controlled inputs that re-render
    requestAnimationFrame(() => {
      // Double-check element is still valid before focusing
      if (element && document.body.contains(element)) {
        const activeElement = document.activeElement;
        // Only restore focus if body or no element is focused (user hasn't interacted yet)
        // This prevents stealing focus if user has already clicked elsewhere
        if (!activeElement || activeElement === document.body) {
          element.focus({ preventScroll: true });
        }
      }
    });
  }
};

/**
 * Focus management hook for React components
 */
export const useFocusManagement = () => {
  const previousActiveElement = React.useRef<HTMLElement | null>(null);
  
  const saveFocus = React.useCallback(() => {
    previousActiveElement.current = document.activeElement as HTMLElement;
  }, []);
  
  const restoreFocusCallback = React.useCallback((sync?: boolean) => {
    restoreFocus(previousActiveElement.current, sync);
  }, []);
  
  const trapFocus = React.useCallback((container: HTMLElement) => {
    return createFocusTrap(container);
  }, []);
  
  return {
    saveFocus,
    restoreFocus: restoreFocusCallback,
    trapFocus,
    getFocusableElements,
    focusFirstElement,
    focusLastElement,
  };
};
