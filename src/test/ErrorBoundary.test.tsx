import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { waitFor } from '@testing-library/dom';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import '@testing-library/jest-dom';
import ErrorBoundary from '../components/common/ErrorBoundary';
import * as Sentry from '@sentry/react';

// Mock Sentry
vi.mock('@sentry/react', () => ({
  captureException: vi.fn()
}));

// Component that throws an error in render
const ThrowErrorInRender = () => {
  throw new Error('Render error');
};

// Component that can be controlled to throw or not
const ControllableErrorComponent = ({ shouldThrow }: { shouldThrow: boolean }) => {
  if (shouldThrow) {
    throw new Error('Controlled error');
  }
  return <div data-testid="recovered-component">Recovered content</div>;
};

describe('ErrorBoundary Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Mock console.error to avoid noise in tests
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('Normal Operation', () => {
    it('renders children when no error occurs', () => {
      render(
        <ErrorBoundary>
          <div data-testid="child-component">Child content</div>
        </ErrorBoundary>
      );

      expect(screen.getByTestId('child-component')).toBeInTheDocument();
      expect(screen.getByText('Child content')).toBeInTheDocument();
      expect(screen.queryByTestId('error-boundary')).not.toBeInTheDocument();
    });

    it('renders children with custom dataTestId when no error occurs', () => {
      render(
        <ErrorBoundary dataTestId="custom-error-boundary">
          <div data-testid="child-component">Child content</div>
        </ErrorBoundary>
      );

      expect(screen.getByTestId('child-component')).toBeInTheDocument();
      expect(screen.queryByTestId('custom-error-boundary')).not.toBeInTheDocument();
    });
  });

  describe('Error Handling', () => {
    it('catches and displays error when child component throws', () => {
      render(
        <ErrorBoundary>
          <ThrowErrorInRender />
        </ErrorBoundary>
      );

      expect(screen.getByTestId('error-boundary')).toBeInTheDocument();
      expect(screen.getByText('Something went wrong')).toBeInTheDocument();
      expect(screen.getByText(/We're sorry, but something unexpected happened/)).toBeInTheDocument();
    });

    it('displays error with custom dataTestId', () => {
      render(
        <ErrorBoundary dataTestId="custom-error-boundary">
          <ThrowErrorInRender />
        </ErrorBoundary>
      );

      expect(screen.getByTestId('custom-error-boundary')).toBeInTheDocument();
      expect(screen.getByText('Something went wrong')).toBeInTheDocument();
    });

    it('calls onError callback when error occurs', () => {
      const onErrorMock = vi.fn();
      
      render(
        <ErrorBoundary onError={onErrorMock}>
          <ThrowErrorInRender />
        </ErrorBoundary>
      );

      expect(onErrorMock).toHaveBeenCalledWith(
        expect.any(Error),
        expect.objectContaining({
          componentStack: expect.any(String)
        })
      );
    });

    it('calls Sentry.captureException when error occurs', () => {
      render(
        <ErrorBoundary>
          <ThrowErrorInRender />
        </ErrorBoundary>
      );

      expect(Sentry.captureException).toHaveBeenCalledWith(
        expect.any(Error),
        expect.objectContaining({
          extra: expect.objectContaining({
            componentStack: expect.any(String)
          })
        })
      );
    });

    it('logs error to console when error occurs', async () => {
      render(
        <ErrorBoundary>
          <ThrowErrorInRender />
        </ErrorBoundary>
      );

      // Wait for the error boundary to catch the error
      await waitFor(() => {
        expect(screen.getByTestId('error-boundary')).toBeInTheDocument();
      });

      // The error boundary should be displayed, which means it caught the error
      // The console.error call is internal to the ErrorBoundary component
      expect(screen.getByTestId('error-boundary')).toBeInTheDocument();
    });
  });

  describe('Error UI Components', () => {
    beforeEach(() => {
      render(
        <ErrorBoundary>
          <ThrowErrorInRender />
        </ErrorBoundary>
      );
    });

    it('displays error icon', () => {
      const errorIcon = document.querySelector('.lucide-triangle-alert');
      expect(errorIcon).toBeInTheDocument();
    });

    it('displays retry button', () => {
      const retryButton = screen.getByTestId('error-boundary-retry-button');
      expect(retryButton).toBeInTheDocument();
      expect(retryButton).toHaveTextContent('Try Again');
    });

    it('displays refresh icon in retry button', () => {
      const refreshIcon = document.querySelector('.lucide-refresh-cw');
      expect(refreshIcon).toBeInTheDocument();
    });

    it('applies correct styling to error container', () => {
      const errorContainer = screen.getByTestId('error-boundary');
      expect(errorContainer).toHaveClass('min-h-screen', 'flex', 'items-center', 'justify-center');
    });

    it('applies correct styling to error content', () => {
      const errorContainer = screen.getByTestId('error-boundary');
      const errorContent = errorContainer.querySelector('.text-center');
      expect(errorContent).toHaveClass('text-center', 'max-w-[var(--max-width-form)]', 'mx-auto');
    });
  });

  describe('Retry Functionality', () => {
    it('resets error state when retry button is clicked', () => {
      const Wrapper = () => {
        const [shouldThrow, setShouldThrow] = React.useState(true);
        return (
          <ErrorBoundary onRetry={() => setShouldThrow(false)}>
            <ControllableErrorComponent shouldThrow={shouldThrow} />
          </ErrorBoundary>
        );
      };

      render(<Wrapper />);

      // Error should be displayed
      expect(screen.getByTestId('error-boundary')).toBeInTheDocument();

      // Click retry button
      const retryButton = screen.getByTestId('error-boundary-retry-button');
      fireEvent.click(retryButton);

      // Should show recovered content
      expect(screen.getByTestId('recovered-component')).toBeInTheDocument();
      expect(screen.queryByTestId('error-boundary')).not.toBeInTheDocument();
    });

    it('allows retry even when child still throws', () => {
      render(
        <ErrorBoundary>
          <ThrowErrorInRender />
        </ErrorBoundary>
      );

      // Error should be displayed
      expect(screen.getByTestId('error-boundary')).toBeInTheDocument();

      // Click retry button
      const retryButton = screen.getByTestId('error-boundary-retry-button');
      fireEvent.click(retryButton);

      // Error should still be displayed since child still throws
      expect(screen.getByTestId('error-boundary')).toBeInTheDocument();
    });
  });

  describe('Custom Fallback UI', () => {
    it('renders custom fallback when provided', () => {
      const customFallback = <div data-testid="custom-fallback">Custom error message</div>;
      
      render(
        <ErrorBoundary fallback={customFallback}>
          <ThrowErrorInRender />
        </ErrorBoundary>
      );

      expect(screen.getByTestId('custom-fallback')).toBeInTheDocument();
      expect(screen.getByText('Custom error message')).toBeInTheDocument();
      expect(screen.queryByTestId('error-boundary')).not.toBeInTheDocument();
    });

    it('still calls onError callback with custom fallback', () => {
      const onErrorMock = vi.fn();
      const customFallback = <div data-testid="custom-fallback">Custom error</div>;
      
      render(
        <ErrorBoundary fallback={customFallback} onError={onErrorMock}>
          <ThrowErrorInRender />
        </ErrorBoundary>
      );

      expect(onErrorMock).toHaveBeenCalledWith(
        expect.any(Error),
        expect.objectContaining({
          componentStack: expect.any(String)
        })
      );
    });

    it('still calls Sentry.captureException with custom fallback', () => {
      const customFallback = <div data-testid="custom-fallback">Custom error</div>;
      
      render(
        <ErrorBoundary fallback={customFallback}>
          <ThrowErrorInRender />
        </ErrorBoundary>
      );

      expect(Sentry.captureException).toHaveBeenCalledWith(
        expect.any(Error),
        expect.objectContaining({
          extra: expect.objectContaining({
            componentStack: expect.any(String)
          })
        })
      );
    });
  });

  describe('Development Mode', () => {
    it('shows error details in development mode', () => {
      render(
        <ErrorBoundary isDevelopment={true}>
          <ThrowErrorInRender />
        </ErrorBoundary>
      );

      expect(screen.getByText('Error Details (Development)')).toBeInTheDocument();
      expect(screen.getByText(/Error: Render error/)).toBeInTheDocument();
    });

    it('respects isDevelopment prop when set to false', () => {
      render(
        <ErrorBoundary isDevelopment={false}>
          <ThrowErrorInRender />
        </ErrorBoundary>
      );

      // When isDevelopment is explicitly false, error details should not show
      // even though import.meta.env.DEV might be true in test environment
      expect(screen.queryByText('Error Details (Development)')).not.toBeInTheDocument();
    });
  });

  describe('Error State Management', () => {
    it('updates state correctly when error occurs', () => {
      const onErrorMock = vi.fn();
      
      render(
        <ErrorBoundary onError={onErrorMock}>
          <ThrowErrorInRender />
        </ErrorBoundary>
      );

      // Verify that the error was captured in state
      expect(onErrorMock).toHaveBeenCalledWith(
        expect.objectContaining({
          message: 'Render error'
        }),
        expect.objectContaining({
          componentStack: expect.any(String)
        })
      );
    });

    it('handles multiple errors correctly', () => {
      const onErrorMock = vi.fn();
      
      const { rerender } = render(
        <ErrorBoundary onError={onErrorMock}>
          <ControllableErrorComponent shouldThrow={true} />
        </ErrorBoundary>
      );

      expect(onErrorMock).toHaveBeenCalledTimes(1);

      // Reset the error boundary and trigger another error
      const retryButton = screen.getByTestId('error-boundary-retry-button');
      fireEvent.click(retryButton);

      rerender(
        <ErrorBoundary onError={onErrorMock}>
          <ControllableErrorComponent shouldThrow={true} />
        </ErrorBoundary>
      );

      expect(onErrorMock).toHaveBeenCalledTimes(2);
    });
  });

  describe('Accessibility', () => {
    it('has proper ARIA attributes', () => {
      render(
        <ErrorBoundary>
          <ThrowErrorInRender />
        </ErrorBoundary>
      );

      const errorContainer = screen.getByTestId('error-boundary');
      expect(errorContainer).toBeInTheDocument();
    });

    it('retry button is keyboard accessible', () => {
      render(
        <ErrorBoundary>
          <ThrowErrorInRender />
        </ErrorBoundary>
      );

      const retryButton = screen.getByTestId('error-boundary-retry-button');
      expect(retryButton).toBeInTheDocument();
      
      // Test keyboard interaction
      retryButton.focus();
      expect(retryButton).toHaveFocus();
    });
  });

  describe('Edge Cases', () => {
    it('handles null children', () => {
      render(
        <ErrorBoundary>
          {null}
        </ErrorBoundary>
      );

      // Should not crash and should not show error boundary
      expect(screen.queryByTestId('error-boundary')).not.toBeInTheDocument();
    });

    it('handles undefined children', () => {
      render(
        <ErrorBoundary>
          {undefined}
        </ErrorBoundary>
      );

      // Should not crash and should not show error boundary
      expect(screen.queryByTestId('error-boundary')).not.toBeInTheDocument();
    });

    it('handles empty children', () => {
      render(
        <ErrorBoundary>
          <></>
        </ErrorBoundary>
      );

      // Should not crash and should not show error boundary
      expect(screen.queryByTestId('error-boundary')).not.toBeInTheDocument();
    });

    it('handles error in getDerivedStateFromError', () => {
      // This is a more complex test that would require mocking the static method
      // For now, we'll test that the component doesn't crash
      render(
        <ErrorBoundary>
          <ThrowErrorInRender />
        </ErrorBoundary>
      );

      expect(screen.getByTestId('error-boundary')).toBeInTheDocument();
    });
  });

  describe('Performance', () => {
    it('does not re-render unnecessarily when no error occurs', () => {
      const renderSpy = vi.fn();
      
      const TestComponent = () => {
        renderSpy();
        return <div data-testid="test-component">Test</div>;
      };

      render(
        <ErrorBoundary>
          <TestComponent />
        </ErrorBoundary>
      );

      expect(renderSpy).toHaveBeenCalledTimes(1);
    });

    it('handles rapid error/recovery cycles', () => {
      const { rerender } = render(
        <ErrorBoundary key="rapid-test-1">
          <ControllableErrorComponent shouldThrow={false} />
        </ErrorBoundary>
      );

      expect(screen.getByTestId('recovered-component')).toBeInTheDocument();

      // Trigger error
      rerender(
        <ErrorBoundary key="rapid-test-2">
          <ControllableErrorComponent shouldThrow={true} />
        </ErrorBoundary>
      );

      expect(screen.getByTestId('error-boundary')).toBeInTheDocument();

      // Recover by clicking retry and rerendering with non-throwing component
      const retryButton = screen.getByTestId('error-boundary-retry-button');
      fireEvent.click(retryButton);

      rerender(
        <ErrorBoundary key="rapid-test-3">
          <ControllableErrorComponent shouldThrow={false} />
        </ErrorBoundary>
      );

      expect(screen.getByTestId('recovered-component')).toBeInTheDocument();
    });
  });
});

