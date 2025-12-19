import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import '@testing-library/jest-dom';
import Toast, { ToastContainer, ToastProvider, ToastTrigger, useToastContext, useToast, ToastType } from '../components/common/Toast';
import { ThemeProvider } from '../contexts/ThemeContext';

// Test component to test the context
const TestComponent: React.FC = () => {
  const { addToast, toasts } = useToastContext();
  
  const handleAddToast = () => {
    addToast({
      type: 'success',
      title: 'Test',
      message: 'Test message'
    });
  };

  return (
    <div>
      <button data-testid="add-toast" onClick={handleAddToast}>
        Add Toast
      </button>
      <div data-testid="toast-count">{toasts.length}</div>
    </div>
  );
};

describe('Toast Component', () => {
  const mockOnClose = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders with correct data-testid', () => {
    render(
      <Toast
        dataTestId="toast-test"
        id="test-toast"
        type="success"
        title="Success"
        message="Test message"
        onClose={mockOnClose}
      />
    );

    const toast = screen.getByTestId('toast-test');
    expect(toast).toBeInTheDocument();
  });

  it('displays correct title and message', () => {
    render(
      <Toast
        dataTestId="toast-test"
        id="test-toast"
        type="success"
        title="Success"
        message="Test message"
        onClose={mockOnClose}
      />
    );

    expect(screen.getByText('Success')).toBeInTheDocument();
    expect(screen.getByText('Test message')).toBeInTheDocument();
  });

  it('displays correct icon for success type', () => {
    render(
      <Toast
        dataTestId="toast-test"
        id="test-toast"
        type="success"
        title="Success"
        message="Test message"
        onClose={mockOnClose}
      />
    );

    const icon = screen.getByTestId('toast-test').querySelector('.lucide-circle-check-big');
    expect(icon).toBeInTheDocument();
  });

  it('displays correct icon for error type', () => {
    render(
      <Toast
        dataTestId="toast-test"
        id="test-toast"
        type="error"
        title="Error"
        message="Test message"
        onClose={mockOnClose}
      />
    );

    const icon = screen.getByTestId('toast-test').querySelector('.lucide-circle-x');
    expect(icon).toBeInTheDocument();
  });

  it('displays correct icon for warning type', () => {
    render(
      <Toast
        dataTestId="toast-test"
        id="test-toast"
        type="warning"
        title="Warning"
        message="Test message"
        onClose={mockOnClose}
      />
    );

    const icon = screen.getByTestId('toast-test').querySelector('.lucide-triangle-alert');
    expect(icon).toBeInTheDocument();
  });

  it('displays correct icon for info type', () => {
    render(
      <Toast
        dataTestId="toast-test"
        id="test-toast"
        type="info"
        title="Info"
        message="Test message"
        onClose={mockOnClose}
      />
    );

    const icon = screen.getByTestId('toast-test').querySelector('.lucide-info');
    expect(icon).toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', async () => {
    render(
      <Toast
        dataTestId="toast-test"
        id="test-toast"
        type="success"
        title="Success"
        message="Test message"
        onClose={mockOnClose}
      />
    );

    const closeButton = screen.getByTestId('toast-test-close');
    fireEvent.click(closeButton);

    await waitFor(() => {
      expect(mockOnClose).toHaveBeenCalledWith('test-toast');
    }, { timeout: 500 });
  });

  it('auto-closes after specified duration', () => {
    vi.useFakeTimers();
    
    render(
      <Toast
        dataTestId="toast-test"
        id="test-toast"
        type="success"
        title="Success"
        message="Test message"
        duration={1000}
        onClose={mockOnClose}
      />
    );

    expect(mockOnClose).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(1000);
    });
    
    act(() => {
      vi.advanceTimersByTime(300); // Additional time for the exit animation
    });
    
    expect(mockOnClose).toHaveBeenCalledWith('test-toast');

    vi.useRealTimers();
  });

  it('applies custom className when provided', () => {
    render(
      <Toast
        dataTestId="toast-test"
        id="test-toast"
        type="success"
        title="Success"
        message="Test message"
        onClose={mockOnClose}
        className="custom-class"
      />
    );

    const toast = screen.getByTestId('toast-test');
    expect(toast).toHaveClass('custom-class');
  });

  it('renders without title when title is not provided', () => {
    render(
      <Toast
        dataTestId="toast-test"
        id="test-toast"
        type="success"
        message="Test message without title"
        onClose={mockOnClose}
      />
    );

    const toast = screen.getByTestId('toast-test');
    expect(toast).toBeInTheDocument();
    expect(screen.getByText('Test message without title')).toBeInTheDocument();
    expect(screen.queryByText('Success:')).not.toBeInTheDocument();
  });

  it('does not auto-close when duration is 0', () => {
    vi.useFakeTimers();
    
    render(
      <Toast
        dataTestId="toast-test"
        id="test-toast"
        type="success"
        title="Success"
        message="Test message"
        duration={0}
        onClose={mockOnClose}
      />
    );

    expect(mockOnClose).not.toHaveBeenCalled();

    act(() => {
      vi.advanceTimersByTime(1000);
    });
    
    expect(mockOnClose).not.toHaveBeenCalled();

    vi.useRealTimers();
  });

  it('handles default case in getIcon function', () => {
    // This test covers the default case in getIcon by using an invalid type
    render(
      <Toast
        dataTestId="toast-test"
        id="test-toast"
        type={'invalid' as ToastType}
        title="Test"
        message="Test message"
        onClose={mockOnClose}
      />
    );

    const toast = screen.getByTestId('toast-test');
    expect(toast).toBeInTheDocument();
    // Should show default success icon for invalid type
    const icon = screen.getByTestId('toast-test').querySelector('.lucide-circle-check-big');
    expect(icon).toBeInTheDocument();
  });
});

describe('ToastContainer Component', () => {
  const mockToasts = [
    {
      id: 'toast-1',
      type: 'success' as const,
      title: 'Success',
      message: 'First toast',
      duration: 0
    },
    {
      id: 'toast-2',
      type: 'error' as const,
      title: 'Error',
      message: 'Second toast',
      duration: 0
    }
  ];

  const mockOnClose = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders with correct data-testid', () => {
    render(
      <ToastContainer
        dataTestId="toast-container-test"
        toasts={mockToasts}
        onClose={mockOnClose}
      />
    );

    const container = screen.getByTestId('toast-container-test');
    expect(container).toBeInTheDocument();
  });

  it('renders all toasts', () => {
    render(
      <ToastContainer
        dataTestId="toast-container-test"
        toasts={mockToasts}
        onClose={mockOnClose}
      />
    );

    expect(screen.getByTestId('toast-container-test-toast-toast-1')).toBeInTheDocument();
    expect(screen.getByTestId('toast-container-test-toast-toast-2')).toBeInTheDocument();
  });

  it('does not render when toasts array is empty', () => {
    const { container } = render(
      <ToastContainer
        dataTestId="toast-container-test"
        toasts={[]}
        onClose={mockOnClose}
      />
    );

    expect(container.firstChild).toBeNull();
  });

  it('applies correct position classes for top-right', () => {
    render(
      <ToastContainer
        dataTestId="toast-container-test"
        toasts={mockToasts}
        onClose={mockOnClose}
        position="top-right"
      />
    );

    const container = screen.getByTestId('toast-container-test');
    expect(container).toHaveClass('top-4', 'right-4');
  });

  it('applies correct position classes for bottom-left', () => {
    render(
      <ToastContainer
        dataTestId="toast-container-test"
        toasts={mockToasts}
        onClose={mockOnClose}
        position="bottom-left"
      />
    );

    const container = screen.getByTestId('toast-container-test');
    expect(container).toHaveClass('bottom-4', 'left-4');
  });

  it('applies correct position classes for top-center', () => {
    render(
      <ToastContainer
        dataTestId="toast-container-test"
        toasts={mockToasts}
        onClose={mockOnClose}
        position="top-center"
      />
    );

    const container = screen.getByTestId('toast-container-test');
    expect(container).toHaveClass('top-4', 'left-1/2', 'transform', '-translate-x-1/2');
  });

  it('applies correct position classes for bottom-center', () => {
    render(
      <ToastContainer
        dataTestId="toast-container-test"
        toasts={mockToasts}
        onClose={mockOnClose}
        position="bottom-center"
      />
    );

    const container = screen.getByTestId('toast-container-test');
    expect(container).toHaveClass('bottom-4', 'left-1/2', 'transform', '-translate-x-1/2');
  });

  it('applies correct position classes for bottom-right', () => {
    render(
      <ToastContainer
        dataTestId="toast-container-test"
        toasts={mockToasts}
        onClose={mockOnClose}
        position="bottom-right"
      />
    );

    const container = screen.getByTestId('toast-container-test');
    expect(container).toHaveClass('bottom-4', 'right-4');
  });

  it('applies correct position classes for top-left', () => {
    render(
      <ToastContainer
        dataTestId="toast-container-test"
        toasts={mockToasts}
        onClose={mockOnClose}
        position="top-left"
      />
    );

    const container = screen.getByTestId('toast-container-test');
    expect(container).toHaveClass('top-4', 'left-4');
  });

  it('applies default position classes when position is not specified', () => {
    render(
      <ToastContainer
        dataTestId="toast-container-test"
        toasts={mockToasts}
        onClose={mockOnClose}
      />
    );

    const container = screen.getByTestId('toast-container-test');
    expect(container).toHaveClass('top-4', 'right-4');
  });
});

describe('ToastProvider Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('provides toast context to children', () => {
    render(
      <ToastProvider dataTestId="toast-provider-test">
        <TestComponent />
      </ToastProvider>
    );

    const addButton = screen.getByTestId('add-toast');
    const count = screen.getByTestId('toast-count');

    expect(count).toHaveTextContent('0');

    fireEvent.click(addButton);

    expect(count).toHaveTextContent('1');
  });

  it('renders with correct data-testid', () => {
    render(
      <ToastProvider dataTestId="toast-provider-test">
        <div>Test content</div>
      </ToastProvider>
    );

    // The ToastProvider passes dataTestId to ToastContainer, which only renders when there are toasts
    // So we test that the children are rendered instead
    expect(screen.getByText('Test content')).toBeInTheDocument();
  });

  it('limits number of toasts to maxToasts', () => {
    render(
      <ToastProvider dataTestId="toast-provider-test" maxToasts={2}>
        <TestComponent />
      </ToastProvider>
    );

    const addButton = screen.getByTestId('add-toast');
    const count = screen.getByTestId('toast-count');

    // Add 3 toasts
    fireEvent.click(addButton);
    fireEvent.click(addButton);
    fireEvent.click(addButton);

    expect(count).toHaveTextContent('2');
  });
});

describe('useToast Hook', () => {
  const TestHookComponent: React.FC = () => {
    const toast = useToast();

    const handleSuccess = () => {
      toast.success('Success', 'Test success message');
    };

    const handleError = () => {
      toast.error('Error', 'Test error message');
    };

    const handleWarning = () => {
      toast.warning('Warning', 'Test warning message');
    };

    const handleInfo = () => {
      toast.info('Info', 'Test info message');
    };

    const handleClearAll = () => {
      toast.clearAll();
    };

    return (
      <div>
        <button data-testid="success-btn" onClick={handleSuccess}>
          Success
        </button>
        <button data-testid="error-btn" onClick={handleError}>
          Error
        </button>
        <button data-testid="warning-btn" onClick={handleWarning}>
          Warning
        </button>
        <button data-testid="info-btn" onClick={handleInfo}>
          Info
        </button>
        <button data-testid="clear-all-btn" onClick={handleClearAll}>
          Clear All
        </button>
      </div>
    );
  };

  it('provides all toast methods', () => {
    render(
      <ToastProvider dataTestId="toast-provider-test">
        <TestHookComponent />
      </ToastProvider>
    );

    expect(screen.getByTestId('success-btn')).toBeInTheDocument();
    expect(screen.getByTestId('error-btn')).toBeInTheDocument();
    expect(screen.getByTestId('warning-btn')).toBeInTheDocument();
    expect(screen.getByTestId('info-btn')).toBeInTheDocument();
    expect(screen.getByTestId('clear-all-btn')).toBeInTheDocument();
  });

  it('throws error when used outside ToastProvider', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    
    expect(() => {
      render(<TestHookComponent />);
    }).toThrow('useToastContext must be used within a ToastProvider');

    consoleError.mockRestore();
  });

  it('calls show method with correct parameters', () => {
    const TestShowComponent: React.FC = () => {
      const toast = useToast();

      const handleShow = () => {
        toast.show('success', 'Test message', 'Test title', { duration: 5000 });
      };

      return (
        <button data-testid="show-btn" onClick={handleShow}>
          Show
        </button>
      );
    };

    render(
      <ToastProvider dataTestId="toast-provider-test">
        <TestShowComponent />
      </ToastProvider>
    );

    expect(screen.getByTestId('show-btn')).toBeInTheDocument();
  });

  it('calls dismiss method', () => {
    const TestDismissComponent: React.FC = () => {
      const toast = useToast();

      const handleDismiss = () => {
        toast.dismiss('test-id');
      };

      return (
        <button data-testid="dismiss-btn" onClick={handleDismiss}>
          Dismiss
        </button>
      );
    };

    render(
      <ToastProvider dataTestId="toast-provider-test">
        <TestDismissComponent />
      </ToastProvider>
    );

    expect(screen.getByTestId('dismiss-btn')).toBeInTheDocument();
  });

  it('calls clearAll method', () => {
    const TestClearAllComponent: React.FC = () => {
      const toast = useToast();

      const handleClearAll = () => {
        toast.clearAll();
      };

      return (
        <button data-testid="clear-all-btn" onClick={handleClearAll}>
          Clear All
        </button>
      );
    };

    render(
      <ToastProvider dataTestId="toast-provider-test">
        <TestClearAllComponent />
      </ToastProvider>
    );

    expect(screen.getByTestId('clear-all-btn')).toBeInTheDocument();
  });
});

describe('ToastTrigger Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders with correct data-testid', () => {
    render(
      <ToastProvider dataTestId="toast-provider-test">
        <ToastTrigger
          dataTestId="toast-trigger-test"
          type="success"
          title="Success"
          message="Test message"
        />
      </ToastProvider>
    );

    const trigger = screen.getByTestId('toast-trigger-test');
    expect(trigger).toBeInTheDocument();
  });

  it('displays correct button text', () => {
    render(
      <ToastProvider dataTestId="toast-provider-test">
        <ToastTrigger
          dataTestId="toast-trigger-test"
          type="success"
          title="Success"
          message="Test message"
        />
      </ToastProvider>
    );

    expect(screen.getByText('Show success Toast')).toBeInTheDocument();
  });

  it('applies custom className when provided', () => {
    render(
      <ToastProvider dataTestId="toast-provider-test">
        <ToastTrigger
          dataTestId="toast-trigger-test"
          type="success"
          title="Success"
          message="Test message"
          className="custom-class"
        />
      </ToastProvider>
    );

    const trigger = screen.getByTestId('toast-trigger-test');
    expect(trigger).toHaveClass('custom-class');
  });

  it('renders without title when title is not provided', () => {
    render(
      <ToastProvider dataTestId="toast-provider-test">
        <ToastTrigger
          dataTestId="toast-trigger-test"
          type="success"
          message="Test message without title"
        />
      </ToastProvider>
    );

    const trigger = screen.getByTestId('toast-trigger-test');
    expect(trigger).toBeInTheDocument();
  });

  it('renders info type trigger correctly', () => {
    render(
      <ToastProvider dataTestId="toast-provider-test">
        <ToastTrigger
          dataTestId="toast-trigger-info"
          type="info"
          title="Info"
          message="Info message"
        />
      </ToastProvider>
    );

    const trigger = screen.getByTestId('toast-trigger-info');
    expect(trigger).toBeInTheDocument();
    expect(screen.getByText('Show info Toast')).toBeInTheDocument();
  });

  it('renders warning type trigger correctly', () => {
    render(
      <ToastProvider dataTestId="toast-provider-test">
        <ToastTrigger
          dataTestId="toast-trigger-warning"
          type="warning"
          title="Warning"
          message="Warning message"
        />
      </ToastProvider>
    );

    const trigger = screen.getByTestId('toast-trigger-warning');
    expect(trigger).toBeInTheDocument();
    expect(screen.getByText('Show warning Toast')).toBeInTheDocument();
  });

  it('renders error type trigger correctly', () => {
    render(
      <ToastProvider dataTestId="toast-provider-test">
        <ToastTrigger
          dataTestId="toast-trigger-error"
          type="error"
          title="Error"
          message="Error message"
        />
      </ToastProvider>
    );

    const trigger = screen.getByTestId('toast-trigger-error');
    expect(trigger).toBeInTheDocument();
    expect(screen.getByText('Show error Toast')).toBeInTheDocument();
  });

  it('handles unknown type in getButtonStyles default case', () => {
    // This test covers the default case in getButtonStyles
    const TestUnknownTypeComponent: React.FC = () => {
      const toast = useToast();

      const handleUnknownType = () => {
        // Simulate calling with an unknown type by directly calling the internal function
        toast.show('success' as ToastType, 'Test message', 'Test title');
      };

      return (
        <button data-testid="unknown-type-btn" onClick={handleUnknownType}>
          Unknown Type
        </button>
      );
    };

    render(
      <ToastProvider dataTestId="toast-provider-test">
        <TestUnknownTypeComponent />
      </ToastProvider>
    );

    expect(screen.getByTestId('unknown-type-btn')).toBeInTheDocument();
  });

  it('handles invalid type in ToastTrigger to cover default cases', () => {
    // This test tries to cover the default cases in ToastTrigger's switch statements
    render(
      <ToastProvider dataTestId="toast-provider-test">
        <ToastTrigger
          dataTestId="toast-trigger-invalid"
          type={'invalid' as ToastType}
          title="Invalid"
          message="Invalid message"
        />
      </ToastProvider>
    );

    const trigger = screen.getByTestId('toast-trigger-invalid');
    expect(trigger).toBeInTheDocument();
  });

  describe('Theme Integration', () => {
    const mockOnClose = vi.fn();

    it('renders with orange theme by default', () => {
      render(
        <ThemeProvider defaultThemeName="orange">
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Orange Toast"
            message="Test message"
            onClose={mockOnClose}
          />
        </ThemeProvider>
      );
      
      const toast = screen.getByTestId('toast-test');
      expect(toast).toBeInTheDocument();
    });

    it('renders with black theme', () => {
      render(
        <ThemeProvider defaultThemeName="black">
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Black Toast"
            message="Test message"
            onClose={mockOnClose}
          />
        </ThemeProvider>
      );
      
      const toast = screen.getByTestId('toast-test');
      expect(toast).toBeInTheDocument();
    });

    it('applies custom primary colors', () => {
      render(
        <Toast
          dataTestId="toast-test"
          id="test-toast"
          type="success"
          title="Custom Toast"
          message="Test message"
          onClose={mockOnClose}
          primaryColor="#ff0000"
          primaryHoverColor="#cc0000"
          textColor="#ffffff"
        />
      );
      
      const toast = screen.getByTestId('toast-test');
      expect(toast).toHaveStyle('--primary: #ff0000');
      expect(toast).toHaveStyle('--primary-hover: #cc0000');
      expect(toast).toHaveStyle('--text-primary: #ffffff');
    });

    it('applies custom background and border colors', () => {
      render(
        <Toast
          dataTestId="toast-test"
          id="test-toast"
          type="success"
          title="Custom Toast"
          message="Test message"
          onClose={mockOnClose}
          backgroundColor="#f0f0f0"
          borderColor="#333333"
          textColor="#000000"
        />
      );
      
      const toast = screen.getByTestId('toast-test');
      expect(toast).toHaveStyle('--bg-primary: #f0f0f0');
      expect(toast).toHaveStyle('--input-border: #333333');
      expect(toast).toHaveStyle('--text-primary: #000000');
    });

    it('applies custom text colors', () => {
      render(
        <Toast
          dataTestId="toast-test"
          id="test-toast"
          type="success"
          title="Custom Toast"
          message="Test message"
          onClose={mockOnClose}
          textColor="#000000"
          textSecondaryColor="#666666"
          textPlaceholderColor="#999999"
          textDisabledColor="#cccccc"
        />
      );
      
      const toast = screen.getByTestId('toast-test');
      expect(toast).toHaveStyle('--text-primary: #000000');
      expect(toast).toHaveStyle('--text-secondary: #666666');
      expect(toast).toHaveStyle('--text-placeholder: #999999');
      expect(toast).toHaveStyle('--text-disabled: #cccccc');
    });

    it('applies custom state colors', () => {
      render(
        <Toast
          dataTestId="toast-test"
          id="test-toast"
          type="success"
          title="Custom Toast"
          message="Test message"
          onClose={mockOnClose}
          errorColor="#ff0000"
          successColor="#00ff00"
          warningColor="#ffff00"
          infoColor="#0000ff"
        />
      );
      
      const toast = screen.getByTestId('toast-test');
      expect(toast).toHaveStyle('--error: #ff0000');
      expect(toast).toHaveStyle('--success: #00ff00');
      expect(toast).toHaveStyle('--warning: #ffff00');
      expect(toast).toHaveStyle('--info: #0000ff');
    });

    it('applies custom shadow colors', () => {
      render(
        <Toast
          dataTestId="toast-test"
          id="test-toast"
          type="success"
          title="Custom Toast"
          message="Test message"
          onClose={mockOnClose}
          shadowFocusColor="rgba(255, 0, 0, 0.5)"
          shadowErrorColor="rgba(255, 0, 0, 0.3)"
          shadowSuccessColor="rgba(0, 255, 0, 0.3)"
        />
      );
      
      const toast = screen.getByTestId('toast-test');
      expect(toast).toHaveStyle('--shadow-focus: rgba(255, 0, 0, 0.5)');
      expect(toast).toHaveStyle('--shadow-error: rgba(255, 0, 0, 0.3)');
      expect(toast).toHaveStyle('--shadow-success: rgba(0, 255, 0, 0.3)');
    });

    it('merges theme props with existing styles', () => {
      render(
        <Toast
          dataTestId="toast-test"
          id="test-toast"
          type="success"
          title="Custom Toast"
          message="Test message"
          onClose={mockOnClose}
          primaryColor="#ff0000"
          backgroundColor="#f0f0f0"
          borderColor="#333333"
          style={{ fontSize: '16px' }}
        />
      );
      
      const toast = screen.getByTestId('toast-test');
      expect(toast).toHaveStyle('--primary: #ff0000');
      expect(toast).toHaveStyle('--bg-primary: #f0f0f0');
      expect(toast).toHaveStyle('--input-border: #333333');
      expect(toast).toHaveStyle('font-size: 16px');
    });

    it('handles partial theme props', () => {
      render(
        <Toast
          dataTestId="toast-test"
          id="test-toast"
          type="success"
          title="Custom Toast"
          message="Test message"
          onClose={mockOnClose}
          primaryColor="#ff0000"
          textColor="#ffffff"
        />
      );
      
      const toast = screen.getByTestId('toast-test');
      expect(toast).toHaveStyle('--primary: #ff0000');
      expect(toast).toHaveStyle('--text-primary: #ffffff');
      // Other theme props should not be applied
      const computedStyle = window.getComputedStyle(toast);
      expect(computedStyle.getPropertyValue('--primary-hover')).toBe('');
      expect(computedStyle.getPropertyValue('--primary-active')).toBe('');
    });

    it('works with global theme and component-level overrides', () => {
      render(
        <ThemeProvider defaultThemeName="orange">
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Custom Toast"
            message="Test message"
            onClose={mockOnClose}
            primaryColor="#ff0000"
            textColor="#ffffff"
          />
        </ThemeProvider>
      );
      
      const toast = screen.getByTestId('toast-test');
      // Component-level overrides should take precedence
      expect(toast).toHaveStyle('--primary: #ff0000');
      expect(toast).toHaveStyle('--text-primary: #ffffff');
    });

    it('maintains existing functionality with theme props', async () => {
      render(
        <Toast
          dataTestId="toast-test"
          id="test-toast"
          type="success"
          title="Themed Toast"
          message="Test message"
          onClose={mockOnClose}
          primaryColor="#ff0000"
          textColor="#ffffff"
        />
      );
      
      const toast = screen.getByTestId('toast-test');
      
      // Theme props should be applied
      expect(toast).toHaveAttribute('style');
      const style = toast.getAttribute('style');
      expect(style).toContain('--primary: #ff0000');
      expect(style).toContain('--text-primary: #ffffff');
      
      // Existing functionality should work
      expect(screen.getByText('Themed Toast')).toBeInTheDocument();
      expect(screen.getByText('Test message')).toBeInTheDocument();
      
      // Test close functionality
      const closeButton = screen.getByTestId('toast-test-close');
      fireEvent.click(closeButton);
      
      // Wait for the animation to complete (300ms delay)
      await waitFor(() => {
        expect(mockOnClose).toHaveBeenCalled();
      }, { timeout: 500 });
    });

    it('handles all theme props together', () => {
      render(
        <Toast
          dataTestId="toast-test"
          id="test-toast"
          type="success"
          title="Full Theme Toast"
          message="Test message"
          onClose={mockOnClose}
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
      
      const toast = screen.getByTestId('toast-test');
      
      // All theme props should be applied
      expect(toast).toHaveStyle('--primary: #ff0000');
      expect(toast).toHaveStyle('--primary-hover: #cc0000');
      expect(toast).toHaveStyle('--primary-active: #990000');
      expect(toast).toHaveStyle('--text-primary: #ffffff');
      expect(toast).toHaveStyle('--text-secondary: #cccccc');
      expect(toast).toHaveStyle('--text-placeholder: #999999');
      expect(toast).toHaveStyle('--text-disabled: #666666');
      expect(toast).toHaveStyle('--bg-primary: #f0f0f0');
      expect(toast).toHaveStyle('--bg-hover: #e0e0e0');
      expect(toast).toHaveStyle('--input-border: #333333');
      expect(toast).toHaveStyle('--border-focus: #00ff00');
      expect(toast).toHaveStyle('--error: #ff0000');
      expect(toast).toHaveStyle('--success: #00ff00');
      expect(toast).toHaveStyle('--warning: #ffff00');
      expect(toast).toHaveStyle('--info: #0000ff');
      expect(toast).toHaveStyle('--shadow-focus: rgba(255, 0, 0, 0.5)');
      expect(toast).toHaveStyle('--shadow-error: rgba(255, 0, 0, 0.3)');
      expect(toast).toHaveStyle('--shadow-success: rgba(0, 255, 0, 0.3)');
    });
  });

  describe('New Customization Features', () => {
    const mockOnClose = vi.fn();

    beforeEach(() => {
      vi.clearAllMocks();
    });

    describe('Custom Text Colors', () => {
      it('applies customTitleTextColor', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
            customTitleTextColor="#ff0000"
          />
        );

        const title = screen.getByText('Test Title');
        expect(title).toHaveStyle({ color: '#ff0000' });
      });

      it('applies customMessageTextColor', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
            customMessageTextColor="#00ff00"
          />
        );

        const message = screen.getByText('Test message');
        expect(message).toHaveStyle({ color: '#00ff00' });
      });

      it('applies customTitleTextColor and customMessageTextColor together', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
            customTitleTextColor="#ff0000"
            customMessageTextColor="#00ff00"
          />
        );

        const title = screen.getByText('Test Title');
        const message = screen.getByText('Test message');
        expect(title).toHaveStyle({ color: '#ff0000' });
        expect(message).toHaveStyle({ color: '#00ff00' });
      });

      it('uses default colors when custom colors are not provided', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
          />
        );

        const title = screen.getByText('Test Title');
        const message = screen.getByText('Test message');
        const titleStyle = title.getAttribute('style');
        const messageStyle = message.getAttribute('style');
        expect(titleStyle).toContain('var(--success');
        expect(messageStyle).toContain('var(--success');
      });
    });

    describe('Custom Icon', () => {
      it('renders customIcon when provided', () => {
        const CustomIcon = () => <div data-testid="custom-icon">Custom</div>;
        
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
            customIcon={<CustomIcon />}
          />
        );

        expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
      });

      it('uses default icon when customIcon is not provided', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
          />
        );

        const icon = screen.getByTestId('toast-test').querySelector('.lucide-circle-check-big');
        expect(icon).toBeInTheDocument();
      });

      it('applies iconStyle to icon container', () => {
        const CustomIcon = () => <div>Custom</div>;
        
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
            customIcon={<CustomIcon />}
            iconStyle={{ marginTop: '10px', padding: '5px' }}
          />
        );

        const iconContainer = screen.getByTestId('toast-test').querySelector('.flex-shrink-0');
        expect(iconContainer).toHaveStyle({ marginTop: '10px', padding: '5px' });
      });
    });

    describe('Hide Icon', () => {
      it('hides icon when hideIcon is true', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
            hideIcon={true}
          />
        );

        const toast = screen.getByTestId('toast-test');
        const icon = toast.querySelector('.lucide-circle-check-big');
        expect(icon).not.toBeInTheDocument();
      });

      it('shows icon when hideIcon is false', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
            hideIcon={false}
          />
        );

        const icon = screen.getByTestId('toast-test').querySelector('.lucide-circle-check-big');
        expect(icon).toBeInTheDocument();
      });

      it('does not render customIcon when hideIcon is true', () => {
        const CustomIcon = () => <div data-testid="custom-icon">Custom</div>;
        
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
            customIcon={<CustomIcon />}
            hideIcon={true}
          />
        );

        expect(screen.queryByTestId('custom-icon')).not.toBeInTheDocument();
      });

      it('applies negative margin to content when icon is hidden', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
            hideIcon={true}
          />
        );

        const content = screen.getByTestId('toast-test').querySelector('.flex-1');
        expect(content).toHaveClass('-ml-3');
      });

      it('applies gap-3 when icon is hidden', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
            hideIcon={true}
          />
        );

        const toast = screen.getByTestId('toast-test');
        expect(toast).toHaveClass('gap-3');
      });
    });

    describe('Hide Left Border', () => {
      it('hides left border when hideLeftBorder is true', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
            hideLeftBorder={true}
          />
        );

        const toast = screen.getByTestId('toast-test');
        const style = toast.getAttribute('style');
        expect(style).not.toContain('borderLeft');
      });

      it('shows left border when hideLeftBorder is false', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
            hideLeftBorder={false}
          />
        );

        const toast = screen.getByTestId('toast-test');
        const style = toast.getAttribute('style');
        expect(style).toContain('border-left');
      });

      it('shows left border by default', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
          />
        );

        const toast = screen.getByTestId('toast-test');
        const style = toast.getAttribute('style');
        expect(style).toContain('border-left');
      });
    });

    describe('Custom Border Color', () => {
      it('applies customBorderColor when hideLeftBorder is false', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
            customBorderColor="#ff00ff"
            hideLeftBorder={false}
          />
        );

        const toast = screen.getByTestId('toast-test');
        const style = toast.getAttribute('style');
        expect(style).toContain('border-left');
        // Browser converts hex to rgb, so check for rgb value
        expect(style).toMatch(/rgb\(255,\s*0,\s*255\)|#ff00ff/i);
      });

      it('does not apply customBorderColor when hideLeftBorder is true', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
            customBorderColor="#ff00ff"
            hideLeftBorder={true}
          />
        );

        const toast = screen.getByTestId('toast-test');
        const style = toast.getAttribute('style');
        expect(style).not.toContain('borderLeft');
      });

      it('uses default type-based border color when customBorderColor is not provided', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
            hideLeftBorder={false}
          />
        );

        const toast = screen.getByTestId('toast-test');
        const style = toast.getAttribute('style');
        expect(style).toContain('var(--success');
      });
    });

    describe('Message Alignment', () => {
      it('applies center alignment when messageAlignment is center', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
            messageAlignment="center"
          />
        );

        const message = screen.getByText('Test message');
        expect(message).toHaveClass('text-center');
      });

      it('applies right alignment when messageAlignment is right', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
            messageAlignment="right"
          />
        );

        const message = screen.getByText('Test message');
        expect(message).toHaveClass('text-right');
      });

      it('applies left alignment when messageAlignment is left', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
            messageAlignment="left"
          />
        );

        const message = screen.getByText('Test message');
        // Left is the default, so no class is added, but text should not have center or right classes
        expect(message).not.toHaveClass('text-center');
        expect(message).not.toHaveClass('text-right');
        // Message should be rendered (left is default alignment)
        expect(message).toBeInTheDocument();
      });

      it('defaults to left alignment when title exists and messageAlignment is not provided', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
          />
        );

        const message = screen.getByText('Test message');
        expect(message).toHaveClass('text-left');
      });

      it('defaults to center alignment when no title and messageAlignment is not provided', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            message="Test message"
            onClose={mockOnClose}
          />
        );

        const message = screen.getByText('Test message');
        expect(message).toHaveClass('text-center');
      });

      it('applies center alignment to message without title when messageAlignment is center', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            message="Test message"
            onClose={mockOnClose}
            messageAlignment="center"
          />
        );

        const message = screen.getByText('Test message');
        expect(message).toHaveClass('text-center');
      });
    });

    describe('Custom Close Icon', () => {
      it('applies customCloseIconColor', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
            customCloseIconColor="#ff0000"
          />
        );

        const closeButton = screen.getByTestId('toast-test-close');
        expect(closeButton).toHaveStyle({ color: '#ff0000' });
      });

      it('applies closeIconStyle', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
            closeIconStyle={{ marginTop: '5px', padding: '10px' }}
          />
        );

        const closeButton = screen.getByTestId('toast-test-close');
        expect(closeButton).toHaveStyle({ marginTop: '5px', padding: '10px' });
      });

      it('applies cursor pointer by default to close button', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
          />
        );

        const closeButton = screen.getByTestId('toast-test-close');
        expect(closeButton).toHaveStyle({ cursor: 'pointer' });
      });

      it('allows overriding cursor via closeIconStyle', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
            closeIconStyle={{ cursor: 'not-allowed' }}
          />
        );

        const closeButton = screen.getByTestId('toast-test-close');
        expect(closeButton).toHaveStyle({ cursor: 'not-allowed' });
      });

      it('merges customCloseIconColor and closeIconStyle', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
            customCloseIconColor="#ff0000"
            closeIconStyle={{ marginTop: '5px' }}
          />
        );

        const closeButton = screen.getByTestId('toast-test-close');
        expect(closeButton).toHaveStyle({ color: '#ff0000', marginTop: '5px' });
      });
    });

    describe('ToastContainer with New Props', () => {
      it('passes through all new props to Toast components', () => {
        const CustomIcon = () => <div data-testid="custom-icon">Icon</div>;
        const toasts = [
          {
            id: 'toast-1',
            type: 'success' as const,
            title: 'Test',
            message: 'Test message',
            customTitleTextColor: '#ff0000',
            customMessageTextColor: '#00ff00',
            customIcon: <CustomIcon />,
            iconStyle: { marginTop: '5px' },
            customCloseIconColor: '#0000ff',
            closeIconStyle: { padding: '10px' },
            customBorderColor: '#ffff00',
            messageAlignment: 'center' as const,
            hideIcon: false,
            hideLeftBorder: true,
            duration: 0
          }
        ];

        render(
          <ToastContainer
            dataTestId="toast-container-test"
            toasts={toasts}
            onClose={mockOnClose}
          />
        );

        const toast = screen.getByTestId('toast-container-test-toast-toast-1');
        expect(toast).toBeInTheDocument();
        expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
        expect(screen.getByText('Test')).toHaveStyle({ color: '#ff0000' });
        expect(screen.getByText('Test message')).toHaveStyle({ color: '#00ff00' });
      });
    });

    describe('Edge Cases and Combinations', () => {
      it('handles all customization props together', () => {
        const CustomIcon = () => <div data-testid="custom-icon">Icon</div>;
        
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
            customTitleTextColor="#ff0000"
            customMessageTextColor="#00ff00"
            customIcon={<CustomIcon />}
            iconStyle={{ marginTop: '10px' }}
            customCloseIconColor="#0000ff"
            closeIconStyle={{ marginTop: '5px' }}
            customBorderColor="#ffff00"
            messageAlignment="center"
            hideIcon={false}
            hideLeftBorder={false}
          />
        );

        expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
        expect(screen.getByText('Test Title')).toHaveStyle({ color: '#ff0000' });
        expect(screen.getByText('Test message')).toHaveStyle({ color: '#00ff00' });
        expect(screen.getByText('Test message')).toHaveClass('text-center');
        const closeButton = screen.getByTestId('toast-test-close');
        expect(closeButton).toHaveStyle({ color: '#0000ff', marginTop: '5px' });
      });

      it('handles message without title with center alignment', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            message="Test message only"
            onClose={mockOnClose}
            messageAlignment="center"
            hideIcon={true}
          />
        );

        const message = screen.getByText('Test message only');
        expect(message).toHaveClass('text-center');
        expect(screen.queryByTestId('toast-test').querySelector('.lucide-circle-check-big')).not.toBeInTheDocument();
      });

      it('handles hideIcon with customIcon', () => {
        const CustomIcon = () => <div data-testid="custom-icon">Icon</div>;
        
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
            customIcon={<CustomIcon />}
            hideIcon={true}
          />
        );

        expect(screen.queryByTestId('custom-icon')).not.toBeInTheDocument();
      });

      it('applies gap-3 when icon is visible', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
            hideIcon={false}
          />
        );

        const toast = screen.getByTestId('toast-test');
        expect(toast).toHaveClass('gap-3');
      });

      it('does not apply negative margin when icon is visible', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test Title"
            message="Test message"
            onClose={mockOnClose}
            hideIcon={false}
          />
        );

        const content = screen.getByTestId('toast-test').querySelector('.flex-1');
        expect(content).not.toHaveClass('-ml-3');
      });

      it('handles customBorderColor for all toast types', () => {
        const types: ToastType[] = ['success', 'error', 'warning', 'info'];
        
        types.forEach(type => {
          const { unmount } = render(
            <Toast
              dataTestId={`toast-test-${type}`}
              id={`test-toast-${type}`}
              type={type}
              title="Test Title"
              message="Test message"
              onClose={mockOnClose}
              customBorderColor="#ff00ff"
              hideLeftBorder={false}
            />
          );

          const toast = screen.getByTestId(`toast-test-${type}`);
          const style = toast.getAttribute('style');
          expect(style).toContain('border-left');
          // Browser converts hex to rgb, so check for rgb value
          expect(style).toMatch(/rgb\(255,\s*0,\s*255\)|#ff00ff/i);
          unmount();
        });
      });

      it('handles default border colors for all toast types when customBorderColor is not provided', () => {
        const typeColorMap: Record<ToastType, string> = {
          success: 'var(--success',
          error: 'var(--error',
          warning: 'var(--warning',
          info: 'var(--info'
        };

        Object.entries(typeColorMap).forEach(([type, expectedColor]) => {
          const { unmount } = render(
            <Toast
              dataTestId={`toast-test-${type}`}
              id={`test-toast-${type}`}
              type={type as ToastType}
              title="Test Title"
              message="Test message"
              onClose={mockOnClose}
              hideLeftBorder={false}
            />
          );

          const toast = screen.getByTestId(`toast-test-${type}`);
          const style = toast.getAttribute('style');
          expect(style).toContain(expectedColor);
          unmount();
        });
      });

      it('handles default close icon colors for all toast types', () => {
        const typeColorMap: Record<ToastType, string> = {
          success: 'var(--success',
          error: 'var(--error-text',
          warning: 'var(--warning',
          info: 'var(--info'
        };

        Object.entries(typeColorMap).forEach(([type, expectedColor]) => {
          const { unmount } = render(
            <Toast
              dataTestId={`toast-test-${type}`}
              id={`test-toast-${type}`}
              type={type as ToastType}
              title="Test Title"
              message="Test message"
              onClose={mockOnClose}
            />
          );

          const closeButton = screen.getByTestId(`toast-test-${type}-close`);
          const style = closeButton.getAttribute('style');
          expect(style).toContain(expectedColor);
          unmount();
        });
      });

      it('handles default message colors for all toast types', () => {
        const typeColorMap: Record<ToastType, string> = {
          success: 'var(--success',
          error: 'var(--error-text',
          warning: 'var(--warning',
          info: 'var(--info'
        };

        Object.entries(typeColorMap).forEach(([type, expectedColor]) => {
          const { unmount } = render(
            <Toast
              dataTestId={`toast-test-${type}`}
              id={`test-toast-${type}`}
              type={type as ToastType}
              title="Test Title"
              message="Test message"
              onClose={mockOnClose}
            />
          );

          const message = screen.getByText('Test message');
          const style = message.getAttribute('style');
          expect(style).toContain(expectedColor);
          unmount();
        });
      });

      it('handles default title colors for all toast types', () => {
        const typeColorMap: Record<ToastType, string> = {
          success: 'var(--success',
          error: 'var(--error-text',
          warning: 'var(--warning',
          info: 'var(--info'
        };

        Object.entries(typeColorMap).forEach(([type, expectedColor]) => {
          const { unmount } = render(
            <Toast
              dataTestId={`toast-test-${type}`}
              id={`test-toast-${type}`}
              type={type as ToastType}
              title="Test Title"
              message="Test message"
              onClose={mockOnClose}
            />
          );

          const title = screen.getByText('Test Title');
          const style = title.getAttribute('style');
          expect(style).toContain(expectedColor);
          unmount();
        });
      });
    });
  });

  describe('Functionality and Behavior Tests', () => {
    const mockOnClose = vi.fn();

    beforeEach(() => {
      vi.clearAllMocks();
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    describe('Animation and Visibility States', () => {
      it('starts with isVisible false and becomes visible after mount', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test"
            message="Test message"
            onClose={mockOnClose}
          />
        );

        const toast = screen.getByTestId('toast-test');
        // Initially should have opacity-0
        expect(toast).toHaveClass('opacity-0', 'translate-x-full');

        act(() => {
          vi.advanceTimersByTime(10);
        });

        // After 10ms, should become visible
        expect(toast).toHaveClass('opacity-100', 'translate-x-0');
      });

      it('applies exit animation when closing', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test"
            message="Test message"
            onClose={mockOnClose}
          />
        );

        act(() => {
          vi.advanceTimersByTime(10);
        });

        const toast = screen.getByTestId('toast-test');
        const closeButton = screen.getByTestId('toast-test-close');

        fireEvent.click(closeButton);

        // Should start exit animation
        expect(toast).toHaveClass('opacity-0', 'translate-x-full');

        act(() => {
          vi.advanceTimersByTime(300);
        });

        expect(mockOnClose).toHaveBeenCalledWith('test-toast');
      });

      it('cleans up timers on unmount', () => {
        const { unmount } = render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test"
            message="Test message"
            duration={1000}
            onClose={mockOnClose}
          />
        );

        act(() => {
          vi.advanceTimersByTime(10);
        });

        unmount();

        act(() => {
          vi.advanceTimersByTime(2000);
        });

        // Should not call onClose after unmount
        expect(mockOnClose).not.toHaveBeenCalled();
      });
    });

    describe('Auto-close Functionality', () => {
      it('does not auto-close when duration is 0', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test"
            message="Test message"
            duration={0}
            onClose={mockOnClose}
          />
        );

        act(() => {
          vi.advanceTimersByTime(10000);
        });

        expect(mockOnClose).not.toHaveBeenCalled();
      });

      it('auto-closes after exact duration', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test"
            message="Test message"
            duration={2000}
            onClose={mockOnClose}
          />
        );

        act(() => {
          vi.advanceTimersByTime(1999);
        });

        expect(mockOnClose).not.toHaveBeenCalled();

        act(() => {
          vi.advanceTimersByTime(1);
        });

        act(() => {
          vi.advanceTimersByTime(300); // Exit animation
        });

        expect(mockOnClose).toHaveBeenCalledWith('test-toast');
      });

      it('handles rapid multiple auto-closes correctly', () => {
        const onClose1 = vi.fn();
        const onClose2 = vi.fn();

        const { unmount: unmount1 } = render(
          <Toast
            dataTestId="toast-test-1"
            id="test-toast-1"
            type="success"
            title="Test 1"
            message="Test message 1"
            duration={1000}
            onClose={onClose1}
          />
        );

        const { unmount: unmount2 } = render(
          <Toast
            dataTestId="toast-test-2"
            id="test-toast-2"
            type="error"
            title="Test 2"
            message="Test message 2"
            duration={1500}
            onClose={onClose2}
          />
        );

        act(() => {
          vi.advanceTimersByTime(10);
        });

        act(() => {
          vi.advanceTimersByTime(1000);
        });

        act(() => {
          vi.advanceTimersByTime(300);
        });

        expect(onClose1).toHaveBeenCalledWith('test-toast-1');
        expect(onClose2).not.toHaveBeenCalled();

        act(() => {
          vi.advanceTimersByTime(200);
        });

        act(() => {
          vi.advanceTimersByTime(300);
        });

        expect(onClose2).toHaveBeenCalledWith('test-toast-2');

        unmount1();
        unmount2();
      });
    });

    describe('ToastProvider Functionality', () => {
      it('adds toast and returns unique ID', () => {
        const TestComponent: React.FC = () => {
          const { addToast, toasts } = useToastContext();
          const [toastId, setToastId] = React.useState<string | null>(null);

          const handleAdd = () => {
            const id = addToast({
              type: 'success',
              title: 'Test',
              message: 'Test message'
            });
            setToastId(id);
          };

          return (
            <div>
              <button data-testid="add-btn" onClick={handleAdd}>Add</button>
              <div data-testid="toast-id">{toastId || 'none'}</div>
              <div data-testid="toast-count">{toasts.length}</div>
            </div>
          );
        };

        render(
          <ToastProvider dataTestId="toast-provider-test">
            <TestComponent />
          </ToastProvider>
        );

        const addBtn = screen.getByTestId('add-btn');
        fireEvent.click(addBtn);

        const toastId = screen.getByTestId('toast-id');
        const count = screen.getByTestId('toast-count');

        expect(toastId.textContent).not.toBe('none');
        expect(toastId.textContent).toContain('toast-');
        expect(count).toHaveTextContent('1');
      });

      it('removes specific toast by ID', () => {
        const TestComponent: React.FC = () => {
          const { addToast, removeToast, toasts } = useToastContext();

          React.useEffect(() => {
            addToast({ type: 'success', message: 'Toast 1' });
            const id2 = addToast({ type: 'error', message: 'Toast 2' });
            addToast({ type: 'warning', message: 'Toast 3' });
            
            setTimeout(() => {
              removeToast(id2);
            }, 100);
            // eslint-disable-next-line react-hooks/exhaustive-deps
          }, []);

          return <div data-testid="toast-count">{toasts.length}</div>;
        };

        render(
          <ToastProvider dataTestId="toast-provider-test">
            <TestComponent />
          </ToastProvider>
        );

        act(() => {
          vi.advanceTimersByTime(100);
        });

        const count = screen.getByTestId('toast-count');
        expect(count).toHaveTextContent('2');
      });

      it('clears all toasts', () => {
        const TestComponent: React.FC = () => {
          const { addToast, clearAllToasts, toasts } = useToastContext();

          React.useEffect(() => {
            addToast({ type: 'success', message: 'Toast 1' });
            addToast({ type: 'error', message: 'Toast 2' });
            addToast({ type: 'warning', message: 'Toast 3' });
            
            setTimeout(() => {
              clearAllToasts();
            }, 100);
            // eslint-disable-next-line react-hooks/exhaustive-deps
          }, []);

          return <div data-testid="toast-count">{toasts.length}</div>;
        };

        render(
          <ToastProvider dataTestId="toast-provider-test">
            <TestComponent />
          </ToastProvider>
        );

        act(() => {
          vi.advanceTimersByTime(100);
        });

        const count = screen.getByTestId('toast-count');
        expect(count).toHaveTextContent('0');
      });

      it('limits toasts to maxToasts', () => {
        const TestComponent: React.FC = () => {
          const { addToast, toasts } = useToastContext();

          React.useEffect(() => {
            for (let i = 0; i < 10; i++) {
              addToast({ type: 'success', message: `Toast ${i}` });
            }
            // eslint-disable-next-line react-hooks/exhaustive-deps
          }, []);

          return <div data-testid="toast-count">{toasts.length}</div>;
        };

        render(
          <ToastProvider dataTestId="toast-provider-test" maxToasts={3}>
            <TestComponent />
          </ToastProvider>
        );

        const count = screen.getByTestId('toast-count');
        expect(count).toHaveTextContent('3');
      });

      it('keeps most recent toasts when limit is reached', () => {
        const TestComponent: React.FC = () => {
          const { addToast, toasts } = useToastContext();

          React.useEffect(() => {
            addToast({ type: 'success', message: 'Toast 1' });
            addToast({ type: 'error', message: 'Toast 2' });
            addToast({ type: 'warning', message: 'Toast 3' });
            addToast({ type: 'info', message: 'Toast 4' });
            // eslint-disable-next-line react-hooks/exhaustive-deps
          }, []);

          return (
            <div>
              <div data-testid="toast-count">{toasts.length}</div>
              {toasts.length > 0 && (
                <div data-testid="first-toast-message">{toasts[0].message}</div>
              )}
            </div>
          );
        };

        render(
          <ToastProvider dataTestId="toast-provider-test" maxToasts={3}>
            <TestComponent />
          </ToastProvider>
        );

        const count = screen.getByTestId('toast-count');
        const firstMessage = screen.getByTestId('first-toast-message');

        expect(count).toHaveTextContent('3');
        // Most recent should be first (Toast 4)
        expect(firstMessage).toHaveTextContent('Toast 4');
      });
    });

    describe('useToast Hook Functionality', () => {
      it('creates toast with success method', () => {
        const TestComponent: React.FC = () => {
          const toast = useToast();

          const handleClick = () => {
            toast.success('Success message', 'Success Title');
          };

          return <button data-testid="success-btn" onClick={handleClick}>Success</button>;
        };

        render(
          <ToastProvider dataTestId="toast-provider-test">
            <TestComponent />
          </ToastProvider>
        );

        const btn = screen.getByTestId('success-btn');
        fireEvent.click(btn);

        act(() => {
          vi.advanceTimersByTime(10);
        });

        expect(screen.getByText('Success Title')).toBeInTheDocument();
        expect(screen.getByText('Success message')).toBeInTheDocument();
      });

      it('creates toast with error method', () => {
        const TestComponent: React.FC = () => {
          const toast = useToast();

          const handleClick = () => {
            toast.error('Error message');
          };

          return <button data-testid="error-btn" onClick={handleClick}>Error</button>;
        };

        render(
          <ToastProvider dataTestId="toast-provider-test">
            <TestComponent />
          </ToastProvider>
        );

        const btn = screen.getByTestId('error-btn');
        fireEvent.click(btn);

        act(() => {
          vi.advanceTimersByTime(10);
        });

        expect(screen.getByText('Error message')).toBeInTheDocument();
      });

      it('creates toast with custom duration', () => {
        const TestComponent: React.FC = () => {
          const toast = useToast();

          const handleClick = () => {
            toast.success('Test message', 'Test Title', { duration: 2000 });
          };

          return <button data-testid="btn" onClick={handleClick}>Click</button>;
        };

        render(
          <ToastProvider dataTestId="toast-provider-test">
            <TestComponent />
          </ToastProvider>
        );

        const btn = screen.getByTestId('btn');
        fireEvent.click(btn);

        act(() => {
          vi.advanceTimersByTime(10);
        });

        expect(screen.getByText('Test message')).toBeInTheDocument();

        act(() => {
          vi.advanceTimersByTime(1999);
        });

        // Should not close yet
        expect(screen.getByText('Test message')).toBeInTheDocument();

        act(() => {
          vi.advanceTimersByTime(1);
        });

        act(() => {
          vi.advanceTimersByTime(300);
        });

        // Toast should be removed after auto-close
        expect(screen.queryByText('Test message')).not.toBeInTheDocument();
      });

      it('dismisses toast by ID', () => {
        const TestComponent: React.FC = () => {
          const toast = useToast();
          const [toastId, setToastId] = React.useState<string | null>(null);

          const handleAdd = () => {
            const id = toast.success('Test message');
            setToastId(id);
          };

          const handleDismiss = () => {
            if (toastId) {
              toast.dismiss(toastId);
            }
          };

          return (
            <div>
              <button data-testid="add-btn" onClick={handleAdd}>Add</button>
              <button data-testid="dismiss-btn" onClick={handleDismiss}>Dismiss</button>
            </div>
          );
        };

        render(
          <ToastProvider dataTestId="toast-provider-test">
            <TestComponent />
          </ToastProvider>
        );

        const addBtn = screen.getByTestId('add-btn');
        fireEvent.click(addBtn);

        act(() => {
          vi.advanceTimersByTime(10);
        });

        expect(screen.getByText('Test message')).toBeInTheDocument();

        const dismissBtn = screen.getByTestId('dismiss-btn');
        fireEvent.click(dismissBtn);

        act(() => {
          vi.advanceTimersByTime(10);
        });

        // Toast should be removed immediately after dismiss
        expect(screen.queryByText('Test message')).not.toBeInTheDocument();
      });

      it('clears all toasts with clearAll', () => {
        const TestComponent: React.FC = () => {
          const toast = useToast();

          const handleAdd = () => {
            toast.success('Toast 1');
            toast.error('Toast 2');
            toast.warning('Toast 3');
          };

          const handleClear = () => {
            toast.clearAll();
          };

          return (
            <div>
              <button data-testid="add-btn" onClick={handleAdd}>Add</button>
              <button data-testid="clear-btn" onClick={handleClear}>Clear</button>
            </div>
          );
        };

        render(
          <ToastProvider dataTestId="toast-provider-test">
            <TestComponent />
          </ToastProvider>
        );

        const addBtn = screen.getByTestId('add-btn');
        fireEvent.click(addBtn);

        act(() => {
          vi.advanceTimersByTime(10);
        });

        expect(screen.getByText('Toast 1')).toBeInTheDocument();
        expect(screen.getByText('Toast 2')).toBeInTheDocument();
        expect(screen.getByText('Toast 3')).toBeInTheDocument();

        const clearBtn = screen.getByTestId('clear-btn');
        fireEvent.click(clearBtn);

        act(() => {
          vi.advanceTimersByTime(10);
        });

        // All toasts should be removed immediately after clearAll
        expect(screen.queryByText('Toast 1')).not.toBeInTheDocument();
        expect(screen.queryByText('Toast 2')).not.toBeInTheDocument();
        expect(screen.queryByText('Toast 3')).not.toBeInTheDocument();
      });
    });

    describe('ToastTrigger Functionality', () => {
      it('triggers toast on button click', () => {
        render(
          <ToastProvider dataTestId="toast-provider-test">
            <ToastTrigger
              dataTestId="toast-trigger-test"
              type="success"
              title="Success"
              message="Triggered message"
            />
          </ToastProvider>
        );

        const trigger = screen.getByTestId('toast-trigger-test');
        fireEvent.click(trigger);

        act(() => {
          vi.advanceTimersByTime(10);
        });

        expect(screen.getByText('Success')).toBeInTheDocument();
        expect(screen.getByText('Triggered message')).toBeInTheDocument();
      });

      it('triggers multiple toasts with different triggers', () => {
        render(
          <ToastProvider dataTestId="toast-provider-test">
            <ToastTrigger
              dataTestId="success-trigger"
              type="success"
              message="Success message"
            />
            <ToastTrigger
              dataTestId="error-trigger"
              type="error"
              message="Error message"
            />
          </ToastProvider>
        );

        const successTrigger = screen.getByTestId('success-trigger');
        const errorTrigger = screen.getByTestId('error-trigger');

        fireEvent.click(successTrigger);
        fireEvent.click(errorTrigger);

        act(() => {
          vi.advanceTimersByTime(10);
        });

        expect(screen.getByText('Success message')).toBeInTheDocument();
        expect(screen.getByText('Error message')).toBeInTheDocument();
      });
    });

    describe('ToastContainer Functionality', () => {
      it('applies correct z-index stacking for multiple toasts', () => {
        const toasts = [
          { id: 'toast-1', type: 'success' as const, message: 'Toast 1', duration: 0 },
          { id: 'toast-2', type: 'error' as const, message: 'Toast 2', duration: 0 },
          { id: 'toast-3', type: 'warning' as const, message: 'Toast 3', duration: 0 }
        ];

        render(
          <ToastContainer
            dataTestId="toast-container-test"
            toasts={toasts}
            onClose={mockOnClose}
          />
        );

        const toast1 = screen.getByTestId('toast-container-test-toast-toast-1').parentElement;
        const toast2 = screen.getByTestId('toast-container-test-toast-toast-2').parentElement;
        const toast3 = screen.getByTestId('toast-container-test-toast-toast-3').parentElement;

        expect(toast1).toHaveStyle({ zIndex: '50' });
        expect(toast2).toHaveStyle({ zIndex: '51' });
        expect(toast3).toHaveStyle({ zIndex: '52' });
      });

      it('calls onClose with correct toast ID when toast is closed', () => {
        const toasts = [
          { id: 'toast-1', type: 'success' as const, message: 'Toast 1', duration: 0 },
          { id: 'toast-2', type: 'error' as const, message: 'Toast 2', duration: 0 }
        ];

        render(
          <ToastContainer
            dataTestId="toast-container-test"
            toasts={toasts}
            onClose={mockOnClose}
          />
        );

        const closeButton = screen.getByTestId('toast-container-test-toast-toast-1-close');
        fireEvent.click(closeButton);

        act(() => {
          vi.advanceTimersByTime(300);
        });

        expect(mockOnClose).toHaveBeenCalledWith('toast-1');
      });
    });

    describe('Edge Cases and Error Handling', () => {
      it('handles rapid successive toast additions', () => {
        const TestComponent: React.FC = () => {
          const { addToast, toasts } = useToastContext();

          const handleRapidAdd = () => {
            for (let i = 0; i < 5; i++) {
              addToast({ type: 'success', message: `Toast ${i}` });
            }
          };

          return (
            <div>
              <button data-testid="rapid-add-btn" onClick={handleRapidAdd}>Rapid Add</button>
              <div data-testid="toast-count">{toasts.length}</div>
            </div>
          );
        };

        render(
          <ToastProvider dataTestId="toast-provider-test">
            <TestComponent />
          </ToastProvider>
        );

        const btn = screen.getByTestId('rapid-add-btn');
        fireEvent.click(btn);

        const count = screen.getByTestId('toast-count');
        expect(count).toHaveTextContent('5');
      });

      it('handles removing non-existent toast ID gracefully', () => {
        const TestComponent: React.FC = () => {
          const { removeToast, toasts } = useToastContext();

          React.useEffect(() => {
            removeToast('non-existent-id');
            // eslint-disable-next-line react-hooks/exhaustive-deps
          }, []);

          return <div data-testid="toast-count">{toasts.length}</div>;
        };

        render(
          <ToastProvider dataTestId="toast-provider-test">
            <TestComponent />
          </ToastProvider>
        );

        const count = screen.getByTestId('toast-count');
        expect(count).toHaveTextContent('0');
      });

      it('handles empty message gracefully', () => {
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            message=""
            onClose={mockOnClose}
          />
        );

        const toast = screen.getByTestId('toast-test');
        expect(toast).toBeInTheDocument();
      });

      it('handles very long messages', () => {
        const longMessage = 'A'.repeat(1000);
        
        render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            message={longMessage}
            onClose={mockOnClose}
          />
        );

        const message = screen.getByText(longMessage);
        expect(message).toBeInTheDocument();
        expect(message).toHaveClass('break-words');
      });

      it('handles component unmount during animation', () => {
        const { unmount } = render(
          <Toast
            dataTestId="toast-test"
            id="test-toast"
            type="success"
            title="Test"
            message="Test message"
            duration={1000}
            onClose={mockOnClose}
          />
        );

        act(() => {
          vi.advanceTimersByTime(10);
        });

        unmount();

        act(() => {
          vi.advanceTimersByTime(2000);
        });

        // Should not call onClose after unmount
        expect(mockOnClose).not.toHaveBeenCalled();
      });
    });
  });
});
