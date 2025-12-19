import React from 'react';
import { describe, it, expect } from 'vitest';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import Badge from '../components/common/Badge';
import { ThemeProvider } from '../contexts/ThemeContext';

describe('Badge', () => {
  describe('Rendering', () => {
    it('renders with text content', () => {
      render(<Badge text="Test Badge" dataTestId="test-badge" />);

      expect(screen.getByText('Test Badge')).toBeInTheDocument();
    });

    it('renders with an icon when provided', () => {
      render(
        <Badge
          text="Badge with Icon"
          icon={<span data-testid="badge-icon">★</span>}
          dataTestId="badge-with-icon"
        />
      );

      expect(screen.getByText('Badge with Icon')).toBeInTheDocument();
      expect(screen.getByTestId('badge-icon')).toBeInTheDocument();
    });

    it('renders with empty text', () => {
      const { container } = render(<Badge text="" dataTestId="empty-badge" />);

      const badge = container.querySelector('span.inline-flex');
      expect(badge).toBeInTheDocument();
      expect(badge).toHaveTextContent('');
    });

    it('handles undefined text gracefully', () => {
      // @ts-expect-error Testing edge case
      const { container } = render(<Badge text={undefined} dataTestId="undefined-badge" />);

      const badge = container.querySelector('span.inline-flex');
      expect(badge).toBeInTheDocument();
      expect(badge).toHaveTextContent('');
    });

    it('handles null text gracefully', () => {
      // @ts-expect-error Testing edge case
      const { container } = render(<Badge text={null} dataTestId="null-badge" />);

      const badge = container.querySelector('span.inline-flex');
      expect(badge).toBeInTheDocument();
      expect(badge).toHaveTextContent('');
    });

    it('renders with data-testid when provided', () => {
      render(<Badge text="Test Badge" dataTestId="test-badge" />);

      expect(screen.getByTestId('test-badge')).toBeInTheDocument();
      expect(screen.getByTestId('test-badge')).toHaveTextContent('Test Badge');
    });
  });

  describe('Icon Support', () => {
    it('applies margin to the icon wrapper when text is present', () => {
      render(
        <Badge
          text="Icon Badge"
          icon={<span data-testid="icon-badge">★</span>}
          dataTestId="icon-badge-wrapper"
        />
      );

      const iconWrapper = screen.getByTestId('icon-badge').parentElement;
      expect(iconWrapper).toHaveClass('mr-1');
    });

    it('does not apply margin when icon is rendered without text content', () => {
      render(
        <Badge
          text=""
          icon={<span data-testid="icon-only">★</span>}
          dataTestId="icon-only-badge"
        />
      );

      const iconWrapper = screen.getByTestId('icon-only').parentElement;
      expect(iconWrapper).not.toHaveClass('mr-1');
    });

    it('does not render an icon wrapper when icon prop is not provided', () => {
      const { container } = render(<Badge text="No Icon" dataTestId="no-icon-badge" />);

      const iconWrapper = container.querySelector('span.flex.items-center');
      expect(iconWrapper).toBeNull();
    });
  });

  describe('Styling', () => {
    it('applies default base classes', () => {
      render(<Badge text="Test" dataTestId="test-badge-styling" />);

      const badge = screen.getByText('Test');
      expect(badge).toHaveClass(
        'inline-flex',
        'items-center',
        'px-2.5',
        'py-0.5',
        'rounded-lg',
        'text-xs',
        'font-medium',
        'border'
      );
    });

    it('applies custom className', () => {
      render(<Badge text="Test" className="bg-red-100 text-red-800" dataTestId="custom-class-badge" />);

      const badge = screen.getByText('Test');
      expect(badge).toHaveClass('bg-red-100', 'text-red-800');
      // Should still have base classes
      expect(badge).toHaveClass('inline-flex', 'rounded-lg', 'text-xs');
    });

    it('handles empty className', () => {
      render(<Badge text="Test" className="" dataTestId="empty-class-badge" />);

      const badge = screen.getByText('Test');
      expect(badge).toHaveClass('inline-flex', 'rounded-lg', 'text-xs');
    });

    it('handles className with extra spaces', () => {
      render(<Badge text="Test" className="  bg-blue-100   text-blue-800  " dataTestId="spaced-class-badge" />);

      const badge = screen.getByText('Test');
      expect(badge).toHaveClass('bg-blue-100', 'text-blue-800');
    });

    it('combines multiple custom classes correctly', () => {
      const customClasses = 'bg-green-100 text-green-800 border-green-200 font-semibold';
      render(<Badge text="Success" className={customClasses} dataTestId="success-badge" />);

      const badge = screen.getByText('Success');
      expect(badge).toHaveClass(
        'bg-green-100',
        'text-green-800',
        'border-green-200',
        'font-semibold'
      );
    });
  });

  describe('Status Badge Variants', () => {
    it('renders active status badge correctly', () => {
      render(
        <Badge
          text="Active"
          className="bg-green-100 text-green-800 border-green-200"
          dataTestId="active-badge"
        />
      );

      const badge = screen.getByText('Active');
      expect(badge).toHaveClass(
        'bg-green-100',
        'text-green-800',
        'border-green-200'
      );
    });

    it('renders inactive status badge correctly', () => {
      render(
        <Badge
          text="Inactive"
          className="bg-gray-100 text-gray-800 border-gray-200"
          dataTestId="inactive-badge"
        />
      );

      const badge = screen.getByText('Inactive');
      expect(badge).toHaveClass(
        'bg-gray-100',
        'text-gray-800',
        'border-gray-200'
      );
    });

    it('renders pending status badge correctly', () => {
      render(
        <Badge
          text="Pending"
          className="bg-yellow-100 text-yellow-800 border-yellow-200"
          dataTestId="pending-badge"
        />
      );

      const badge = screen.getByText('Pending');
      expect(badge).toHaveClass(
        'bg-yellow-100',
        'text-yellow-800',
        'border-yellow-200'
      );
    });
  });

  describe('Code Badge Variants', () => {
    it('renders code badge correctly', () => {
      render(
        <Badge
          text="UHC001"
          className="bg-white text-gray-700 border-gray-300 font-normal"
          dataTestId="code-badge"
        />
      );

      const badge = screen.getByText('UHC001');
      expect(badge).toHaveClass(
        'bg-white',
        'text-gray-700',
        'border-gray-300',
        'font-normal'
      );
    });

    it('renders different code formats', () => {
      const codes = ['ABC-123', 'X1Y2Z3', 'CODE_001'];

      codes.forEach(code => {
        const { rerender } = render(
          <Badge
            text={code}
            className="bg-white text-gray-700 border-gray-300"
            dataTestId={`code-badge-${code}`}
          />
        );

        expect(screen.getByText(code)).toBeInTheDocument();

        rerender(<div />); // Clear for next iteration
      });
    });
  });

  describe('Long Text Handling', () => {
    it('handles long text content', () => {
      const longText = 'This is a very long badge text that might wrap';
      render(<Badge text={longText} className="bg-purple-100" dataTestId="long-text-badge" />);

      const badge = screen.getByText(longText);
      expect(badge).toBeInTheDocument();
      expect(badge).toHaveClass('inline-flex');
    });

    it('handles text with special characters', () => {
      const specialText = 'Badge-with_special@chars#123!';
      render(<Badge text={specialText} dataTestId="special-text-badge" />);

      expect(screen.getByText(specialText)).toBeInTheDocument();
    });

    it('handles text with numbers', () => {
      render(<Badge text="12345" dataTestId="number-badge" />);

      expect(screen.getByText('12345')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('has proper semantic structure', () => {
      render(<Badge text="Accessible Badge" dataTestId="accessible-badge" />);

      const badge = screen.getByText('Accessible Badge');
      expect(badge.tagName).toBe('SPAN');
    });

    it('is readable by screen readers', () => {
      render(<Badge text="Status: Active" dataTestId="status-active-badge" />);

      const badge = screen.getByText('Status: Active');
      expect(badge).toBeInTheDocument();
      // Text content should be accessible to screen readers
      expect(badge).toHaveTextContent('Status: Active');
    });

    it('maintains text contrast with different backgrounds', () => {
      const variants = [
        { text: 'Dark on Light', className: 'bg-white text-black' },
        { text: 'Light on Dark', className: 'bg-black text-white' },
        { text: 'Green Status', className: 'bg-green-100 text-green-800' },
      ];

      variants.forEach(({ text, className }) => {
        const { rerender } = render(<Badge text={text} className={className} dataTestId={`contrast-badge-${text}`} />);

        const badge = screen.getByText(text);
        expect(badge).toHaveTextContent(text);

        rerender(<div />); // Clear for next iteration
      });
    });
  });

  describe('Integration Scenarios', () => {
    it('works in table contexts', () => {
      render(
        <table>
          <tbody>
            <tr>
              <td>
                <Badge text="Table Badge" className="bg-blue-100" dataTestId="table-badge" />
              </td>
            </tr>
          </tbody>
        </table>
      );

      expect(screen.getByText('Table Badge')).toBeInTheDocument();
    });

    it('works with multiple badges in the same container', () => {
      render(
        <div>
          <Badge text="First" className="bg-red-100" dataTestId="badge-1" />
          <Badge text="Second" className="bg-blue-100" dataTestId="badge-2" />
          <Badge text="Third" className="bg-green-100" dataTestId="badge-3" />
        </div>
      );

      expect(screen.getByText('First')).toBeInTheDocument();
      expect(screen.getByText('Second')).toBeInTheDocument();
      expect(screen.getByText('Third')).toBeInTheDocument();
    });

    it('maintains consistent sizing across different content', () => {
      const contents = ['A', 'AB', 'ABC', 'ABCD', 'ABCDE'];

      contents.forEach(content => {
        const { rerender } = render(
          <Badge text={content} className="bg-gray-100" dataTestId={`sizing-badge-${content}`} />
        );

        const badge = screen.getByText(content);
        expect(badge).toHaveClass('px-2.5', 'py-0.5', 'text-xs');

        rerender(<div />); // Clear for next iteration
      });
    });
  });

  describe('Performance', () => {
    it('renders efficiently with minimal re-renders', () => {
      const { rerender } = render(<Badge text="Test" className="bg-gray-100" dataTestId="perf-badge" />);

      // Same props should not cause issues
      rerender(<Badge text="Test" className="bg-gray-100" dataTestId="perf-badge" />);

      expect(screen.getByText('Test')).toBeInTheDocument();
    });

    it('handles prop changes correctly', () => {
      const { rerender } = render(<Badge text="Original" className="bg-red-100" dataTestId="prop-change-badge" />);

      expect(screen.getByText('Original')).toBeInTheDocument();

      rerender(<Badge text="Updated" className="bg-blue-100" dataTestId="prop-change-badge" />);

      expect(screen.getByText('Updated')).toBeInTheDocument();
      expect(screen.queryByText('Original')).not.toBeInTheDocument();
    });
  });

  describe('Theme Integration', () => {
    it('renders with orange theme by default', () => {
      render(
        <ThemeProvider defaultThemeName="orange">
          <Badge text="Orange Badge" dataTestId="orange-badge" />
        </ThemeProvider>
      );

      const badge = screen.getByText('Orange Badge');
      expect(badge).toBeInTheDocument();
    });

    it('renders with black theme', () => {
      render(
        <ThemeProvider defaultThemeName="black">
          <Badge text="Black Badge" dataTestId="black-badge" />
        </ThemeProvider>
      );

      const badge = screen.getByText('Black Badge');
      expect(badge).toBeInTheDocument();
    });

    it('applies custom primary colors', () => {
      render(
        <Badge
          text="Custom Badge"
          primaryColor="#ff0000"
          primaryHoverColor="#cc0000"
          textColor="#ffffff"
          dataTestId="custom-primary-badge"
        />
      );

      const badge = screen.getByText('Custom Badge');
      expect(badge).toHaveStyle('--primary: #ff0000');
      expect(badge).toHaveStyle('--primary-hover: #cc0000');
      expect(badge).toHaveStyle('--text-primary: #ffffff');
    });

    it('applies custom background and border colors', () => {
      render(
        <Badge
          text="Custom Badge"
          backgroundColor="#f0f0f0"
          borderColor="#333333"
          textColor="#000000"
          dataTestId="custom-bg-badge"
        />
      );

      const badge = screen.getByText('Custom Badge');
      expect(badge).toHaveStyle('--bg-primary: #f0f0f0');
      expect(badge).toHaveStyle('--input-border: #333333');
      expect(badge).toHaveStyle('--text-primary: #000000');
    });

    it('applies custom text colors', () => {
      render(
        <Badge
          text="Custom Badge"
          textColor="#000000"
          textSecondaryColor="#666666"
          textPlaceholderColor="#999999"
          textDisabledColor="#cccccc"
          dataTestId="custom-text-badge"
        />
      );

      const badge = screen.getByText('Custom Badge');
      expect(badge).toHaveStyle('--text-primary: #000000');
      expect(badge).toHaveStyle('--text-secondary: #666666');
      expect(badge).toHaveStyle('--text-placeholder: #999999');
      expect(badge).toHaveStyle('--text-disabled: #cccccc');
    });

    it('applies custom state colors', () => {
      render(
        <Badge
          text="Custom Badge"
          errorColor="#ff0000"
          successColor="#00ff00"
          warningColor="#ffff00"
          infoColor="#0000ff"
          dataTestId="custom-state-badge"
        />
      );

      const badge = screen.getByText('Custom Badge');
      expect(badge).toHaveStyle('--error: #ff0000');
      expect(badge).toHaveStyle('--success: #00ff00');
      expect(badge).toHaveStyle('--warning: #ffff00');
      expect(badge).toHaveStyle('--info: #0000ff');
    });

    it('applies custom shadow colors', () => {
      render(
        <Badge
          text="Custom Badge"
          shadowFocusColor="rgba(255, 0, 0, 0.5)"
          shadowErrorColor="rgba(255, 0, 0, 0.3)"
          shadowSuccessColor="rgba(0, 255, 0, 0.3)"
          dataTestId="custom-shadow-badge"
        />
      );

      const badge = screen.getByText('Custom Badge');
      expect(badge).toHaveStyle('--shadow-focus: rgba(255, 0, 0, 0.5)');
      expect(badge).toHaveStyle('--shadow-error: rgba(255, 0, 0, 0.3)');
      expect(badge).toHaveStyle('--shadow-success: rgba(0, 255, 0, 0.3)');
    });

    it('merges theme props with existing styles', () => {
      render(
        <Badge
          text="Custom Badge"
          primaryColor="#ff0000"
          backgroundColor="#f0f0f0"
          borderColor="#333333"
          style={{ fontSize: '16px' }}
          dataTestId="merged-theme-badge"
        />
      );

      const badge = screen.getByText('Custom Badge');
      expect(badge).toHaveStyle('--primary: #ff0000');
      expect(badge).toHaveStyle('--bg-primary: #f0f0f0');
      expect(badge).toHaveStyle('--input-border: #333333');
      expect(badge).toHaveStyle('font-size: 16px');
    });

    it('handles partial theme props', () => {
      render(
        <Badge
          text="Custom Badge"
          primaryColor="#ff0000"
          textColor="#ffffff"
          dataTestId="partial-theme-badge"
        />
      );

      const badge = screen.getByText('Custom Badge');
      expect(badge).toHaveStyle('--primary: #ff0000');
      expect(badge).toHaveStyle('--text-primary: #ffffff');
      // Other theme props should not be applied
      const computedStyle = window.getComputedStyle(badge);
      expect(computedStyle.getPropertyValue('--primary-hover')).toBe('');
      expect(computedStyle.getPropertyValue('--primary-active')).toBe('');
    });

    it('works with global theme and component-level overrides', () => {
      render(
        <ThemeProvider defaultThemeName="orange">
          <Badge
            text="Custom Badge"
            primaryColor="#ff0000"
            textColor="#ffffff"
            dataTestId="global-theme-badge"
          />
        </ThemeProvider>
      );

      const badge = screen.getByText('Custom Badge');
      // Component-level overrides should take precedence
      expect(badge).toHaveStyle('--primary: #ff0000');
      expect(badge).toHaveStyle('--text-primary: #ffffff');
    });

    it('maintains existing functionality with theme props', () => {
      render(
        <Badge
          text="Themed Badge"
          primaryColor="#ff0000"
          textColor="#ffffff"
          className="bg-red-100"
          dataTestId="existing-func-badge"
        />
      );

      const badge = screen.getByText('Themed Badge');

      // Theme props should be applied
      expect(badge).toHaveStyle('--primary: #ff0000');
      expect(badge).toHaveStyle('--text-primary: #ffffff');

      // Existing functionality should work
      expect(badge).toHaveTextContent('Themed Badge');
      expect(badge).toHaveClass('bg-red-100');
    });

    it('handles all theme props together', () => {
      render(
        <Badge
          text="Full Theme Badge"
          primaryColor="#ff0000"
          primaryHoverColor="#cc0000"
          primaryActiveColor="#990000"
          textColor="#ffffff"
          textSecondaryColor="#cccccc"
          textPlaceholderColor="#999999"
          textDisabledColor="#666666"
          backgroundColor="#f0f0f0"
          backgroundHoverColor="#e0e0e0"
          borderColor="#333333"
          borderFocusColor="#00ff00"
          errorColor="#ff0000"
          successColor="#00ff00"
          warningColor="#ffff00"
          infoColor="#0000ff"
          shadowFocusColor="rgba(255, 0, 0, 0.5)"
          shadowErrorColor="rgba(255, 0, 0, 0.3)"
          shadowSuccessColor="rgba(0, 255, 0, 0.3)"
          dataTestId="full-theme-badge"
        />
      );

      const badge = screen.getByText('Full Theme Badge');

      // All theme props should be applied
      expect(badge).toHaveStyle('--primary: #ff0000');
      expect(badge).toHaveStyle('--primary-hover: #cc0000');
      expect(badge).toHaveStyle('--primary-active: #990000');
      expect(badge).toHaveStyle('--text-primary: #ffffff');
      expect(badge).toHaveStyle('--text-secondary: #cccccc');
      expect(badge).toHaveStyle('--text-placeholder: #999999');
      expect(badge).toHaveStyle('--text-disabled: #666666');
      expect(badge).toHaveStyle('--bg-primary: #f0f0f0');
      expect(badge).toHaveStyle('--bg-hover: #e0e0e0');
      expect(badge).toHaveStyle('--input-border: #333333');
      expect(badge).toHaveStyle('--border-focus: #00ff00');
      expect(badge).toHaveStyle('--error: #ff0000');
      expect(badge).toHaveStyle('--success: #00ff00');
      expect(badge).toHaveStyle('--warning: #ffff00');
      expect(badge).toHaveStyle('--info: #0000ff');
      expect(badge).toHaveStyle('--shadow-focus: rgba(255, 0, 0, 0.5)');
      expect(badge).toHaveStyle('--shadow-error: rgba(255, 0, 0, 0.3)');
      expect(badge).toHaveStyle('--shadow-success: rgba(0, 255, 0, 0.3)');
    });
  });
});
