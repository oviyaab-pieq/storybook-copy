import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import '@testing-library/jest-dom';
import { User, Search } from 'lucide-react';
import OutlineInput, { OutlineInputProps } from '../components/common/OutlineInput';

describe('OutlineInput Component', () => {
  const defaultProps: OutlineInputProps = {
    dataTestId: 'test-input',
    label: 'Test Label',
    placeholder: 'Test placeholder',
  };

  describe('Basic Rendering', () => {
    it('renders with basic props', () => {
      render(<OutlineInput {...defaultProps} />);
      expect(screen.getByTestId('test-input')).toBeInTheDocument();
      expect(screen.getByText('Test Label')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Test placeholder')).toBeInTheDocument();
    });

    it('renders without a label when not provided', () => {
      render(<OutlineInput dataTestId="test-input" placeholder="Test placeholder" />);
      expect(screen.getByTestId('test-input')).toBeInTheDocument();
      expect(screen.queryByText('Test Label')).not.toBeInTheDocument();
    });
  });

  describe('User Input', () => {
    it('handles user input correctly', () => {
      const handleChange = vi.fn();
      render(<OutlineInput {...defaultProps} onChange={handleChange} />);
      const inputElement = screen.getByTestId('test-input').querySelector('input') as HTMLInputElement;
      fireEvent.change(inputElement, { target: { value: 'testing' } });
      expect(handleChange).toHaveBeenCalledTimes(1);
    });

    it('handles non-date input change', () => {
      const handleChange = vi.fn();
      render(<OutlineInput {...defaultProps} type="text" onChange={handleChange} />);
      const inputElement = screen.getByTestId('test-input').querySelector('input') as HTMLInputElement;
      fireEvent.change(inputElement, { target: { value: 'testing' } });
      expect(handleChange).toHaveBeenCalledWith(expect.objectContaining({
        target: expect.objectContaining({ value: 'testing' })
      }));
    });
  });

  describe('Props and States', () => {
    it('displays an error state when error prop is true', () => {
      render(<OutlineInput {...defaultProps} error />);
      const inputElement = screen.getByTestId('test-input').querySelector('input') as HTMLInputElement;
      expect(inputElement).toHaveClass('border-[var(--error)]');
    });

    it('is disabled when disabled prop is true', () => {
      render(<OutlineInput {...defaultProps} disabled />);
      const inputElement = screen.getByTestId('test-input').querySelector('input') as HTMLInputElement;
      expect(inputElement).toBeDisabled();
    });

    it('displays a required indicator when required prop is true', () => {
      render(<OutlineInput {...defaultProps} required />);
      expect(screen.getByText('*')).toBeInTheDocument();
    });

    it('displays helper text when provided', () => {
      render(<OutlineInput {...defaultProps} helperText="This is a helper text" />);
      expect(screen.getByText('This is a helper text')).toBeInTheDocument();
    });
  });

  describe('Icons', () => {
    it('renders with left and right icons', () => {
      render(
        <OutlineInput
          {...defaultProps}
          leftIcon={<User data-testid="left-icon" />}
          rightIcon={<Search data-testid="right-icon" />}
        />
      );
      expect(screen.getByTestId('left-icon')).toBeInTheDocument();
      expect(screen.getByTestId('right-icon')).toBeInTheDocument();
    });

    it('calls onRightIconClick when the right icon is clicked', () => {
      const onRightIconClick = vi.fn();
      render(<OutlineInput {...defaultProps} rightIcon={<Search />} onRightIconClick={onRightIconClick} />);
      const rightIconContainer = screen.getByText((content, element) => {
        return element?.tagName.toLowerCase() === 'div' && element.className.includes('right-0');
      });
      fireEvent.click(rightIconContainer);
      expect(onRightIconClick).toHaveBeenCalledTimes(1);
    });

    it('calls onRightIconClick when right icon is clicked and not password', () => {
      const onRightIconClick = vi.fn();
      render(<OutlineInput {...defaultProps} type="text" rightIcon={<Search />} onRightIconClick={onRightIconClick} />);
      const rightIconContainer = screen.getByText((content, element) => {
        return element?.tagName.toLowerCase() === 'div' && element.className.includes('right-0');
      });
      fireEvent.click(rightIconContainer);
      expect(onRightIconClick).toHaveBeenCalledTimes(1);
    });
  });

  describe('Password Type', () => {
    it('toggles password visibility', () => {
      render(<OutlineInput {...defaultProps} type="password" />);
      const inputElement = screen.getByTestId('test-input').querySelector('input') as HTMLInputElement;
      const rightIconContainer = screen.getByText((content, element) => {
        return element?.tagName.toLowerCase() === 'div' && element.className.includes('right-0');
      });

      expect(inputElement.type).toBe('password');
      fireEvent.click(rightIconContainer);
      expect(inputElement.type).toBe('text');
      fireEvent.click(rightIconContainer);
      expect(inputElement.type).toBe('password');
    });
  });

  describe('Sizing', () => {
    it('applies correct sizing classes', () => {
      const { rerender } = render(<OutlineInput {...defaultProps} size="sm" />);
      let inputElement = screen.getByTestId('test-input').querySelector('input') as HTMLInputElement;
      expect(inputElement).toHaveClass('h-8');

      rerender(<OutlineInput {...defaultProps} size="md" />);
      inputElement = screen.getByTestId('test-input').querySelector('input') as HTMLInputElement;
      expect(inputElement).toHaveClass('h-10');

      rerender(<OutlineInput {...defaultProps} size="lg" />);
      inputElement = screen.getByTestId('test-input').querySelector('input') as HTMLInputElement;
      expect(inputElement).toHaveClass('h-12');
    });
  });

  describe('Date Type', () => {
    const dateProps: OutlineInputProps = {
      ...defaultProps,
      type: 'date',
    };

    it('opens calendar on icon click', () => {
      render(<OutlineInput {...dateProps} />);
      const calendarIconContainer = screen.getByTestId(defaultProps.dataTestId as string).querySelector('.absolute.left-0');
      expect(calendarIconContainer).toBeInTheDocument();
      if (!calendarIconContainer) return;

      expect(screen.queryByTestId(`${defaultProps.dataTestId}-calendar-popup`)).not.toBeInTheDocument();
      fireEvent.click(calendarIconContainer);
      expect(screen.getByTestId(`${defaultProps.dataTestId}-calendar-popup`)).toBeInTheDocument();
    });

    it('closes calendar when clicking outside', () => {
      render(<OutlineInput {...dateProps} />);
      const calendarIconContainer = screen.getByTestId(defaultProps.dataTestId as string).querySelector('.absolute.left-0');
      if (!calendarIconContainer) return;

      fireEvent.click(calendarIconContainer);
      expect(screen.getByTestId(`${defaultProps.dataTestId}-calendar-popup`)).toBeInTheDocument();
      fireEvent.mouseDown(document.body);
      expect(screen.queryByTestId(`${defaultProps.dataTestId}-calendar-popup`)).not.toBeInTheDocument();
    });

    it('formats date input on change with full date', () => {
      const handleChange = vi.fn();
      render(<OutlineInput {...dateProps} onChange={handleChange} />);
      const inputElement = screen.getByTestId(defaultProps.dataTestId as string).querySelector('input') as HTMLInputElement;
      fireEvent.change(inputElement, { target: { value: '12312024' } });
      expect(handleChange).toHaveBeenCalledWith(expect.objectContaining({
        target: expect.objectContaining({ value: '12/31/2024' })
      }));
    });

    it('formats date input with length <= 2', () => {
      const handleChange = vi.fn();
      render(<OutlineInput {...dateProps} onChange={handleChange} />);
      const inputElement = screen.getByTestId(defaultProps.dataTestId as string).querySelector('input') as HTMLInputElement;
      fireEvent.change(inputElement, { target: { value: '12' } });
      expect(handleChange).toHaveBeenCalledWith(expect.objectContaining({
        target: expect.objectContaining({ value: '12' })
      }));
    });

    it('formats date input with length <= 4', () => {
      const handleChange = vi.fn();
      render(<OutlineInput {...dateProps} onChange={handleChange} />);
      const inputElement = screen.getByTestId(defaultProps.dataTestId as string).querySelector('input') as HTMLInputElement;
      fireEvent.change(inputElement, { target: { value: '1231' } });
      expect(handleChange).toHaveBeenCalledWith(expect.objectContaining({
        target: expect.objectContaining({ value: '12/31' })
      }));
    });

    it('selects date from calendar', () => {
      const handleChange = vi.fn();
      render(<OutlineInput {...dateProps} onChange={handleChange} />);
      const calendarIconContainer = screen.getByTestId(defaultProps.dataTestId as string).querySelector('.absolute.left-0');
      if (!calendarIconContainer) return;
      fireEvent.click(calendarIconContainer);
      const dateElement = screen.getByText('15');
      fireEvent.click(dateElement);
      expect(handleChange).toHaveBeenCalled();
    });

    it('clears date when Clear button is clicked', () => {
      const handleChange = vi.fn();
      render(<OutlineInput {...dateProps} value="01/01/2024" onChange={handleChange} />);
      const calendarIconContainer = screen.getByTestId(defaultProps.dataTestId as string).querySelector('.absolute.left-0');
      if (!calendarIconContainer) return;
      fireEvent.click(calendarIconContainer);
      const clearButton = screen.getByTestId(`${defaultProps.dataTestId}-calendar-clear`);
      fireEvent.click(clearButton);
      expect(handleChange).toHaveBeenCalledWith(expect.objectContaining({
        target: expect.objectContaining({ value: '' })
      }));
    });

    it('selects today when Today button is clicked', () => {
      const handleChange = vi.fn();
      render(<OutlineInput {...dateProps} onChange={handleChange} />);
      const calendarIconContainer = screen.getByTestId(defaultProps.dataTestId as string).querySelector('.absolute.left-0');
      if (!calendarIconContainer) return;
      fireEvent.click(calendarIconContainer);
      const todayButton = screen.getByTestId(`${defaultProps.dataTestId}-calendar-today`);
      fireEvent.click(todayButton);
      expect(handleChange).toHaveBeenCalled();
      const today = new Date();
      const month = String(today.getMonth() + 1).padStart(2, '0');
      const day = String(today.getDate()).padStart(2, '0');
      const year = today.getFullYear();
      const formattedDate = `${month}/${day}/${year}`;
      expect(handleChange).toHaveBeenCalledWith(expect.objectContaining({
        target: expect.objectContaining({ value: formattedDate })
      }));
    });

    it('handles calendar select with array value', () => {
      const handleChange = vi.fn();
      render(<OutlineInput {...dateProps} onChange={handleChange} />);
      const calendarIconContainer = screen.getByTestId(defaultProps.dataTestId as string).querySelector('.absolute.left-0');
      if (!calendarIconContainer) return;
      fireEvent.click(calendarIconContainer);
      const dateElement = screen.getByText('15');
      fireEvent.click(dateElement);
      expect(handleChange).toHaveBeenCalled();
    });

    it('handles invalid date parsing', () => {
      render(<OutlineInput {...dateProps} value="99/99/9999" />);
      const calendarIconContainer = screen.getByTestId(defaultProps.dataTestId as string).querySelector('.absolute.left-0');
      if (!calendarIconContainer) return;
      fireEvent.click(calendarIconContainer);
      const calendar = screen.getByTestId(`${defaultProps.dataTestId}-calendar-popup`);
      expect(calendar).toBeInTheDocument();
    });

    it('handles date parsing with year < 1000', () => {
      render(<OutlineInput {...dateProps} value="01/01/999" />);
      const calendarIconContainer = screen.getByTestId(defaultProps.dataTestId as string).querySelector('.absolute.left-0');
      if (!calendarIconContainer) return;
      fireEvent.click(calendarIconContainer);
      const calendar = screen.getByTestId(`${defaultProps.dataTestId}-calendar-popup`);
      expect(calendar).toBeInTheDocument();
    });

    it('handles date parsing with year > 3000', () => {
      render(<OutlineInput {...dateProps} value="01/01/3001" />);
      const calendarIconContainer = screen.getByTestId(defaultProps.dataTestId as string).querySelector('.absolute.left-0');
      if (!calendarIconContainer) return;
      fireEvent.click(calendarIconContainer);
      const calendar = screen.getByTestId(`${defaultProps.dataTestId}-calendar-popup`);
      expect(calendar).toBeInTheDocument();
    });

    it('handles date parsing with invalid parts length', () => {
      render(<OutlineInput {...dateProps} value="01/01" />);
      const calendarIconContainer = screen.getByTestId(defaultProps.dataTestId as string).querySelector('.absolute.left-0');
      if (!calendarIconContainer) return;
      fireEvent.click(calendarIconContainer);
      const calendar = screen.getByTestId(`${defaultProps.dataTestId}-calendar-popup`);
      expect(calendar).toBeInTheDocument();
    });

    it('applies calendar size variants', () => {
      render(<OutlineInput {...dateProps} calendarSize="sm" />);
      const calendarIconContainer = screen.getByTestId(defaultProps.dataTestId as string).querySelector('.absolute.left-0');
      if (!calendarIconContainer) return;
      fireEvent.click(calendarIconContainer);
      const calendar = screen.getByTestId(`${defaultProps.dataTestId}-calendar-popup`).querySelector('.app-calendar');
      expect(calendar).toHaveClass('app-calendar-size-sm');
    });
    it('renders calendar in a portal when inside a data grid', () => {
      const Wrapper = ({ children }: { children: React.ReactNode }) => (
        <div className="ag-theme-alpine">{children}</div>
      );
      render(<OutlineInput {...dateProps} />, { wrapper: Wrapper });
      const calendarIconContainer = screen.getByTestId(defaultProps.dataTestId as string).querySelector('.absolute.left-0');
      if (!calendarIconContainer) return;
      fireEvent.click(calendarIconContainer);
      const calendarPopup = screen.getByTestId(`${defaultProps.dataTestId}-calendar-popup`);
      expect(calendarPopup.parentElement).toBe(document.body);
    });
    it('returns null for invalid date strings', () => {
      render(<OutlineInput {...dateProps} value="invalid-date" />);
      const calendarIconContainer = screen.getByTestId(defaultProps.dataTestId as string).querySelector('.absolute.left-0');
      if (!calendarIconContainer) return;
      fireEvent.click(calendarIconContainer);
      const calendar = screen.getByTestId(`${defaultProps.dataTestId}-calendar-popup`);
      expect(calendar).toBeInTheDocument();
    });
    it('applies calendar accent color', () => {
      render(<OutlineInput {...dateProps} calendarAccentColor="blue" />);
      const calendarIconContainer = screen.getByTestId(defaultProps.dataTestId as string).querySelector('.absolute.left-0');
      if (!calendarIconContainer) return;
      fireEvent.click(calendarIconContainer);
      const calendarPopup = screen.getByTestId(`${defaultProps.dataTestId}-calendar-popup`).querySelector('.app-calendar');
      expect(calendarPopup).toHaveStyle('--react-calendar-tile-active-background: blue');
    });

    it('does not open calendar when icon clicked and type is not date', () => {
      render(<OutlineInput {...defaultProps} type="text" leftIcon={<Search />} />);
      const iconContainer = screen.getByTestId(defaultProps.dataTestId as string).querySelector('.absolute.left-0');
      if (!iconContainer) return;
      fireEvent.click(iconContainer);
      expect(screen.queryByTestId(`${defaultProps.dataTestId}-calendar-popup`)).not.toBeInTheDocument();
    });

    it('handles calendar icon click when not in data grid', () => {
      render(<OutlineInput {...dateProps} />);
      const calendarIconContainer = screen.getByTestId(defaultProps.dataTestId as string).querySelector('.absolute.left-0');
      if (!calendarIconContainer) return;
      fireEvent.click(calendarIconContainer);
      const calendarPopup = screen.getByTestId(`${defaultProps.dataTestId}-calendar-popup`);
      expect(calendarPopup).toBeInTheDocument();
      expect(calendarPopup.parentElement).not.toBe(document.body);
    });
  });
  describe('when isFileUpload is true', () => {
    const fileUploadProps: OutlineInputProps = {
      ...defaultProps,
      isFileUpload: true,
    };
    const mockFile = (name: string, size: number, type: string) => {
      const file = new File([''], name, { type });
      Object.defineProperty(file, 'size', { value: size });
      return file;
    };
    beforeEach(() => {
      global.URL.createObjectURL = vi.fn(() => 'mock-url');
      global.URL.revokeObjectURL = vi.fn();
      vi.spyOn(window, 'Image').mockImplementation(function () {
        let srcValue = '';
        const mockImage = {
          width: 50,
          height: 50,
          onload: null as ((this: HTMLImageElement, ev: Event) => void) | null,
          onerror: null as ((this: HTMLImageElement, err: Event) => void) | null,
        } as unknown as HTMLImageElement;
        Object.defineProperty(mockImage, 'src', {
          set: function (value: string) {
            srcValue = value;
            // Trigger onload after a microtask to simulate async behavior
            Promise.resolve().then(() => {
              if (mockImage.onload) {
                mockImage.onload.call(mockImage, new Event('load'));
              }
            });
          },
          get: function () {
            return srcValue;
          },
          configurable: true,
        });
        return mockImage;
      });
    });
    afterEach(() => {
      vi.restoreAllMocks();
    });
    it('renders a file upload input', () => {
      render(<OutlineInput {...fileUploadProps} />);
      expect(screen.getByText(fileUploadProps.placeholder as string)).toBeInTheDocument();
    });
    it('opens file dialog on click', () => {
      render(<OutlineInput {...fileUploadProps} />);
      const fileUploadArea = screen.getByTestId(defaultProps.dataTestId as string);
      const fileInput = fileUploadArea.querySelector('input[type="file"]') as HTMLInputElement;
      const clickSpy = vi.spyOn(fileInput, 'click');
      fireEvent.click(fileUploadArea.children[0]);
      expect(clickSpy).toHaveBeenCalledTimes(1);
    });
    it('displays the file name after a successful upload', async () => {
      const file = mockFile('test.png', 1024, 'image/png');
      render(<OutlineInput {...fileUploadProps} />);
      const fileUploadArea = screen.getByTestId(defaultProps.dataTestId as string);
      const fileInput = fileUploadArea.querySelector('input[type="file"]') as HTMLInputElement;
      fireEvent.change(fileInput, { target: { files: [file] } });
      await waitFor(() => {
        expect(screen.getByText('test.png')).toBeInTheDocument();
      });
    });
    it('shows an error if the file is too large', async () => {
      const file = mockFile('large-file.pdf', 30 * 1024, 'application/pdf'); // 30KB
      render(<OutlineInput {...fileUploadProps} maxFileSizeKB={20} />);
      const fileUploadArea = screen.getByTestId(defaultProps.dataTestId as string);
      const fileInput = fileUploadArea.querySelector('input[type="file"]') as HTMLInputElement;
      fireEvent.change(fileInput, { target: { files: [file] } });
      await waitFor(() => {
        expect(screen.getByText(/upload a file size less than 20kb/i)).toBeInTheDocument();
      });
    });
    it('shows an error if image dimensions are too large', async () => {
      const file = mockFile('wide-image.jpg', 1024, 'image/jpeg');
      vi.spyOn(window, 'Image').mockImplementation(function () {
        let srcValue = '';
        const mockImage = {
          width: 100,
          height: 30,
          onload: null as ((this: HTMLImageElement, ev: Event) => void) | null,
          onerror: null as ((this: HTMLImageElement, err: Event) => void) | null,
        } as unknown as HTMLImageElement;
        Object.defineProperty(mockImage, 'src', {
          set: function (value: string) {
            srcValue = value;
            // Trigger onload after a microtask to simulate async behavior
            Promise.resolve().then(() => {
              if (mockImage.onload) {
                mockImage.onload.call(mockImage, new Event('load'));
              }
            });
          },
          get: function () {
            return srcValue;
          },
          configurable: true,
        });
        return mockImage;
      });
      render(<OutlineInput {...fileUploadProps} imageMaxWidth={40} imageMaxHeight={40} />);
      const fileUploadArea = screen.getByTestId(defaultProps.dataTestId as string);
      const fileInput = fileUploadArea.querySelector('input[type="file"]') as HTMLInputElement;
      fireEvent.change(fileInput, { target: { files: [file] } });
      await waitFor(() => {
        expect(screen.getByText(/image must be 40x40px or smaller/i)).toBeInTheDocument();
      });
    });
    it('calls onChange with file data on successful upload', async () => {
      const handleChange = vi.fn();
      const file = mockFile('test.png', 1024, 'image/png');
      render(<OutlineInput {...fileUploadProps} onChange={handleChange} />);
      const fileUploadArea = screen.getByTestId(defaultProps.dataTestId as string);
      const fileInput = fileUploadArea.querySelector('input[type="file"]') as HTMLInputElement;
      fireEvent.change(fileInput, { target: { files: [file] } });
      await waitFor(() => {
        expect(handleChange).toHaveBeenCalledTimes(1);
        expect(handleChange).toHaveBeenCalledWith(
          expect.objectContaining({
            target: expect.objectContaining({
              value: 'test.png',
            }),
          })
        );
      });
    });
    it('handles image loading error', async () => {
      const file = mockFile('corrupt-image.jpg', 1024, 'image/jpeg');
      render(<OutlineInput {...fileUploadProps} />);
      const mockImage = {
        src: '',
        onload: () => { },
        onerror: () => { },
      };
      vi.spyOn(window, 'Image').mockImplementation(function () {
        setTimeout(() => mockImage.onerror(), 100);
        return mockImage as unknown as HTMLImageElement;
      });
      const fileUploadArea = screen.getByTestId(defaultProps.dataTestId as string);
      const fileInput = fileUploadArea.querySelector('input[type="file"]') as HTMLInputElement;
      fireEvent.change(fileInput, { target: { files: [file] } });
      await waitFor(() => {
        expect(screen.getByText('Could not read image dimensions.')).toBeInTheDocument();
      });
    });

    it('handles file input with no file selected', () => {
      const handleChange = vi.fn();
      render(<OutlineInput {...fileUploadProps} onChange={handleChange} />);
      const fileUploadArea = screen.getByTestId(defaultProps.dataTestId as string);
      const fileInput = fileUploadArea.querySelector('input[type="file"]') as HTMLInputElement;
      fireEvent.change(fileInput, { target: { files: null } });
      expect(handleChange).toHaveBeenCalledWith(expect.objectContaining({
        target: expect.objectContaining({ value: '', files: null })
      }));
    });
  });

  describe('Date Parsing Edge Cases', () => {
    const dateProps: OutlineInputProps = {
      ...defaultProps,
      type: 'date',
    };

    it('handles date parsing with mismatched date values', () => {
      render(<OutlineInput {...dateProps} value="02/30/2024" />);
      const calendarIconContainer = screen.getByTestId(defaultProps.dataTestId as string).querySelector('.absolute.left-0');
      if (!calendarIconContainer) return;
      fireEvent.click(calendarIconContainer);
      const calendar = screen.getByTestId(`${defaultProps.dataTestId}-calendar-popup`);
      expect(calendar).toBeInTheDocument();
    });
  });

  describe('Masked Input Functionality', () => {
    it('renders SSN input with correct placeholder', () => {
      render(<OutlineInput dataTestId="ssn-input" mask="ssn" placeholder="000-00-0000" />);

      const input = screen.getByTestId('ssn-input').querySelector('input') as HTMLInputElement;
      expect(input).toHaveAttribute('placeholder', '000-00-0000');
    });

    it('renders US phone input with correct placeholder', () => {
      render(<OutlineInput dataTestId="phone-input" mask="us-phone" placeholder="(000) 000-0000" />);

      const input = screen.getByTestId('phone-input').querySelector('input') as HTMLInputElement;
      expect(input).toHaveAttribute('placeholder', '(000) 000-0000');
    });

    it('renders NPN input with correct placeholder', () => {
      render(<OutlineInput dataTestId="npn-input" mask="npn" placeholder="0000000000" />);

      const input = screen.getByTestId('npn-input').querySelector('input') as HTMLInputElement;
      expect(input).toHaveAttribute('placeholder', '0000000000');
    });

    it('formats SSN input correctly as user types', () => {
      render(<OutlineInput dataTestId="ssn-input" mask="ssn" />);

      const input = screen.getByTestId('ssn-input').querySelector('input') as HTMLInputElement;

      // Test partial SSN formatting
      fireEvent.change(input, { target: { value: '123' } });
      expect(input).toHaveValue('123');

      fireEvent.change(input, { target: { value: '1234' } });
      expect(input).toHaveValue('123-4');

      fireEvent.change(input, { target: { value: '12345' } });
      expect(input).toHaveValue('123-45');

      fireEvent.change(input, { target: { value: '123456' } });
      expect(input).toHaveValue('123-45-6');

      fireEvent.change(input, { target: { value: '123456789' } });
      expect(input).toHaveValue('123-45-6789');
    });

    it('formats US phone input correctly as user types', () => {
      render(<OutlineInput dataTestId="phone-input" mask="us-phone" />);

      const input = screen.getByTestId('phone-input').querySelector('input') as HTMLInputElement;

      // Test partial phone formatting
      fireEvent.change(input, { target: { value: '123' } });
      expect(input).toHaveValue('123');

      fireEvent.change(input, { target: { value: '1234' } });
      expect(input).toHaveValue('(123) 4');

      fireEvent.change(input, { target: { value: '12345' } });
      expect(input).toHaveValue('(123) 45');

      fireEvent.change(input, { target: { value: '123456' } });
      expect(input).toHaveValue('(123) 456');

      fireEvent.change(input, { target: { value: '1234567' } });
      expect(input).toHaveValue('(123) 456-7');

      fireEvent.change(input, { target: { value: '1234567890' } });
      expect(input).toHaveValue('(123) 456-7890');
    });

    it('formats NPN input correctly as user types', () => {
      render(<OutlineInput dataTestId="npn-input" mask="npn" />);

      const input = screen.getByTestId('npn-input').querySelector('input') as HTMLInputElement;

      // Test NPN formatting (digits only, no special formatting)
      fireEvent.change(input, { target: { value: '123' } });
      expect(input).toHaveValue('123');

      fireEvent.change(input, { target: { value: '1234567890' } });
      expect(input).toHaveValue('1234567890');

      // Test with more than 10 digits (should limit to 10)
      fireEvent.change(input, { target: { value: '123456789012345' } });
      expect(input).toHaveValue('1234567890');
    });

    it('handles SSN input with non-numeric characters', () => {
      render(<OutlineInput dataTestId="ssn-input" mask="ssn" />);

      const input = screen.getByTestId('ssn-input').querySelector('input') as HTMLInputElement;

      // Test with mixed characters
      fireEvent.change(input, { target: { value: 'abc123def456' } });
      expect(input).toHaveValue('123-45-6');

      // Test with special characters
      fireEvent.change(input, { target: { value: '123-45-6789' } });
      expect(input).toHaveValue('123-45-6789');
    });

    it('handles US phone input with non-numeric characters', () => {
      render(<OutlineInput dataTestId="phone-input" mask="us-phone" />);

      const input = screen.getByTestId('phone-input').querySelector('input') as HTMLInputElement;

      // Test with mixed characters
      fireEvent.change(input, { target: { value: 'abc123def4567890' } });
      expect(input).toHaveValue('(123) 456-7890');

      // Test with special characters
      fireEvent.change(input, { target: { value: '(123) 456-7890' } });
      expect(input).toHaveValue('(123) 456-7890');
    });

    it('handles NPN input with non-numeric characters', () => {
      render(<OutlineInput dataTestId="npn-input" mask="npn" />);

      const input = screen.getByTestId('npn-input').querySelector('input') as HTMLInputElement;

      // Test with mixed characters
      fireEvent.change(input, { target: { value: 'abc123def4567890' } });
      expect(input).toHaveValue('1234567890');

      // Test with special characters
      fireEvent.change(input, { target: { value: '123-456-7890' } });
      expect(input).toHaveValue('1234567890');
    });

    it('calls onChange with both value and maskedValue for SSN', () => {
      const mockOnChange = vi.fn();
      render(<OutlineInput dataTestId="ssn-input" mask="ssn" onChange={mockOnChange} />);

      const input = screen.getByTestId('ssn-input').querySelector('input') as HTMLInputElement;

      fireEvent.change(input, { target: { value: '123456789' } });

      expect(mockOnChange).toHaveBeenCalledWith(
        expect.objectContaining({
          value: '123456789',
          maskedValue: '123-45-6789'
        })
      );
    });

    it('calls onChange with both value and maskedValue for US phone', () => {
      const mockOnChange = vi.fn();
      render(<OutlineInput dataTestId="phone-input" mask="us-phone" onChange={mockOnChange} />);

      const input = screen.getByTestId('phone-input').querySelector('input') as HTMLInputElement;

      fireEvent.change(input, { target: { value: '1234567890' } });

      expect(mockOnChange).toHaveBeenCalledWith(
        expect.objectContaining({
          value: '1234567890',
          maskedValue: '(123) 456-7890'
        })
      );
    });

    it('calls onChange with both value and maskedValue for NPN', () => {
      const mockOnChange = vi.fn();
      render(<OutlineInput dataTestId="npn-input" mask="npn" onChange={mockOnChange} />);

      const input = screen.getByTestId('npn-input').querySelector('input') as HTMLInputElement;

      fireEvent.change(input, { target: { value: '1234567890' } });

      expect(mockOnChange).toHaveBeenCalledWith(
        expect.objectContaining({
          value: '1234567890',
          maskedValue: '1234567890'
        })
      );
    });

    it('handles backspace correctly for SSN input', () => {
      render(<OutlineInput dataTestId="ssn-input" mask="ssn" />);

      const input = screen.getByTestId('ssn-input').querySelector('input') as HTMLInputElement;

      // Set initial value
      fireEvent.change(input, { target: { value: '123456789' } });
      expect(input).toHaveValue('123-45-6789');

      // Simulate backspace
      fireEvent.change(input, { target: { value: '123-45-678' } });
      expect(input).toHaveValue('123-45-678');

      fireEvent.change(input, { target: { value: '123-45-67' } });
      expect(input).toHaveValue('123-45-67');
    });

    it('handles backspace correctly for US phone input', () => {
      render(<OutlineInput dataTestId="phone-input" mask="us-phone" />);

      const input = screen.getByTestId('phone-input').querySelector('input') as HTMLInputElement;

      // Set initial value
      fireEvent.change(input, { target: { value: '1234567890' } });
      expect(input).toHaveValue('(123) 456-7890');

      // Simulate backspace
      fireEvent.change(input, { target: { value: '(123) 456-789' } });
      expect(input).toHaveValue('(123) 456-789');

      fireEvent.change(input, { target: { value: '(123) 456-78' } });
      expect(input).toHaveValue('(123) 456-78');
    });

    it('handles backspace correctly for NPN input', () => {
      render(<OutlineInput dataTestId="npn-input" mask="npn" />);

      const input = screen.getByTestId('npn-input').querySelector('input') as HTMLInputElement;

      // Set initial value
      fireEvent.change(input, { target: { value: '1234567890' } });
      expect(input).toHaveValue('1234567890');

      // Simulate backspace
      fireEvent.change(input, { target: { value: '123456789' } });
      expect(input).toHaveValue('123456789');

      fireEvent.change(input, { target: { value: '12345678' } });
      expect(input).toHaveValue('12345678');
    });

    it('handles paste operation for SSN input', () => {
      render(<OutlineInput dataTestId="ssn-input" mask="ssn" />);

      const input = screen.getByTestId('ssn-input').querySelector('input') as HTMLInputElement;

      // Simulate paste with full SSN
      fireEvent.change(input, { target: { value: '123456789' } });
      expect(input).toHaveValue('123-45-6789');

      // Simulate paste with formatted SSN
      fireEvent.change(input, { target: { value: '987-65-4321' } });
      expect(input).toHaveValue('987-65-4321');
    });

    it('handles paste operation for US phone input', () => {
      render(<OutlineInput dataTestId="phone-input" mask="us-phone" />);

      const input = screen.getByTestId('phone-input').querySelector('input') as HTMLInputElement;

      // Simulate paste with full phone
      fireEvent.change(input, { target: { value: '1234567890' } });
      expect(input).toHaveValue('(123) 456-7890');

      // Simulate paste with formatted phone
      fireEvent.change(input, { target: { value: '(987) 654-3210' } });
      expect(input).toHaveValue('(987) 654-3210');
    });

    it('handles paste operation for NPN input', () => {
      render(<OutlineInput dataTestId="npn-input" mask="npn" />);

      const input = screen.getByTestId('npn-input').querySelector('input') as HTMLInputElement;

      // Simulate paste with full NPN
      fireEvent.change(input, { target: { value: '1234567890' } });
      expect(input).toHaveValue('1234567890');

      // Simulate paste with formatted NPN (should strip formatting)
      fireEvent.change(input, { target: { value: '987-654-3210' } });
      expect(input).toHaveValue('9876543210');
    });

    it('works with controlled value prop for SSN', () => {
      const { rerender } = render(<OutlineInput dataTestId="ssn-input" mask="ssn" value="123456789" />);

      let input = screen.getByTestId('ssn-input').querySelector('input') as HTMLInputElement;
      expect(input).toHaveValue('123-45-6789');

      // Update controlled value
      rerender(<OutlineInput dataTestId="ssn-input" mask="ssn" value="987654321" />);
      input = screen.getByTestId('ssn-input').querySelector('input') as HTMLInputElement;
      expect(input).toHaveValue('987-65-4321');
    });

    it('works with controlled value prop for US phone', () => {
      const { rerender } = render(<OutlineInput dataTestId="phone-input" mask="us-phone" value="1234567890" />);

      let input = screen.getByTestId('phone-input').querySelector('input') as HTMLInputElement;
      expect(input).toHaveValue('(123) 456-7890');

      // Update controlled value
      rerender(<OutlineInput dataTestId="phone-input" mask="us-phone" value="9876543210" />);
      input = screen.getByTestId('phone-input').querySelector('input') as HTMLInputElement;
      expect(input).toHaveValue('(987) 654-3210');
    });

    it('works with controlled value prop for NPN', () => {
      const { rerender } = render(<OutlineInput dataTestId="npn-input" mask="npn" value="1234567890" />);

      let input = screen.getByTestId('npn-input').querySelector('input') as HTMLInputElement;
      expect(input).toHaveValue('1234567890');

      // Update controlled value
      rerender(<OutlineInput dataTestId="npn-input" mask="npn" value="9876543210" />);
      input = screen.getByTestId('npn-input').querySelector('input') as HTMLInputElement;
      expect(input).toHaveValue('9876543210');
    });

    it('handles empty value correctly for masked inputs', () => {
      render(<OutlineInput dataTestId="ssn-input" mask="ssn" />);

      const input = screen.getByTestId('ssn-input').querySelector('input') as HTMLInputElement;

      // Test empty value
      fireEvent.change(input, { target: { value: '' } });
      expect(input).toHaveValue('');

      // Test with spaces
      fireEvent.change(input, { target: { value: '   ' } });
      expect(input).toHaveValue('');
    });

    it('works with error state for masked inputs', () => {
      render(<OutlineInput dataTestId="ssn-input" mask="ssn" error={true} />);

      const input = screen.getByTestId('ssn-input').querySelector('input') as HTMLInputElement;
      expect(input).toHaveClass('border-[var(--error)]');
    });

    it('works with disabled state for masked inputs', () => {
      render(<OutlineInput dataTestId="ssn-input" mask="ssn" disabled={true} />);

      const input = screen.getByTestId('ssn-input').querySelector('input') as HTMLInputElement;
      expect(input).toBeDisabled();
    });

    it('works with required prop for masked inputs', () => {
      render(<OutlineInput dataTestId="ssn-input" mask="ssn" required={true} label="SSN" />);

      const input = screen.getByTestId('ssn-input').querySelector('input') as HTMLInputElement;
      expect(input).toHaveAttribute('required');

      const star = screen.getByText('*');
      expect(star).toBeInTheDocument();
    });

    it('works with icons for masked inputs', () => {
      render(
        <OutlineInput
          dataTestId="ssn-input"
          mask="ssn"
          leftIcon={<User />}
          rightIcon={<Search />}
        />
      );

      const input = screen.getByTestId('ssn-input').querySelector('input') as HTMLInputElement;
      expect(input).toHaveClass('pl-10', 'pr-10');
    });
  });

  describe('Custom Input Dimensions', () => {
    it('applies custom inputWidth when provided', () => {
      render(<OutlineInput dataTestId="test-input" inputWidth="80%" />);
      const input = screen.getByTestId('test-input').querySelector('input') as HTMLInputElement;
      expect(input).toHaveStyle({ width: '80%' });
    });

    it('handles inputWidth with rem units', () => {
      render(<OutlineInput dataTestId="test-input" inputWidth="20rem" />);
      const input = screen.getByTestId('test-input').querySelector('input') as HTMLInputElement;
      expect(input).toHaveStyle({ width: '20rem' });
    });
  });

});
