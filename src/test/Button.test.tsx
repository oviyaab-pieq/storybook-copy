import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom';
import Button from '../components/common/Button';
import { ThemeProvider } from '../contexts/ThemeContext';

describe('Button Component', () => {
  it('renders with default props', () => {
    render(<Button dataTestId="test-button">Click me</Button>);
    
    const button = screen.getByRole('button', { name: /click me/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass('py-[0.375rem]', 'px-[var(--padding-md)]', 'font-medium', 'cursor-pointer');
  });

  it('renders with contained variant by default', () => {
    render(<Button dataTestId="test-button">Click me</Button>);
    
    const button = screen.getByRole('button', { name: /click me/i });
    expect(button).toHaveClass('bg-[var(--primary)]', 'text-white', 'rounded-md');
  });

  it('renders with text variant', () => {
    render(<Button dataTestId="test-button" variant="text">Click me</Button>);
    
    const button = screen.getByRole('button', { name: /click me/i });
    expect(button).toHaveClass('text-[var(--primary)]');
    expect(button).not.toHaveClass('bg-[var(--primary)]');
  });

  it('renders with cell variant', () => {
    render(<Button dataTestId="test-button" variant="cell">Click me</Button>);
    
    const button = screen.getByRole('button', { name: /click me/i });
    expect(button).toHaveClass('py-[0.1875rem]', 'px-[var(--padding-xs)]');
  });

  it('applies custom className', () => {
    render(<Button dataTestId="test-button" className="custom-class">Click me</Button>);
    
    const button = screen.getByRole('button', { name: /click me/i });
    expect(button).toHaveClass('custom-class');
  });

  it('displays a left element when provided', () => {
    const TestIcon = () => <span data-testid="test-icon">★</span>;
    render(<Button dataTestId="test-button" leftElement={<TestIcon />}>Click me</Button>);
    
    expect(screen.getByTestId('test-icon')).toBeInTheDocument();
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('shows loading state when isLoading is true', () => {
    render(<Button dataTestId="test-button" isLoading>Click me</Button>);
    
    const button = screen.getByRole('button', { name: /loading/i });
    expect(button).toBeInTheDocument();
    
    // Check for the loading overlay
    const loadingOverlay = button.querySelector('.absolute.pointer-events-none.z-10.inset-0');
    expect(loadingOverlay).toBeInTheDocument();
    
    // Check for the Loader component (lucide-react icon)
    expect(loadingOverlay?.querySelector('svg')).toBeInTheDocument();
  });

  it('does not show loading overlay when isLoading is false', () => {
    render(<Button dataTestId="test-button" isLoading={false}>Click me</Button>);
    
    const button = screen.getByRole('button', { name: /click me/i });
    const loadingOverlay = button.querySelector('.absolute.pointer-events-none.z-10.inset-0');
    expect(loadingOverlay).not.toBeInTheDocument();
  });

  it('handles click events', () => {
    const handleClick = vi.fn();
    render(<Button dataTestId="test-button" onClick={handleClick}>Click me</Button>);
    
    const button = screen.getByRole('button', { name: /click me/i });
    fireEvent.click(button);
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('applies disabled state correctly', () => {
    render(<Button dataTestId="test-button" disabled>Click me</Button>);
    
    const button = screen.getByRole('button', { name: /click me/i });
    expect(button).toBeDisabled();
    expect(button).toHaveClass('disabled:opacity-[var(--opacity-disabled)]', 'disabled:cursor-not-allowed');
  });

  it('does not trigger click when disabled', () => {
    const handleClick = vi.fn();
    render(<Button dataTestId="test-button" disabled onClick={handleClick}>Click me</Button>);
    
    const button = screen.getByRole('button', { name: /click me/i });
    fireEvent.click(button);
    
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('forwards additional button props', () => {
    render(
      <Button 
        dataTestId="test-button"
        type="submit" 
        aria-label="Submit form"
      >
        Submit
      </Button>
    );
    
    const button = screen.getByTestId('test-button');
    expect(button).toHaveAttribute('type', 'submit');
    expect(button).toHaveAttribute('aria-label', 'Submit form');
  });

  it('renders without children', () => {
    render(<Button dataTestId="test-button" />);
    
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
    // The button should be empty when no children
    expect(button.textContent).toBe('');
  });

  it('combines left element and loading state correctly', () => {
    const TestIcon = () => <span data-testid="test-icon">★</span>;
    render(<Button dataTestId="test-button" leftElement={<TestIcon />} isLoading>Click me</Button>);
    
    expect(screen.getByTestId('test-icon')).toBeInTheDocument();
    expect(screen.getByText('Click me')).toBeInTheDocument();
    
    const button = screen.getByRole('button', { name: /loading/i });
    const loadingOverlay = button.querySelector('.absolute.pointer-events-none.z-10.inset-0');
    expect(loadingOverlay).toBeInTheDocument();
  });

  describe('Accessibility', () => {
    it('has proper button role', () => {
      render(<Button dataTestId="test-button">Click me</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toBeInTheDocument();
    });

    it('supports aria-label', () => {
      render(<Button dataTestId="test-button" aria-label="Custom label">Click me</Button>);
      
      const button = screen.getByLabelText('Custom label');
      expect(button).toBeInTheDocument();
    });

    it('supports keyboard navigation', () => {
      const handleClick = vi.fn();
      render(<Button dataTestId="test-button" onClick={handleClick}>Click me</Button>);
      
      const button = screen.getByRole('button', { name: /click me/i });
      button.focus();
      
      fireEvent.keyDown(button, { key: 'Enter', code: 'Enter' });
      fireEvent.keyDown(button, { key: ' ', code: 'Space' });
      
      // Note: React Testing Library doesn't automatically trigger click events
      // for Enter/Space on buttons, but the browser does. This tests that
      // the button can receive focus.
      expect(button).toHaveFocus();
    });
  });

  describe('Theme Integration', () => {
    it('renders with orange theme by default', () => {
      render(
        <ThemeProvider defaultThemeName="orange">
          <Button dataTestId="test-button">Orange Button</Button>
        </ThemeProvider>
      );
      
      const button = screen.getByTestId('test-button');
      expect(button).toBeInTheDocument();
    });

    it('renders with black theme', () => {
      render(
        <ThemeProvider defaultThemeName="black">
          <Button dataTestId="test-button">Black Button</Button>
        </ThemeProvider>
      );
      
      const button = screen.getByTestId('test-button');
      expect(button).toBeInTheDocument();
    });

    it('applies custom primary colors', () => {
      render(
        <Button 
          dataTestId="test-button"
          primaryColor="#ff0000"
          primaryHoverColor="#cc0000"
          textColor="#ffffff"
        >
          Custom Button
        </Button>
      );
      
      const button = screen.getByTestId('test-button');
      expect(button).toHaveStyle('--primary: #ff0000');
      expect(button).toHaveStyle('--primary-hover: #cc0000');
      expect(button).toHaveStyle('--text-primary: #ffffff');
    });

    it('applies custom background and border colors', () => {
      render(
        <Button 
          dataTestId="test-button"
          backgroundColor="#f0f0f0"
          borderColor="#333333"
          textColor="#000000"
        >
          Custom Button
        </Button>
      );
      
      const button = screen.getByTestId('test-button');
      expect(button).toHaveStyle('--bg-primary: #f0f0f0');
      expect(button).toHaveStyle('--input-border: #333333');
      expect(button).toHaveStyle('--text-primary: #000000');
    });

    it('applies custom state colors', () => {
      render(
        <Button 
          dataTestId="test-button"
          errorColor="#ff0000"
          successColor="#00ff00"
        >
          Custom Button
        </Button>
      );
      
      const button = screen.getByTestId('test-button');
      expect(button).toHaveStyle('--error: #ff0000');
      expect(button).toHaveStyle('--success: #00ff00');
    });

    it('merges theme props with existing styles', () => {
      render(
        <Button 
          dataTestId="test-button"
          primaryColor="#ff0000"
          backgroundColor="#f0f0f0"
          borderColor="#333333"
          style={{ fontSize: '16px' }}
        >
          Custom Button
        </Button>
      );
      
      const button = screen.getByTestId('test-button');
      expect(button).toHaveAttribute('style');
      const style = button.getAttribute('style');
      expect(style).toContain('--primary: #ff0000');
      expect(style).toContain('--bg-primary: #f0f0f0');
      expect(style).toContain('--input-border: #333333');
      expect(button).toHaveStyle('font-size: 16px');
    });

    it('handles partial theme props', () => {
      render(
        <Button 
          dataTestId="test-button"
          primaryColor="#ff0000"
          textColor="#ffffff"
        >
          Custom Button
        </Button>
      );
      
      const button = screen.getByTestId('test-button');
      expect(button).toHaveStyle('--primary: #ff0000');
      expect(button).toHaveStyle('--text-primary: #ffffff');
      // Other theme props should not be applied
      const computedStyle = window.getComputedStyle(button);
      expect(computedStyle.getPropertyValue('--primary-hover')).toBe('');
      expect(computedStyle.getPropertyValue('--primary-active')).toBe('');
    });

    it('works with global theme and component-level overrides', () => {
      render(
        <ThemeProvider defaultThemeName="orange">
          <Button 
            dataTestId="test-button"
            primaryColor="#ff0000"
            textColor="#ffffff"
          >
            Custom Button
          </Button>
        </ThemeProvider>
      );
      
      const button = screen.getByTestId('test-button');
      // Component-level overrides should take precedence
      expect(button).toHaveStyle('--primary: #ff0000');
      expect(button).toHaveStyle('--text-primary: #ffffff');
    });

    it('maintains existing functionality with theme props', () => {
      const handleClick = vi.fn();
      render(
        <Button 
          dataTestId="test-button"
          onClick={handleClick}
          primaryColor="#ff0000"
          textColor="#ffffff"
        >
          Themed Button
        </Button>
      );
      
      const button = screen.getByTestId('test-button');
      
      // Theme props should be applied
      expect(button).toHaveStyle('--primary: #ff0000');
      expect(button).toHaveStyle('--text-primary: #ffffff');
      
      // Existing functionality should work
      fireEvent.click(button);
      expect(handleClick).toHaveBeenCalled();
    });

    it('handles all theme props together', () => {
      render(
        <Button 
          dataTestId="test-button"
          primaryColor="#ff0000"
          primaryHoverColor="#cc0000"
          primaryActiveColor="#990000"
          textColor="#ffffff"
          textSecondaryColor="#cccccc"
          backgroundColor="#f0f0f0"
          backgroundHoverColor="#e0e0e0"
          borderColor="#333333"
          borderFocusColor="#00ff00"
          errorColor="#ff0000"
          successColor="#00ff00"
          warningColor="#ffff00"
          infoColor="#0000ff"
        >
          Full Theme Button
        </Button>
      );
      
      const button = screen.getByTestId('test-button');
      
      // All theme props should be applied
      expect(button).toHaveStyle('--primary: #ff0000');
      expect(button).toHaveStyle('--primary-hover: #cc0000');
      expect(button).toHaveStyle('--primary-active: #990000');
      expect(button).toHaveStyle('--text-primary: #ffffff');
      expect(button).toHaveStyle('--text-secondary: #cccccc');
      expect(button).toHaveStyle('--bg-primary: #f0f0f0');
      expect(button).toHaveStyle('--bg-hover: #e0e0e0');
      expect(button).toHaveStyle('--input-border: #333333');
      expect(button).toHaveStyle('--border-focus: #00ff00');
      expect(button).toHaveStyle('--error: #ff0000');
      expect(button).toHaveStyle('--success: #00ff00');
      expect(button).toHaveStyle('--warning: #ffff00');
      expect(button).toHaveStyle('--info: #0000ff');
    });
  });
});
