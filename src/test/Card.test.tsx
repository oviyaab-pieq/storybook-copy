import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import Card, { CardContainer } from '../components/common/Card';
import { Package } from 'lucide-react';
import { ThemeProvider } from '../contexts/ThemeContext';

describe('Card Component', () => {
  it('renders with required props', () => {
    render(
      <Card
        dataTestId="test-card"
        title="Test Title"
        value="123"
      />
    );

    expect(screen.getByTestId('test-card')).toBeInTheDocument();
    expect(screen.getByText('Test Title')).toBeInTheDocument();
    expect(screen.getByText('123')).toBeInTheDocument();
  });

  it('renders with subtitle', () => {
    render(
      <Card
        dataTestId="test-card"
        title="Test Title"
        value="123"
        subtitle="Test subtitle"
      />
    );

    expect(screen.getByText('Test subtitle')).toBeInTheDocument();
  });

  it('applies subtitleColor inline style when provided', () => {
    render(
      <Card
        dataTestId="test-card"
        title="Test Title"
        value="123"
        subtitle="Colored subtitle"
        subtitleColor="#ff0000"
      />
    );

    const subtitleEl = screen.getByText('Colored subtitle');
    expect(subtitleEl).toHaveStyle('color: #ff0000');
  });

  it('uses default subtitle text color class when subtitleColor is not provided', () => {
    render(
      <Card
        dataTestId="test-card"
        title="Test Title"
        value="123"
        subtitle="Default subtitle"
      />
    );

    const subtitleEl = screen.getByText('Default subtitle');
    expect(subtitleEl).toHaveClass('text-gray-500');
  });

  it('ignores subtitleColor when subtitle is not provided', () => {
    render(
      <Card
        dataTestId="test-card"
        title="Test Title"
        value="123"
        subtitleColor="#00ff00"
      />
    );

    // No subtitle should be rendered
    expect(screen.queryByText('Default subtitle')).not.toBeInTheDocument();
  });

  it('renders with icon', () => {
    render(
      <Card
        dataTestId="test-card"
        title="Test Title"
        value="123"
        icon={<Package className="w-5 h-5" data-testid="test-icon" />}
      />
    );

    expect(screen.getByTestId('test-icon')).toBeInTheDocument();
  });

  it('renders with all props', () => {
    render(
      <Card
        dataTestId="test-card"
        title="Test Title"
        value="123"
        subtitle="Test subtitle"
        icon={<Package className="w-5 h-5" data-testid="test-icon" />}
        className="custom-class"
      />
    );

    expect(screen.getByTestId('test-card')).toBeInTheDocument();
    expect(screen.getByText('Test Title')).toBeInTheDocument();
    expect(screen.getByText('123')).toBeInTheDocument();
    expect(screen.getByText('Test subtitle')).toBeInTheDocument();
    expect(screen.getByTestId('test-icon')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    render(
      <Card
        dataTestId="test-card"
        title="Test Title"
        value="123"
        className="custom-class"
      />
    );

    const cardElement = screen.getByTestId('test-card');
    expect(cardElement).toHaveClass('custom-class');
  });

  it('renders without icon when not provided', () => {
    render(
      <Card
        dataTestId="test-card"
        title="Test Title"
        value="123"
      />
    );

    // Should not have any icon elements
    expect(screen.queryByTestId('test-icon')).not.toBeInTheDocument();
  });

  it('renders without subtitle when not provided', () => {
    render(
      <Card
        dataTestId="test-card"
        title="Test Title"
        value="123"
      />
    );

    // Should not have subtitle text
    expect(screen.queryByText('Test subtitle')).not.toBeInTheDocument();
  });

  it('handles numeric values', () => {
    render(
      <Card
        dataTestId="test-card"
        title="Test Title"
        value={456}
      />
    );

    expect(screen.getByText('456')).toBeInTheDocument();
  });

  it('handles string values', () => {
    render(
      <Card
        dataTestId="test-card"
        title="Test Title"
        value="$1,234"
      />
    );

    expect(screen.getByText('$1,234')).toBeInTheDocument();
  });

  it('has proper card structure with header, body, and footer', () => {
    render(
      <Card
        dataTestId="test-card"
        title="Test Title"
        value="123"
        subtitle="Test subtitle"
        icon={<Package className="w-5 h-5" data-testid="test-icon" />}
      />
    );

    const cardElement = screen.getByTestId('test-card');
    
    // Check if card has the basic structure
    expect(cardElement).toBeInTheDocument();
    
    // Check for title (header)
    expect(screen.getByText('Test Title')).toBeInTheDocument();
    
    // Check for value (body)
    expect(screen.getByText('123')).toBeInTheDocument();
    
    // Check for subtitle (footer)
    expect(screen.getByText('Test subtitle')).toBeInTheDocument();
    
    // Check for icon (header)
    expect(screen.getByTestId('test-icon')).toBeInTheDocument();
  });

  it('applies hover effects', () => {
    render(
      <Card
        dataTestId="test-card"
        title="Test Title"
        value="123"
        shadowOnHover={true}
      />
    );

    const cardElement = screen.getByTestId('test-card');
    expect(cardElement).toHaveClass('hover:shadow-md');
  });

  it('has proper accessibility attributes', () => {
    render(
      <Card
        dataTestId="test-card"
        title="Test Title"
        value="123"
      />
    );

    const cardElement = screen.getByTestId('test-card');
    expect(cardElement).toHaveAttribute('data-testid', 'test-card');
  });

  describe('Theme Integration', () => {
    it('renders with orange theme by default', () => {
      render(
        <ThemeProvider defaultThemeName="orange">
          <Card
            dataTestId="test-card"
            title="Orange Card"
            value="123"
          />
        </ThemeProvider>
      );
      
      const card = screen.getByTestId('test-card');
      expect(card).toBeInTheDocument();
    });

    it('renders with black theme', () => {
      render(
        <ThemeProvider defaultThemeName="black">
          <Card
            dataTestId="test-card"
            title="Black Card"
            value="123"
          />
        </ThemeProvider>
      );
      
      const card = screen.getByTestId('test-card');
      expect(card).toBeInTheDocument();
    });

    it('applies custom primary colors', () => {
      render(
        <Card
          dataTestId="test-card"
          title="Custom Card"
          value="123"
          primaryColor="#ff0000"
          primaryHoverColor="#cc0000"
          textColor="#ffffff"
        />
      );
      
      const card = screen.getByTestId('test-card');
      expect(card).toHaveStyle('--primary: #ff0000');
      expect(card).toHaveStyle('--primary-hover: #cc0000');
      expect(card).toHaveStyle('--text-primary: #ffffff');
    });

    it('applies custom background and border colors', () => {
      render(
        <Card
          dataTestId="test-card"
          title="Custom Card"
          value="123"
          backgroundColor="#f0f0f0"
          borderColor="#333333"
          textColor="#000000"
        />
      );
      
      const card = screen.getByTestId('test-card');
      expect(card).toHaveStyle('--bg-primary: #f0f0f0');
      expect(card).toHaveStyle('--input-border: #333333');
      expect(card).toHaveStyle('--text-primary: #000000');
    });

    it('applies custom text colors', () => {
      render(
        <Card
          dataTestId="test-card"
          title="Custom Card"
          value="123"
          textColor="#000000"
          textSecondaryColor="#666666"
          textPlaceholderColor="#999999"
          textDisabledColor="#cccccc"
        />
      );
      
      const card = screen.getByTestId('test-card');
      expect(card).toHaveStyle('--text-primary: #000000');
      expect(card).toHaveStyle('--text-secondary: #666666');
      expect(card).toHaveStyle('--text-placeholder: #999999');
      expect(card).toHaveStyle('--text-disabled: #cccccc');
    });

    it('applies custom state colors', () => {
      render(
        <Card
          dataTestId="test-card"
          title="Custom Card"
          value="123"
          errorColor="#ff0000"
          successColor="#00ff00"
          warningColor="#ffff00"
          infoColor="#0000ff"
        />
      );
      
      const card = screen.getByTestId('test-card');
      expect(card).toHaveStyle('--error: #ff0000');
      expect(card).toHaveStyle('--success: #00ff00');
      expect(card).toHaveStyle('--warning: #ffff00');
      expect(card).toHaveStyle('--info: #0000ff');
    });

    it('applies custom shadow colors', () => {
      render(
        <Card
          dataTestId="test-card"
          title="Custom Card"
          value="123"
          shadowFocusColor="rgba(255, 0, 0, 0.5)"
          shadowErrorColor="rgba(255, 0, 0, 0.3)"
          shadowSuccessColor="rgba(0, 255, 0, 0.3)"
        />
      );
      
      const card = screen.getByTestId('test-card');
      expect(card).toHaveStyle('--shadow-focus: rgba(255, 0, 0, 0.5)');
      expect(card).toHaveStyle('--shadow-error: rgba(255, 0, 0, 0.3)');
      expect(card).toHaveStyle('--shadow-success: rgba(0, 255, 0, 0.3)');
    });

    it('merges theme props with existing styles', () => {
      render(
        <Card
          dataTestId="test-card"
          title="Custom Card"
          value="123"
          primaryColor="#ff0000"
          backgroundColor="#f0f0f0"
          borderColor="#333333"
          style={{ fontSize: '16px' }}
        />
      );
      
      const card = screen.getByTestId('test-card');
      expect(card).toHaveStyle('--primary: #ff0000');
      expect(card).toHaveStyle('--bg-primary: #f0f0f0');
      expect(card).toHaveStyle('--input-border: #333333');
      expect(card).toHaveStyle('font-size: 16px');
    });

    it('handles partial theme props', () => {
      render(
        <Card
          dataTestId="test-card"
          title="Custom Card"
          value="123"
          primaryColor="#ff0000"
          textColor="#ffffff"
        />
      );
      
      const card = screen.getByTestId('test-card');
      expect(card).toHaveStyle('--primary: #ff0000');
      expect(card).toHaveStyle('--text-primary: #ffffff');
      // Other theme props should not be applied
      const computedStyle = window.getComputedStyle(card);
      expect(computedStyle.getPropertyValue('--primary-hover')).toBe('');
      expect(computedStyle.getPropertyValue('--primary-active')).toBe('');
    });

    it('works with global theme and component-level overrides', () => {
      render(
        <ThemeProvider defaultThemeName="orange">
          <Card
            dataTestId="test-card"
            title="Custom Card"
            value="123"
            primaryColor="#ff0000"
            textColor="#ffffff"
          />
        </ThemeProvider>
      );
      
      const card = screen.getByTestId('test-card');
      // Component-level overrides should take precedence
      expect(card).toHaveStyle('--primary: #ff0000');
      expect(card).toHaveStyle('--text-primary: #ffffff');
    });

    it('maintains existing functionality with theme props', () => {
      render(
        <Card
          dataTestId="test-card"
          title="Themed Card"
          value="123"
          subtitle="Themed subtitle"
          icon={<Package className="w-5 h-5" data-testid="test-icon" />}
          primaryColor="#ff0000"
          textColor="#ffffff"
        />
      );
      
      const card = screen.getByTestId('test-card');
      
      // Theme props should be applied
      expect(card).toHaveStyle('--primary: #ff0000');
      expect(card).toHaveStyle('--text-primary: #ffffff');
      
      // Existing functionality should work
      expect(screen.getByText('Themed Card')).toBeInTheDocument();
      expect(screen.getByText('123')).toBeInTheDocument();
      expect(screen.getByText('Themed subtitle')).toBeInTheDocument();
      expect(screen.getByTestId('test-icon')).toBeInTheDocument();
    });

    it('handles all theme props together', () => {
      render(
        <Card
          dataTestId="test-card"
          title="Full Theme Card"
          value="123"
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
        />
      );
      
      const card = screen.getByTestId('test-card');
      
      // All theme props should be applied
      expect(card).toHaveStyle('--primary: #ff0000');
      expect(card).toHaveStyle('--primary-hover: #cc0000');
      expect(card).toHaveStyle('--primary-active: #990000');
      expect(card).toHaveStyle('--text-primary: #ffffff');
      expect(card).toHaveStyle('--text-secondary: #cccccc');
      expect(card).toHaveStyle('--text-placeholder: #999999');
      expect(card).toHaveStyle('--text-disabled: #666666');
      expect(card).toHaveStyle('--bg-primary: #f0f0f0');
      expect(card).toHaveStyle('--bg-hover: #e0e0e0');
      expect(card).toHaveStyle('--input-border: #333333');
      expect(card).toHaveStyle('--border-focus: #00ff00');
      expect(card).toHaveStyle('--error: #ff0000');
      expect(card).toHaveStyle('--success: #00ff00');
      expect(card).toHaveStyle('--warning: #ffff00');
      expect(card).toHaveStyle('--info: #0000ff');
      expect(card).toHaveStyle('--shadow-focus: rgba(255, 0, 0, 0.5)');
      expect(card).toHaveStyle('--shadow-error: rgba(255, 0, 0, 0.3)');
      expect(card).toHaveStyle('--shadow-success: rgba(0, 255, 0, 0.3)');
    });
  });
});

describe('DynamicSize Card Story Features', () => {
  it('renders all subtitles with correct text, value, color, and size', () => {
    const subtitles: Array<{ text: string; size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl'; color?: string; value?: string | number }> = [
      { text: 'Prim', size: 'sm', color: 'green', value: '5' },
      { text: 'Secondary detail in blue', size: 'sm', color: '#2563eb', value: '0' },
      { text: 'Tertiary note', size: 'sm', color: '#10b981', value: '0' },
    ];
    render(
      <Card dataTestId="dynamic-card" title="Edit Summary" value="" titleSize="lg" icon={null} subtitles={subtitles} />
    );
    subtitles.forEach((s) => {
      const textEl = screen.getByText(s.text);
      expect(textEl).toBeInTheDocument();
      // Compute expected color in rgb
      const computedColor = getComputedStyle(textEl).color;
      let expected;
      if (s.color === 'green') expected = 'rgb(0, 128, 0)';
      else if (s.color === 'red') expected = 'rgb(255, 0, 0)';
      else if (s.color === 'blue') expected = 'rgb(0, 0, 255)';
      else if (s.color?.startsWith('#')) {
        function hexToRgb(hex) {
          let v = hex.replace('#','');
          if (v.length === 3) v = v.split('').map(x=>x+x).join('');
          const n = parseInt(v,16);
          return `rgb(${(n>>16)&255}, ${(n>>8)&255}, ${n&255})`;
        }
        expected = hexToRgb(s.color);
      } else expected = s.color;
      expect(computedColor).toBe(expected);
      // Find value only within the row
      const row = textEl.parentElement;
      const valueEl = row?.querySelector('span');
      expect(valueEl).toHaveTextContent(String(s.value));
      // Both should be sibling in a flex div
      expect(row).toHaveClass('flex');
      // Size - text-sm for 'sm', etc.
      if (s.size) {
        expect(textEl.className).toMatch(new RegExp(`text-${s.size}`));
        expect(valueEl?.className).toMatch(new RegExp(`text-${s.size}`));
      }
    });
  });

  it('value is always at the far right of the subtitle row', () => {
    const subtitles: Array<{ text: string; size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl'; color?: string; value?: string | number }> = [
      { text: 'Prim', size: 'sm', color: 'green', value: '5' }
    ];
    render(
      <Card dataTestId="dynamic-card" title="Edit Summary" value="" titleSize="lg" icon={null} subtitles={subtitles} />
    );
    const row = screen.getByText('Prim').parentElement;
    expect(row).toHaveClass('flex', 'justify-between');
    // Value node should have text-align: right
    expect(screen.getByText('5')).toHaveStyle('text-align: right');
  });

  it('card height remains the same if titleSize changes', () => {
    const subtitles: Array<{ text: string; size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl'; color?: string; value?: string | number }> = [
      { text: 'Prim', size: 'sm', color: 'green', value: '5' }
    ];
    const { rerender } = render(
      <Card dataTestId="dynamic-card" title="Edit Summary" value="" titleSize="lg" icon={null} subtitles={subtitles} />
    );
    const card = screen.getByTestId('dynamic-card');
    const heightWithLg = card.clientHeight;
    rerender(
      <Card dataTestId="dynamic-card" title="Edit Summary" value="" titleSize="xs" icon={null} subtitles={subtitles} />
    );
    const heightWithXs = card.clientHeight;
    // Allow for small rounding differences, but shouldn't be a large jump
    expect(Math.abs(heightWithLg - heightWithXs)).toBeLessThanOrEqual(4);
  });
});

describe('CardContainer Component', () => {
  it('renders with single card and applies centered layout', () => {
    render(
      <CardContainer>
        <Card
          dataTestId="single-card"
          title="Single Card"
          value="1"
        />
      </CardContainer>
    );

    const container = screen.getByTestId('single-card').parentElement;
    expect(container).toHaveClass('grid-cols-1', 'max-w-sm', 'mx-auto');
  });

  it('renders with two cards and applies two-column layout', () => {
    render(
      <CardContainer>
        <Card
          dataTestId="card-1"
          title="Card 1"
          value="1"
        />
        <Card
          dataTestId="card-2"
          title="Card 2"
          value="2"
        />
      </CardContainer>
    );

    const container = screen.getByTestId('card-1').parentElement;
    expect(container).toHaveClass('grid-cols-1', 'sm:grid-cols-2');
  });

  it('renders with three cards and applies three-column layout', () => {
    render(
      <CardContainer>
        <Card
          dataTestId="card-1"
          title="Card 1"
          value="1"
        />
        <Card
          dataTestId="card-2"
          title="Card 2"
          value="2"
        />
        <Card
          dataTestId="card-3"
          title="Card 3"
          value="3"
        />
      </CardContainer>
    );

    const container = screen.getByTestId('card-1').parentElement;
    expect(container).toHaveClass('grid-cols-1', 'sm:grid-cols-2', 'lg:grid-cols-3');
  });

  it('renders with four cards and applies four-column layout', () => {
    render(
      <CardContainer>
        <Card
          dataTestId="card-1"
          title="Card 1"
          value="1"
        />
        <Card
          dataTestId="card-2"
          title="Card 2"
          value="2"
        />
        <Card
          dataTestId="card-3"
          title="Card 3"
          value="3"
        />
        <Card
          dataTestId="card-4"
          title="Card 4"
          value="4"
        />
      </CardContainer>
    );

    const container = screen.getByTestId('card-1').parentElement;
    expect(container).toHaveClass('grid-cols-1', 'sm:grid-cols-2', 'lg:grid-cols-4');
  });

  it('renders with five cards and applies responsive grid layout', () => {
    render(
      <CardContainer>
        <Card
          dataTestId="card-1"
          title="Card 1"
          value="1"
        />
        <Card
          dataTestId="card-2"
          title="Card 2"
          value="2"
        />
        <Card
          dataTestId="card-3"
          title="Card 3"
          value="3"
        />
        <Card
          dataTestId="card-4"
          title="Card 4"
          value="4"
        />
        <Card
          dataTestId="card-5"
          title="Card 5"
          value="5"
        />
      </CardContainer>
    );

    const container = screen.getByTestId('card-1').parentElement;
    expect(container).toHaveClass('grid-cols-1', 'sm:grid-cols-2', 'md:grid-cols-3', 'lg:grid-cols-4', 'xl:grid-cols-5');
  });

  it('renders with autoFill disabled and applies default layout', () => {
    render(
      <CardContainer autoFill={false}>
        <Card
          dataTestId="card-1"
          title="Card 1"
          value="1"
        />
        <Card
          dataTestId="card-2"
          title="Card 2"
          value="2"
        />
      </CardContainer>
    );

    const container = screen.getByTestId('card-1').parentElement;
    expect(container).toHaveClass('grid-cols-1', 'sm:grid-cols-2', 'lg:grid-cols-4');
  });

  it('applies custom className to container', () => {
    render(
      <CardContainer className="custom-container-class">
        <Card
          dataTestId="test-card"
          title="Test Title"
          value="123"
        />
      </CardContainer>
    );

    const container = screen.getByTestId('test-card').parentElement;
    expect(container).toHaveClass('custom-container-class');
  });

  it('renders with no children', () => {
    render(<CardContainer>{null}</CardContainer>);
    
    // Should render without errors
    expect(document.querySelector('.grid')).toBeInTheDocument();
  });
});

describe('Card Component - Branch Coverage Extensions', () => {
  it('applies correct title size classes for all supported sizes', () => {
    const sizes = ['xs','sm','base','lg','xl','2xl'] as const;
    sizes.forEach((sz) => {
      const { unmount } = render(
        <Card dataTestId="size-card" title="Title" value="" titleSize={sz} />
      );
      const title = screen.getByText('Title');
      expect(title).toBeInTheDocument();
      expect(title.className).toMatch(new RegExp(`text-${sz}`));
      unmount();
    });
  });

  it('defaults subtitle size to sm when unspecified', () => {
    render(
      <Card
        dataTestId="subtitle-default-size"
        title="Title"
        value=""
        subtitles={[{ text: 'Row', color: '#ff0000', value: '1' }]}
      />
    );
    const textEl = screen.getByText('Row');
    const row = textEl.parentElement;
    const valueEl = row?.querySelector('span');
    expect(textEl.className).toMatch(/text-sm/);
    expect(valueEl?.className || '').toMatch(/text-sm/);
  });

  it('does not render subtitle value span when value is undefined', () => {
    render(
      <Card
        dataTestId="subtitle-no-value"
        title="Title"
        value=""
        subtitles={[{ text: 'NoValue', size: 'base', color: '#000000' }]}
      />
    );
    const row = screen.getByText('NoValue').parentElement as HTMLElement;
    expect(row.querySelector('span')).toBeNull();
  });

  it('computes hex color style correctly for subtitle text', () => {
    render(
      <Card
        dataTestId="subtitle-hex-color"
        title="Title"
        value=""
        subtitles={[{ text: 'HexColor', size: 'sm', color: '#2563eb', value: '7' }]}
      />
    );
    const textEl = screen.getByText('HexColor');
    const computed = getComputedStyle(textEl).color;
    // #2563eb => rgb(37, 99, 235)
    expect(computed).toBe('rgb(37, 99, 235)');
  });

  it('renders fallback single subtitle paragraph when subtitles array is empty and subtitle string is provided', () => {
    render(
      <Card
        dataTestId="subtitle-fallback"
        title="Title"
        value=""
        subtitles={[]}
        subtitle="Fallback subtitle"
      />
    );
    expect(screen.getByText('Fallback subtitle')).toBeInTheDocument();
  });

  it('renders no footer if subtitles empty and no subtitle string provided', () => {
    render(
      <Card
        dataTestId="subtitle-none"
        title="Title"
        value=""
        subtitles={[]}
      />
    );
    // Ensure no extra footer text nodes present
    expect(screen.queryByText('Fallback subtitle')).not.toBeInTheDocument();
  });
});

describe('Card Component - New Features (Children, Spacing, Width, Height)', () => {
  it('renders children when provided instead of default layout', () => {
    render(
      <Card
        dataTestId="card-with-children"
        title="Title"
        value="123"
      >
        <div data-testid="custom-content">Custom Content</div>
      </Card>
    );

    expect(screen.getByTestId('custom-content')).toBeInTheDocument();
    expect(screen.getByText('Custom Content')).toBeInTheDocument();
    // Default layout should not be rendered
    expect(screen.queryByText('Title')).not.toBeInTheDocument();
    expect(screen.queryByText('123')).not.toBeInTheDocument();
  });

  it('renders default layout when children is not provided', () => {
    render(
      <Card
        dataTestId="card-default"
        title="Title"
        value="123"
      />
    );

    expect(screen.getByText('Title')).toBeInTheDocument();
    expect(screen.getByText('123')).toBeInTheDocument();
  });

  it('applies spacing prop sm', () => {
    render(
      <Card
        dataTestId="card-spacing-sm"
        title="Title"
        value="123"
        spacing="sm"
      />
    );

    const card = screen.getByTestId('card-spacing-sm');
    const header = card.querySelector('.mb-2');
    expect(header).toBeInTheDocument();
    expect(card).toHaveStyle('--card-spacing: 0.5rem');
  });

  it('applies spacing prop md', () => {
    render(
      <Card
        dataTestId="card-spacing-md"
        title="Title"
        value="123"
        spacing="md"
      />
    );

    const card = screen.getByTestId('card-spacing-md');
    const header = card.querySelector('.mb-4');
    expect(header).toBeInTheDocument();
    expect(card).toHaveStyle('--card-spacing: 1rem');
  });

  it('applies spacing prop lg', () => {
    render(
      <Card
        dataTestId="card-spacing-lg"
        title="Title"
        value="123"
        spacing="lg"
      />
    );

    const card = screen.getByTestId('card-spacing-lg');
    const header = card.querySelector('.mb-6');
    expect(header).toBeInTheDocument();
    expect(card).toHaveStyle('--card-spacing: 1.5rem');
  });

  it('applies spacing prop xl', () => {
    render(
      <Card
        dataTestId="card-spacing-xl"
        title="Title"
        value="123"
        spacing="xl"
      />
    );

    const card = screen.getByTestId('card-spacing-xl');
    const header = card.querySelector('.mb-8');
    expect(header).toBeInTheDocument();
    expect(card).toHaveStyle('--card-spacing: 2rem');
  });

  it('applies custom spacing class', () => {
    render(
      <Card
        dataTestId="card-spacing-custom"
        title="Title"
        value="123"
        spacing="mb-10"
      />
    );

    const card = screen.getByTestId('card-spacing-custom');
    const header = card.querySelector('.mb-10');
    expect(header).toBeInTheDocument();
  });

  it('applies width prop as number', () => {
    render(
      <Card
        dataTestId="card-width-number"
        title="Title"
        value="123"
        width={300}
      />
    );

    const card = screen.getByTestId('card-width-number');
    expect(card).toHaveStyle('width: 300px');
  });

  it('applies width prop as string', () => {
    render(
      <Card
        dataTestId="card-width-string"
        title="Title"
        value="123"
        width="50%"
      />
    );

    const card = screen.getByTestId('card-width-string');
    expect(card).toHaveStyle('width: 50%');
  });

  it('applies height prop as number', () => {
    render(
      <Card
        dataTestId="card-height-number"
        title="Title"
        value="123"
        height={200}
      />
    );

    const card = screen.getByTestId('card-height-number');
    expect(card).toHaveStyle('height: 200px');
  });

  it('applies height prop as string', () => {
    render(
      <Card
        dataTestId="card-height-string"
        title="Title"
        value="123"
        height="auto"
      />
    );

    const card = screen.getByTestId('card-height-string');
    expect(card).toHaveStyle('height: auto');
  });

  it('applies both width and height props', () => {
    render(
      <Card
        dataTestId="card-size"
        title="Title"
        value="123"
        width={400}
        height={300}
      />
    );

    const card = screen.getByTestId('card-size');
    expect(card).toHaveStyle('width: 400px');
    expect(card).toHaveStyle('height: 300px');
  });

  it('applies spacing CSS variable for use in custom children', () => {
    render(
      <Card
        dataTestId="card-spacing-var"
        title="Title"
        value="123"
        spacing="md"
      >
        <div style={{ marginBottom: 'var(--card-spacing, 1rem)' }} data-testid="spaced-content">
          Content
        </div>
      </Card>
    );

    const card = screen.getByTestId('card-spacing-var');
    expect(card).toHaveStyle('--card-spacing: 1rem');
    
    const spacedContent = screen.getByTestId('spaced-content');
    expect(spacedContent).toHaveStyle('margin-bottom: var(--card-spacing, 1rem)');
  });

  it('combines children with spacing, width, and height', () => {
    render(
      <Card
        dataTestId="card-combined"
        title="Title"
        value="123"
        spacing="lg"
        width={500}
        height={400}
      >
        <div data-testid="custom-child">Custom Child</div>
      </Card>
    );

    const card = screen.getByTestId('card-combined');
    expect(card).toHaveStyle('width: 500px');
    expect(card).toHaveStyle('height: 400px');
    expect(card).toHaveStyle('--card-spacing: 1.5rem');
    expect(screen.getByTestId('custom-child')).toBeInTheDocument();
  });

  it('defaults spacing to md when not provided', () => {
    render(
      <Card
        dataTestId="card-default-spacing"
        title="Title"
        value="123"
      />
    );

    const card = screen.getByTestId('card-default-spacing');
    expect(card).toHaveStyle('--card-spacing: 1rem');
    const header = card.querySelector('.mb-4');
    expect(header).toBeInTheDocument();
  });

  it('does not apply width when not provided', () => {
    render(
      <Card
        dataTestId="card-no-width"
        title="Title"
        value="123"
      />
    );

    const card = screen.getByTestId('card-no-width');
    const computedStyle = window.getComputedStyle(card);
    // Width should not be explicitly set
    expect(computedStyle.width).not.toBe('300px');
  });

  it('does not apply height when not provided', () => {
    render(
      <Card
        dataTestId="card-no-height"
        title="Title"
        value="123"
      />
    );

    const card = screen.getByTestId('card-no-height');
    const computedStyle = window.getComputedStyle(card);
    // Height should not be explicitly set
    expect(computedStyle.height).not.toBe('200px');
  });

  it('maintains default layout functionality when children is not provided', () => {
    render(
      <Card
        dataTestId="card-default-layout"
        title="Test Title"
        value="456"
        subtitle="Test Subtitle"
        icon={<Package className="w-5 h-5" data-testid="test-icon" />}
      />
    );

      expect(screen.getByText('Test Title')).toBeInTheDocument();
      expect(screen.getByText('456')).toBeInTheDocument();
      expect(screen.getByText('Test Subtitle')).toBeInTheDocument();
      expect(screen.getByTestId('test-icon')).toBeInTheDocument();
  });
});

describe('Card - Left Border', () => {
  it('should render card with left border when leftBorder is true', () => {
    render(
      <Card
        dataTestId="test-card-left-border"
        title="Test Card"
        value="100"
        leftBorder={true}
      />
    );

    const card = screen.getByTestId('test-card-left-border');
    expect(card).toBeInTheDocument();

    // Check if the left border styles are applied
    const styles = window.getComputedStyle(card);
    expect(styles.borderLeftWidth).toBe('4px');
  });

  it('should use default grey color when leftBorderColor is not specified', () => {
    render(
      <Card
        dataTestId="test-card-default-color"
        title="Test Card"
        value="100"
        leftBorder={true}
      />
    );

    const card = screen.getByTestId('test-card-default-color');
    const styles = window.getComputedStyle(card);

    // Default color should be applied
    expect(styles.borderLeftColor).toBeTruthy();
  });

  it('should use custom color when leftBorderColor is specified', () => {
    const customColor = '#3B82F6'; // Blue

    render(
      <Card
        dataTestId="test-card-custom-color"
        title="Test Card"
        value="100"
        leftBorder={true}
        leftBorderColor={customColor}
      />
    );

    const card = screen.getByTestId('test-card-custom-color');
    expect(card).toBeInTheDocument();
    const styles = window.getComputedStyle(card);
    expect(styles.borderLeftColor).toBeTruthy();
  });

  it('should not have left border when leftBorder is false', () => {
    render(
      <Card
        dataTestId="test-card-no-border"
        title="Test Card"
        value="100"
        leftBorder={false}
      />
    );

    const card = screen.getByTestId('test-card-no-border');
    const styles = window.getComputedStyle(card);

    // Should not have the 4px left border
    expect(styles.borderLeftWidth).not.toBe('4px');
  });
});

describe('Card - Variants', () => {
  it('renders withToggle variant', () => {
    render(
      <Card
        dataTestId="test-toggle-card"
        variant="withToggle"
        title="Toggle Card"
        subtitle="Subtitle"
        toggle={{
          checked: false,
          onChange: () => {},
          size: 'md',
          dataTestId: 'test-toggle',
        }}
      />
    );

    expect(screen.getByTestId('test-toggle-card')).toBeInTheDocument();
    expect(screen.getByText('Toggle Card')).toBeInTheDocument();
    expect(screen.getByText('Subtitle')).toBeInTheDocument();
  });

  it('renders withBadge variant', () => {
    render(
      <Card
        dataTestId="test-badge-card"
        variant="withBadge"
        title="Badge Card"
        subtitle="Subtitle"
        badge={{
          text: 'Revenue',
          className: 'bg-gray-100',
        }}
      />
    );

    expect(screen.getByTestId('test-badge-card')).toBeInTheDocument();
    expect(screen.getByText('Badge Card')).toBeInTheDocument();
    expect(screen.getByText('Revenue')).toBeInTheDocument();
  });

  it('renders withDot variant', () => {
    render(
      <Card
        dataTestId="test-dot-card"
        variant="withDot"
        title="Dot Card"
        subtitle="Subtitle"
        dotColor="#14b8a6"
      />
    );

    const card = screen.getByTestId('test-dot-card');
    expect(card).toBeInTheDocument();
    expect(screen.getByText('Dot Card')).toBeInTheDocument();
    // Dot should be rendered
    const dot = card.querySelector('.w-2.h-2.rounded-full');
    expect(dot).toBeInTheDocument();
  });

  it('renders withRightText variant', () => {
    render(
      <Card
        dataTestId="test-right-text-card"
        variant="withRightText"
        title="Right Text Card"
        subtitle="Subtitle"
        rightText="24"
        rightTextColor="#8b5cf6"
      />
    );

    expect(screen.getByTestId('test-right-text-card')).toBeInTheDocument();
    expect(screen.getByText('Right Text Card')).toBeInTheDocument();
    expect(screen.getByText('24')).toBeInTheDocument();
  });

  it('applies default width and height for special variants', () => {
    render(
      <Card
        dataTestId="test-special-variant"
        variant="withToggle"
        title="Special Card"
        toggle={{
          checked: false,
          onChange: () => {},
        }}
      />
    );

    const card = screen.getByTestId('test-special-variant');
    const styles = window.getComputedStyle(card);
    expect(styles.width).toBe('400px');
    expect(styles.height).toBe('70px');
  });

  it('allows width override for special variants', () => {
    render(
      <Card
        dataTestId="test-width-override"
        variant="withToggle"
        title="Override Card"
        width={500}
        toggle={{
          checked: false,
          onChange: () => {},
        }}
      />
    );

    const card = screen.getByTestId('test-width-override');
    const styles = window.getComputedStyle(card);
    expect(styles.width).toBe('500px');
  });

  it('allows height override for special variants', () => {
    render(
      <Card
        dataTestId="test-height-override"
        variant="withBadge"
        title="Override Card"
        height={100}
        badge={{ text: 'Test' }}
      />
    );

    const card = screen.getByTestId('test-height-override');
    const styles = window.getComputedStyle(card);
    expect(styles.height).toBe('100px');
  });
});

describe('Card - Boolean Visibility Props', () => {
  it('hides toggle when showToggle is false', () => {
    render(
      <Card
        dataTestId="test-hide-toggle"
        variant="withToggle"
        title="Hide Toggle"
        showToggle={false}
        toggle={{
          checked: false,
          onChange: () => {},
        }}
      />
    );

    // Toggle should not be rendered
    expect(screen.queryByTestId('test-hide-toggle-toggle')).not.toBeInTheDocument();
  });

  it('hides badge when showBadge is false', () => {
    render(
      <Card
        dataTestId="test-hide-badge"
        variant="withBadge"
        title="Hide Badge"
        showBadge={false}
        badge={{ text: 'Hidden' }}
      />
    );

    // Badge should not be rendered
    expect(screen.queryByText('Hidden')).not.toBeInTheDocument();
  });

  it('hides dot when showDot is false', () => {
    render(
      <Card
        dataTestId="test-hide-dot"
        variant="withDot"
        title="Hide Dot"
        dotColor="#14b8a6"
        showDot={false}
      />
    );

    const card = screen.getByTestId('test-hide-dot');
    const dot = card.querySelector('.w-2.h-2.rounded-full');
    expect(dot).not.toBeInTheDocument();
  });

  it('shows toggle when showToggle is true (default)', () => {
    render(
      <Card
        dataTestId="test-show-toggle"
        variant="withToggle"
        title="Show Toggle"
        toggle={{
          checked: false,
          onChange: () => {},
          dataTestId: 'test-toggle',
        }}
      />
    );

    // Toggle should be rendered (default behavior)
    expect(screen.getByTestId('test-toggle')).toBeInTheDocument();
  });
});

describe('Card - Right Text Border', () => {
  it('renders right text without border by default', () => {
    render(
      <Card
        dataTestId="test-right-text-no-border"
        variant="withRightText"
        title="No Border"
        rightText="24"
      />
    );

    const rightTextEl = screen.getByText('24');
    expect(rightTextEl).toBeInTheDocument();
    const styles = window.getComputedStyle(rightTextEl);
    // When border is not set, borderWidth should be 0 or empty
    const borderWidth = styles.borderWidth;
    expect(borderWidth === '0px' || borderWidth === '' || borderWidth === '0' || parseFloat(borderWidth) === 0).toBe(true);
  });

  it('renders right text with border when enableRightTextBorder is true', () => {
    render(
      <Card
        dataTestId="test-right-text-border"
        variant="withRightText"
        title="With Border"
        rightText="24"
        enableRightTextBorder={true}
        rightTextBorderColor="#e5e7eb"
        rightTextBorderThickness="1px"
      />
    );

    const rightTextEl = screen.getByText('24');
    const styles = window.getComputedStyle(rightTextEl);
    expect(styles.borderWidth).toBeTruthy();
    expect(styles.padding).toBeTruthy();
    expect(styles.borderRadius).toBeTruthy();
  });

  it('applies custom border color and thickness', () => {
    render(
      <Card
        dataTestId="test-custom-border"
        variant="withRightText"
        title="Custom Border"
        rightText="24"
        enableRightTextBorder={true}
        rightTextBorderColor="#ff0000"
        rightTextBorderThickness="2px"
      />
    );

    const rightTextEl = screen.getByText('24');
    expect(rightTextEl).toBeInTheDocument();
  });
});

describe('Card - Background Color and Opacity', () => {
  it('applies default white background', () => {
    render(
      <Card
        dataTestId="test-default-bg"
        title="Default BG"
        value="123"
      />
    );

    const card = screen.getByTestId('test-default-bg');
    const styles = window.getComputedStyle(card);
    expect(styles.backgroundColor).toBeTruthy();
  });

  it('applies custom background color with full opacity', () => {
    render(
      <Card
        dataTestId="test-custom-bg"
        title="Custom BG"
        value="123"
        cardBackgroundColor="#ff0000"
        cardBackgroundOpacity={1}
      />
    );

    const card = screen.getByTestId('test-custom-bg');
    const styles = window.getComputedStyle(card);
    expect(styles.backgroundColor).toBeTruthy();
  });

  it('applies custom background color with opacity (hex)', () => {
    render(
      <Card
        dataTestId="test-bg-opacity-hex"
        title="BG Opacity"
        value="123"
        cardBackgroundColor="#ff0000"
        cardBackgroundOpacity={0.5}
      />
    );

    const card = screen.getByTestId('test-bg-opacity-hex');
    const styles = window.getComputedStyle(card);
    // Should convert to rgba
    expect(styles.backgroundColor).toContain('rgba');
  });

  it('applies custom background color with opacity (rgb)', () => {
    render(
      <Card
        dataTestId="test-bg-opacity-rgb"
        title="BG Opacity RGB"
        value="123"
        cardBackgroundColor="rgb(255, 0, 0)"
        cardBackgroundOpacity={0.5}
      />
    );

    const card = screen.getByTestId('test-bg-opacity-rgb');
    const styles = window.getComputedStyle(card);
    expect(styles.backgroundColor).toContain('rgba');
  });

  it('applies custom background color with opacity (rgba)', () => {
    render(
      <Card
        dataTestId="test-bg-opacity-rgba"
        title="BG Opacity RGBA"
        value="123"
        cardBackgroundColor="rgba(255, 0, 0, 0.8)"
        cardBackgroundOpacity={0.5}
      />
    );

    const card = screen.getByTestId('test-bg-opacity-rgba');
    const styles = window.getComputedStyle(card);
    expect(styles.backgroundColor).toContain('rgba');
  });
});

describe('Card - Spacing Variants', () => {
  it('applies xs spacing', () => {
    render(
      <Card
        dataTestId="test-xs-spacing"
        title="XS Spacing"
        value="123"
        spacing="xs"
      />
    );

    const card = screen.getByTestId('test-xs-spacing');
    const header = card.querySelector('.mb-1');
    expect(header).toBeInTheDocument();
    expect(card).toHaveStyle('--card-spacing: 0.25rem');
  });

  it('applies titleSubtitleSpacing', () => {
    render(
      <Card
        dataTestId="test-title-subtitle-spacing"
        variant="withToggle"
        title="Title"
        subtitle="Subtitle"
        titleSubtitleSpacing="sm"
      />
    );

    expect(screen.getByText('Title')).toBeInTheDocument();
    expect(screen.getByText('Subtitle')).toBeInTheDocument();
  });
});

describe('Card - Right Text Size and Color', () => {
  it('applies custom right text size', () => {
    render(
      <Card
        dataTestId="test-right-text-size"
        variant="withRightText"
        title="Size Test"
        rightText="24"
        rightTextSize="xl"
      />
    );

    const rightTextEl = screen.getByText('24');
    expect(rightTextEl).toHaveClass('text-xl');
  });

  it('applies custom right text color', () => {
    render(
      <Card
        dataTestId="test-right-text-color"
        variant="withRightText"
        title="Color Test"
        rightText="24"
        rightTextColor="#ff0000"
      />
    );

    const rightTextEl = screen.getByText('24');
    const styles = window.getComputedStyle(rightTextEl);
    expect(styles.color).toBeTruthy();
  });
});

describe('Card - Edge Cases', () => {
  it('handles empty rightText gracefully', () => {
    render(
      <Card
        dataTestId="test-empty-right-text"
        variant="withRightText"
        title="Empty Text"
        rightText=""
      />
    );

    expect(screen.getByTestId('test-empty-right-text')).toBeInTheDocument();
  });

  it('handles dotColor without showDot in default variant', () => {
    render(
      <Card
        dataTestId="test-dot-default"
        variant="default"
        title="Dot Default"
        dotColor="#14b8a6"
        showDot={true}
      />
    );

    const card = screen.getByTestId('test-dot-default');
    const dot = card.querySelector('.w-2.h-2.rounded-full');
    expect(dot).toBeInTheDocument();
  });

  it('handles icon in special variants', () => {
    render(
      <Card
        dataTestId="test-icon-variant"
        variant="withToggle"
        title="Icon Variant"
        icon={<Package className="w-5 h-5" data-testid="variant-icon" />}
        toggle={{
          checked: false,
          onChange: () => {},
        }}
      />
    );

    expect(screen.getByTestId('variant-icon')).toBeInTheDocument();
  });

  it('handles value undefined in default variant', () => {
    render(
      <Card
        dataTestId="test-no-value"
        title="No Value"
        value={undefined}
      />
    );

    expect(screen.getByTestId('test-no-value')).toBeInTheDocument();
    expect(screen.getByText('No Value')).toBeInTheDocument();
  });

  it('handles custom spacing class', () => {
    render(
      <Card
        dataTestId="test-custom-spacing"
        title="Custom Spacing"
        value="123"
        spacing="mb-10"
      />
    );

    const card = screen.getByTestId('test-custom-spacing');
    const header = card.querySelector('.mb-10');
    expect(header).toBeInTheDocument();
  });

  it('handles invalid spacing class gracefully', () => {
    render(
      <Card
        dataTestId="test-invalid-spacing"
        title="Invalid Spacing"
        value="123"
        spacing="invalid-class"
      />
    );

    const card = screen.getByTestId('test-invalid-spacing');
    expect(card).toBeInTheDocument();
    expect(card).toHaveStyle('--card-spacing: 1rem');
  });

  it('handles width as string with units', () => {
    render(
      <Card
        dataTestId="test-width-string"
        title="Width String"
        value="123"
        width="50%"
      />
    );

    const card = screen.getByTestId('test-width-string');
    const styles = window.getComputedStyle(card);
    expect(styles.width).toBe('50%');
  });

  it('handles height as string with units', () => {
    render(
      <Card
        dataTestId="test-height-string"
        title="Height String"
        value="123"
        height="200px"
      />
    );

    const card = screen.getByTestId('test-height-string');
    const styles = window.getComputedStyle(card);
    expect(styles.height).toBe('200px');
  });

  it('handles background color fallback for invalid format', () => {
    render(
      <Card
        dataTestId="test-bg-fallback"
        title="BG Fallback"
        value="123"
        cardBackgroundColor="invalid-color"
        cardBackgroundOpacity={0.5}
      />
    );

    const card = screen.getByTestId('test-bg-fallback');
    expect(card).toBeInTheDocument();
  });

  it('handles spacing with mb- prefix', () => {
    render(
      <Card
        dataTestId="test-mb-spacing"
        title="MB Spacing"
        value="123"
        spacing="mb-5"
      />
    );

    const card = screen.getByTestId('test-mb-spacing');
    const header = card.querySelector('.mb-5');
    expect(header).toBeInTheDocument();
  });

  it('handles multiple subtitles with spacing', () => {
    render(
      <Card
        dataTestId="test-multiple-subtitles"
        title="Multiple"
        value="123"
        subtitles={[
          { text: 'First', value: '1' },
          { text: 'Second', value: '2' },
        ]}
      />
    );

    expect(screen.getByText('First')).toBeInTheDocument();
    expect(screen.getByText('Second')).toBeInTheDocument();
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('handles toggle with all config options', () => {
    render(
      <Card
        dataTestId="test-toggle-full"
        variant="withToggle"
        title="Full Toggle"
        toggle={{
          checked: true,
          defaultChecked: false,
          onChange: () => {},
          disabled: false,
          size: 'lg',
          dataTestId: 'full-toggle',
        }}
      />
    );

    expect(screen.getByTestId('test-toggle-full')).toBeInTheDocument();
  });

  it('handles badge with style prop', () => {
    render(
      <Card
        dataTestId="test-badge-style"
        variant="withBadge"
        title="Badge Style"
        badge={{
          text: 'Styled',
          className: 'custom-class',
          style: { backgroundColor: '#ff0000' },
        }}
      />
    );

    expect(screen.getByText('Styled')).toBeInTheDocument();
  });

  it('handles default variant with dotColor', () => {
    render(
      <Card
        dataTestId="test-default-dot"
        variant="default"
        title="Default Dot"
        value="123"
        dotColor="#14b8a6"
        showDot={true}
      />
    );

    const card = screen.getByTestId('test-default-dot');
    const dot = card.querySelector('.w-2.h-2.rounded-full');
    expect(dot).toBeInTheDocument();
  });

  it('handles withRightText variant without subtitle', () => {
    render(
      <Card
        dataTestId="test-right-text-no-subtitle"
        variant="withRightText"
        title="No Subtitle"
        rightText="24"
      />
    );

    expect(screen.getByText('No Subtitle')).toBeInTheDocument();
    expect(screen.getByText('24')).toBeInTheDocument();
  });
});

describe('Card - Expandable Cards', () => {
  it('renders expandable card with expandableContent', () => {
    render(
      <Card
        dataTestId="expandable-card"
        title="Expandable Card"
        expandableContent={<div data-testid="expandable-content">Expanded Content</div>}
      />
    );

    expect(screen.getByTestId('expandable-card')).toBeInTheDocument();
    expect(screen.getByText('Expandable Card')).toBeInTheDocument();
  });

  it('shows expand icon by default', () => {
    render(
      <Card
        dataTestId="expandable-card"
        title="Expandable Card"
        expandableContent={<div>Content</div>}
      />
    );

    const expandIcon = screen.getByTestId('expandable-card-expand-icon');
    expect(expandIcon).toBeInTheDocument();
  });

  it('hides expand icon when showExpandIcon is false', () => {
    render(
      <Card
        dataTestId="expandable-card"
        title="Expandable Card"
        expandableContent={<div>Content</div>}
        showExpandIcon={false}
      />
    );

    expect(screen.queryByTestId('expandable-card-expand-icon')).not.toBeInTheDocument();
  });

  it('renders expand icon on left by default', () => {
    render(
      <Card
        dataTestId="expandable-card"
        title="Expandable Card"
        expandableContent={<div>Content</div>}
        expandIconPosition="left"
      />
    );

    const expandIcon = screen.getByTestId('expandable-card-expand-icon');
    expect(expandIcon).toBeInTheDocument();
  });

  it('renders expand icon on right when expandIconPosition is right', () => {
    render(
      <Card
        dataTestId="expandable-card"
        title="Expandable Card"
        expandableContent={<div>Content</div>}
        expandIconPosition="right"
      />
    );

    const expandIcon = screen.getByTestId('expandable-card-expand-icon');
    expect(expandIcon).toBeInTheDocument();
  });

  it('starts collapsed by default', () => {
    render(
      <Card
        dataTestId="expandable-card"
        title="Expandable Card"
        expandableContent={<div data-testid="expandable-content">Content</div>}
      />
    );

    const expandableContentWrapper = screen.getByTestId('expandable-card-expandable-content');
    expect(expandableContentWrapper).toHaveClass('max-h-0', 'opacity-0');
    expect(expandableContentWrapper).not.toHaveClass('opacity-100');
  });

  it('starts expanded when defaultExpanded is true', async () => {
    render(
      <Card
        dataTestId="expandable-card"
        title="Expandable Card"
        expandableContent={<div data-testid="expandable-content">Content</div>}
        defaultExpanded={true}
      />
    );

    const expandableContentWrapper = screen.getByTestId('expandable-card-expandable-content');
    await waitFor(() => {
      expect(expandableContentWrapper).toHaveClass('opacity-100');
      expect(expandableContentWrapper).not.toHaveClass('opacity-0');
    });
  });

  it('expands when card is clicked', async () => {
    render(
      <Card
        dataTestId="expandable-card"
        title="Expandable Card"
        expandableContent={<div data-testid="expandable-content">Content</div>}
      />
    );

    const card = screen.getByTestId('expandable-card');
    const expandableContentWrapper = screen.getByTestId('expandable-card-expandable-content');
    expect(expandableContentWrapper).toHaveClass('max-h-0', 'opacity-0');

    fireEvent.click(card);
    await waitFor(() => {
      expect(expandableContentWrapper).toHaveClass('opacity-100');
      expect(expandableContentWrapper).not.toHaveClass('opacity-0');
    });
  });

  it('collapses when expanded card is clicked', async () => {
    render(
      <Card
        dataTestId="expandable-card"
        title="Expandable Card"
        expandableContent={<div data-testid="expandable-content">Content</div>}
        defaultExpanded={true}
      />
    );

    const card = screen.getByTestId('expandable-card');
    const expandableContentWrapper = screen.getByTestId('expandable-card-expandable-content');
    await waitFor(() => {
      expect(expandableContentWrapper).toHaveClass('opacity-100');
    });

    fireEvent.click(card);
    await waitFor(() => {
      expect(expandableContentWrapper).toHaveClass('max-h-0', 'opacity-0');
      expect(expandableContentWrapper).not.toHaveClass('opacity-100');
    });
  });

  it('calls onExpandChange when card is expanded', () => {
    const handleExpandChange = vi.fn();
    render(
      <Card
        dataTestId="expandable-card"
        title="Expandable Card"
        expandableContent={<div>Content</div>}
        onExpandChange={handleExpandChange}
      />
    );

    const card = screen.getByTestId('expandable-card');
    fireEvent.click(card);

    expect(handleExpandChange).toHaveBeenCalledWith(true);
  });

  it('calls onExpandChange when card is collapsed', () => {
    const handleExpandChange = vi.fn();
    render(
      <Card
        dataTestId="expandable-card"
        title="Expandable Card"
        expandableContent={<div>Content</div>}
        defaultExpanded={true}
        onExpandChange={handleExpandChange}
      />
    );

    const card = screen.getByTestId('expandable-card');
    fireEvent.click(card);

    expect(handleExpandChange).toHaveBeenCalledWith(false);
  });

  it('works in controlled mode with isExpanded prop', async () => {
    const { rerender } = render(
      <Card
        dataTestId="expandable-card"
        title="Expandable Card"
        expandableContent={<div data-testid="expandable-content">Content</div>}
        isExpanded={false}
      />
    );

    const expandableContentWrapper = screen.getByTestId('expandable-card-expandable-content');
    expect(expandableContentWrapper).toHaveClass('max-h-0', 'opacity-0');

    rerender(
      <Card
        dataTestId="expandable-card"
        title="Expandable Card"
        expandableContent={<div data-testid="expandable-content">Content</div>}
        isExpanded={true}
      />
    );

    await waitFor(() => {
      expect(expandableContentWrapper).toHaveClass('opacity-100');
      expect(expandableContentWrapper).not.toHaveClass('opacity-0');
    });
  });

  it('does not expand when expandOnClick is false', () => {
    render(
      <Card
        dataTestId="expandable-card"
        title="Expandable Card"
        expandableContent={<div data-testid="expandable-content">Content</div>}
        expandOnClick={false}
      />
    );

    const card = screen.getByTestId('expandable-card');
    const expandableContentWrapper = screen.getByTestId('expandable-card-expandable-content');
    expect(expandableContentWrapper).toHaveClass('max-h-0', 'opacity-0');

    fireEvent.click(card);

    expect(expandableContentWrapper).toHaveClass('max-h-0', 'opacity-0');
    expect(expandableContentWrapper).not.toHaveClass('opacity-100');
  });

  it('does not collapse when collapseOnClick is false', () => {
    render(
      <Card
        dataTestId="expandable-card"
        title="Expandable Card"
        expandableContent={<div data-testid="expandable-content">Content</div>}
        defaultExpanded={true}
        collapseOnClick={false}
      />
    );

    const card = screen.getByTestId('expandable-card');
    fireEvent.click(card);

    expect(screen.getByTestId('expandable-content')).toBeInTheDocument();
  });

  it('renders expandableContent when expanded', () => {
    render(
      <Card
        dataTestId="expandable-card"
        title="Expandable Card"
        expandableContent={
          <div>
            <p data-testid="content-1">Content 1</p>
            <p data-testid="content-2">Content 2</p>
          </div>
        }
        defaultExpanded={true}
      />
    );

    expect(screen.getByTestId('content-1')).toBeInTheDocument();
    expect(screen.getByTestId('content-2')).toBeInTheDocument();
  });

  it('works with variant layouts', () => {
    render(
      <Card
        dataTestId="expandable-card"
        title="Expandable Card"
        subtitle="Subtitle"
        variant="withRightText"
        rightText="24"
        expandableContent={<div data-testid="expandable-content">Content</div>}
        defaultExpanded={true}
      />
    );

    expect(screen.getByText('Expandable Card')).toBeInTheDocument();
    expect(screen.getByText('Subtitle')).toBeInTheDocument();
    expect(screen.getByText('24')).toBeInTheDocument();
    expect(screen.getByTestId('expandable-content')).toBeInTheDocument();
  });

  it('works with subtitles array in variant layouts', () => {
    render(
      <Card
        dataTestId="expandable-card"
        title="Expandable Card"
        subtitles={[
          { text: 'Subtitle 1', size: 'sm' },
          { text: 'Subtitle 2', size: 'sm' }
        ]}
        variant="withRightText"
        expandableContent={<div data-testid="expandable-content">Content</div>}
      />
    );

    expect(screen.getByText('Subtitle 1')).toBeInTheDocument();
    expect(screen.getByText('Subtitle 2')).toBeInTheDocument();
  });

  it('applies expandedBackgroundColor when expanded', () => {
    render(
      <Card
        dataTestId="expandable-card"
        title="Expandable Card"
        cardBackgroundColor="#f3f4f6"
        expandedBackgroundColor="#ffffff"
        expandableContent={<div>Content</div>}
        defaultExpanded={true}
      />
    );

    const card = screen.getByTestId('expandable-card');
    const styles = window.getComputedStyle(card);
    expect(styles.backgroundColor).toBeTruthy();
  });

  it('applies cardBackgroundColor when collapsed', () => {
    render(
      <Card
        dataTestId="expandable-card"
        title="Expandable Card"
        cardBackgroundColor="#f3f4f6"
        expandableContent={<div>Content</div>}
      />
    );

    const card = screen.getByTestId('expandable-card');
    const styles = window.getComputedStyle(card);
    expect(styles.backgroundColor).toBeTruthy();
  });

  it('renders nested cards in expandableContent', () => {
    render(
      <Card
        dataTestId="parent-card"
        title="Parent Card"
        expandableContent={
          <CardContainer>
            <Card dataTestId="nested-card-1" title="Nested 1" value="1" />
            <Card dataTestId="nested-card-2" title="Nested 2" value="2" />
          </CardContainer>
        }
        defaultExpanded={true}
      />
    );

    expect(screen.getByTestId('nested-card-1')).toBeInTheDocument();
    expect(screen.getByTestId('nested-card-2')).toBeInTheDocument();
  });

  it('does not expand when clicking on interactive elements', () => {
    render(
      <Card
        dataTestId="expandable-card"
        title="Expandable Card"
        expandableContent={<div data-testid="expandable-content">Content</div>}
      >
        <button data-testid="card-button">Click Me</button>
      </Card>
    );

    const button = screen.getByTestId('card-button');
    const expandableContentWrapper = screen.getByTestId('expandable-card-expandable-content');
    expect(expandableContentWrapper).toHaveClass('max-h-0', 'opacity-0');

    fireEvent.click(button);

    expect(expandableContentWrapper).toHaveClass('max-h-0', 'opacity-0');
    expect(expandableContentWrapper).not.toHaveClass('opacity-100');
  });

  it('applies titleSubtitleSpacing in variant layouts', () => {
    render(
      <Card
        dataTestId="expandable-card"
        title="Expandable Card"
        subtitles={[{ text: 'Subtitle', size: 'sm' }]}
        variant="withRightText"
        titleSubtitleSpacing="sm"
        expandableContent={<div>Content</div>}
      />
    );

    expect(screen.getByText('Expandable Card')).toBeInTheDocument();
    expect(screen.getByText('Subtitle')).toBeInTheDocument();
  });

  it('applies hoverBackgroundColor when provided', () => {
    render(
      <Card
        dataTestId="hover-card"
        title="Hover Card"
        hoverBackgroundColor="#e9eaed"
        cardBackgroundColor="#f3f4f6"
      />
    );

    const styleTags = Array.from(document.querySelectorAll('style'));
    const hoverStyle = styleTags.find(tag => 
      tag.textContent?.includes('hover-card') && tag.textContent?.includes('#e9eaed')
    );
    expect(hoverStyle).toBeTruthy();
  });

  it('does not apply hoverBackgroundColor when not provided', () => {
    render(
      <Card
        dataTestId="no-hover-card"
        title="No Hover Card"
        cardBackgroundColor="#f3f4f6"
      />
    );

    const styleTags = Array.from(document.querySelectorAll('style'));
    const hoverStyle = styleTags.find(tag => 
      tag.textContent?.includes('hover') && tag.textContent?.includes('background-color')
    );
    expect(hoverStyle).toBeUndefined();
  });

  it('disables hoverBackgroundColor when card is expanded', () => {
    render(
      <Card
        dataTestId="expanded-hover-card"
        title="Expanded Card"
        hoverBackgroundColor="#e9eaed"
        cardBackgroundColor="#f3f4f6"
        expandableContent={<div>Content</div>}
        defaultExpanded={true}
      />
    );

    const card = screen.getByTestId('expanded-hover-card');
    expect(card).toHaveAttribute('data-expanded', 'true');
    
    const styleTags = Array.from(document.querySelectorAll('style'));
    const hoverStyle = styleTags.find(tag => 
      tag.textContent?.includes('expanded-hover-card') && 
      tag.textContent?.includes('[data-expanded="true"]')
    );
    expect(hoverStyle).toBeTruthy();
  });

  it('applies rightTextAlign="top" correctly', () => {
    render(
      <Card
        dataTestId="right-align-card"
        title="Test Card"
        rightText="Right Text"
        variant="withRightText"
        rightTextAlign="top"
      />
    );

    const card = screen.getByTestId('right-align-card');
    const rightTextContainer = card.querySelector('.flex.items-start');
    expect(rightTextContainer).toBeTruthy();
  });

  it('applies rightTextAlign="center" correctly (default)', () => {
    render(
      <Card
        dataTestId="right-align-center-card"
        title="Test Card"
        rightText="Right Text"
        variant="withRightText"
        rightTextAlign="center"
      />
    );

    const card = screen.getByTestId('right-align-center-card');
    const rightTextContainer = card.querySelector('.flex.items-center');
    expect(rightTextContainer).toBeTruthy();
  });

  it('applies rightTextAlign="bottom" correctly', () => {
    render(
      <Card
        dataTestId="right-align-bottom-card"
        title="Test Card"
        rightText="Right Text"
        variant="withRightText"
        rightTextAlign="bottom"
      />
    );

    const card = screen.getByTestId('right-align-bottom-card');
    const rightTextContainer = card.querySelector('.flex.items-end');
    expect(rightTextContainer).toBeTruthy();
  });
});