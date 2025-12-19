import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import '@testing-library/jest-dom';
import userEvent from '@testing-library/user-event';
import { User, Search } from 'lucide-react';
import OutlineTextarea, { OutlineTextareaProps } from '../components/common/OutlineTextarea';

// Mock ResizeObserver for tests
class ResizeObserverMock {
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
}

global.ResizeObserver = ResizeObserverMock as unknown as typeof ResizeObserver;

describe('OutlineTextarea Component', () => {
  const defaultProps: OutlineTextareaProps = {
    dataTestId: 'test-textarea',
    label: 'Test Label',
    placeholder: 'Test placeholder',
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('Rendering', () => {
    it('renders with basic props', () => {
      render(<OutlineTextarea {...defaultProps} />);
      
      expect(screen.getByTestId('test-textarea')).toBeInTheDocument();
      expect(screen.getByText('Test Label')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Test placeholder')).toBeInTheDocument();
    });

    it('renders without label', () => {
      render(<OutlineTextarea dataTestId="test-textarea" placeholder="Test placeholder" />);
      
      expect(screen.getByTestId('test-textarea')).toBeInTheDocument();
      expect(screen.queryByText('Test Label')).not.toBeInTheDocument();
    });

    it('renders with value', () => {
      render(<OutlineTextarea {...defaultProps} value="Initial text" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveValue('Initial text');
    });

    it('renders with defaultValue', () => {
      render(<OutlineTextarea {...defaultProps} defaultValue="Default text" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveValue('Default text');
    });

    it('applies custom className', () => {
      render(<OutlineTextarea {...defaultProps} className="custom-textarea" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveClass('custom-textarea');
    });

    it('applies containerClassName', () => {
      render(<OutlineTextarea {...defaultProps} containerClassName="custom-container" />);
      
      const container = screen.getByTestId('test-textarea').parentElement;
      expect(container).toHaveClass('custom-container');
    });
  });

  describe('Size Variants', () => {
    it('renders with small size', () => {
      render(<OutlineTextarea {...defaultProps} size="sm" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveClass('h-20', 'text-sm');
    });

    it('renders with medium size (default)', () => {
      render(<OutlineTextarea {...defaultProps} size="md" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveClass('h-24', 'text-base');
    });

    it('renders with large size', () => {
      render(<OutlineTextarea {...defaultProps} size="lg" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveClass('h-32', 'text-lg');
    });
  });

  describe('State Variants', () => {
    it('renders with error state', () => {
      render(<OutlineTextarea {...defaultProps} error={true} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveClass('border-[var(--error)]');
      expect(textarea).toHaveAttribute('aria-invalid', 'true');
    });

    it('renders without error state', () => {
      render(<OutlineTextarea {...defaultProps} error={false} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveAttribute('aria-invalid', 'false');
    });

    it('renders with disabled state', () => {
      render(<OutlineTextarea {...defaultProps} disabled={true} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toBeDisabled();
      expect(textarea).toHaveClass('disabled:cursor-not-allowed');
    });

    it('renders with required state', () => {
      render(<OutlineTextarea {...defaultProps} required={true} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveAttribute('aria-required', 'true');
      expect(screen.getByText('*')).toBeInTheDocument();
    });
  });

  describe('Icons', () => {
    it('renders with left icon', () => {
      render(
        <OutlineTextarea
          {...defaultProps}
          leftIcon={<User data-testid="left-icon" />}
        />
      );
      
      expect(screen.getByTestId('left-icon')).toBeInTheDocument();
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveClass('pl-10');
    });

    it('renders with right icon', () => {
      render(
        <OutlineTextarea
          {...defaultProps}
          rightIcon={<Search data-testid="right-icon" />}
        />
      );
      
      expect(screen.getByTestId('right-icon')).toBeInTheDocument();
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveClass('pr-10');
    });

    it('renders with both icons', () => {
      render(
        <OutlineTextarea
          {...defaultProps}
          leftIcon={<User data-testid="left-icon" />}
          rightIcon={<Search data-testid="right-icon" />}
        />
      );
      
      expect(screen.getByTestId('left-icon')).toBeInTheDocument();
      expect(screen.getByTestId('right-icon')).toBeInTheDocument();
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveClass('pl-10', 'pr-10');
    });

    it('does not render icons when not provided', () => {
      render(<OutlineTextarea {...defaultProps} />);
      
      expect(screen.queryByTestId('left-icon')).not.toBeInTheDocument();
      expect(screen.queryByTestId('right-icon')).not.toBeInTheDocument();
    });
  });

  describe('Resizable', () => {
    it('applies resize-none class when resizable is none', () => {
      render(<OutlineTextarea {...defaultProps} resizable="none" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveClass('resize-none');
    });

    it('applies resize-y class when resizable is vertical', () => {
      render(<OutlineTextarea {...defaultProps} resizable="vertical" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveClass('resize-y');
    });

    it('applies resize-x class when resizable is horizontal', () => {
      render(<OutlineTextarea {...defaultProps} resizable="horizontal" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveClass('resize-x');
    });

    it('applies resize class when resizable is both', () => {
      render(<OutlineTextarea {...defaultProps} resizable="both" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveClass('resize');
    });

    it('shows resize help text when resizable is not none', () => {
      render(<OutlineTextarea {...defaultProps} resizable="both" />);
      
      const helpText = screen.getByText(/This textarea can be resized/i);
      expect(helpText).toBeInTheDocument();
      expect(helpText).toHaveClass('sr-only');
    });
  });

  describe('Auto-Resize', () => {
    it('applies min-height when autoResize is enabled', () => {
      render(<OutlineTextarea {...defaultProps} autoResize={true} size="md" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      expect(textarea.style.minHeight).toBe('96px');
    });

    it('applies correct min-height for small size', () => {
      render(<OutlineTextarea {...defaultProps} autoResize={true} size="sm" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      expect(textarea.style.minHeight).toBe('80px');
    });

    it('applies correct min-height for large size', () => {
      render(<OutlineTextarea {...defaultProps} autoResize={true} size="lg" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      expect(textarea.style.minHeight).toBe('128px');
    });

    it('does not apply min-height when autoResize is disabled', () => {
      render(<OutlineTextarea {...defaultProps} autoResize={false} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      expect(textarea.style.minHeight).toBe('');
    });

    it('applies overflow-hidden when autoResize is enabled and not manually resized', () => {
      render(<OutlineTextarea {...defaultProps} autoResize={true} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveClass('overflow-hidden');
    });
  });

  describe('User Interactions', () => {
    it('calls onChange when text is entered', async () => {
      const handleChange = vi.fn();
      const user = userEvent.setup();
      
      render(<OutlineTextarea {...defaultProps} onChange={handleChange} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      await user.type(textarea, 'New text');
      
      expect(handleChange).toHaveBeenCalled();
      expect(textarea).toHaveValue('New text');
    });

    it('calls onInput when text is entered', async () => {
      const handleInput = vi.fn();
      const user = userEvent.setup();
      
      render(<OutlineTextarea {...defaultProps} onInput={handleInput} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      await user.type(textarea, 'Input text');
      
      expect(handleInput).toHaveBeenCalled();
    });

    it('calls onPaste when text is pasted', async () => {
      const handlePaste = vi.fn();
      const user = userEvent.setup();
      
      render(<OutlineTextarea {...defaultProps} onPaste={handlePaste} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      await user.click(textarea);
      await user.paste('Pasted text');
      
      expect(handlePaste).toHaveBeenCalled();
    });

    it('calls onFocus when textarea is focused', () => {
      const handleFocus = vi.fn();
      render(<OutlineTextarea {...defaultProps} onFocus={handleFocus} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      fireEvent.focus(textarea);
      
      expect(handleFocus).toHaveBeenCalled();
    });

    it('calls onBlur when textarea loses focus', () => {
      const handleBlur = vi.fn();
      render(<OutlineTextarea {...defaultProps} onBlur={handleBlur} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      fireEvent.focus(textarea);
      fireEvent.blur(textarea);
      
      expect(handleBlur).toHaveBeenCalled();
    });

    it('handles keyboard events', () => {
      const handleKeyDown = vi.fn();
      render(<OutlineTextarea {...defaultProps} onKeyDown={handleKeyDown} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      fireEvent.keyDown(textarea, { key: 'Enter' });
      
      expect(handleKeyDown).toHaveBeenCalled();
    });

    it('handles keyboard resize with Shift + Arrow keys when resizable and cursor at edge', () => {
      render(<OutlineTextarea {...defaultProps} resizable="both" value="" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      // Set cursor to start
      textarea.setSelectionRange(0, 0);
      
      fireEvent.keyDown(textarea, { key: 'ArrowDown', shiftKey: true });
      
      // Height should have changed when at edge
      expect(textarea.style.height).toBeTruthy();
    });

    it('allows text selection with Shift + Arrow keys when cursor is not at edge', () => {
      const handleKeyDown = vi.fn();
      render(<OutlineTextarea {...defaultProps} resizable="both" value="Some text here" onKeyDown={handleKeyDown} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      
      // Place cursor in the middle of text (not at edge)
      textarea.setSelectionRange(5, 5);
      textarea.focus();
      
      // Simulate Shift+Arrow key press
      fireEvent.keyDown(textarea, { key: 'ArrowRight', shiftKey: true });
      
      // onKeyDown should be called (allowing default text selection behavior)
      expect(handleKeyDown).toHaveBeenCalled();
      // Height should not have changed (no style set)
      expect(textarea.style.height).toBe('');
    });

    it('allows text selection with Shift + Arrow keys when there is existing selection', () => {
      const handleKeyDown = vi.fn();
      render(<OutlineTextarea {...defaultProps} resizable="both" value="Some text here" onKeyDown={handleKeyDown} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      
      // Create a selection (hasSelection will be true)
      textarea.setSelectionRange(0, 5);
      textarea.focus();
      
      // Simulate Shift+Arrow key press
      fireEvent.keyDown(textarea, { key: 'ArrowRight', shiftKey: true });
      
      // onKeyDown should be called (allowing default text selection behavior)
      expect(handleKeyDown).toHaveBeenCalled();
    });
  });

  describe('Controlled vs Uncontrolled', () => {
    it('works as controlled component', () => {
      const { rerender } = render(<OutlineTextarea {...defaultProps} value="Initial" />);
      
      let textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveValue('Initial');
      
      rerender(<OutlineTextarea {...defaultProps} value="Updated" />);
      
      textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveValue('Updated');
    });

    it('works as uncontrolled component', async () => {
      const user = userEvent.setup();
      render(<OutlineTextarea {...defaultProps} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      await user.type(textarea, 'User input');
      
      expect(textarea).toHaveValue('User input');
    });
  });

  describe('Accessibility', () => {
    it('has proper label association', () => {
      render(<OutlineTextarea {...defaultProps} />);
      
      const label = screen.getByText('Test Label');
      const textarea = screen.getByPlaceholderText('Test placeholder');
      
      expect(label).toHaveAttribute('for', 'textarea-test-textarea');
      expect(textarea).toHaveAttribute('id', 'textarea-test-textarea');
    });

    it('has proper aria-label when label is not provided', () => {
      render(<OutlineTextarea dataTestId="test-textarea" placeholder="Test placeholder" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      // When label is not provided, aria-label falls back to placeholder
      expect(textarea).toHaveAttribute('aria-label', 'Test placeholder');
    });

    it('has proper aria-label when label is provided', () => {
      render(<OutlineTextarea {...defaultProps} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveAttribute('aria-label', 'Test Label');
    });

    it('has proper aria-invalid when error is true', () => {
      render(<OutlineTextarea {...defaultProps} error={true} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveAttribute('aria-invalid', 'true');
    });

    it('has proper aria-required when required is true', () => {
      render(<OutlineTextarea {...defaultProps} required={true} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveAttribute('aria-required', 'true');
    });

    it('has proper aria-describedby when resizable', () => {
      render(<OutlineTextarea {...defaultProps} resizable="both" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveAttribute('aria-describedby', 'textarea-test-textarea-resize-help');
    });
  });

  describe('Custom Styling', () => {
    it('applies backgroundFillColor', () => {
      render(<OutlineTextarea {...defaultProps} backgroundFillColor="#f0f0f0" labelAboveBorder={false} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      expect(textarea.style.backgroundColor).toBe('rgb(240, 240, 240)');
      
      const label = screen.getByText('Test Label');
      expect(label).toHaveStyle({ backgroundColor: 'rgb(240, 240, 240)' });
    });

    it('applies borderColor', () => {
      render(<OutlineTextarea {...defaultProps} borderColor="#808080" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      expect(textarea.style.borderColor).toBe('rgb(128, 128, 128)');
    });

    it('applies custom style prop', () => {
      render(<OutlineTextarea {...defaultProps} style={{ fontSize: '16px' }} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      expect(textarea.style.fontSize).toBe('16px');
    });
  });

  describe('Theme Props', () => {
    it('applies theme styles from props', () => {
      render(
        <OutlineTextarea
          {...defaultProps}
          primaryColor="#ff0000"
          textColor="#ffffff"
          borderColor="#000000"
        />
      );
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      
      // Theme styles are applied as CSS variables
      expect(textarea).toHaveStyle({ '--primary': '#ff0000' });
    });
  });

  describe('Edge Cases', () => {
    it('handles empty value', () => {
      render(<OutlineTextarea {...defaultProps} value="" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveValue('');
    });

    it('handles undefined value', () => {
      render(<OutlineTextarea {...defaultProps} value={undefined} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveValue('');
    });

    it('handles very long text', () => {
      const longText = 'a'.repeat(1000);
      render(<OutlineTextarea {...defaultProps} value={longText} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveValue(longText);
    });

    it('handles multiline text', () => {
      const multilineText = 'Line 1\nLine 2\nLine 3';
      render(<OutlineTextarea {...defaultProps} value={multilineText} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveValue(multilineText);
    });

    it('handles special characters', () => {
      const specialText = 'Special chars: !@#$%^&*()_+-=[]{}|;:,.<>?';
      render(<OutlineTextarea {...defaultProps} value={specialText} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveValue(specialText);
    });
  });

  describe('HTML Attributes', () => {
    it('passes through standard textarea attributes', () => {
      render(
        <OutlineTextarea
          {...defaultProps}
          rows={5}
          cols={50}
          maxLength={100}
          minLength={10}
          readOnly={true}
          name="test-name"
        />
      );
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveAttribute('rows', '5');
      expect(textarea).toHaveAttribute('cols', '50');
      expect(textarea).toHaveAttribute('maxLength', '100');
      expect(textarea).toHaveAttribute('minLength', '10');
      expect(textarea).toHaveAttribute('readOnly');
      expect(textarea).toHaveAttribute('name', 'test-name');
    });
  });

  describe('Form Integration', () => {
    it('works with form submission', () => {
      const handleSubmit = vi.fn((e) => e.preventDefault());
      
      render(
        <form onSubmit={handleSubmit}>
          <OutlineTextarea {...defaultProps} name="description" />
          <button type="submit">Submit</button>
        </form>
      );
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      const submitButton = screen.getByText('Submit');
      
      fireEvent.change(textarea, { target: { value: 'Test description' } });
      fireEvent.click(submitButton);
      
      expect(handleSubmit).toHaveBeenCalled();
    });

    it('validates required field', () => {
      render(<OutlineTextarea {...defaultProps} required={true} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder');
      expect(textarea).toHaveAttribute('required');
    });
  });

  describe('Auto-Resize Behavior', () => {
    it('adjusts height on input when autoResize is enabled', async () => {
      const user = userEvent.setup();
      render(<OutlineTextarea {...defaultProps} autoResize={true} size="md" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      
      await user.type(textarea, 'Line 1\nLine 2\nLine 3\nLine 4\nLine 5');
      
      // Wait for auto-resize to complete
      await waitFor(() => {
        expect(textarea.style.height).toBeTruthy();
      });
    });

    it('adjusts height on paste when autoResize is enabled', async () => {
      const user = userEvent.setup();
      render(<OutlineTextarea {...defaultProps} autoResize={true} size="md" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      
      await user.click(textarea);
      await user.paste('Line 1\nLine 2\nLine 3');
      
      // Wait for auto-resize to complete
      await waitFor(() => {
        expect(textarea.style.height).toBeTruthy();
      }, { timeout: 1000 });
    });
  });

  describe('Manual Resize with Content', () => {
    it('enables text wrapping by default', () => {
      render(<OutlineTextarea {...defaultProps} value="Long text content" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      
      // Text wrapping should be enabled
      expect(textarea).toHaveAttribute('wrap', 'soft');
      expect(textarea.style.wordWrap).toBe('break-word');
      expect(textarea.style.whiteSpace).toBe('pre-wrap');
    });

    it('shows scrollbars when resizable (even without autoResize)', () => {
      render(
        <OutlineTextarea
          {...defaultProps}
          resizable="vertical"
          value="Line 1\nLine 2\nLine 3\nLine 4\nLine 5\nLine 6\nLine 7\nLine 8"
        />
      );
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      
      // When resizable (not autoResize), overflow should be auto to show scrollbars
      expect(textarea).toHaveClass('overflow-auto');
    });

    it('wraps text and shows scrollbars when content overflows', () => {
      render(
        <OutlineTextarea
          {...defaultProps}
          resizable="both"
          value="This is a long line of text that should wrap when the textarea is resized smaller. It contains enough content to overflow the textarea when resized to a smaller size."
        />
      );
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      
      // Check that text wrapping is enabled
      expect(textarea).toHaveAttribute('wrap', 'soft');
      expect(textarea.style.wordWrap).toBe('break-word');
      expect(textarea.style.whiteSpace).toBe('pre-wrap');
      
      // When resizable, overflow should be auto to allow scrollbars
      expect(textarea).toHaveClass('overflow-auto');
    });
  });

  describe('Focus-Grow Functionality', () => {
    it('initializes with fixed dimensions when focusGrow is enabled', async () => {
      render(<OutlineTextarea {...defaultProps} focusGrow={true} size="md" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      
      // Wait for initialization
      await waitFor(() => {
        expect(textarea.style.height).toBeTruthy();
        expect(textarea.style.width).toBeTruthy();
      }, { timeout: 1000 });
      
      // Should have fixed height and width
      const initialHeight = textarea.style.height;
      const initialWidth = textarea.style.width;
      expect(initialHeight).toBeTruthy();
      expect(initialWidth).toBeTruthy();
      
      // Should have overflow-auto when not focused
      expect(textarea).toHaveClass('overflow-auto');
    });

    it('grows to show all content when focused', async () => {
      const longContent = 'Line 1\nLine 2\nLine 3\nLine 4\nLine 5\nLine 6\nLine 7\nLine 8\nLine 9\nLine 10';
      render(<OutlineTextarea {...defaultProps} focusGrow={true} size="md" defaultValue={longContent} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      
      // Wait for initialization
      await waitFor(() => {
        expect(textarea.style.height).toBeTruthy();
      }, { timeout: 1000 });
      
      const initialHeight = textarea.style.height;
      
      // Focus the textarea
      fireEvent.focus(textarea);
      
      // Wait for height adjustment
      await waitFor(() => {
        const newHeight = textarea.style.height;
        expect(newHeight).toBeTruthy();
        // Height should be greater than or equal to initial height
        const initialHeightNum = parseInt(initialHeight);
        const newHeightNum = parseInt(newHeight);
        expect(newHeightNum).toBeGreaterThanOrEqual(initialHeightNum);
      }, { timeout: 1000 });
      
      // Should have overflow-hidden when focused
      expect(textarea).toHaveClass('overflow-hidden');
    });

    it('returns to fixed height when blurred', async () => {
      const longContent = 'Line 1\nLine 2\nLine 3\nLine 4\nLine 5\nLine 6\nLine 7\nLine 8';
      render(<OutlineTextarea {...defaultProps} focusGrow={true} size="md" defaultValue={longContent} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      
      // Wait for initialization
      await waitFor(() => {
        expect(textarea.style.height).toBeTruthy();
      }, { timeout: 1000 });
      
      const fixedHeight = textarea.style.height;
      
      // Focus the textarea
      fireEvent.focus(textarea);
      
      // Wait for growth
      await waitFor(() => {
        expect(textarea.style.height).toBeTruthy();
      }, { timeout: 1000 });
      
      // Blur the textarea
      fireEvent.blur(textarea);
      
      // Wait for return to fixed height
      await waitFor(() => {
        expect(textarea.style.height).toBe(fixedHeight);
      }, { timeout: 1000 });
      
      // Should have overflow-auto when unfocused
      expect(textarea).toHaveClass('overflow-auto');
    });

    it('maintains fixed width when focusGrow is enabled', async () => {
      render(<OutlineTextarea {...defaultProps} focusGrow={true} size="md" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      
      // Wait for initialization
      await waitFor(() => {
        expect(textarea.style.width).toBeTruthy();
      }, { timeout: 1000 });
      
      const fixedWidth = textarea.style.width;
      
      // Focus the textarea
      fireEvent.focus(textarea);
      
      // Wait a bit
      await waitFor(() => {
        expect(textarea.style.width).toBe(fixedWidth);
      }, { timeout: 1000 });
      
      // Blur the textarea
      fireEvent.blur(textarea);
      
      // Width should still be fixed
      await waitFor(() => {
        expect(textarea.style.width).toBe(fixedWidth);
      }, { timeout: 1000 });
    });

    it('grows dynamically while typing when focused', async () => {
      const user = userEvent.setup();
      render(<OutlineTextarea {...defaultProps} focusGrow={true} size="md" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      
      // Wait for initialization
      await waitFor(() => {
        expect(textarea.style.height).toBeTruthy();
      }, { timeout: 1000 });
      
      const initialHeight = textarea.style.height;
      
      // Focus and type
      await user.click(textarea);
      await user.type(textarea, 'Line 1\nLine 2\nLine 3\nLine 4\nLine 5');
      
      // Wait for dynamic growth
      await waitFor(() => {
        const newHeight = textarea.style.height;
        expect(newHeight).toBeTruthy();
        const initialHeightNum = parseInt(initialHeight);
        const newHeightNum = parseInt(newHeight);
        expect(newHeightNum).toBeGreaterThanOrEqual(initialHeightNum);
      }, { timeout: 1000 });
    });

    it('applies correct min-height based on size', async () => {
      render(<OutlineTextarea {...defaultProps} focusGrow={true} size="sm" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      
      // Wait for initialization
      await waitFor(() => {
        expect(textarea.style.minHeight).toBe('80px');
      }, { timeout: 1000 });
    });

    it('works with different sizes', async () => {
      const { rerender } = render(<OutlineTextarea {...defaultProps} focusGrow={true} size="sm" />);
      
      let textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      await waitFor(() => {
        expect(textarea.style.minHeight).toBe('80px');
      }, { timeout: 1000 });
      
      rerender(<OutlineTextarea {...defaultProps} focusGrow={true} size="md" />);
      textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      await waitFor(() => {
        expect(textarea.style.minHeight).toBe('96px');
      }, { timeout: 1000 });
      
      rerender(<OutlineTextarea {...defaultProps} focusGrow={true} size="lg" />);
      textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      await waitFor(() => {
        expect(textarea.style.minHeight).toBe('128px');
      }, { timeout: 1000 });
    });

    it('handles custom width with focusGrow', async () => {
      // Mock offsetWidth to return a realistic value for test environment
      const originalOffsetWidth = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetWidth');
      Object.defineProperty(HTMLElement.prototype, 'offsetWidth', {
        configurable: true,
        get: function() {
          // If width style is set, return that value, otherwise return 500
          const widthStyle = this.style.width;
          if (widthStyle && widthStyle !== '') {
            return parseFloat(widthStyle) || 500;
          }
          return 500;
        }
      });

      render(<OutlineTextarea {...defaultProps} focusGrow={true} size="md" width={500} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      
      // Wait for initialization - the component should set width from the width prop
      await waitFor(() => {
        // Width should be set from the width prop (500px)
        expect(textarea.style.width).toBe('500px');
      }, { timeout: 1000 });
      
      const initialWidth = textarea.style.width;
      expect(initialWidth).toBe('500px');
      
      // Focus and blur should maintain the same width
      fireEvent.focus(textarea);
      await waitFor(() => {
        expect(textarea.style.width).toBe(initialWidth);
      }, { timeout: 1000 });
      
      fireEvent.blur(textarea);
      await waitFor(() => {
        expect(textarea.style.width).toBe(initialWidth);
      }, { timeout: 1000 });
      
      // Restore original offsetWidth
      if (originalOffsetWidth) {
        Object.defineProperty(HTMLElement.prototype, 'offsetWidth', originalOffsetWidth);
      }
    });

    it('handles paste events with focusGrow', async () => {
      const user = userEvent.setup();
      const longContent = 'Line 1\nLine 2\nLine 3\nLine 4\nLine 5\nLine 6\nLine 7\nLine 8';
      render(<OutlineTextarea {...defaultProps} focusGrow={true} size="md" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      
      // Wait for initialization
      await waitFor(() => {
        expect(textarea.style.height).toBeTruthy();
      }, { timeout: 1000 });
      
      const initialHeight = textarea.style.height;
      
      // Focus and paste
      await user.click(textarea);
      await user.paste(longContent);
      
      // Wait for growth after paste
      await waitFor(() => {
        const newHeight = textarea.style.height;
        expect(newHeight).toBeTruthy();
        const initialHeightNum = parseInt(initialHeight);
        const newHeightNum = parseInt(newHeight);
        expect(newHeightNum).toBeGreaterThanOrEqual(initialHeightNum);
      }, { timeout: 1000 });
    });

    it('does not apply focusGrow behavior when focusGrow is false', () => {
      render(<OutlineTextarea {...defaultProps} focusGrow={false} size="md" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      
      // Should not have fixed width style
      expect(textarea.style.width).toBe('');
      
      // Should have w-full class
      expect(textarea).toHaveClass('w-full');
    });

    it('handles rapid focus/blur cycles', async () => {
      render(<OutlineTextarea {...defaultProps} focusGrow={true} size="md" defaultValue="Some content" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      
      // Wait for initialization
      await waitFor(() => {
        expect(textarea.style.height).toBeTruthy();
      }, { timeout: 1000 });
      
      const fixedHeight = textarea.style.height;
      
      // Rapid focus/blur cycles
      fireEvent.focus(textarea);
      fireEvent.blur(textarea);
      fireEvent.focus(textarea);
      fireEvent.blur(textarea);
      
      // Should eventually return to fixed height
      await waitFor(() => {
        expect(textarea.style.height).toBe(fixedHeight);
      }, { timeout: 1000 });
    });

    it('works with controlled value changes', async () => {
      const { rerender } = render(<OutlineTextarea {...defaultProps} focusGrow={true} size="md" value="Initial" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      
      // Wait for initialization
      await waitFor(() => {
        expect(textarea.style.height).toBeTruthy();
      }, { timeout: 1000 });
      
      // Focus
      fireEvent.focus(textarea);
      
      // Update value
      rerender(<OutlineTextarea {...defaultProps} focusGrow={true} size="md" value="Initial\nLine 2\nLine 3\nLine 4" />);
      
      // Should grow to accommodate new content
      await waitFor(() => {
        expect(textarea.style.height).toBeTruthy();
      }, { timeout: 1000 });
    });
  });

  describe('Explicit Height and Width Props', () => {
    it('applies explicit height when provided', () => {
      render(<OutlineTextarea {...defaultProps} height={200} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      expect(textarea.style.height).toBe('200px');
    });

    it('applies explicit width when provided', () => {
      render(<OutlineTextarea {...defaultProps} width={500} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      expect(textarea.style.width).toBe('500px');
    });

    it('applies explicit height as string', () => {
      render(<OutlineTextarea {...defaultProps} height="250px" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      expect(textarea.style.height).toBe('250px');
    });

    it('applies explicit width as string', () => {
      render(<OutlineTextarea {...defaultProps} width="600px" />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      expect(textarea.style.width).toBe('600px');
    });

    it('explicit height takes precedence over size prop', () => {
      render(<OutlineTextarea {...defaultProps} size="sm" height={300} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      expect(textarea.style.height).toBe('300px');
      // Should not have size class height
      expect(textarea).not.toHaveClass('h-20');
    });

    it('explicit width takes precedence over default width', () => {
      render(<OutlineTextarea {...defaultProps} width={400} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      expect(textarea.style.width).toBe('400px');
      // Should not have w-full class
      expect(textarea).not.toHaveClass('w-full');
    });

    it('works with focusGrow and explicit dimensions', async () => {
      render(<OutlineTextarea {...defaultProps} focusGrow={true} height={200} width={500} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      
      // Wait for initialization
      await waitFor(() => {
        expect(textarea.style.height).toBeTruthy();
        expect(textarea.style.width).toBeTruthy();
      }, { timeout: 1000 });
      
      // Width should be set to explicit value
      expect(textarea.style.width).toBe('500px');
      
      // Focus and blur should maintain width
      fireEvent.focus(textarea);
      await waitFor(() => {
        expect(textarea.style.width).toBe('500px');
      }, { timeout: 1000 });
      
      fireEvent.blur(textarea);
      await waitFor(() => {
        expect(textarea.style.width).toBe('500px');
      }, { timeout: 1000 });
    });

    it('applies both height and width together', () => {
      render(<OutlineTextarea {...defaultProps} height={180} width={550} />);
      
      const textarea = screen.getByPlaceholderText('Test placeholder') as HTMLTextAreaElement;
      expect(textarea.style.height).toBe('180px');
      expect(textarea.style.width).toBe('550px');
    });
  });
});
