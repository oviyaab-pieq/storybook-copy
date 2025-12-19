import React, { Component, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import * as Sentry from '@sentry/react';

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
  errorInfo?: React.ErrorInfo;
}

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
  onRetry?: () => void;
  dataTestId?: string;
  isDevelopment?: boolean;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    this.setState({
      error,
      errorInfo
    });
    
    // Send to error reporting service
    Sentry.captureException(error, { 
      extra: {
        componentStack: errorInfo.componentStack
      }
    });
    
    // Call the onError callback if provided
    this.props.onError?.(error, errorInfo);
    
    // Log error for debugging
  }

  handleRetry = () => {
    this.props.onRetry?.();
    this.setState({ hasError: false, error: undefined, errorInfo: undefined });
  };

  render() {
    if (this.state.hasError) {
      // Custom fallback UI
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Default error UI
      return (
        <div 
          data-testid={this.props.dataTestId || 'error-boundary'}
          className="min-h-screen flex items-center justify-center"
          style={{
            backgroundColor: 'var(--color-gray-50, #f9fafb)',
            padding: 'var(--spacing-lg, 2rem)'
          }}
        >
          <div 
            className="text-center max-w-[var(--max-width-form)] mx-auto"
            style={{
              backgroundColor: 'var(--color-white, #ffffff)',
              padding: 'var(--spacing-xl, 3rem)',
              borderRadius: 'var(--radius-lg, 0.5rem)',
              boxShadow: 'var(--shadow-lg, 0 10px 15px -3px rgba(0, 0, 0, 0.1))',
              border: '1px solid var(--color-gray-200, #e5e7eb)'
            }}
          >
            <div 
              className="flex items-center justify-center mb-[var(--margin-bottom-md)]"
              style={{
                width: 'var(--icon-size-xl, 3rem)',
                height: 'var(--icon-size-xl, 3rem)',
                backgroundColor: 'var(--color-red-100, #fee2e2)',
                borderRadius: 'var(--radius-full, 50%)',
                margin: '0 auto'
              }}
            >
              <AlertTriangle 
                style={{
                  width: 'var(--icon-size-lg, 1.5rem)',
                  height: 'var(--icon-size-lg, 1.5rem)',
                  color: 'var(--color-red-600, #dc2626)'
                }}
              />
            </div>
            
            <h2 
              className="font-semibold mb-[var(--spacing-sm)]"
              style={{
                fontSize: 'var(--text-lg, 1.125rem)',
                color: 'var(--color-gray-900, #111827)'
              }}
            >
              Something went wrong
            </h2>
            
            <p 
              className="mb-[var(--spacing-md)]"
              style={{
                fontSize: 'var(--text-sm, 0.875rem)',
                color: 'var(--color-gray-600, #4b5563)',
                lineHeight: 'var(--line-height-relaxed, 1.625)'
              }}
            >
              We're sorry, but something unexpected happened. Please try refreshing the page or contact support if the problem persists.
            </p>
            
            <button
              data-testid="error-boundary-retry-button"
              onClick={this.handleRetry}
              className="inline-flex items-center px-[var(--padding-md)] py-[var(--spacing-sm)] border border-transparent text-[var(--text-sm)] font-medium rounded-[var(--radius-md)] text-white transition-colors"
              style={{
                backgroundColor: 'var(--color-blue-600, #2563eb)',
                color: 'var(--color-white, #ffffff)',
                gap: 'var(--spacing-xs, 0.5rem)'
              }}
            >
              <RefreshCw 
                style={{
                  width: 'var(--icon-size-sm, 1rem)',
                  height: 'var(--icon-size-sm, 1rem)'
                }}
              />
              Try Again
            </button>
            
            {/* Security: import.meta.env.DEV is false in production, preventing any bypass */}
            {import.meta.env.DEV && (this.props.isDevelopment !== false) && this.state.error && (
              <details 
                className="mt-[var(--padding-md)] text-left"
                style={{
                  backgroundColor: 'var(--color-gray-100, #f3f4f6)',
                  padding: 'var(--spacing-sm, 0.75rem)',
                  borderRadius: 'var(--radius-md, 0.375rem)',
                  fontSize: 'var(--text-xs, 0.75rem)',
                  color: 'var(--color-gray-700, #374151)'
                }}
              >
                <summary className="cursor-pointer font-medium mb-[var(--spacing-sm)]">
                  Error Details (Development)
                </summary>
                <pre className="whitespace-pre-wrap">
                  {this.state.error.toString()}
                  {this.state.errorInfo?.componentStack}
                </pre>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
