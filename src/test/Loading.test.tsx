import React from 'react';
import { describe, it, expect } from 'vitest';
import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import Loading from '../components/common/Loading';

describe('Loading', () => {
  describe('Rendering', () => {
    it('renders with default text', () => {
      render(<Loading dataTestId="loading-default" />);

      expect(screen.getByText('Loading...')).toBeInTheDocument();
      expect(screen.getByTestId('loading-default')).toBeInTheDocument();
    });

    it('renders with custom text', () => {
      render(<Loading dataTestId="loading-custom" text="Loading agent details..." />);

      expect(screen.getByText('Loading agent details...')).toBeInTheDocument();
    });

    it('renders without text when text is empty', () => {
      render(<Loading dataTestId="loading-no-text" text="" />);

      expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
      expect(screen.getByTestId('loading-no-text')).toBeInTheDocument();
    });

    it('renders spinner with proper aria attributes', () => {
      const { container } = render(<Loading dataTestId="loading-aria" />);

      const spinner = container.querySelector('[role="status"]');
      expect(spinner).toBeInTheDocument();
      expect(spinner).toHaveAttribute('aria-label', 'Loading');
    });

    it('renders with data-testid when provided', () => {
      render(<Loading dataTestId="test-loading" />);

      expect(screen.getByTestId('test-loading')).toBeInTheDocument();
    });
  });

  describe('Sizes', () => {
    it('renders with small size', () => {
      const { container } = render(<Loading dataTestId="loading-sm" size="sm" />);

      const spinner = container.querySelector('[role="status"]');
      expect(spinner).toHaveStyle({ width: '16px', height: '16px' });
    });

    it('renders with medium size (default)', () => {
      const { container } = render(<Loading dataTestId="loading-md" size="md" />);

      const spinner = container.querySelector('[role="status"]');
      expect(spinner).toHaveStyle({ width: '32px', height: '32px' });
    });

    it('renders with large size', () => {
      const { container } = render(<Loading dataTestId="loading-lg" size="lg" />);

      const spinner = container.querySelector('[role="status"]');
      expect(spinner).toHaveStyle({ width: '48px', height: '48px' });
    });

    it('renders with extra large size', () => {
      const { container } = render(<Loading dataTestId="loading-xl" size="xl" />);

      const spinner = container.querySelector('[role="status"]');
      expect(spinner).toHaveStyle({ width: '64px', height: '64px' });
    });

    it('renders with custom spinner size', () => {
      const { container } = render(<Loading dataTestId="loading-custom-size" spinnerSize={40} />);

      const spinner = container.querySelector('[role="status"]');
      expect(spinner).toHaveStyle({ width: '40px', height: '40px' });
    });

    it('custom spinner size overrides size prop', () => {
      const { container } = render(
        <Loading dataTestId="loading-override" size="sm" spinnerSize={50} />
      );

      const spinner = container.querySelector('[role="status"]');
      expect(spinner).toHaveStyle({ width: '50px', height: '50px' });
    });
  });

  describe('Colors', () => {
    it('uses default theme color when spinnerColor is not provided', () => {
      const { container } = render(<Loading dataTestId="loading-default-color" />);

      const spinner = container.querySelector('[role="status"]');
      expect(spinner).toHaveStyle({ borderBottomColor: 'var(--primary, #f97316)' });
    });

    it('uses custom spinner color when provided', () => {
      const { container } = render(
        <Loading dataTestId="loading-custom-color" spinnerColor="#3b82f6" />
      );

      const spinner = container.querySelector('[role="status"]');
      expect(spinner).toHaveStyle({ borderBottomColor: '#3b82f6' });
    });

    it('uses CSS variable for spinner color', () => {
      const { container } = render(
        <Loading dataTestId="loading-css-var" spinnerColor="var(--primary)" />
      );

      const spinner = container.querySelector('[role="status"]');
      expect(spinner).toHaveStyle({ borderBottomColor: 'var(--primary)' });
    });

    it('uses default text color when textColor is not provided', () => {
      render(<Loading dataTestId="loading-default-text-color" text="Loading..." />);

      const text = screen.getByText('Loading...');
      expect(text).toHaveStyle({ color: 'var(--text-secondary, #717182)' });
    });

    it('uses custom text color when provided', () => {
      render(<Loading dataTestId="loading-custom-text-color" text="Loading..." textColor="#1f2937" />);

      const text = screen.getByText('Loading...');
      expect(text).toHaveStyle({ color: '#1f2937' });
    });
  });

  describe('Layout', () => {
    it('renders centered by default', () => {
      const { container } = render(<Loading dataTestId="loading-centered" />);

      const wrapper = container.querySelector('.flex.justify-center.items-center');
      expect(wrapper).toBeInTheDocument();
    });

    it('renders not centered when centered is false', () => {
      const { container } = render(<Loading dataTestId="loading-not-centered" centered={false} />);

      const wrapper = container.querySelector('.flex.justify-center.items-center');
      expect(wrapper).not.toBeInTheDocument();
    });

    it('renders full screen layout when fullScreen is true', () => {
      const { container } = render(<Loading dataTestId="loading-fullscreen" fullScreen={true} />);

      const wrapper = container.querySelector('.min-h-screen');
      expect(wrapper).toBeInTheDocument();
    });

    it('applies background color when fullScreen is true', () => {
      const { container } = render(
        <Loading dataTestId="loading-bg" fullScreen={true} backgroundColor="#ffffff" />
      );

      const wrapper = container.querySelector('.min-h-screen');
      expect(wrapper).toHaveStyle({ backgroundColor: '#ffffff' });
    });

    it('uses default background color when fullScreen is true and backgroundColor is not provided', () => {
      const { container } = render(<Loading dataTestId="loading-default-bg" fullScreen={true} />);

      const wrapper = container.querySelector('.min-h-screen');
      expect(wrapper).toHaveStyle({ backgroundColor: 'var(--bg-primary, #ffffff)' });
    });
  });

  describe('Border Width', () => {
    it('uses default border width of 2px', () => {
      const { container } = render(<Loading dataTestId="loading-default-border" />);

      const spinner = container.querySelector('[role="status"]');
      expect(spinner).toHaveStyle({ borderBottomWidth: '2px' });
    });

    it('uses custom border width when provided', () => {
      const { container } = render(<Loading dataTestId="loading-custom-border" borderWidth={4} />);

      const spinner = container.querySelector('[role="status"]');
      expect(spinner).toHaveStyle({ borderBottomWidth: '4px' });
    });

    it('uses thin border width', () => {
      const { container } = render(<Loading dataTestId="loading-thin-border" borderWidth={1} />);

      const spinner = container.querySelector('[role="status"]');
      expect(spinner).toHaveStyle({ borderBottomWidth: '1px' });
    });
  });

  describe('Custom Classes', () => {
    it('applies custom className to container', () => {
      const { container } = render(
        <Loading dataTestId="loading-custom-class" className="custom-container" />
      );

      const wrapper = container.querySelector('.custom-container');
      expect(wrapper).toBeInTheDocument();
    });

    it('applies custom spinnerClassName to spinner', () => {
      const { container } = render(
        <Loading dataTestId="loading-custom-spinner" spinnerClassName="custom-spinner" />
      );

      const spinner = container.querySelector('.custom-spinner');
      expect(spinner).toBeInTheDocument();
    });

    it('applies custom textClassName to text', () => {
      render(<Loading dataTestId="loading-custom-text-class" text="Loading..." textClassName="custom-text" />);

      const text = screen.getByText('Loading...');
      expect(text).toHaveClass('custom-text');
    });
  });

  describe('Spinner Styling', () => {
    it('applies animate-spin class to spinner', () => {
      const { container } = render(<Loading dataTestId="loading-spin" />);

      const spinner = container.querySelector('.animate-spin');
      expect(spinner).toBeInTheDocument();
    });

    it('applies rounded-full class to spinner', () => {
      const { container } = render(<Loading dataTestId="loading-rounded" />);

      const spinner = container.querySelector('.rounded-full');
      expect(spinner).toBeInTheDocument();
    });

    it('applies border-b-2 class to spinner', () => {
      const { container } = render(<Loading dataTestId="loading-border" />);

      const spinner = container.querySelector('.border-b-2');
      expect(spinner).toBeInTheDocument();
    });

    it('applies mx-auto class to spinner', () => {
      const { container } = render(<Loading dataTestId="loading-center" />);

      const spinner = container.querySelector('.mx-auto');
      expect(spinner).toBeInTheDocument();
    });
  });

  describe('Text Sizing', () => {
    it('applies correct text size for small spinner', () => {
      render(<Loading dataTestId="loading-text-sm" size="sm" text="Loading..." />);

      const text = screen.getByText('Loading...');
      expect(text).toHaveClass('text-sm');
    });

    it('applies correct text size for medium spinner', () => {
      render(<Loading dataTestId="loading-text-md" size="md" text="Loading..." />);

      const text = screen.getByText('Loading...');
      expect(text).toHaveClass('text-base');
    });

    it('applies correct text size for large spinner', () => {
      render(<Loading dataTestId="loading-text-lg" size="lg" text="Loading..." />);

      const text = screen.getByText('Loading...');
      expect(text).toHaveClass('text-lg');
    });

    it('applies correct text size for extra large spinner', () => {
      render(<Loading dataTestId="loading-text-xl" size="xl" text="Loading..." />);

      const text = screen.getByText('Loading...');
      expect(text).toHaveClass('text-xl');
    });
  });

  describe('Spacing', () => {
    it('applies correct margin bottom for small size', () => {
      const { container } = render(<Loading dataTestId="loading-mb-sm" size="sm" />);

      const spinner = container.querySelector('[role="status"]');
      expect(spinner).toHaveClass('mb-2');
    });

    it('applies correct margin bottom for medium size', () => {
      const { container } = render(<Loading dataTestId="loading-mb-md" size="md" />);

      const spinner = container.querySelector('[role="status"]');
      expect(spinner).toHaveClass('mb-4');
    });

    it('applies correct margin bottom for large size', () => {
      const { container } = render(<Loading dataTestId="loading-mb-lg" size="lg" />);

      const spinner = container.querySelector('[role="status"]');
      expect(spinner).toHaveClass('mb-5');
    });

    it('applies correct margin bottom for extra large size', () => {
      const { container } = render(<Loading dataTestId="loading-mb-xl" size="xl" />);

      const spinner = container.querySelector('[role="status"]');
      expect(spinner).toHaveClass('mb-6');
    });
  });

  describe('Accessibility', () => {
    it('has proper ARIA role', () => {
      const { container } = render(<Loading dataTestId="loading-aria-role" />);

      const spinner = container.querySelector('[role="status"]');
      expect(spinner).toBeInTheDocument();
    });

    it('has proper ARIA label', () => {
      const { container } = render(<Loading dataTestId="loading-aria-label" />);

      const spinner = container.querySelector('[aria-label="Loading"]');
      expect(spinner).toBeInTheDocument();
    });

    it('text is readable by screen readers', () => {
      render(<Loading dataTestId="loading-screen-reader" text="Loading agent details..." />);

      const text = screen.getByText('Loading agent details...');
      expect(text).toBeInTheDocument();
      expect(text.tagName).toBe('P');
    });
  });

  describe('Theme Support', () => {
    it('uses CSS variable for primary color in orange theme', () => {
      const { container } = render(
        <div data-theme="orange">
          <Loading dataTestId="loading-orange-theme" />
        </div>
      );

      const spinner = container.querySelector('[role="status"]');
      expect(spinner).toHaveStyle({ borderBottomColor: 'var(--primary, #f97316)' });
    });

    it('uses CSS variable for primary color in black theme', () => {
      const { container } = render(
        <div data-theme="black">
          <Loading dataTestId="loading-black-theme" />
        </div>
      );

      const spinner = container.querySelector('[role="status"]');
      expect(spinner).toHaveStyle({ borderBottomColor: 'var(--primary, #f97316)' });
    });

    it('uses CSS variable for primary color in purple theme', () => {
      const { container } = render(
        <div data-theme="purple">
          <Loading dataTestId="loading-purple-theme" />
        </div>
      );

      const spinner = container.querySelector('[role="status"]');
      expect(spinner).toHaveStyle({ borderBottomColor: 'var(--primary, #f97316)' });
    });
  });

  describe('Integration Scenarios', () => {
    it('works in full screen layout', () => {
      const { container } = render(
        <Loading
          dataTestId="loading-integration"
          fullScreen={true}
          text="Loading agent details..."
          size="md"
        />
      );

      expect(screen.getByText('Loading agent details...')).toBeInTheDocument();
      expect(container.querySelector('.min-h-screen')).toBeInTheDocument();
    });

    it('works with all props combined', () => {
      const { container } = render(
        <Loading
          dataTestId="loading-all-props"
          text="Loading..."
          size="lg"
          spinnerColor="#3b82f6"
          textColor="#1f2937"
          fullScreen={true}
          backgroundColor="#ffffff"
          borderWidth={3}
          className="custom-container"
          spinnerClassName="custom-spinner"
          textClassName="custom-text"
        />
      );

      expect(screen.getByText('Loading...')).toBeInTheDocument();
      expect(screen.getByTestId('loading-all-props')).toBeInTheDocument();
      
      const spinner = container.querySelector('[role="status"]');
      expect(spinner).toHaveStyle({ borderBottomColor: '#3b82f6', borderBottomWidth: '3px' });
      
      const text = screen.getByText('Loading...');
      expect(text).toHaveStyle({ color: '#1f2937' });
      expect(text).toHaveClass('custom-text');
    });
  });
});

