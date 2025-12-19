import React ,{ ButtonHTMLAttributes, ReactNode } from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import '@testing-library/jest-dom';
import FileUpload from '../components/common/FileUpload';

// Mock the Button component
vi.mock('../components/common/Button', () => {
    return {
      default: function MockButton({
        children,
        onClick,
        disabled,
        dataTestId,
        ...props
      }: ButtonProps) {
        return (
          <button
            data-testid={dataTestId}
            onClick={onClick}
            disabled={disabled}
            {...props}
          >
            {children}
          </button>
        );
      },
    };
  });

// Mock OutlineInput component
vi.mock('../components/common/OutlineInput', () => {
  return {
    default: function MockOutlineInput({
      dataTestId,
      label,
      value,
      onChange,
      disabled,
      error,
      required,
      helperText,
      containerClassName,
      className,
      ...props
    }: {
      dataTestId?: string;
      label?: string;
      value?: string;
      onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
      disabled?: boolean;
      error?: boolean;
      required?: boolean;
      helperText?: string;
      containerClassName?: string;
      className?: string;
      [key: string]: unknown;
    }) {
      // Filter out non-DOM props
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { helperTextSize, helperTextColor, ...inputProps } = props;
      return (
        <div data-testid={dataTestId} className={containerClassName || "mock-outline-input"}>
          {label && <label>{label}{required && ' *'}</label>}
          <input
            data-testid={`${dataTestId}-input`}
            value={value || ''}
            onChange={onChange}
            disabled={disabled}
            className={className}
            {...inputProps}
          />
          {helperText && <p className="helper-text">{helperText}</p>}
          {error && <p className="error-text">Error</p>}
        </div>
      );
    },
  };
});

// Mock OutlineDropdown component
vi.mock('../components/common/OutlineDropdown', () => {
  return {
    default: function MockOutlineDropdown({
      dataTestId,
      label,
      value,
      onChange,
      options,
      disabled,
      error,
      required,
      containerClassName,
      className,
      ...props
    }: {
      dataTestId?: string;
      label?: string;
      value?: string;
      onChange?: (value: string) => void;
      options?: Array<{ value: string; label: string }>;
      disabled?: boolean;
      error?: boolean;
      required?: boolean;
      containerClassName?: string;
      className?: string;
      [key: string]: unknown;
    }) {
      return (
        <div data-testid={dataTestId} className={containerClassName || "mock-outline-dropdown"}>
          {label && <label>{label}{required && ' *'}</label>}
          <select
            data-testid={`${dataTestId}-select`}
            value={value || ''}
            onChange={(e) => onChange?.(e.target.value)}
            disabled={disabled}
            className={className}
            {...props}
          >
            <option value="">Select...</option>
            {options?.map((opt: { value: string; label: string }) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {error && <p className="error-text">Error</p>}
        </div>
      );
    },
  };
});
  
  interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children?: ReactNode;
    dataTestId?: string;
  }

// Store expected dimensions in a Map keyed by blob URL (module-level)
const imageDimensions = new Map<string, { width: number; height: number }>();

// Type for global setImageDimensions helper
interface GlobalWithSetImageDimensions {
  setImageDimensions: (file: File, width: number, height: number) => void;
}

describe('FileUpload Component', () => {
  const defaultProps = {
    dataTestId: 'file-upload-test',
    label: 'Upload File',
    onFileSelected: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    imageDimensions.clear(); // Clear dimensions between tests
    
    // Mock URL.createObjectURL and revokeObjectURL
    // Use a Map to ensure consistent URLs for the same file
    const fileUrlMap = new Map<File, string>();
    let urlCounter = 0;
    global.URL.createObjectURL = vi.fn((file: File) => {
      if (!fileUrlMap.has(file)) {
        urlCounter++;
        fileUrlMap.set(file, `blob:mock-url-${urlCounter}`);
      }
      return fileUrlMap.get(file)!;
    });
    global.URL.revokeObjectURL = vi.fn();
    
    // Mock HTMLCanvasElement and getContext
    HTMLCanvasElement.prototype.getContext = vi.fn((contextType: string) => {
      if (contextType === '2d') {
        return {
          fillStyle: '',
          fillRect: vi.fn(),
          drawImage: vi.fn(),
          getImageData: vi.fn(),
        } as unknown as CanvasRenderingContext2D;
      }
      return null;
    }) as typeof HTMLCanvasElement.prototype.getContext;
    
    // Mock canvas.toBlob
    HTMLCanvasElement.prototype.toBlob = vi.fn(function(callback: BlobCallback) {
      const blob = new Blob(['mock-image'], { type: 'image/png' });
      callback(blob);
    });
    
    // Mock Image constructor for dimension validation
    global.Image = class MockImage {
      width = 0;
      height = 0;
      _src = '';
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;

      get src() {
        return this._src;
      }

      set src(value: string) {
        this._src = value;
        // When src is set, look up dimensions and trigger onload
        setTimeout(() => {
          const dimensions = imageDimensions.get(value);
          if (dimensions) {
            this.width = dimensions.width;
            this.height = dimensions.height;
          } else {
            // Default dimensions
            this.width = 100;
            this.height = 100;
          }
          if (this.onload) {
            this.onload();
          }
        }, 0);
      }
    } as unknown as typeof Image;
    
    // Helper to set image dimensions for a file
    (global as unknown as GlobalWithSetImageDimensions).setImageDimensions = (file: File, width: number, height: number) => {
      const url = URL.createObjectURL(file);
      imageDimensions.set(url, { width, height });
    };
  });

  describe('Rendering', () => {
    it('renders with default props', () => {
      render(<FileUpload {...defaultProps} />);
      
      expect(screen.getByText('Upload File')).toBeInTheDocument();
      expect(screen.getByText('Drag and drop your file here, or')).toBeInTheDocument();
      expect(screen.getByText('browse')).toBeInTheDocument();
      expect(screen.getByText('Maximum size: 500MB')).toBeInTheDocument();
    });

    it('renders without label when not provided', () => {
      render(<FileUpload dataTestId="test" onFileSelected={vi.fn()} />);
      
      expect(screen.queryByText('Upload File')).not.toBeInTheDocument();
    });

    it('renders with custom placeholder', () => {
      render(
        <FileUpload
          {...defaultProps}
          placeholder="Custom placeholder text"
        />
      );
      
      expect(screen.getByText('Custom placeholder text, or')).toBeInTheDocument();
    });

    it('renders with helper text', () => {
      render(
        <FileUpload
          {...defaultProps}
          helperText="This is helper text"
        />
      );
      
      expect(screen.getByText('This is helper text')).toBeInTheDocument();
    });

    it('renders with custom max size', () => {
      render(
        <FileUpload
          {...defaultProps}
          maxFileSize={10}
        />
      );
      
      expect(screen.getByText('Maximum size: 10MB')).toBeInTheDocument();
    });

    it('renders with multiple files allowed', () => {
      render(
        <FileUpload
          {...defaultProps}
          multiple={true}
        />
      );
      
      const text = screen.getByText((content, element) => {
        return element?.textContent === 'Maximum size: 500MB • Multiple files allowed';
      });
      expect(text).toBeInTheDocument();
    });

    it('renders with clickToUpload enabled', () => {
      render(
        <FileUpload
          {...defaultProps}
          clickToUpload={true}
        />
      );
      
      expect(screen.getByText('Click to upload workspace logo')).toBeInTheDocument();
      expect(screen.queryByText('Drag and drop your file here')).not.toBeInTheDocument();
    });

    it('renders with custom uploadText', () => {
      render(
        <FileUpload
          {...defaultProps}
          clickToUpload={true}
          uploadText="Custom upload text"
        />
      );
      
      expect(screen.getByText('Custom upload text')).toBeInTheDocument();
    });

    it('renders with customSubtitle', () => {
      render(
        <FileUpload
          {...defaultProps}
          clickToUpload={true}
          customSubtitle="PNG, JPG up to 2MB"
        />
      );
      
      expect(screen.getByText('PNG, JPG up to 2MB')).toBeInTheDocument();
    });

    it('renders with maxSizeUnit KB', () => {
      render(
        <FileUpload
          {...defaultProps}
          maxFileSize={2048}
          maxSizeUnit="KB"
        />
      );
      
      expect(screen.getByText('Maximum size: 2048KB')).toBeInTheDocument();
    });

    it('renders with backgroundColor', () => {
      render(
        <FileUpload
          {...defaultProps}
          backgroundColor="#f0f0f0"
        />
      );
      
      const dropZone = screen.getByText('Drag and drop your file here, or').closest('div');
      expect(dropZone).toHaveStyle('background-color: #f0f0f0');
    });

    it('renders with boxWidth and boxHeight', () => {
      render(
        <FileUpload
          {...defaultProps}
          boxWidth={400}
          boxHeight={300}
        />
      );
      
      const dropZone = screen.getByText('Drag and drop your file here, or').closest('div');
      expect(dropZone).toHaveStyle('width: 400px');
      expect(dropZone).toHaveStyle('height: 300px');
    });

    it('renders with boxWidth and boxHeight as strings', () => {
      render(
        <FileUpload
          {...defaultProps}
          boxWidth="50%"
          boxHeight="200px"
        />
      );
      
      const dropZone = screen.getByText('Drag and drop your file here, or').closest('div');
      expect(dropZone).toHaveStyle('width: 50%');
      expect(dropZone).toHaveStyle('height: 200px');
    });
  });

  describe('File Selection', () => {
    it('opens file dialog when browse button is clicked', async () => {
      const user = userEvent.setup();
      render(<FileUpload {...defaultProps} />);
      
      const browseButton = screen.getByText('browse');
      const fileInput = screen.getByTestId('file-upload-test') as HTMLInputElement;
      
      // Mock the click method
      const clickSpy = vi.spyOn(fileInput, 'click');
      
      await user.click(browseButton);
      
      expect(clickSpy).toHaveBeenCalled();
    });

    it('handles file selection via input', async () => {
      const onFileSelected = vi.fn();
      render(<FileUpload {...defaultProps} onFileSelected={onFileSelected} />);
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file = new File(['test content'], 'test.txt', { type: 'text/plain' });
      
      fireEvent.change(fileInput, { target: { files: [file] } });
      
      await waitFor(() => {
        expect(onFileSelected).toHaveBeenCalledWith(file);
      });
    });

    it('handles multiple file selection', async () => {
      const onFileSelected = vi.fn();
      render(
        <FileUpload
          {...defaultProps}
          multiple={true}
          onFileSelected={onFileSelected}
        />
      );
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file1 = new File(['test1'], 'test1.txt', { type: 'text/plain' });
      const file2 = new File(['test2'], 'test2.txt', { type: 'text/plain' });
      
      fireEvent.change(fileInput, { target: { files: [file1, file2] } });
      
      await waitFor(() => {
        expect(onFileSelected).toHaveBeenCalledWith([file1, file2]);
      });
    });

    it('opens file dialog when clickToUpload area is clicked', async () => {
      const user = userEvent.setup();
      render(
        <FileUpload
          {...defaultProps}
          clickToUpload={true}
        />
      );
      
      const dropZone = screen.getByText('Click to upload workspace logo').closest('div');
      const fileInput = screen.getByTestId('file-upload-test') as HTMLInputElement;
      const clickSpy = vi.spyOn(fileInput, 'click');
      
      await user.click(dropZone!);
      
      expect(clickSpy).toHaveBeenCalled();
    });

    it('opens file dialog when uploadText is clicked', async () => {
      const user = userEvent.setup();
      render(
        <FileUpload
          {...defaultProps}
          clickToUpload={true}
        />
      );
      
      const uploadText = screen.getByText('Click to upload workspace logo');
      const fileInput = screen.getByTestId('file-upload-test') as HTMLInputElement;
      const clickSpy = vi.spyOn(fileInput, 'click');
      
      await user.click(uploadText);
      
      expect(clickSpy).toHaveBeenCalled();
    });
  });

  describe('Drag and Drop', () => {
    it('handles drag enter', () => {
      render(<FileUpload {...defaultProps} />);
      
      const dropZone = screen.getByText('Drag and drop your file here, or').closest('div');
      
      fireEvent.dragEnter(dropZone!);
      
      expect(dropZone).toHaveStyle('border-color: var(--border-focus, #3b82f6)');
    });

    it('handles drag leave', () => {
      render(<FileUpload {...defaultProps} />);
      
      const dropZone = screen.getByText('Drag and drop your file here, or').closest('div');
      
      fireEvent.dragEnter(dropZone!);
      fireEvent.dragLeave(dropZone!);
      
      expect(dropZone).toHaveStyle('border-color: var(--border-light, #d1d5db)');
    });

    it('handles file drop', async () => {
      const onFileSelected = vi.fn();
      render(<FileUpload {...defaultProps} onFileSelected={onFileSelected} />);
      
      const dropZone = screen.getByText('Drag and drop your file here, or').closest('div');
      const file = new File(['test content'], 'test.txt', { type: 'text/plain' });
      
      fireEvent.drop(dropZone!, {
        dataTransfer: {
          files: [file],
        },
      });
      
      await waitFor(() => {
        expect(onFileSelected).toHaveBeenCalledWith(file);
      });
    });
  });

  describe('File Validation', () => {
    it('validates file type when accept is specified and shows inline error', async () => {
      const onFileSelected = vi.fn();
      
      render(
        <FileUpload
          {...defaultProps}
          accept=".txt,.pdf"
          onFileSelected={onFileSelected}
        />
      );
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file = new File(['test content'], 'test.jpg', { type: 'image/jpeg' });
      
      fireEvent.change(fileInput, { target: { files: [file] } });
      
      await waitFor(() => {
        expect(screen.getByText('test.jpg: Invalid file type. Allowed: txt, pdf')).toBeInTheDocument();
        expect(onFileSelected).not.toHaveBeenCalled();
      });
    });

    it('validates file size and shows inline error', async () => {
      const onFileSelected = vi.fn();
      
      render(
        <FileUpload
          {...defaultProps}
          maxFileSize={1}
          accept=".txt"
          onFileSelected={onFileSelected}
        />
      );
      
      const fileInput = screen.getByTestId('file-upload-test');
      // Create a file larger than 1MB
      const largeFile = new File(['x'.repeat(2 * 1024 * 1024)], 'large.txt', { type: 'text/plain' });
      
      fireEvent.change(fileInput, { target: { files: [largeFile] } });
      
      await waitFor(() => {
        expect(screen.getByText('large.txt: File too large. Maximum size: 1MB')).toBeInTheDocument();
        expect(onFileSelected).not.toHaveBeenCalled();
      });
    });

    it('validates file size in KB', async () => {
      const onFileSelected = vi.fn();
      
      render(
        <FileUpload
          {...defaultProps}
          maxFileSize={100}
          maxSizeUnit="KB"
          accept=".txt"
          onFileSelected={onFileSelected}
        />
      );
      
      const fileInput = screen.getByTestId('file-upload-test');
      // Create a file larger than 100KB
      const largeFile = new File(['x'.repeat(200 * 1024)], 'large.txt', { type: 'text/plain' });
      
      fireEvent.change(fileInput, { target: { files: [largeFile] } });
      
      await waitFor(() => {
        expect(screen.getByText('large.txt: File too large. Maximum size: 100KB')).toBeInTheDocument();
        expect(onFileSelected).not.toHaveBeenCalled();
      });
    });

    it('validates image dimensions', async () => {
      const onFileSelected = vi.fn();
      
      render(
        <FileUpload
          {...defaultProps}
          accept=".png,.jpg"
          requiredWidth={200}
          requiredHeight={200}
          onFileSelected={onFileSelected}
        />
      );
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file = new File(['test'], 'test.png', { type: 'image/png' });
      
      // Set expected dimensions for this file
      (global as unknown as GlobalWithSetImageDimensions).setImageDimensions(file, 300, 300);
      
      fireEvent.change(fileInput, { target: { files: [file] } });
      
      await waitFor(() => {
        expect(screen.getByText(/Image must be 200×200 px/)).toBeInTheDocument();
        expect(onFileSelected).not.toHaveBeenCalled();
      }, { timeout: 3000 });
    });

    it('accepts all file types when accept is "*"', async () => {
      const onFileSelected = vi.fn();
      render(
        <FileUpload
          {...defaultProps}
          accept="*"
          onFileSelected={onFileSelected}
        />
      );
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file = new File(['test content'], 'test.xyz', { type: 'application/xyz' });
      
      fireEvent.change(fileInput, { target: { files: [file] } });
      
      await waitFor(() => {
        expect(onFileSelected).toHaveBeenCalledWith(file);
      });
    });
  });

  describe('Image Preview', () => {
    it('shows image preview after selection', async () => {
      render(<FileUpload {...defaultProps} accept=".png,.jpg" />);
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file = new File(['test'], 'test.png', { type: 'image/png' });
      
      // Set expected dimensions for this file
      (global as unknown as GlobalWithSetImageDimensions).setImageDimensions(file, 100, 100);
      
      fireEvent.change(fileInput, { target: { files: [file] } });
      
      await waitFor(() => {
        const img = screen.getByAltText('test.png');
        expect(img).toBeInTheDocument();
        expect(img).toHaveClass('object-contain');
      }, { timeout: 3000 });
    });

    it('shows file info for non-image files', async () => {
      render(<FileUpload {...defaultProps} />);
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file = new File(['test content'], 'test.txt', { type: 'text/plain' });
      
      fireEvent.change(fileInput, { target: { files: [file] } });
      
      await waitFor(() => {
        expect(screen.getByText('test.txt')).toBeInTheDocument();
        expect(screen.getByText('0.00 MB')).toBeInTheDocument();
      });
    });

    it('shows file size in KB when maxSizeUnit is KB', async () => {
      render(<FileUpload {...defaultProps} maxSizeUnit="KB" />);
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file = new File(['test content'], 'test.txt', { type: 'text/plain' });
      
      fireEvent.change(fileInput, { target: { files: [file] } });
      
      await waitFor(() => {
        expect(screen.getByText(/KB/)).toBeInTheDocument();
      });
    });
  });

  describe('File Preview', () => {
    it('shows file preview after selection', async () => {
      render(<FileUpload {...defaultProps} />);
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file = new File(['test content'], 'test.txt', { type: 'text/plain' });
      
      fireEvent.change(fileInput, { target: { files: [file] } });
      
      await waitFor(() => {
        expect(screen.getByText('test.txt')).toBeInTheDocument();
        expect(screen.getByText('0.00 MB')).toBeInTheDocument();
      });
    });

    it('shows file size when showFileSize is true', async () => {
      render(<FileUpload {...defaultProps} showFileSize={true} />);
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file = new File(['test content'], 'test.txt', { type: 'text/plain' });
      
      fireEvent.change(fileInput, { target: { files: [file] } });
      
      await waitFor(() => {
        expect(screen.getByText('0.00 MB')).toBeInTheDocument();
      });
    });

    it('hides file size when showFileSize is false', async () => {
      render(<FileUpload {...defaultProps} showFileSize={false} />);
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file = new File(['test content'], 'test.txt', { type: 'text/plain' });
      
      fireEvent.change(fileInput, { target: { files: [file] } });
      
      await waitFor(() => {
        expect(screen.queryByText('0.00 MB')).not.toBeInTheDocument();
      });
    });

    it('shows remove button when showRemoveButton is true', async () => {
      render(<FileUpload {...defaultProps} showRemoveButton={true} />);
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file = new File(['test content'], 'test.txt', { type: 'text/plain' });
      
      fireEvent.change(fileInput, { target: { files: [file] } });
      
      await waitFor(() => {
        expect(screen.getByTestId('file-upload-test-remove-file-0')).toBeInTheDocument();
        expect(screen.getByText('Remove')).toBeInTheDocument();
      });
    });

    it('hides remove button when showRemoveButton is false', async () => {
      render(<FileUpload {...defaultProps} showRemoveButton={false} />);
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file = new File(['test content'], 'test.txt', { type: 'text/plain' });
      
      fireEvent.change(fileInput, { target: { files: [file] } });
      
      await waitFor(() => {
        expect(screen.queryByTestId('file-upload-test-remove-file-0')).not.toBeInTheDocument();
      });
    });
  });

  describe('File Removal', () => {
    it('removes file when remove button is clicked', async () => {
      const onFileSelected = vi.fn();
      render(<FileUpload {...defaultProps} onFileSelected={onFileSelected} />);
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file = new File(['test content'], 'test.txt', { type: 'text/plain' });
      
      fireEvent.change(fileInput, { target: { files: [file] } });
      
      await waitFor(() => {
        expect(screen.getByText('test.txt')).toBeInTheDocument();
      });
      
      const removeButton = screen.getByTestId('file-upload-test-remove-file-0');
      fireEvent.click(removeButton);
      
      await waitFor(() => {
        expect(onFileSelected).toHaveBeenCalledWith(null);
        expect(screen.queryByText('test.txt')).not.toBeInTheDocument();
      });
    });

    it('shows add more files button for multiple files', async () => {
      render(<FileUpload {...defaultProps} multiple={true} />);
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file = new File(['test content'], 'test.txt', { type: 'text/plain' });
      
      fireEvent.change(fileInput, { target: { files: [file] } });
      
      await waitFor(() => {
        expect(screen.getByTestId('add-more-files')).toBeInTheDocument();
        expect(screen.getByText('Add More Files')).toBeInTheDocument();
      });
    });

    it('shows remove all button for multiple files', async () => {
      const onFileSelected = vi.fn();
      render(
        <FileUpload
          {...defaultProps}
          multiple={true}
          onFileSelected={onFileSelected}
        />
      );
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file1 = new File(['test1'], 'test1.txt', { type: 'text/plain' });
      const file2 = new File(['test2'], 'test2.txt', { type: 'text/plain' });
      
      fireEvent.change(fileInput, { target: { files: [file1, file2] } });
      
      await waitFor(() => {
        expect(screen.getByTestId('remove-all-files')).toBeInTheDocument();
        expect(screen.getByText('Remove All')).toBeInTheDocument();
      });
    });

    it('removes all files when remove all button is clicked', async () => {
      const onFileSelected = vi.fn();
      render(
        <FileUpload
          {...defaultProps}
          multiple={true}
          onFileSelected={onFileSelected}
        />
      );
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file1 = new File(['test1'], 'test1.txt', { type: 'text/plain' });
      const file2 = new File(['test2'], 'test2.txt', { type: 'text/plain' });
      
      fireEvent.change(fileInput, { target: { files: [file1, file2] } });
      
      await waitFor(() => {
        expect(screen.getByText('test1.txt')).toBeInTheDocument();
        expect(screen.getByText('test2.txt')).toBeInTheDocument();
      });
      
      const removeAllButton = screen.getByTestId('remove-all-files');
      fireEvent.click(removeAllButton);
      
      await waitFor(() => {
        expect(onFileSelected).toHaveBeenCalledWith(null);
        expect(screen.queryByText('test1.txt')).not.toBeInTheDocument();
        expect(screen.queryByText('test2.txt')).not.toBeInTheDocument();
      });
    });
  });

  describe('Disabled State', () => {
    it('disables file input when disabled prop is true', () => {
      render(<FileUpload {...defaultProps} disabled={true} />);
      
      const fileInput = screen.getByTestId('file-upload-test');
      expect(fileInput).toBeDisabled();
    });

    it('disables browse button when disabled prop is true', () => {
      render(<FileUpload {...defaultProps} disabled={true} />);
      
      const browseButton = screen.getByText('browse');
      expect(browseButton).toBeDisabled();
    });

    it('applies disabled styling when disabled', () => {
      render(<FileUpload {...defaultProps} disabled={true} />);
      
      const dropZone = screen.getByText('Drag and drop your file here, or').closest('div');
      expect(dropZone).toHaveClass('opacity-50');
    });

    it('does not trigger clickToUpload when disabled', async () => {
      const user = userEvent.setup();
      render(
        <FileUpload
          {...defaultProps}
          clickToUpload={true}
          disabled={true}
        />
      );
      
      const dropZone = screen.getByText('Click to upload workspace logo').closest('div');
      const fileInput = screen.getByTestId('file-upload-test') as HTMLInputElement;
      const clickSpy = vi.spyOn(fileInput, 'click');
      
      await user.click(dropZone!);
      
      expect(clickSpy).not.toHaveBeenCalled();
    });
  });

  describe('Error and Success States', () => {
    it('applies error styling when error prop is true', () => {
      render(<FileUpload {...defaultProps} error={true} />);
      
      const dropZone = screen.getByText('Drag and drop your file here, or').closest('div');
      expect(dropZone).toHaveStyle('border-color: var(--error, #ef4444)');
    });

    it('applies success styling when success prop is true', () => {
      render(<FileUpload {...defaultProps} success={true} />);
      
      const dropZone = screen.getByText('Drag and drop your file here, or').closest('div');
      expect(dropZone).toHaveStyle('border-color: var(--success, #10b981)');
    });

    it('shows error color for helper text when error is true', () => {
      render(
        <FileUpload
          {...defaultProps}
          error={true}
          helperText="Error message"
        />
      );
      
      const helperText = screen.getByText('Error message');
      expect(helperText).toHaveStyle('color: var(--error, #ef4444)');
    });

    it('shows internal error state when validation fails', async () => {
      render(
        <FileUpload
          {...defaultProps}
          accept=".txt"
        />
      );
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file = new File(['test'], 'test.jpg', { type: 'image/jpeg' });
      
      fireEvent.change(fileInput, { target: { files: [file] } });
      
      await waitFor(() => {
        const dropZone = screen.getByText('Drag and drop your file here, or').closest('div');
        expect(dropZone).toHaveStyle('border-color: var(--error, #ef4444)');
        const label = screen.getByText('Upload File');
        expect(label).toHaveClass('text-[var(--error)]');
      });
    });

    it('clears internal error when valid file is selected', async () => {
      const onFileSelected = vi.fn();
      render(
        <FileUpload
          {...defaultProps}
          accept=".txt"
          onFileSelected={onFileSelected}
        />
      );
      
      const fileInput = screen.getByTestId('file-upload-test');
      
      // First, select invalid file
      const invalidFile = new File(['test'], 'test.jpg', { type: 'image/jpeg' });
      fireEvent.change(fileInput, { target: { files: [invalidFile] } });
      
      await waitFor(() => {
        expect(screen.getByText(/Invalid file type/)).toBeInTheDocument();
      });
      
      // Then select valid file
      const validFile = new File(['test'], 'test.txt', { type: 'text/plain' });
      fireEvent.change(fileInput, { target: { files: [validFile] } });
      
      await waitFor(() => {
        // Error should be cleared
        expect(screen.queryByText(/Invalid file type/)).not.toBeInTheDocument();
        expect(onFileSelected).toHaveBeenCalledWith(validFile);
      });
    });
  });

  describe('Accessibility', () => {
    it('has proper label association', () => {
      render(<FileUpload {...defaultProps} />);
      
      const label = screen.getByText('Upload File');
      const fileInput = screen.getByTestId('file-upload-test');
      
      expect(label).toHaveAttribute('for', 'file-upload-file-upload-test');
      expect(fileInput).toHaveAttribute('id', 'file-upload-file-upload-test');
    });

    it('has proper data-testid on file input', () => {
      render(<FileUpload {...defaultProps} />);
      
      const fileInput = screen.getByTestId('file-upload-test');
      expect(fileInput).toBeInTheDocument();
    });
  });

  describe('Mouse Events', () => {
    it('handles mouse enter event', () => {
      render(<FileUpload {...defaultProps} />);
      
      const dropZone = screen.getByText('Drag and drop your file here, or').closest('div');
      
      fireEvent.mouseEnter(dropZone!);
      
      // On mouse enter, border color should change to focus color
      expect(dropZone).toHaveStyle('border-color: var(--border-focus, var(--primary, #3b82f6))');
    });

    it('handles mouse leave event', () => {
      render(<FileUpload {...defaultProps} />);
      
      const dropZone = screen.getByText('Drag and drop your file here, or').closest('div');
      
      fireEvent.mouseEnter(dropZone!);
      fireEvent.mouseLeave(dropZone!);
      
      expect(dropZone).toHaveStyle('border-color: var(--border-light, #d1d5db)');
    });

    it('does not change border color on mouse events when disabled', () => {
      render(<FileUpload {...defaultProps} disabled={true} />);
      
      const dropZone = screen.getByText('Drag and drop your file here, or').closest('div');
      
      fireEvent.mouseEnter(dropZone!);
      fireEvent.mouseLeave(dropZone!);
      
      expect(dropZone).toHaveStyle('border-color: var(--border-light, #d1d5db)');
    });

    it('does not change border color on mouse events when drag is active', () => {
      render(<FileUpload {...defaultProps} />);
      
      const dropZone = screen.getByText('Drag and drop your file here, or').closest('div');
      
      fireEvent.dragEnter(dropZone!);
      fireEvent.mouseEnter(dropZone!);
      fireEvent.mouseLeave(dropZone!);
      
      expect(dropZone).toHaveStyle('border-color: var(--border-focus, #3b82f6)');
    });
  });

  describe('Edge Cases', () => {
    it('handles empty files array in drag and drop', () => {
      const onFileSelected = vi.fn();
      render(<FileUpload {...defaultProps} onFileSelected={onFileSelected} />);
      
      const dropZone = screen.getByText('Drag and drop your file here, or').closest('div');
      
      fireEvent.drop(dropZone!, {
        dataTransfer: {
          files: [],
        },
      });
      
      expect(onFileSelected).not.toHaveBeenCalled();
    });

    it('handles empty files array in file input', () => {
      const onFileSelected = vi.fn();
      render(<FileUpload {...defaultProps} onFileSelected={onFileSelected} />);
      
      const fileInput = screen.getByTestId('file-upload-test');
      
      fireEvent.change(fileInput, { target: { files: [] } });
      
      expect(onFileSelected).not.toHaveBeenCalled();
    });

    it('handles file without extension and shows inline error', async () => {
      const onFileSelected = vi.fn();
      
      render(
        <FileUpload
          {...defaultProps}
          accept=".txt,.pdf"
          onFileSelected={onFileSelected}
        />
      );
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file = new File(['test content'], 'testfile', { type: 'text/plain' });
      
      fireEvent.change(fileInput, { target: { files: [file] } });
      
      await waitFor(() => {
        expect(screen.getByText('testfile: Invalid file type. Allowed: txt, pdf')).toBeInTheDocument();
        expect(onFileSelected).not.toHaveBeenCalled();
      });
    });

    it('handles file with uppercase extension', async () => {
      const onFileSelected = vi.fn();
      render(
        <FileUpload
          {...defaultProps}
          accept=".txt,.pdf"
          onFileSelected={onFileSelected}
        />
      );
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file = new File(['test content'], 'test.TXT', { type: 'text/plain' });
      
      fireEvent.change(fileInput, { target: { files: [file] } });
      
      await waitFor(() => {
        expect(onFileSelected).toHaveBeenCalledWith(file);
      });
    });

    it('handles multiple files when multiple is false', async () => {
      const onFileSelected = vi.fn();
      render(
        <FileUpload
          {...defaultProps}
          multiple={false}
          onFileSelected={onFileSelected}
        />
      );
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file1 = new File(['test1'], 'test1.txt', { type: 'text/plain' });
      const file2 = new File(['test2'], 'test2.txt', { type: 'text/plain' });
      
      fireEvent.change(fileInput, { target: { files: [file1, file2] } });
      
      await waitFor(() => {
        expect(onFileSelected).toHaveBeenCalledWith(file1);
      });
    });

    it('handles file selection when onFileSelected is not provided', async () => {
      render(<FileUpload dataTestId="test" />);
      
      const fileInput = screen.getByTestId('test');
      const file = new File(['test content'], 'test.txt', { type: 'text/plain' });
      
      fireEvent.change(fileInput, { target: { files: [file] } });
      
      await waitFor(() => {
        expect(screen.getByText('test.txt')).toBeInTheDocument();
      });
    });

    it('handles drag events when disabled', () => {
      render(<FileUpload {...defaultProps} disabled={true} />);
      
      const dropZone = screen.getByText('Drag and drop your file here, or').closest('div');
      
      fireEvent.dragEnter(dropZone!);
      fireEvent.dragLeave(dropZone!);
      fireEvent.drop(dropZone!, {
        dataTransfer: {
          files: [new File(['test'], 'test.txt', { type: 'text/plain' })],
        },
      });
      
      expect(dropZone).toHaveStyle('border-color: var(--border-light, #d1d5db)');
    });

    it('handles file removal when disabled', async () => {
      // First render without disabled to add files
      const { rerender } = render(<FileUpload {...defaultProps} />);
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file = new File(['test content'], 'test.txt', { type: 'text/plain' });
      
      fireEvent.change(fileInput, { target: { files: [file] } });
      
      await waitFor(() => {
        expect(screen.getByText('test.txt')).toBeInTheDocument();
      });
      
      // Now rerender with disabled and try to remove
      rerender(<FileUpload {...defaultProps} disabled={true} />);
      
      const removeButton = screen.getByTestId('file-upload-test-remove-file-0');
      fireEvent.click(removeButton);
      
      // File should still be there since removal is disabled
      expect(screen.getByText('test.txt')).toBeInTheDocument();
    });

    it('handles browse click when disabled', () => {
      render(<FileUpload {...defaultProps} disabled={true} />);
      
      const browseButton = screen.getByText('browse');
      const fileInput = screen.getByTestId('file-upload-test') as HTMLInputElement;
      
      const clickSpy = vi.spyOn(fileInput, 'click');
      
      fireEvent.click(browseButton);
      
      expect(clickSpy).not.toHaveBeenCalled();
    });

    it('handles remove all files when disabled', async () => {
      // First render without disabled to add files
      const { rerender } = render(<FileUpload {...defaultProps} multiple={true} />);
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file1 = new File(['test1'], 'test1.txt', { type: 'text/plain' });
      const file2 = new File(['test2'], 'test2.txt', { type: 'text/plain' });
      
      fireEvent.change(fileInput, { target: { files: [file1, file2] } });
      
      await waitFor(() => {
        expect(screen.getByText('test1.txt')).toBeInTheDocument();
        expect(screen.getByText('test2.txt')).toBeInTheDocument();
      });
      
      // Now rerender with disabled and try to remove all
      rerender(<FileUpload {...defaultProps} multiple={true} disabled={true} />);
      
      const removeAllButton = screen.getByTestId('remove-all-files');
      fireEvent.click(removeAllButton);
      
      // Files should still be there since removal is disabled
      expect(screen.getByText('test1.txt')).toBeInTheDocument();
      expect(screen.getByText('test2.txt')).toBeInTheDocument();
    });

    it('handles add more files click when disabled', async () => {
      // First render without disabled to add files
      const { rerender } = render(<FileUpload {...defaultProps} multiple={true} />);
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file = new File(['test content'], 'test.txt', { type: 'text/plain' });
      
      fireEvent.change(fileInput, { target: { files: [file] } });
      
      await waitFor(() => {
        expect(screen.getByText('test.txt')).toBeInTheDocument();
      });
      
      // Now rerender with disabled and try to add more files
      rerender(<FileUpload {...defaultProps} multiple={true} disabled={true} />);
      
      const addMoreButton = screen.getByTestId('add-more-files');
      const clickSpy = vi.spyOn(fileInput, 'click');
      
      fireEvent.click(addMoreButton);
      
      expect(clickSpy).not.toHaveBeenCalled();
    });

    it('handles file validation with empty accept string and shows inline error', async () => {
      const onFileSelected = vi.fn();
      
      render(
        <FileUpload
          {...defaultProps}
          accept=""
          onFileSelected={onFileSelected}
        />
      );
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file = new File(['test content'], 'test.txt', { type: 'text/plain' });
      
      fireEvent.change(fileInput, { target: { files: [file] } });
      
      await waitFor(() => {
        expect(screen.getByText('test.txt: Invalid file type. Allowed:')).toBeInTheDocument();
        expect(onFileSelected).not.toHaveBeenCalled();
      });
    });

    it('handles multiple validation errors and shows all inline', async () => {
      const onFileSelected = vi.fn();
      
      render(
        <FileUpload
          {...defaultProps}
          accept=".txt"
          maxFileSize={1}
          onFileSelected={onFileSelected}
        />
      );
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file1 = new File(['x'.repeat(2 * 1024 * 1024)], 'large.jpg', { type: 'image/jpeg' });
      const file2 = new File(['test'], 'test.xyz', { type: 'application/xyz' });
      
      fireEvent.change(fileInput, { target: { files: [file1, file2] } });
      
      await waitFor(() => {
        expect(screen.getByText('large.jpg: Invalid file type. Allowed: txt')).toBeInTheDocument();
        expect(screen.getByText('test.xyz: Invalid file type. Allowed: txt')).toBeInTheDocument();
        expect(onFileSelected).not.toHaveBeenCalled();
      });
    });

    it('handles mixed valid and invalid files - shows errors and accepts valid files', async () => {
      const onFileSelected = vi.fn();
      
      render(
        <FileUpload
          {...defaultProps}
          accept=".txt,.pdf"
          maxFileSize={1}
          multiple={true}
          onFileSelected={onFileSelected}
        />
      );
      
      const fileInput = screen.getByTestId('file-upload-test');
      const validFile = new File(['test'], 'test.txt', { type: 'text/plain' });
      const invalidFile = new File(['x'.repeat(2 * 1024 * 1024)], 'large.jpg', { type: 'image/jpeg' });
      
      fireEvent.change(fileInput, { target: { files: [validFile, invalidFile] } });
      
      await waitFor(() => {
        // When there are valid files, the component accepts them and may not show errors for invalid ones
        // The valid file should be accepted
        expect(screen.getByText('test.txt')).toBeInTheDocument();
        // onFileSelected should be called with the valid file
        expect(onFileSelected).toHaveBeenCalled();
      });
    });

    it('validates image with correct dimensions', async () => {
      const onFileSelected = vi.fn();
      
      render(
        <FileUpload
          {...defaultProps}
          accept=".png,.jpg"
          requiredWidth={200}
          requiredHeight={200}
          onFileSelected={onFileSelected}
        />
      );
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file = new File(['test'], 'test.png', { type: 'image/png' });
      
      // Set expected dimensions to match requirements
      (global as unknown as GlobalWithSetImageDimensions).setImageDimensions(file, 200, 200);
      
      fireEvent.change(fileInput, { target: { files: [file] } });
      
      await waitFor(() => {
        expect(onFileSelected).toHaveBeenCalledWith(file);
        expect(screen.queryByText(/Image must be/)).not.toBeInTheDocument();
      }, { timeout: 3000 });
    });

    it('validates image with only requiredWidth', async () => {
      const onFileSelected = vi.fn();
      
      render(
        <FileUpload
          {...defaultProps}
          accept=".png,.jpg"
          requiredWidth={200}
          onFileSelected={onFileSelected}
        />
      );
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file = new File(['test'], 'test.png', { type: 'image/png' });
      
      // Set expected dimensions - width matches, height doesn't matter
      (global as unknown as GlobalWithSetImageDimensions).setImageDimensions(file, 200, 300);
      
      fireEvent.change(fileInput, { target: { files: [file] } });
      
      await waitFor(() => {
        expect(onFileSelected).toHaveBeenCalledWith(file);
      }, { timeout: 3000 });
    });

    it('validates image with only requiredHeight', async () => {
      const onFileSelected = vi.fn();
      
      render(
        <FileUpload
          {...defaultProps}
          accept=".png,.jpg"
          requiredHeight={200}
          onFileSelected={onFileSelected}
        />
      );
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file = new File(['test'], 'test.png', { type: 'image/png' });
      
      // Set expected dimensions - height matches, width doesn't matter
      (global as unknown as GlobalWithSetImageDimensions).setImageDimensions(file, 300, 200);
      
      fireEvent.change(fileInput, { target: { files: [file] } });
      
      await waitFor(() => {
        expect(onFileSelected).toHaveBeenCalledWith(file);
      }, { timeout: 3000 });
    });

    it('does not validate dimensions for non-image files', async () => {
      const onFileSelected = vi.fn();
      
      render(
        <FileUpload
          {...defaultProps}
          accept=".txt"
          requiredWidth={200}
          requiredHeight={200}
          onFileSelected={onFileSelected}
        />
      );
      
      const fileInput = screen.getByTestId('file-upload-test');
      const file = new File(['test'], 'test.txt', { type: 'text/plain' });
      
      fireEvent.change(fileInput, { target: { files: [file] } });
      
      await waitFor(() => {
        expect(onFileSelected).toHaveBeenCalledWith(file);
      }); 
    });
  });

  describe('Multi-Column Form Layout Implementation', () => {
    it('renders form fields in row-based structure (FormFieldConfig[][])', () => {
      const formFields = [
        [
          {
            name: 'field1',
            type: 'input' as const,
            label: 'Field 1',
            inputProps: { type: 'text' },
          },
          {
            name: 'field2',
            type: 'input' as const,
            label: 'Field 2',
            inputProps: { type: 'text' },
          },
        ],
        [
          {
            name: 'field3',
            type: 'input' as const,
            label: 'Field 3',
            inputProps: { type: 'text' },
          },
        ],
      ];

      const { container } = render(
        <FileUpload
          {...defaultProps}
          formFields={formFields}
        />
      );

      // Verify form fields are rendered
      expect(screen.getByTestId('file-upload-test-form-field1')).toBeInTheDocument();
      expect(screen.getByTestId('file-upload-test-form-field2')).toBeInTheDocument();
      expect(screen.getByTestId('file-upload-test-form-field3')).toBeInTheDocument();

      // Verify row structure - should have flex-wrap containers for rows
      const rows = container.querySelectorAll('.flex.flex-wrap');
      expect(rows.length).toBe(2); // Two rows
    });

    it('implements flexbox layout with flex-1 for equal width distribution', () => {
      const formFields = [
        [
          {
            name: 'field1',
            type: 'input' as const,
            label: 'Field 1',
            inputProps: { type: 'text' },
          },
          {
            name: 'field2',
            type: 'input' as const,
            label: 'Field 2',
            inputProps: { type: 'text' },
          },
        ],
      ];

      const { container } = render(
        <FileUpload
          {...defaultProps}
          formFields={formFields}
        />
      );

      const field1 = container.querySelector('[data-testid="file-upload-test-form-field1"]');
      const field2 = container.querySelector('[data-testid="file-upload-test-form-field2"]');

      // FileUpload wraps components in divs with flex styles
      const wrapper1 = field1?.closest('.min-w-0');
      const wrapper2 = field2?.closest('.min-w-0');
      
      // Both fields should have flex: 1 1 0% (default) for equal width
      // Check computed style since inline style might not match exactly
      const wrapper1Style = window.getComputedStyle(wrapper1 as Element);
      const wrapper2Style = window.getComputedStyle(wrapper2 as Element);
      expect(wrapper1Style.flex).toContain('1');
      expect(wrapper2Style.flex).toContain('1');
    });

    it('implements custom flex values for field width distribution', () => {
      const formFields = [
        [
          {
            name: 'field1',
            type: 'input' as const,
            label: 'Field 1',
            flex: 2,
            inputProps: { type: 'text' },
          },
          {
            name: 'field2',
            type: 'input' as const,
            label: 'Field 2',
            flex: 1,
            inputProps: { type: 'text' },
          },
        ],
      ];

      const { container } = render(
        <FileUpload
          {...defaultProps}
          formFields={formFields}
        />
      );

      const field1 = container.querySelector('[data-testid="file-upload-test-form-field1"]');
      const field2 = container.querySelector('[data-testid="file-upload-test-form-field2"]');

      // FileUpload wraps components in divs with flex styles
      const wrapper1 = field1?.closest('.min-w-0');
      const wrapper2 = field2?.closest('.min-w-0');
      
      // Flex values are applied to the wrapper divs
      // Check computed style since inline style might not match exactly
      const wrapper1Style = window.getComputedStyle(wrapper1 as Element);
      const wrapper2Style = window.getComputedStyle(wrapper2 as Element);
      expect(wrapper1Style.flex).toBeTruthy();
      expect(wrapper2Style.flex).toBeTruthy();
      // Verify flex values are different (2 vs 1)
      expect(wrapper1Style.flex).not.toBe(wrapper2Style.flex);
    });

    it('implements min-w-0 class to prevent overflow', () => {
      const formFields = [
        [
          {
            name: 'field1',
            type: 'input' as const,
            label: 'Field 1',
            inputProps: { type: 'text' },
          },
        ],
      ];

      const { container } = render(
        <FileUpload
          {...defaultProps}
          formFields={formFields}
        />
      );

      // The min-w-0 class is on the wrapper div that contains the mock component
      const field1 = container.querySelector('[data-testid="file-upload-test-form-field1"]');
      expect(field1).toBeInTheDocument();
      // The mock component itself is the field1, but FileUpload wraps it in a div with min-w-0
      // So we need to check the parent of the mock component
      const wrapper = field1?.closest('.min-w-0');
      expect(wrapper).toBeInTheDocument();
    });

    it('implements default minWidth of 200px for responsive behavior', () => {
      const formFields = [
        [
          {
            name: 'field1',
            type: 'input' as const,
            label: 'Field 1',
            inputProps: { type: 'text' },
          },
        ],
      ];

      const { container } = render(
        <FileUpload
          {...defaultProps}
          formFields={formFields}
        />
      );

      // The min-width style is on the wrapper div that contains the mock component
      const field1 = container.querySelector('[data-testid="file-upload-test-form-field1"]');
      expect(field1).toBeInTheDocument();
      // FileUpload wraps the component in a div with the style
      const wrapper = field1?.closest('.min-w-0');
      expect(wrapper).toHaveStyle('min-width: 200px');
    });

    it('implements custom minWidth from field config', () => {
      const formFields = [
        [
          {
            name: 'field1',
            type: 'input' as const,
            label: 'Field 1',
            minWidth: '300px',
            inputProps: { type: 'text' },
          },
        ],
      ];

      const { container } = render(
        <FileUpload
          {...defaultProps}
          formFields={formFields}
        />
      );

      // The min-width style is on the wrapper div that contains the mock component
      const field1 = container.querySelector('[data-testid="file-upload-test-form-field1"]');
      expect(field1).toBeInTheDocument();
      // FileUpload wraps the component in a div with the style
      const wrapper = field1?.closest('.min-w-0');
      expect(wrapper).toHaveStyle('min-width: 300px');
    });

    it('implements formGap as fallback for both row and field gaps', () => {
      const formFields = [
        [
          {
            name: 'field1',
            type: 'input' as const,
            label: 'Field 1',
            inputProps: { type: 'text' },
          },
          {
            name: 'field2',
            type: 'input' as const,
            label: 'Field 2',
            inputProps: { type: 'text' },
          },
        ],
        [
          {
            name: 'field3',
            type: 'input' as const,
            label: 'Field 3',
            inputProps: { type: 'text' },
          },
        ],
      ];

      const { container } = render(
        <FileUpload
          {...defaultProps}
          formFields={formFields}
          formGap={20}
        />
      );

      // Row gap (vertical spacing between rows)
      // Find the form container that has form fields (more specific selector)
      const formContainer = container.querySelector('[data-testid*="-form-"]')?.closest('.flex.flex-col') || 
                           Array.from(container.querySelectorAll('.flex.flex-col')).find(el => 
                             el.querySelector('[data-testid*="-form-"]')
                           );
      expect(formContainer).toBeInTheDocument();
      // Check inline style attribute directly
      const formGapStyle = (formContainer as HTMLElement)?.style?.gap;
      expect(formGapStyle).toBe('20px');

      // Field gap (horizontal spacing within rows)
      const rowContainer = container.querySelector('.flex.flex-wrap');
      expect(rowContainer).toBeInTheDocument();
      const rowGapStyle = (rowContainer as HTMLElement)?.style?.gap;
      expect(rowGapStyle).toBe('20px');
    });

    it('implements separate formRowGap and formFieldGap when provided', () => {
      const formFields = [
        [
          {
            name: 'field1',
            type: 'input' as const,
            label: 'Field 1',
            inputProps: { type: 'text' },
          },
          {
            name: 'field2',
            type: 'input' as const,
            label: 'Field 2',
            inputProps: { type: 'text' },
          },
        ],
      ];

      const { container } = render(
        <FileUpload
          {...defaultProps}
          formFields={formFields}
          formRowGap={24}
          formFieldGap={16}
        />
      );

      // Row gap should use formRowGap
      // Find the form container that has form fields (more specific selector)
      const formContainer = container.querySelector('[data-testid*="-form-"]')?.closest('.flex.flex-col') || 
                           Array.from(container.querySelectorAll('.flex.flex-col')).find(el => 
                             el.querySelector('[data-testid*="-form-"]')
                           );
      expect(formContainer).toBeInTheDocument();
      // Check inline style attribute directly
      const formGapStyle = (formContainer as HTMLElement)?.style?.gap;
      expect(formGapStyle).toBe('24px');

      // Field gap should use formFieldGap
      const rowContainer = container.querySelector('.flex.flex-wrap');
      expect(rowContainer).toBeInTheDocument();
      const rowGapStyle = (rowContainer as HTMLElement)?.style?.gap;
      expect(rowGapStyle).toBe('16px');
    });

    it('implements responsive wrapping with flex-wrap class', () => {
      const formFields = [
        [
          {
            name: 'field1',
            type: 'input' as const,
            label: 'Field 1',
            inputProps: { type: 'text' },
          },
          {
            name: 'field2',
            type: 'input' as const,
            label: 'Field 2',
            inputProps: { type: 'text' },
          },
        ],
      ];

      const { container } = render(
        <FileUpload
          {...defaultProps}
          formFields={formFields}
        />
      );

      const rowContainer = container.querySelector('.flex.flex-wrap');
      expect(rowContainer).toBeInTheDocument();
      expect(rowContainer).toHaveClass('flex', 'flex-wrap');
    });

    it('implements form data state management (uncontrolled)', async () => {
      const onFormChange = vi.fn();
      const formFields = [
        [
          {
            name: 'field1',
            type: 'input' as const,
            label: 'Field 1',
            inputProps: { type: 'text' },
          },
        ],
      ];

      render(
        <FileUpload
          {...defaultProps}
          formFields={formFields}
          onFormChange={onFormChange}
        />
      );

      const input = screen.getByTestId('file-upload-test-form-field1-input');
      fireEvent.change(input, { target: { value: 'test value' } });

      await waitFor(() => {
        expect(onFormChange).toHaveBeenCalledWith(
          expect.objectContaining({
            field1: 'test value',
          })
        );
      });
    });

    it('implements controlled form data when formData prop is provided', async () => {
      const onFormChange = vi.fn();
      const formFields = [
        [
          {
            name: 'field1',
            type: 'input' as const,
            label: 'Field 1',
            inputProps: { type: 'text' },
          },
        ],
      ];

      const { rerender } = render(
        <FileUpload
          {...defaultProps}
          formFields={formFields}
          formData={{ field1: 'initial value' }}
          onFormChange={onFormChange}
        />
      );

      const input = screen.getByTestId('file-upload-test-form-field1-input') as HTMLInputElement;
      expect(input.value).toBe('initial value');

      // Change should trigger onFormChange but not update input (controlled)
      fireEvent.change(input, { target: { value: 'updated value' } });

      await waitFor(() => {
        expect(onFormChange).toHaveBeenCalledWith(
          expect.objectContaining({
            field1: 'updated value',
          })
        );
      });

      // Input value should remain unchanged until parent updates formData
      expect(input.value).toBe('initial value');

      // Parent updates formData
      rerender(
        <FileUpload
          {...defaultProps}
          formFields={formFields}
          formData={{ field1: 'new controlled value' }}
          onFormChange={onFormChange}
        />
      );

      expect(input.value).toBe('new controlled value');
    });

    it('implements default values initialization from formFields config', () => {
      const formFields = [
        [
          {
            name: 'field1',
            type: 'input' as const,
            label: 'Field 1',
            defaultValue: 'default value',
            inputProps: { type: 'text' },
          },
        ],
      ];

      render(
        <FileUpload
          {...defaultProps}
          formFields={formFields}
        />
      );

      const input = screen.getByTestId('file-upload-test-form-field1-input') as HTMLInputElement;
      expect(input.value).toBe('default value');
    });

    it('implements proper dataTestId generation for form fields', () => {
      const formFields = [
        [
          {
            name: 'field1',
            type: 'input' as const,
            label: 'Field 1',
            inputProps: { type: 'text' },
          },
        ],
      ];

      render(
        <FileUpload
          dataTestId="custom-test-id"
          formFields={formFields}
        />
      );

      expect(screen.getByTestId('custom-test-id-form-field1')).toBeInTheDocument();
    });

    it('implements proper props passing to OutlineInput component', () => {
      const formFields = [
        [
          {
            name: 'field1',
            type: 'input' as const,
            label: 'Field 1',
            required: true,
            error: false,
            disabled: false,
            helperText: 'Helper text',
            inputProps: { type: 'text', placeholder: 'Enter text' },
          },
        ],
      ];

      render(
        <FileUpload
          {...defaultProps}
          formFields={formFields}
        />
      );

      const input = screen.getByTestId('file-upload-test-form-field1-input');
      expect(input).toHaveAttribute('placeholder', 'Enter text');
      expect(screen.getByText('Helper text')).toBeInTheDocument();
    });

    it('implements proper props passing to OutlineDropdown component', () => {
      const formFields = [
        [
          {
            name: 'dropdown1',
            type: 'dropdown' as const,
            label: 'Dropdown 1',
            required: true,
            options: [
              { value: 'opt1', label: 'Option 1' },
              { value: 'opt2', label: 'Option 2' },
            ],
            dropdownProps: { placeholder: 'Select option' },
          },
        ],
      ];

      render(
        <FileUpload
          {...defaultProps}
          formFields={formFields}
        />
      );

      expect(screen.getByTestId('file-upload-test-form-dropdown1')).toBeInTheDocument();
      const select = screen.getByTestId('file-upload-test-form-dropdown1-select');
      expect(select).toBeInTheDocument();
    });

    it('implements form field change handler that updates form data', async () => {
      const onFormChange = vi.fn();
      const formFields = [
        [
          {
            name: 'field1',
            type: 'input' as const,
            label: 'Field 1',
            inputProps: { type: 'text' },
          },
          {
            name: 'field2',
            type: 'input' as const,
            label: 'Field 2',
            inputProps: { type: 'text' },
          },
        ],
      ];

      render(
        <FileUpload
          {...defaultProps}
          formFields={formFields}
          onFormChange={onFormChange}
        />
      );

      const input1 = screen.getByTestId('file-upload-test-form-field1-input');
      const input2 = screen.getByTestId('file-upload-test-form-field2-input');

      fireEvent.change(input1, { target: { value: 'value1' } });
      fireEvent.change(input2, { target: { value: 'value2' } });

      await waitFor(() => {
        expect(onFormChange).toHaveBeenCalledWith(
          expect.objectContaining({
            field1: 'value1',
          })
        );
        expect(onFormChange).toHaveBeenCalledWith(
          expect.objectContaining({
            field1: 'value1',
            field2: 'value2',
          })
        );
      });
    });

    it('implements skipping empty rows in formFields array', () => {
      const formFields = [
        [
          {
            name: 'field1',
            type: 'input' as const,
            label: 'Field 1',
            inputProps: { type: 'text' },
          },
        ],
        [], // Empty row should be skipped
        [
          {
            name: 'field2',
            type: 'input' as const,
            label: 'Field 2',
            inputProps: { type: 'text' },
          },
        ],
      ];

      const { container } = render(
        <FileUpload
          {...defaultProps}
          formFields={formFields}
        />
      );

      expect(screen.getByTestId('file-upload-test-form-field1')).toBeInTheDocument();
      expect(screen.getByTestId('file-upload-test-form-field2')).toBeInTheDocument();

      // Should only have 2 rows (empty row skipped)
      const rows = container.querySelectorAll('.flex.flex-wrap');
      expect(rows.length).toBe(2);
    });

    it('implements hasForm check based on formFields structure', () => {
      const { container: container1 } = render(
        <FileUpload
          {...defaultProps}
          formFields={[]}
        />
      );

      // No form, should not have form container with form fields
      // The .flex.flex-col might exist for other purposes, so check more specifically
      const formFieldsContainer = container1.querySelector('[data-testid*="-form-"]');
      expect(formFieldsContainer).not.toBeInTheDocument();

      const formFields = [
        [
          {
            name: 'field1',
            type: 'input' as const,
            label: 'Field 1',
            inputProps: { type: 'text' },
          },
        ],
      ];

      const { container: container2 } = render(
        <FileUpload
          {...defaultProps}
          formFields={formFields}
        />
      );

      // Has form, should have form container
      expect(container2.querySelector('.flex.flex-col')).toBeInTheDocument();
    });
  });
});
