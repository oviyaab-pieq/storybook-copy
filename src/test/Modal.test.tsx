import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import '@testing-library/jest-dom';
import Modal from '../components/common/Modal';

const defaultProps = {
  isOpen: true,
  onClose: vi.fn(),
  dataTestId: 'test-modal'
};

describe('Modal Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Basic Rendering', () => {
    it('renders when isOpen is true', () => {
      render(
        <Modal {...defaultProps}>
          <div>Modal Content</div>
        </Modal>
      );
      
      expect(screen.getByTestId('test-modal')).toBeInTheDocument();
      expect(screen.getByText('Modal Content')).toBeInTheDocument();
    });

    it('does not render when isOpen is false', () => {
      render(
        <Modal {...defaultProps} isOpen={false}>
          <div>Modal Content</div>
        </Modal>
      );
      
      expect(screen.queryByTestId('test-modal')).not.toBeInTheDocument();
    });

    it('renders with small size', () => {
      render(
        <Modal {...defaultProps} size="sm">
          <div>Modal Content</div>
        </Modal>
      );
      
      const modalContent = document.querySelector('[tabindex="-1"]');
      expect(modalContent).toHaveClass('max-w-xs');
    });

    it('renders with medium size (default)', () => {
      render(
        <Modal {...defaultProps} size="md">
          <div>Modal Content</div>
        </Modal>
      );
      
      const modalContent = document.querySelector('[tabindex="-1"]');
      expect(modalContent).toHaveClass('max-w-lg');
    });

    it('renders with large size', () => {
      render(
        <Modal {...defaultProps} size="lg">
          <div>Modal Content</div>
        </Modal>
      );
      
      const modalContent = document.querySelector('[tabindex="-1"]');
      expect(modalContent).toHaveClass('max-w-2xl');
    });

    it('renders with extra large size', () => {
      render(
        <Modal {...defaultProps} size="xl">
          <div>Modal Content</div>
        </Modal>
      );
      
      const modalContent = document.querySelector('[tabindex="-1"]');
      expect(modalContent).toHaveClass('max-w-4xl');
    });

    it('renders with 2xl size', () => {
      render(
        <Modal {...defaultProps} size="2xl">
          <div>Modal Content</div>
        </Modal>
      );
      
      const modalContent = document.querySelector('[tabindex="-1"]');
      expect(modalContent).toHaveClass('max-w-6xl');
    });

    it('renders with 3xl size (full page)', () => {
      render(
        <Modal {...defaultProps} size="3xl">
          <div>Modal Content</div>
        </Modal>
      );
      
      const modalContent = document.querySelector('[tabindex="-1"]');
      expect(modalContent).toHaveClass('h-full');
    });
  });

  describe('Modal Sub-components', () => {
    it('renders header with title', () => {
      render(
        <Modal {...defaultProps}>
          <Modal.Header>
            <Modal.Title>Test Title</Modal.Title>
          </Modal.Header>
          <div>Modal Content</div>
        </Modal>
      );
      
      expect(screen.getByText('Test Title')).toBeInTheDocument();
    });

    it('renders header without close button when showCloseButton is false', () => {
      render(
        <Modal {...defaultProps}>
          <Modal.Header onClose={defaultProps.onClose} showCloseButton={false}>
            <Modal.Title>Test Title</Modal.Title>
          </Modal.Header>
        </Modal>
      );
      
      expect(screen.queryByTestId('modal-close-button')).not.toBeInTheDocument();
    });

    it('renders header without close button when onClose is not provided', () => {
      render(
        <Modal {...defaultProps}>
          <Modal.Header>
            <Modal.Title>Test Title</Modal.Title>
          </Modal.Header>
        </Modal>
      );
      
      expect(screen.queryByTestId('modal-close-button')).not.toBeInTheDocument();
    });

    it('renders body content', () => {
      render(
        <Modal {...defaultProps}>
          <Modal.Body>
            <div>Body Content</div>
          </Modal.Body>
        </Modal>
      );
      
      expect(screen.getByText('Body Content')).toBeInTheDocument();
    });

    it('renders body with custom className', () => {
      render(
        <Modal {...defaultProps}>
          <Modal.Body className="custom-body">
            <div>Body Content</div>
          </Modal.Body>
        </Modal>
      );
      
      const body = screen.getByText('Body Content').parentElement;
      expect(body).toHaveClass('custom-body');
    });

    it('renders ModalDataBody', () => {
      render(
        <Modal {...defaultProps}>
          <Modal.DataBody>
            <div>Data Body Content</div>
          </Modal.DataBody>
        </Modal>
      );
      
      expect(screen.getByText('Data Body Content')).toBeInTheDocument();
    });

    it('renders footer content', () => {
      render(
        <Modal {...defaultProps}>
          <Modal.Footer>
            <button>Footer Button</button>
          </Modal.Footer>
        </Modal>
      );
      
      expect(screen.getByText('Footer Button')).toBeInTheDocument();
    });

    it('renders footer with custom className', () => {
      render(
        <Modal {...defaultProps}>
          <Modal.Footer className="custom-footer">
            <button>Footer Button</button>
          </Modal.Footer>
        </Modal>
      );
      
      const footer = screen.getByText('Footer Button').parentElement;
      expect(footer).toHaveClass('custom-footer');
    });

    it('renders title with className and id', () => {
      render(
        <Modal {...defaultProps}>
          <Modal.Header>
            <Modal.Title className="custom-title" id="title-id">Test Title</Modal.Title>
          </Modal.Header>
        </Modal>
      );
      
      const title = screen.getByText('Test Title');
      expect(title).toHaveClass('custom-title');
      expect(title).toHaveAttribute('id', 'title-id');
    });

    it('renders description', () => {
      render(
        <Modal {...defaultProps}>
          <Modal.Description>Test Description</Modal.Description>
        </Modal>
      );
      
      expect(screen.getByText('Test Description')).toBeInTheDocument();
    });

    it('renders description with className and id', () => {
      render(
        <Modal {...defaultProps}>
          <Modal.Description className="custom-desc" id="desc-id">Test Description</Modal.Description>
        </Modal>
      );
      
      const desc = screen.getByText('Test Description');
      expect(desc).toHaveClass('custom-desc');
      expect(desc).toHaveAttribute('id', 'desc-id');
    });

    it('calls onClose when close button is clicked', () => {
      render(
        <Modal {...defaultProps}>
          <Modal.Header onClose={defaultProps.onClose}>
            <Modal.Title>Test Title</Modal.Title>
          </Modal.Header>
        </Modal>
      );
      
      const closeButton = screen.getByTestId('modal-close-button');
      fireEvent.click(closeButton);
      expect(defaultProps.onClose).toHaveBeenCalledTimes(1);
    });
  });

  describe('User Interactions', () => {
    it('does not call onClose when backdrop is clicked by default', () => {
      render(
        <Modal {...defaultProps}>
          <div>Modal Content</div>
        </Modal>
      );
      
      const backdrop = screen.getByTestId('test-modal');
      fireEvent.click(backdrop);
      expect(defaultProps.onClose).not.toHaveBeenCalled();
    });

    it('calls onClose when backdrop is clicked and closeOnBackdropClick is true', () => {
      render(
        <Modal {...defaultProps} closeOnBackdropClick={true}>
          <div>Modal Content</div>
        </Modal>
      );
      
      const backdrop = screen.getByTestId('test-modal');
      fireEvent.click(backdrop);
      expect(defaultProps.onClose).toHaveBeenCalledTimes(1);
    });

    it('calls onClose when Escape key is pressed', () => {
      render(
        <Modal {...defaultProps}>
          <div>Modal Content</div>
        </Modal>
      );
      
      fireEvent.keyDown(document, { key: 'Escape' });
      expect(defaultProps.onClose).toHaveBeenCalledTimes(1);
    });

    it('does not call onClose when modal content is clicked', () => {
      render(
        <Modal {...defaultProps} closeOnBackdropClick={true}>
          <div data-testid="modal-content">Modal Content</div>
        </Modal>
      );
      
      const content = screen.getByTestId('modal-content');
      fireEvent.click(content);
      expect(defaultProps.onClose).not.toHaveBeenCalled();
    });
  });

  describe('Focus Management', () => {
    it('restores focus when modal closes', async () => {
      const { rerender } = render(
        <div>
          <button data-testid="trigger-button">Open Modal</button>
          <Modal {...defaultProps} isOpen={false}>
            <div>Modal Content</div>
          </Modal>
        </div>
      );
      
      const triggerButton = screen.getByTestId('trigger-button');
      triggerButton.focus();
      
      rerender(
        <div>
          <button data-testid="trigger-button">Open Modal</button>
          <Modal {...defaultProps} isOpen={true}>
            <div>Modal Content</div>
          </Modal>
        </div>
      );
      
      rerender(
        <div>
          <button data-testid="trigger-button">Open Modal</button>
          <Modal {...defaultProps} isOpen={false}>
            <div>Modal Content</div>
          </Modal>
        </div>
      );
      
      await waitFor(() => {
        expect(triggerButton).toHaveFocus();
      }, { timeout: 100 });
    });

    it('does not focus dialog when input is already focused', async () => {
      render(
        <div>
          <input data-testid="test-input" />
          <Modal {...defaultProps}>
            <div>Modal Content</div>
          </Modal>
        </div>
      );
      
      const input = screen.getByTestId('test-input');
      input.focus();
      
      await waitFor(() => {
        expect(input).toHaveFocus();
      });
    });

    it('cleans up on unmount', () => {
      const { unmount } = render(
        <Modal {...defaultProps}>
          <div>Modal Content</div>
        </Modal>
      );
      
      expect(document.body.style.overflow).toBe('hidden');
      unmount();
      expect(document.body.style.overflow).toBe('unset');
    });

    it('cleans up focus trap when modal closes', () => {
      const { rerender } = render(
        <Modal {...defaultProps} isOpen={true}>
          <div>Modal Content</div>
        </Modal>
      );
      
      rerender(
        <Modal {...defaultProps} isOpen={false}>
          <div>Modal Content</div>
        </Modal>
      );
      
      expect(document.body.style.overflow).toBe('unset');
    });
  });

  describe('Props-based Modals', () => {
    it('renders alert modal with success type', () => {
      render(
        <Modal
          {...defaultProps}
          type="alert"
          title="Alert Title"
          message="Alert Message"
          alertType="success"
        />
      );
      
      expect(screen.getByText('Alert Title')).toBeInTheDocument();
      expect(screen.getByText('Alert Message')).toBeInTheDocument();
    });

    it('renders alert modal with error type', () => {
      render(
        <Modal
          {...defaultProps}
          type="alert"
          title="Error Title"
          message="Error Message"
          alertType="error"
        />
      );
      
      expect(screen.getByText('Error Title')).toBeInTheDocument();
      expect(screen.getByText('Error Message')).toBeInTheDocument();
    });

    it('renders alert modal with warning type', () => {
      render(
        <Modal
          {...defaultProps}
          type="alert"
          title="Warning Title"
          message="Warning Message"
          alertType="warning"
        />
      );
      
      expect(screen.getByText('Warning Title')).toBeInTheDocument();
      expect(screen.getByText('Warning Message')).toBeInTheDocument();
    });

    it('renders alert modal with info type', () => {
      render(
        <Modal
          {...defaultProps}
          type="alert"
          title="Info Title"
          message="Info Message"
          alertType="info"
        />
      );
      
      expect(screen.getByText('Info Title')).toBeInTheDocument();
      expect(screen.getByText('Info Message')).toBeInTheDocument();
    });

    it('renders alert modal with custom icon', () => {
      const customIcon = <div data-testid="custom-icon">Custom Icon</div>;
      render(
        <Modal
          {...defaultProps}
          type="alert"
          title="Alert Title"
          message="Alert Message"
          alertIcon={customIcon}
        />
      );
      
      expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
    });

    it('renders confirmation modal', () => {
      const onConfirm = vi.fn();
      render(
        <Modal
          {...defaultProps}
          type="confirmation"
          title="Confirm Title"
          message="Confirm Message"
          onConfirm={onConfirm}
        />
      );
      
      expect(screen.getByText('Confirm Title')).toBeInTheDocument();
      expect(screen.getByText('Confirm Message')).toBeInTheDocument();
      
      const confirmButton = screen.getByTestId('confirmation-confirm-button');
      fireEvent.click(confirmButton);
      expect(onConfirm).toHaveBeenCalledTimes(1);
    });

    it('renders confirmation modal with cancel button', () => {
      render(
        <Modal
          {...defaultProps}
          type="confirmation"
          title="Confirm Title"
          message="Confirm Message"
          cancelText="No"
        />
      );
      
      const cancelButton = screen.getByTestId('confirmation-cancel-button');
      expect(cancelButton).toBeInTheDocument();
      fireEvent.click(cancelButton);
      expect(defaultProps.onClose).toHaveBeenCalledTimes(1);
    });

    it('renders confirmation modal without onConfirm uses onClose', () => {
      render(
        <Modal
          {...defaultProps}
          type="confirmation"
          title="Confirm Title"
          message="Confirm Message"
        />
      );
      
      const confirmButton = screen.getByTestId('confirmation-confirm-button');
      fireEvent.click(confirmButton);
      expect(defaultProps.onClose).toHaveBeenCalledTimes(1);
    });

    it('renders form modal with text field', () => {
      const formFields = [
        { name: 'name', type: 'text' as const, label: 'Name', placeholder: 'Enter name' }
      ];
      
      render(
        <Modal
          {...defaultProps}
          type="form"
          title="Form Title"
          formFields={formFields}
        />
      );
      
      expect(screen.getByText('Form Title')).toBeInTheDocument();
      expect(screen.getByText('Name')).toBeInTheDocument();
    });

    it('renders form modal with textarea field', () => {
      const formFields = [
        { name: 'description', type: 'textarea' as const, label: 'Description', placeholder: 'Enter description' }
      ];
      
      render(
        <Modal
          {...defaultProps}
          type="form"
          title="Form Title"
          formFields={formFields}
        />
      );
      
      expect(screen.getByText('Description')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Enter description')).toBeInTheDocument();
    });

    it('renders form modal with required field', () => {
      const formFields = [
        { name: 'name', type: 'text' as const, label: 'Name', placeholder: 'Enter name', required: true }
      ];
      
      render(
        <Modal
          {...defaultProps}
          type="form"
          title="Form Title"
          formFields={formFields}
        />
      );
      
      expect(screen.getByText('*')).toBeInTheDocument();
    });

    it('handles form submission', async () => {
      const onSubmit = vi.fn().mockResolvedValue(undefined);
      const formFields = [
        { name: 'name', type: 'text' as const, label: 'Name', placeholder: 'Enter name' }
      ];
      
      render(
        <Modal
          {...defaultProps}
          type="form"
          title="Form Title"
          formFields={formFields}
          onSubmit={onSubmit}
          submitText="Save"
        />
      );
      
      const input = screen.getByPlaceholderText('Enter name');
      fireEvent.change(input, { target: { value: 'Test Name' } });
      
      const submitButton = screen.getByTestId('form-submit-button');
      fireEvent.click(submitButton);
      
      await waitFor(() => {
        expect(onSubmit).toHaveBeenCalledWith({ name: 'Test Name' });
      });
    });

    it('handles form submission without onSubmit handler', () => {
      const formFields = [
        { name: 'name', type: 'text' as const, label: 'Name', placeholder: 'Enter name' }
      ];
      
      render(
        <Modal
          {...defaultProps}
          type="form"
          title="Form Title"
          formFields={formFields}
        />
      );
      
      const submitButton = screen.getByTestId('form-submit-button');
      fireEvent.click(submitButton);
      expect(defaultProps.onClose).not.toHaveBeenCalled();
    });

    it('shows loading state during form submission', () => {
      const onSubmit = vi.fn().mockResolvedValue(undefined);
      const formFields = [
        { name: 'name', type: 'text' as const, label: 'Name', placeholder: 'Enter name' }
      ];
      
      render(
        <Modal
          {...defaultProps}
          type="form"
          title="Form Title"
          formFields={formFields}
          onSubmit={onSubmit}
          isLoading={true}
        />
      );
      
      const submitButton = screen.getByTestId('form-submit-button');
      expect(submitButton).toBeDisabled();
      expect(screen.getByText('Processing...')).toBeInTheDocument();
    });

    it('renders custom type modal', () => {
      render(
        <Modal {...defaultProps} type="custom">
          <div>Custom Content</div>
        </Modal>
      );
      
      expect(screen.getByText('Custom Content')).toBeInTheDocument();
    });
  });

  describe('Position Prop', () => {
    it('renders modal with right position', () => {
      render(
        <Modal {...defaultProps} position="right">
          <div>Modal Content</div>
        </Modal>
      );
      
      const modalContainer = screen.getByTestId('test-modal');
      expect(modalContainer).toHaveClass('justify-end');
    });

    it('renders modal with left position', () => {
      render(
        <Modal {...defaultProps} position="left">
          <div>Modal Content</div>
        </Modal>
      );
      
      const modalContainer = screen.getByTestId('test-modal');
      expect(modalContainer).toHaveClass('justify-start');
    });

    it('applies correct animation classes for right position', () => {
      render(
        <Modal {...defaultProps} position="right">
          <div>Modal Content</div>
        </Modal>
      );
      
      const modalContent = document.querySelector('[tabindex="-1"]');
      expect(modalContent).toHaveClass('slide-in-from-right', 'fade-in-0');
      expect(modalContent).not.toHaveClass('slide-in-from-top-2', 'scale-100');
    });

    it('applies correct animation classes for left position', () => {
      render(
        <Modal {...defaultProps} position="left">
          <div>Modal Content</div>
        </Modal>
      );
      
      const modalContent = document.querySelector('[tabindex="-1"]');
      expect(modalContent).toHaveClass('slide-in-from-left', 'fade-in-0');
      expect(modalContent).not.toHaveClass('slide-in-from-top-2', 'scale-100');
    });

    it('applies full height for side panel positions', () => {
      render(
        <Modal {...defaultProps} position="right">
          <div>Modal Content</div>
        </Modal>
      );
      
      const modalContent = document.querySelector('[tabindex="-1"]');
      expect(modalContent).toHaveClass('h-full');
      expect(modalContent).toHaveStyle({ height: '100vh', minHeight: '100vh' });
    });

    it('defaults to center position when not specified', () => {
      render(
        <Modal {...defaultProps}>
          <div>Modal Content</div>
        </Modal>
      );
      
      const modalContainer = screen.getByTestId('test-modal');
      expect(modalContainer).toHaveClass('items-center', 'justify-center');
      expect(modalContainer).not.toHaveClass('justify-end', 'justify-start');
    });
  });

  describe('Accessibility', () => {
    it('has proper ARIA attributes', () => {
      render(
        <Modal {...defaultProps} title="Test Title" message="Test Message">
          <div>Content</div>
        </Modal>
      );
      
      const modal = screen.getByTestId('test-modal');
      expect(modal).toHaveAttribute('role', 'dialog');
      expect(modal).toHaveAttribute('aria-modal', 'true');
    });
  });

  describe('Border Control', () => {
    it('shows borders by default in header', () => {
      render(
        <Modal {...defaultProps}>
          <Modal.Header>
            <Modal.Title>Test Title</Modal.Title>
          </Modal.Header>
        </Modal>
      );
      
      const title = screen.getByText('Test Title');
      const header = title.closest('div')?.parentElement; // Get parent of flex-1 div
      expect(header).toHaveClass('border-b');
    });

    it('shows borders by default in footer', () => {
      render(
        <Modal {...defaultProps}>
          <Modal.Footer>
            <button>Footer Button</button>
          </Modal.Footer>
        </Modal>
      );
      
      // Find footer by looking for element with padding-lg class that contains the button
      const button = screen.getByText('Footer Button');
      const footer = button.closest('div.flex.justify-end');
      expect(footer).toHaveClass('border-t');
    });

    it('hides borders in header when showBorder is false on Modal', () => {
      render(
        <Modal {...defaultProps} showBorder={false}>
          <Modal.Header>
            <Modal.Title>Test Title</Modal.Title>
          </Modal.Header>
        </Modal>
      );
      
      const title = screen.getByText('Test Title');
      const header = title.closest('div')?.parentElement;
      expect(header).not.toHaveClass('border-b');
    });

    it('hides borders in footer when showBorder is false on Modal', () => {
      render(
        <Modal {...defaultProps} showBorder={false}>
          <Modal.Footer>
            <button>Footer Button</button>
          </Modal.Footer>
        </Modal>
      );
      
      const button = screen.getByText('Footer Button');
      const footer = button.closest('div')?.parentElement;
      expect(footer).not.toHaveClass('border-t');
    });

    it('allows overriding showBorder on individual Header component', () => {
      render(
        <Modal {...defaultProps} showBorder={false}>
          <Modal.Header showBorder={true}>
            <Modal.Title>Test Title</Modal.Title>
          </Modal.Header>
        </Modal>
      );
      
      const title = screen.getByText('Test Title');
      const header = title.closest('div')?.parentElement;
      expect(header).toHaveClass('border-b');
    });

    it('allows overriding showBorder on individual Footer component', () => {
      render(
        <Modal {...defaultProps} showBorder={false}>
          <Modal.Footer showBorder={true}>
            <button>Footer Button</button>
          </Modal.Footer>
        </Modal>
      );
      
      const button = screen.getByText('Footer Button');
      const footer = button.closest('div.flex.justify-end');
      expect(footer).toHaveClass('border-t');
    });

    it('shows borders in alert modal by default', () => {
      render(
        <Modal
          {...defaultProps}
          type="alert"
          title="Alert Title"
          message="Alert Message"
        />
      );
      
      const title = screen.getByText('Alert Title');
      const header = title.closest('div')?.parentElement;
      const okButton = screen.getByText('OK');
      const footer = okButton.closest('div.flex.justify-end');
      expect(header).toHaveClass('border-b');
      expect(footer).toHaveClass('border-t');
    });

    it('hides borders in alert modal when showBorder is false', () => {
      render(
        <Modal
          {...defaultProps}
          type="alert"
          title="Alert Title"
          message="Alert Message"
          showBorder={false}
        />
      );
      
      const title = screen.getByText('Alert Title');
      const header = title.closest('div')?.parentElement;
      const okButton = screen.getByText('OK');
      const footer = okButton.closest('div')?.parentElement;
      expect(header).not.toHaveClass('border-b');
      expect(footer).not.toHaveClass('border-t');
    });

    it('shows borders in confirmation modal by default', () => {
      render(
        <Modal
          {...defaultProps}
          type="confirmation"
          title="Confirm Title"
          message="Confirm Message"
        />
      );
      
      const title = screen.getByText('Confirm Title');
      const header = title.closest('div')?.parentElement;
      const confirmButton = screen.getByText('Confirm');
      const footer = confirmButton.closest('div.flex.justify-end');
      expect(header).toHaveClass('border-b');
      expect(footer).toHaveClass('border-t');
    });

    it('hides borders in confirmation modal when showBorder is false', () => {
      render(
        <Modal
          {...defaultProps}
          type="confirmation"
          title="Confirm Title"
          message="Confirm Message"
          showBorder={false}
        />
      );
      
      const title = screen.getByText('Confirm Title');
      const header = title.closest('div')?.parentElement;
      const confirmButton = screen.getByText('Confirm');
      const footer = confirmButton.closest('div')?.parentElement;
      expect(header).not.toHaveClass('border-b');
      expect(footer).not.toHaveClass('border-t');
    });

    it('shows borders in form modal header by default', () => {
      const formFields = [
        { name: 'name', type: 'text' as const, label: 'Name', placeholder: 'Enter name' }
      ];
      
      render(
        <Modal
          {...defaultProps}
          type="form"
          title="Form Title"
          formFields={formFields}
        />
      );
      
      const title = screen.getByText('Form Title');
      const header = title.closest('div')?.parentElement;
      expect(header).toHaveClass('border-b');
    });

    it('hides borders in form modal header when showBorder is false', () => {
      const formFields = [
        { name: 'name', type: 'text' as const, label: 'Name', placeholder: 'Enter name' }
      ];
      
      render(
        <Modal
          {...defaultProps}
          type="form"
          title="Form Title"
          formFields={formFields}
          showBorder={false}
        />
      );
      
      const title = screen.getByText('Form Title');
      const header = title.closest('div')?.parentElement;
      expect(header).not.toHaveClass('border-b');
    });
  });

  describe('Fixed Dimensions Props', () => {
    it('applies fixed height when height prop is provided (responsive with percentage)', () => {
      render(
        <Modal {...defaultProps} height="60%">
          <div>Modal Content</div>
        </Modal>
      );
      
      const modalContent = document.querySelector('[tabindex="-1"]') as HTMLElement;
      expect(modalContent).toHaveStyle({ height: '60%' });
      // When height is provided, maxHeight and minHeight should not be set (undefined removes them)
      // maxHeight and minHeight should be their default values (auto/0) when not explicitly set
      expect(modalContent.style.maxHeight).toBe('');
      expect(modalContent.style.minHeight).toBe('');
    });

    it('applies fixed width when width prop is provided (responsive with percentage)', () => {
      render(
        <Modal {...defaultProps} width="80%">
          <div>Modal Content</div>
        </Modal>
      );
      
      const modalContent = document.querySelector('[tabindex="-1"]') as HTMLElement;
      expect(modalContent).toHaveStyle({ width: '80%' });
      // When width is provided, maxWidth and minWidth should not be set (undefined removes them)
      expect(modalContent.style.maxWidth).toBe('');
      expect(modalContent.style.minWidth).toBe('');
    });

    it('applies both height and width when both props are provided (responsive with percentages)', () => {
      render(
        <Modal {...defaultProps} height="60%" width="80%">
          <div>Modal Content</div>
        </Modal>
      );
      
      const modalContent = document.querySelector('[tabindex="-1"]') as HTMLElement;
      expect(modalContent).toHaveStyle({ height: '60%', width: '80%' });
      // When both are provided, max/min dimensions should not be set
      expect(modalContent.style.maxHeight).toBe('');
      expect(modalContent.style.minHeight).toBe('');
      expect(modalContent.style.maxWidth).toBe('');
      expect(modalContent.style.minWidth).toBe('');
    });

    it('accepts viewport height units (vh) for responsive height', () => {
      render(
        <Modal {...defaultProps} height="60vh">
          <div>Modal Content</div>
        </Modal>
      );
      
      const modalContent = document.querySelector('[tabindex="-1"]');
      expect(modalContent).toHaveStyle({ height: '60vh' });
    });

    it('accepts viewport width units (vw) for responsive width', () => {
      render(
        <Modal {...defaultProps} width="80vw">
          <div>Modal Content</div>
        </Modal>
      );
      
      const modalContent = document.querySelector('[tabindex="-1"]');
      expect(modalContent).toHaveStyle({ width: '80vw' });
    });

    it('accepts pixel values for fixed dimensions', () => {
      render(
        <Modal {...defaultProps} height="600px" width="800px">
          <div>Modal Content</div>
        </Modal>
      );
      
      const modalContent = document.querySelector('[tabindex="-1"]');
      expect(modalContent).toHaveStyle({ height: '600px', width: '800px' });
    });

    it('accepts rem values for height', () => {
      render(
        <Modal {...defaultProps} height="30rem">
          <div>Modal Content</div>
        </Modal>
      );
      
      const modalContent = document.querySelector('[tabindex="-1"]');
      expect(modalContent).toHaveStyle({ height: '30rem' });
    });

    it('accepts rem values for width', () => {
      render(
        <Modal {...defaultProps} width="40rem">
          <div>Modal Content</div>
        </Modal>
      );
      
      const modalContent = document.querySelector('[tabindex="-1"]');
      expect(modalContent).toHaveStyle({ width: '40rem' });
    });

    it('overrides size-based calculations when height is provided (with percentage)', () => {
      render(
        <Modal {...defaultProps} size="lg" height="60%">
          <div>Modal Content</div>
        </Modal>
      );
      
      const modalContent = document.querySelector('[tabindex="-1"]') as HTMLElement;
      expect(modalContent).toHaveStyle({ height: '60%' });
      // Height prop should override size-based maxHeight and minHeight
      expect(modalContent.style.maxHeight).toBe('');
      expect(modalContent.style.minHeight).toBe('');
    });

    it('overrides size-based calculations when width is provided (with percentage)', () => {
      render(
        <Modal {...defaultProps} size="xl" width="80%">
          <div>Modal Content</div>
        </Modal>
      );
      
      const modalContent = document.querySelector('[tabindex="-1"]') as HTMLElement;
      expect(modalContent).toHaveStyle({ width: '80%' });
      // Width prop should override size-based maxWidth and minWidth
      expect(modalContent.style.maxWidth).toBe('');
      expect(modalContent.style.minWidth).toBe('');
    });

    it('works with side panel position and responsive fixed dimensions', () => {
      render(
        <Modal {...defaultProps} position="right" height="80vh" width="40%">
          <div>Modal Content</div>
        </Modal>
      );
      
      const modalContent = document.querySelector('[tabindex="-1"]');
      expect(modalContent).toHaveStyle({ height: '80vh', width: '40%' });
    });

    it('uses default dimensions when height and width are not provided', () => {
      render(
        <Modal {...defaultProps} size="md">
          <div>Modal Content</div>
        </Modal>
      );
      
      const modalContent = document.querySelector('[tabindex="-1"]') as HTMLElement;
      // Should have default maxHeight for medium size
      expect(modalContent).toHaveStyle({ maxHeight: '90vh' });
      // Should not have fixed height (should be empty or auto)
      expect(modalContent.style.height).toBe('');
    });
  });
});
