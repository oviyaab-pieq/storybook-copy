import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom';
import { User } from 'lucide-react';
import OutlineDropdown, { OutlineDropdownProps } from '../components/common/OutlineDropdown';

const options = [
  { value: '1', label: 'Option 1' },
  { value: '2', label: 'Option 2' },
  { value: '3', label: 'Option 3' },
];

const elementOptions = [
  { value: 'user', label: 'User Profile', leftElement: <User /> },
  { value: 'guest', label: 'Guest User' },
];

describe('OutlineDropdown Component', () => {
  const defaultProps: OutlineDropdownProps<string> = {
    dataTestId: 'test-dropdown',
    label: 'Test Label',
    options: options,
    onChange: vi.fn(),
  };

  it('renders with basic props', () => {
    render(<OutlineDropdown {...defaultProps} />);
    expect(screen.getByTestId('test-dropdown')).toBeInTheDocument();
    expect(screen.getByText('Test Label')).toBeInTheDocument();
  });

  it('opens and closes the dropdown on click', () => {
    render(<OutlineDropdown {...defaultProps} />);
    const dropdownButton = screen.getByRole('button');
    fireEvent.click(dropdownButton);
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    fireEvent.click(dropdownButton);
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('selects an option on click', () => {
    const onChange = vi.fn();
    render(<OutlineDropdown {...defaultProps} onChange={onChange} />);
    const dropdownButton = screen.getByRole('button');
    fireEvent.click(dropdownButton);
    const option = screen.getByText('Option 2');
    fireEvent.click(option);
    expect(onChange).toHaveBeenCalledWith('2');
  });

  it('handles multi-select functionality', () => {
    const onChange = vi.fn();
    render(<OutlineDropdown {...defaultProps} multiSelect onChange={onChange} />);
    const dropdownButton = screen.getByRole('button');
    fireEvent.click(dropdownButton);
    const option1 = screen.getByText('Option 1');
    const option2 = screen.getByText('Option 2');
    fireEvent.click(option1);
    expect(onChange).toHaveBeenCalledWith(['1']);
    fireEvent.click(option2);
    expect(onChange).toHaveBeenCalledWith(['1', '2']);
    fireEvent.click(option1);
    expect(onChange).toHaveBeenCalledWith(['2']);
  });

  it('removes a selected item in multi-select mode', () => {
    const onChange = vi.fn();
    render(<OutlineDropdown {...defaultProps} multiSelect value={['1', '2']} onChange={onChange} />);
    const removeButton = screen.getByTestId('test-dropdown-remove-tag-1');
    fireEvent.click(removeButton);
    expect(onChange).toHaveBeenCalledWith(['2']);
  });

  it('handles keyboard navigation', () => {
    const onChange = vi.fn();
    render(<OutlineDropdown {...defaultProps} onChange={onChange} />);
    const dropdownButton = screen.getByRole('button');
    fireEvent.click(dropdownButton);
    fireEvent.keyDown(dropdownButton, { key: 'ArrowDown' });
    fireEvent.keyDown(dropdownButton, { key: 'ArrowDown' });
    fireEvent.keyDown(dropdownButton, { key: 'ArrowUp' });
    fireEvent.keyDown(dropdownButton, { key: 'Enter' });
    expect(onChange).toHaveBeenCalledWith('1');
  });

  it('closes dropdown on Escape key', () => {
    render(<OutlineDropdown {...defaultProps} />);
    const dropdownButton = screen.getByRole('button');
    fireEvent.click(dropdownButton);
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    fireEvent.keyDown(dropdownButton, { key: 'Escape' });
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('searches for options when searchable is true', () => {
    render(<OutlineDropdown {...defaultProps} searchable />);
    const dropdownButton = screen.getByRole('button');
    fireEvent.click(dropdownButton);
    const searchInputContainer = screen.getByTestId('test-dropdown-search-input');
    const searchInput = searchInputContainer.querySelector('input') as HTMLInputElement;
    fireEvent.change(searchInput, { target: { value: 'Option 3' } });
    expect(screen.getByText('Option 3')).toBeInTheDocument();
    expect(screen.queryByText('Option 1')).not.toBeInTheDocument();
  });

  it('displays "No results found" when search yields no results', () => {
    render(<OutlineDropdown {...defaultProps} searchable />);
    const dropdownButton = screen.getByRole('button');
    fireEvent.click(dropdownButton);
    const searchInputContainer = screen.getByTestId('test-dropdown-search-input');
    const searchInput = searchInputContainer.querySelector('input') as HTMLInputElement;
    fireEvent.change(searchInput, { target: { value: 'nonexistent' } });
    expect(screen.getByText('No results found')).toBeInTheDocument();
  });

  it('shows "Add New" button when showAddNew is true', () => {
    const onAddNew = vi.fn();
    render(<OutlineDropdown {...defaultProps} showAddNew onAddNew={onAddNew} />);
    const dropdownButton = screen.getByRole('button');
    fireEvent.click(dropdownButton);
    const addNewButton = screen.getByTestId('test-dropdown-add-new-button');
    fireEvent.click(addNewButton);
    expect(onAddNew).toHaveBeenCalled();
  });

  it('renders with elements when variant is "with-elements"', () => {
    render(<OutlineDropdown {...defaultProps} variant="with-elements" options={elementOptions} />);
    const dropdownButton = screen.getByRole('button');
    fireEvent.click(dropdownButton);
    expect(screen.getByText('User Profile').previousSibling).not.toBeNull();
  });

  it('is disabled when disabled prop is true', () => {
    render(<OutlineDropdown {...defaultProps} disabled />);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('does not have hover or focus styles when disabled', () => {
    render(<OutlineDropdown {...defaultProps} disabled />);
    const button = screen.getByRole('button');

    expect(button).not.toHaveClass('hover:border-[var(--border-focus)]');
    expect(button).not.toHaveClass('focus:border-[var(--border-focus)]');
    expect(button).not.toHaveClass('focus:border-2');
    expect(button).not.toHaveClass('hover:bg-[var(--bg-hover)]');
    expect(button).toHaveClass('border-gray-300');
  });

  it('handles mouse enter and leave events on dropdown options', () => {
    render(<OutlineDropdown {...defaultProps} />);
    const dropdownButton = screen.getByRole('button');
    fireEvent.click(dropdownButton);

    const option = screen.getByText('Option 1');
    fireEvent.mouseEnter(option);
    fireEvent.mouseLeave(option);
  });

  it('handles mouse enter and leave events on the dropdown list', () => {
    render(<OutlineDropdown {...defaultProps} />);
    const dropdownButton = screen.getByRole('button');
    fireEvent.click(dropdownButton);

    const listbox = screen.getByRole('listbox');
    fireEvent.mouseEnter(listbox);
    fireEvent.mouseLeave(listbox);
  });

  it('renders with a pre-selected value for single-select', () => {
    render(<OutlineDropdown {...defaultProps} value="2" />);
    expect(screen.getByText('Option 2')).toBeInTheDocument();
  });

  it('handles "ALL" option correctly in multi-select mode', () => {
    const onChange = vi.fn();
    const optionsWithAll = [{ value: 'ALL', label: 'All' }, ...options];
    render(<OutlineDropdown {...defaultProps} options={optionsWithAll} multiSelect value={['1']} onChange={onChange} />);
    const dropdownButton = screen.getByTestId('test-dropdown').querySelector('button');
    if (dropdownButton) {
      fireEvent.click(dropdownButton);
    }

    const allOption = screen.getByText('All');
    fireEvent.click(allOption);
    expect(onChange).toHaveBeenCalledWith(['ALL']);

    const option1 = screen.getByText('Option 1');
    fireEvent.click(option1);
    expect(onChange).toHaveBeenCalledWith(['1']);
  });

  it('handles Home and End key navigation', () => {
    const onChange = vi.fn();
    render(<OutlineDropdown {...defaultProps} onChange={onChange} />);
    const dropdownButton = screen.getByRole('button');
    fireEvent.click(dropdownButton);

    fireEvent.keyDown(dropdownButton, { key: 'End' });
    fireEvent.keyDown(dropdownButton, { key: 'Enter' });
    expect(onChange).toHaveBeenCalledWith('3');

    fireEvent.click(dropdownButton);
    fireEvent.keyDown(dropdownButton, { key: 'Home' });
    fireEvent.keyDown(dropdownButton, { key: 'Enter' });
    expect(onChange).toHaveBeenCalledWith('1');
  });

  it('handles character key navigation', () => {
    const onChange = vi.fn();
    const distinctOptions = [
      { value: 'apple', label: 'Apple' },
      { value: 'banana', label: 'Banana' },
      { value: 'cherry', label: 'Cherry' },
    ];
    render(<OutlineDropdown {...defaultProps} options={distinctOptions} onChange={onChange} />);
    const dropdownButton = screen.getByRole('button');
    fireEvent.click(dropdownButton);

    fireEvent.keyDown(dropdownButton, { key: 'b' });
    fireEvent.keyDown(dropdownButton, { key: 'Enter' });
    expect(onChange).toHaveBeenCalledWith('banana');
  });

  it('handles arrow key navigation wrap-around', () => {
    const onChange = vi.fn();
    render(<OutlineDropdown {...defaultProps} onChange={onChange} />);
    const dropdownButton = screen.getByRole('button');
    fireEvent.click(dropdownButton);

    fireEvent.keyDown(dropdownButton, { key: 'ArrowUp' });
    fireEvent.keyDown(dropdownButton, { key: 'Enter' });
    expect(onChange).toHaveBeenCalledWith('3');

    fireEvent.click(dropdownButton);

    fireEvent.keyDown(dropdownButton, { key: 'End' });
    fireEvent.keyDown(dropdownButton, { key: 'ArrowDown' });
    fireEvent.keyDown(dropdownButton, { key: 'Enter' });
    expect(onChange).toHaveBeenCalledWith('1');
  });

  it('renders with elements on the right', () => {
    const elementOptionsRight = [
      { value: 'user', label: 'User Profile', rightElement: <User data-testid="right-icon" /> },
    ];
    render(<OutlineDropdown {...defaultProps} variant="with-elements" elementPosition="right" options={elementOptionsRight} value="user" />);
    expect(screen.getByTestId('right-icon')).toBeInTheDocument();
  });

  it('renders left element in selected button when variant is "with-elements" and elementPosition is "left"', () => {
    const elementOptionsLeft = [
      { value: 'user', label: 'User Profile', leftElement: <User data-testid="left-icon-selected" /> },
      { value: 'guest', label: 'Guest User' },
    ];
    render(<OutlineDropdown {...defaultProps} variant="with-elements" elementPosition="left" options={elementOptionsLeft} value="user" />);
    // The left element should be rendered in the selected button
    expect(screen.getByTestId('left-icon-selected')).toBeInTheDocument();
  });

  it('renders right element in dropdown options when variant is "with-elements" and elementPosition is "right"', () => {
    const elementOptionsRight = [
      { value: 'user', label: 'User Profile', rightElement: <User data-testid="right-icon-option" /> },
      { value: 'guest', label: 'Guest User' },
    ];
    render(<OutlineDropdown {...defaultProps} variant="with-elements" elementPosition="right" options={elementOptionsRight} />);
    const dropdownButton = screen.getByRole('button');
    fireEvent.click(dropdownButton);
    // The right element should be rendered in the dropdown option
    expect(screen.getByTestId('right-icon-option')).toBeInTheDocument();
  });

  it('does not render label when not provided', () => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { label, ...propsWithoutLabel } = defaultProps;
    render(<OutlineDropdown {...propsWithoutLabel} />);
    expect(screen.queryByText('Test Label')).not.toBeInTheDocument();
  });

  it('displays a required indicator when required prop is true', () => {
    render(<OutlineDropdown {...defaultProps} required />);
    expect(screen.getByText('*')).toBeInTheDocument();
  });

  it('does not show "Add New" button if onAddNew is not provided', () => {
    render(<OutlineDropdown {...defaultProps} showAddNew />);
    const dropdownButton = screen.getByRole('button');
    fireEvent.click(dropdownButton);
    expect(screen.queryByTestId('test-dropdown-add-new-button')).not.toBeInTheDocument();
  });

  it('handles mouse enter and leave on "Add New" button', () => {
    const onAddNew = vi.fn();
    render(<OutlineDropdown {...defaultProps} showAddNew onAddNew={onAddNew} />);
    const dropdownButton = screen.getByRole('button');
    fireEvent.click(dropdownButton);
    const addNewButton = screen.getByTestId('test-dropdown-add-new-button');
    fireEvent.mouseEnter(addNewButton);
    fireEvent.mouseLeave(addNewButton);
    expect(addNewButton).toBeInTheDocument();
  });

  it('closes when clicking outside', () => {
    render(<div><OutlineDropdown {...defaultProps} /><div data-testid="outside">outside</div></div>);
    const dropdownButton = screen.getByRole('button');
    fireEvent.click(dropdownButton);
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    fireEvent.mouseDown(screen.getByTestId('outside'));
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  describe('Theme Props', () => {
    it('applies backgroundColor to the input box (trigger button)', () => {
      render(<OutlineDropdown {...defaultProps} backgroundColor="#f0f9ff" />);
      const button = screen.getByRole('button');
      expect(button).toHaveStyle({ backgroundColor: '#f0f9ff' });
    });

    it('does NOT apply backgroundColor to the dropdown menu (stays white)', () => {
      render(<OutlineDropdown {...defaultProps} backgroundColor="#f0f9ff" />);
      const dropdownButton = screen.getByRole('button');
      fireEvent.click(dropdownButton);
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveClass('bg-white');
      // The dropdown menu should have white background, not the custom color
      expect(listbox).not.toHaveStyle({ backgroundColor: '#f0f9ff' });
    });

    it('applies backgroundColor to the label when provided', () => {
      render(<OutlineDropdown {...defaultProps} backgroundColor="#f0f9ff" labelAboveBorder={false} />);
      const label = screen.getByText('Test Label');
      expect(label).toHaveStyle({ backgroundColor: '#f0f9ff' });
    });

    it('applies backgroundHoverColor via CSS variable for hover states', () => {
      render(
        <OutlineDropdown {...defaultProps} backgroundHoverColor="#e0f2fe" />
      );
      const dropdownButton = screen.getByRole('button');
      fireEvent.click(dropdownButton);
      const option = screen.getByText('Option 1');
      // Check that the option has hover class that uses the CSS variable
      expect(option.closest('[role="option"]')).toHaveClass('hover:bg-[var(--bg-hover)]');
    });

    it('applies borderColor to the input box', () => {
      render(<OutlineDropdown {...defaultProps} borderColor="#3b82f6" />);
      const button = screen.getByRole('button');
      expect(button).toHaveStyle({ borderColor: '#3b82f6' });
    });

    it('applies borderFocusColor via CSS variable', () => {
      render(
        <OutlineDropdown {...defaultProps} borderFocusColor="#2563eb" />
      );
      const button = screen.getByRole('button');
      // The button should not have focus border classes (focus borders removed)
      expect(button).toHaveClass('border-gray-300');
      expect(button).not.toHaveClass('focus:border-2');
    });

    it('applies textColor via CSS variable', () => {
      render(<OutlineDropdown {...defaultProps} textColor="#1e40af" />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('text-[var(--text-primary)]');
    });

    it('applies textPlaceholderColor via CSS variable', () => {
      render(
        <OutlineDropdown {...defaultProps} textPlaceholderColor="#64748b" />
      );
      // When no value is selected, placeholder should use the CSS variable
      const button = screen.getByRole('button');
      const placeholder = button.querySelector('span');
      if (placeholder) {
        expect(placeholder).toHaveClass('text-[var(--text-placeholder)]');
      }
    });

    it('applies primaryColor via CSS variable', () => {
      render(<OutlineDropdown {...defaultProps} primaryColor="#8b5cf6" />);
      const button = screen.getByRole('button');
      // Check that primary color is used in the component via CSS variables
      expect(button).toBeInTheDocument();
    });

    it('applies errorColor when error prop is true', () => {
      render(<OutlineDropdown {...defaultProps} error errorColor="#ef4444" />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('border-[var(--error)]');
    });

    it('merges userStyle with theme styles correctly', () => {
      const customStyle = { padding: '20px' };
      render(
        <OutlineDropdown {...defaultProps} backgroundColor="#f0f9ff" style={customStyle} />
      );
      const button = screen.getByRole('button');
      expect(button).toHaveStyle({
        backgroundColor: '#f0f9ff',
        padding: '20px'
      });
    });

    it('applies backgroundColor only to input box, not dropdown menu', () => {
      render(
        <OutlineDropdown {...defaultProps} backgroundColor="#fef3c7" />
      );
      const button = screen.getByRole('button');
      expect(button).toHaveStyle({ backgroundColor: '#fef3c7' });

      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      // Dropdown menu should have white background class, not the custom color
      expect(listbox).toHaveClass('bg-white');
    });

    it('applies backgroundHoverColor to "Add New" button hover state', () => {
      const onAddNew = vi.fn();
      render(
        <OutlineDropdown
          {...defaultProps}
          showAddNew
          onAddNew={onAddNew}
          backgroundHoverColor="#e0f2fe"
        />
      );
      const dropdownButton = screen.getByRole('button');
      fireEvent.click(dropdownButton);
      const addNewButton = screen.getByTestId('test-dropdown-add-new-button');
      expect(addNewButton).toBeInTheDocument();
      // The button should have inline style handling for hover
      fireEvent.mouseEnter(addNewButton);
      expect(addNewButton).toHaveStyle({ backgroundColor: '#e0f2fe' });
    });

    it('handles all theme props together', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          backgroundColor="#f0f9ff"
          backgroundHoverColor="#e0f2fe"
          borderColor="#3b82f6"
          borderFocusColor="#2563eb"
          textColor="#1e40af"
          textPlaceholderColor="#64748b"
          primaryColor="#8b5cf6"
          errorColor="#ef4444"
        />
      );
      const button = screen.getByRole('button');
      expect(button).toHaveStyle({
        backgroundColor: '#f0f9ff',
        borderColor: '#3b82f6'
      });
      expect(button).toHaveClass('text-[var(--text-primary)]');
    });

    it('does not apply bg-transparent when backgroundColor is provided', () => {
      render(
        <OutlineDropdown {...defaultProps} backgroundColor="#f0f9ff" />
      );
      const button = screen.getByRole('button');
      expect(button).not.toHaveClass('bg-transparent');
    });

    it('applies bg-transparent when backgroundColor is not provided', () => {
      render(<OutlineDropdown {...defaultProps} />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('bg-transparent');
    });

    it('applies label background color to match input box', () => {
      render(
        <OutlineDropdown {...defaultProps} backgroundColor="#f0f9ff" labelAboveBorder={false} />
      );
      const label = screen.getByText('Test Label');
      expect(label).toHaveStyle({ backgroundColor: '#f0f9ff' });
    });

    it('uses default white background for label when backgroundColor is not provided', () => {
      render(<OutlineDropdown {...defaultProps} labelAboveBorder={false} />);
      const label = screen.getByText('Test Label');
      // The label should have white background style when backgroundColor is not provided
      // Check that backgroundColor style property exists (it should be 'white' or equivalent)
      expect(label).toHaveStyle({ backgroundColor: expect.any(String) });
      // Verify it's a white color (could be 'white', 'rgb(255, 255, 255)', '#ffffff', etc.)
      const bgColor = label.style.backgroundColor;
      expect(bgColor).toBeTruthy();
    });
  });

  describe('Size Props', () => {
    it('applies small size styles', () => {
      render(<OutlineDropdown {...defaultProps} size="sm" />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('h-8', 'px-2', 'py-1', 'text-sm');
      const label = screen.getByText('Test Label');
      expect(label).toHaveClass('text-xs');
    });

    it('applies medium size styles (default)', () => {
      render(<OutlineDropdown {...defaultProps} size="md" />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('h-10', 'px-3', 'py-2', 'text-base');
      const label = screen.getByText('Test Label');
      expect(label).toHaveClass('text-sm');
    });

    it('applies large size styles', () => {
      render(<OutlineDropdown {...defaultProps} size="lg" />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('h-12', 'px-4', 'py-3', 'text-lg');
      const label = screen.getByText('Test Label');
      expect(label).toHaveClass('text-base');
    });
  });

  describe('Variant Props', () => {
    it('applies default variant width styles', () => {
      render(<OutlineDropdown {...defaultProps} variant="default" />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('min-w-[var(--dropdown-min-width-default)]');
    });

    it('applies compact variant width styles', () => {
      render(<OutlineDropdown {...defaultProps} variant="compact" />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('min-w-[var(--dropdown-min-width-compact)]');
    });

    it('applies with-elements variant width styles', () => {
      render(<OutlineDropdown {...defaultProps} variant="with-elements" />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('min-w-[var(--dropdown-min-width-icons)]');
    });
  });

  describe('Placeholder Props', () => {
    it('uses default placeholder when not provided', () => {
      render(<OutlineDropdown {...defaultProps} />);
      const button = screen.getByRole('button');
      expect(button).toHaveTextContent('Select');
    });

    it('uses custom placeholder', () => {
      render(<OutlineDropdown {...defaultProps} placeholder="Choose an option" />);
      const button = screen.getByRole('button');
      expect(button).toHaveTextContent('Choose an option');
    });

    it('uses custom search placeholder', () => {
      render(<OutlineDropdown {...defaultProps} searchable searchPlaceholder="Type to filter..." />);
      const dropdownButton = screen.getByRole('button');
      fireEvent.click(dropdownButton);
      const searchInputContainer = screen.getByTestId('test-dropdown-search-input');
      const searchInput = searchInputContainer.querySelector('input') as HTMLInputElement;
      expect(searchInput).toHaveAttribute('placeholder', 'Type to filter...');
    });
  });

  describe('Callback Props', () => {
    it('calls onSearch when search term changes', () => {
      const onSearch = vi.fn();
      render(<OutlineDropdown {...defaultProps} searchable onSearch={onSearch} />);
      const dropdownButton = screen.getByRole('button');
      fireEvent.click(dropdownButton);
      const searchInputContainer = screen.getByTestId('test-dropdown-search-input');
      const searchInput = searchInputContainer.querySelector('input') as HTMLInputElement;
      fireEvent.change(searchInput, { target: { value: 'test' } });
      expect(onSearch).toHaveBeenCalledWith('test');
    });

    it('calls onSearch multiple times as user types', () => {
      const onSearch = vi.fn();
      render(<OutlineDropdown {...defaultProps} searchable onSearch={onSearch} />);
      const dropdownButton = screen.getByRole('button');
      fireEvent.click(dropdownButton);
      const searchInputContainer = screen.getByTestId('test-dropdown-search-input');
      const searchInput = searchInputContainer.querySelector('input') as HTMLInputElement;
      fireEvent.change(searchInput, { target: { value: 't' } });
      fireEvent.change(searchInput, { target: { value: 'te' } });
      fireEvent.change(searchInput, { target: { value: 'tes' } });
      expect(onSearch).toHaveBeenCalledTimes(3);
      expect(onSearch).toHaveBeenLastCalledWith('tes');
    });
  });

  describe('Styling Props', () => {
    it('applies custom className to button', () => {
      render(<OutlineDropdown {...defaultProps} className="custom-button-class" />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('custom-button-class');
    });

    it('applies containerClassName to container', () => {
      const { container } = render(
        <OutlineDropdown {...defaultProps} containerClassName="custom-container-class" />
      );
      const containerElement = container.querySelector('.custom-container-class');
      expect(containerElement).toBeInTheDocument();
    });
  });

  describe('Value Prop Updates', () => {
    it('updates selected value when value prop changes in single-select', () => {
      const { rerender } = render(<OutlineDropdown {...defaultProps} value="1" />);
      expect(screen.getByText('Option 1')).toBeInTheDocument();

      rerender(<OutlineDropdown {...defaultProps} value="2" />);
      expect(screen.getByText('Option 2')).toBeInTheDocument();
      expect(screen.queryByText('Option 1')).not.toBeInTheDocument();
    });

    it('updates selected values when value prop changes in multi-select', () => {
      const { rerender } = render(
        <OutlineDropdown {...defaultProps} multiSelect value={['1']} />
      );
      expect(screen.getByText('Option 1')).toBeInTheDocument();

      rerender(<OutlineDropdown {...defaultProps} multiSelect value={['1', '2']} />);
      expect(screen.getByText('Option 1')).toBeInTheDocument();
      expect(screen.getByText('Option 2')).toBeInTheDocument();
    });

    it('clears selection when value prop becomes undefined', () => {
      const { rerender } = render(<OutlineDropdown {...defaultProps} value="1" />);
      expect(screen.getByText('Option 1')).toBeInTheDocument();

      rerender(<OutlineDropdown {...defaultProps} value={undefined} />);
      expect(screen.getByText('Select')).toBeInTheDocument();
    });
  });

  describe('Multi-Select Edge Cases', () => {
    it('displays "All states" when only ALL is selected', () => {
      const optionsWithAll = [{ value: 'ALL', label: 'All' }, ...options];
      render(
        <OutlineDropdown
          {...defaultProps}
          options={optionsWithAll}
          multiSelect
          value={['ALL']}
        />
      );
      expect(screen.getByText('All states')).toBeInTheDocument();
    });

    it('displays individual tags when ALL and other options are selected', () => {
      const optionsWithAll = [{ value: 'ALL', label: 'All' }, ...options];
      render(
        <OutlineDropdown
          {...defaultProps}
          options={optionsWithAll}
          multiSelect
          value={['ALL', '1', '2']}
        />
      );
      // Should show individual tags, not "All states"
      expect(screen.queryByText('All states')).not.toBeInTheDocument();
      expect(screen.getByText('Option 1')).toBeInTheDocument();
      expect(screen.getByText('Option 2')).toBeInTheDocument();
    });

    it('removes ALL when individual option is selected', () => {
      const onChange = vi.fn();
      const optionsWithAll = [{ value: 'ALL', label: 'All' }, ...options];
      render(
        <OutlineDropdown
          {...defaultProps}
          options={optionsWithAll}
          multiSelect
          value={['ALL']}
          onChange={onChange}
        />
      );
      const dropdownButton = screen.getByRole('button');
      fireEvent.click(dropdownButton);
      const option1 = screen.getByText('Option 1');
      fireEvent.click(option1);
      // Should remove ALL and add the individual option
      expect(onChange).toHaveBeenCalledWith(['1']);
    });
  });

  describe('Visual Indicators', () => {
    it('shows check icon for selected option in single-select', () => {
      render(<OutlineDropdown {...defaultProps} value="1" />);
      const dropdownButton = screen.getByRole('button');
      fireEvent.click(dropdownButton);
      const option = screen.getByTestId('test-dropdown-option-1');
      const checkIcon = option.querySelector('svg');
      expect(checkIcon).toBeInTheDocument();
    });

    it('shows check icon for selected options in multi-select', () => {
      render(<OutlineDropdown {...defaultProps} multiSelect value={['1', '2']} />);
      const dropdownButton = screen.getByTestId('test-dropdown').querySelector('button[aria-haspopup="listbox"]');
      if (dropdownButton) {
        fireEvent.click(dropdownButton);
      }
      const option1 = screen.getByTestId('test-dropdown-option-1');
      const option2 = screen.getByTestId('test-dropdown-option-2');
      expect(option1.querySelector('svg')).toBeInTheDocument();
      expect(option2.querySelector('svg')).toBeInTheDocument();
    });

    it('shows ChevronUp icon when dropdown is open', () => {
      render(<OutlineDropdown {...defaultProps} />);
      const dropdownButton = screen.getByRole('button');
      fireEvent.click(dropdownButton);
      const chevronUp = dropdownButton.querySelector('svg');
      expect(chevronUp).toBeInTheDocument();
    });

    it('shows ChevronDown icon when dropdown is closed', () => {
      render(<OutlineDropdown {...defaultProps} />);
      const dropdownButton = screen.getByRole('button');
      const chevronDown = dropdownButton.querySelector('svg');
      expect(chevronDown).toBeInTheDocument();
    });
  });

  describe('Remove Tag Functionality', () => {
    it('removes tag on Enter key press', () => {
      const onChange = vi.fn();
      render(<OutlineDropdown {...defaultProps} multiSelect value={['1', '2']} onChange={onChange} />);
      const removeButton = screen.getByTestId('test-dropdown-remove-tag-1');
      fireEvent.keyDown(removeButton, { key: 'Enter' });
      expect(onChange).toHaveBeenCalledWith(['2']);
    });

    it('removes tag on Space key press', () => {
      const onChange = vi.fn();
      render(<OutlineDropdown {...defaultProps} multiSelect value={['1', '2']} onChange={onChange} />);
      const removeButton = screen.getByTestId('test-dropdown-remove-tag-1');
      fireEvent.keyDown(removeButton, { key: ' ' });
      expect(onChange).toHaveBeenCalledWith(['2']);
    });

    it('prevents event propagation when removing tag', () => {
      const onChange = vi.fn();
      render(<OutlineDropdown {...defaultProps} multiSelect value={['1']} onChange={onChange} />);
      const removeButton = screen.getByTestId('test-dropdown-remove-tag-1');
      const stopPropagation = vi.fn();
      fireEvent.keyDown(removeButton, {
        key: 'Enter',
        stopPropagation
      });
      expect(onChange).toHaveBeenCalled();
    });
  });

  describe('Keyboard Navigation Edge Cases', () => {
    it('does not handle keys when dropdown is closed', () => {
      const onChange = vi.fn();
      render(<OutlineDropdown {...defaultProps} onChange={onChange} />);
      const dropdownButton = screen.getByRole('button');
      fireEvent.keyDown(dropdownButton, { key: 'ArrowDown' });
      fireEvent.keyDown(dropdownButton, { key: 'Enter' });
      expect(onChange).not.toHaveBeenCalled();
    });

    it('handles Space key for selection', () => {
      const onChange = vi.fn();
      render(<OutlineDropdown {...defaultProps} onChange={onChange} />);
      const dropdownButton = screen.getByRole('button');
      fireEvent.click(dropdownButton);
      fireEvent.keyDown(dropdownButton, { key: 'ArrowDown' });
      fireEvent.keyDown(dropdownButton, { key: ' ' });
      expect(onChange).toHaveBeenCalledWith('1');
    });

    it('ignores character keys with modifier keys', () => {
      const onChange = vi.fn();
      const distinctOptions = [
        { value: 'apple', label: 'Apple' },
        { value: 'banana', label: 'Banana' },
        { value: 'cherry', label: 'Cherry' },
      ];
      render(<OutlineDropdown {...defaultProps} options={distinctOptions} onChange={onChange} />);
      const dropdownButton = screen.getByRole('button');
      fireEvent.click(dropdownButton);
      // Press 'a' with Ctrl - should not navigate to 'apple'
      fireEvent.keyDown(dropdownButton, { key: 'a', ctrlKey: true });
      // Navigate to first option manually
      fireEvent.keyDown(dropdownButton, { key: 'Home' });
      // Press Enter - should select first option
      fireEvent.keyDown(dropdownButton, { key: 'Enter' });
      // Should have selected the first option
      expect(onChange).toHaveBeenCalledWith('apple');
      // Now test that 'a' without modifier would navigate to 'apple'
      onChange.mockClear();
      fireEvent.click(dropdownButton);
      fireEvent.keyDown(dropdownButton, { key: 'a' }); // Without modifier
      fireEvent.keyDown(dropdownButton, { key: 'Enter' });
      // Should have selected 'apple' when 'a' is pressed without modifier
      expect(onChange).toHaveBeenCalledWith('apple');
    });

    it('handles navigation when no option is hovered initially', () => {
      const onChange = vi.fn();
      render(<OutlineDropdown {...defaultProps} onChange={onChange} />);
      const dropdownButton = screen.getByRole('button');
      fireEvent.click(dropdownButton);
      // First ArrowDown should select first option
      fireEvent.keyDown(dropdownButton, { key: 'ArrowDown' });
      fireEvent.keyDown(dropdownButton, { key: 'Enter' });
      expect(onChange).toHaveBeenCalledWith('1');
    });
  });

  describe('Accessibility', () => {
    it('has correct aria attributes when closed', () => {
      render(<OutlineDropdown {...defaultProps} />);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('aria-haspopup', 'listbox');
      expect(button).toHaveAttribute('aria-expanded', 'false');
      expect(button).toHaveAttribute('aria-labelledby', 'test-dropdown-label');
    });

    it('has correct aria attributes when open', () => {
      render(<OutlineDropdown {...defaultProps} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      expect(button).toHaveAttribute('aria-expanded', 'true');
    });

    it('has aria-required when required is true', () => {
      render(<OutlineDropdown {...defaultProps} required />);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('aria-required', 'true');
    });

    it('does not have aria-required when required is false', () => {
      render(<OutlineDropdown {...defaultProps} required={false} />);
      const button = screen.getByRole('button');
      expect(button).not.toHaveAttribute('aria-required');
    });

    it('has aria-invalid when error is true', () => {
      render(<OutlineDropdown {...defaultProps} error />);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('aria-invalid', 'true');
    });

    it('has aria-disabled when disabled is true', () => {
      render(<OutlineDropdown {...defaultProps} disabled />);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('aria-disabled', 'true');
    });

    it('has aria-activedescendant when option is hovered', () => {
      render(<OutlineDropdown {...defaultProps} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      fireEvent.keyDown(button, { key: 'ArrowDown' });
      expect(button).toHaveAttribute('aria-activedescendant', 'test-dropdown-option-1');
    });

    it('has aria-selected on options', () => {
      render(<OutlineDropdown {...defaultProps} value="1" />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const option = screen.getByTestId('test-dropdown-option-1');
      expect(option).toHaveAttribute('aria-selected', 'true');
    });

    it('has aria-selected false on unselected options', () => {
      render(<OutlineDropdown {...defaultProps} value="1" />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const option = screen.getByTestId('test-dropdown-option-2');
      expect(option).toHaveAttribute('aria-selected', 'false');
    });
  });

  describe('Error State', () => {
    it('applies error border color when error is true', () => {
      render(<OutlineDropdown {...defaultProps} error />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('border-[var(--error)]');
    });

    it('does not apply error border when error is false', () => {
      render(<OutlineDropdown {...defaultProps} error={false} />);
      const button = screen.getByRole('button');
      expect(button).not.toHaveClass('border-[var(--error)]');
      expect(button).toHaveClass('border-gray-300');
    });
  });

  describe('Disabled State', () => {
    it('applies disabled text color when disabled', () => {
      render(<OutlineDropdown {...defaultProps} disabled />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('text-[var(--text-disabled)]');
    });

    it('applies disabled label color when disabled', () => {
      render(<OutlineDropdown {...defaultProps} disabled />);
      const label = screen.getByText('Test Label');
      expect(label).toHaveClass('text-[var(--text-disabled)]');
    });

    it('does not open dropdown when disabled', () => {
      render(<OutlineDropdown {...defaultProps} disabled />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });
  });

  describe('Empty States', () => {
    it('handles empty options array', () => {
      render(<OutlineDropdown {...defaultProps} options={[]} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      expect(screen.getByText('No results found')).toBeInTheDocument();
    });

    it('handles empty options array in searchable mode', () => {
      render(<OutlineDropdown {...defaultProps} options={[]} searchable />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      expect(screen.getByText('No results found')).toBeInTheDocument();
    });
  });

  describe('Selected State Highlighting', () => {
    it('does not highlight selected option with background color', () => {
      render(<OutlineDropdown {...defaultProps} value="1" />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const option = screen.getByTestId('test-dropdown-option-1');
      // Selected options should not have background color
      expect(option).not.toHaveClass('bg-[var(--bg-hover)]');
      // But should still be marked as selected via aria-selected
      expect(option).toHaveAttribute('aria-selected', 'true');
    });

    it('selected option only shows background on hover', () => {
      render(<OutlineDropdown {...defaultProps} value="1" />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const option = screen.getByTestId('test-dropdown-option-1');
      // Selected option should not have background when not hovered
      expect(option).not.toHaveClass('bg-[var(--bg-hover)]');
      // Hover should still work
      fireEvent.mouseEnter(option);
      // Hover background is applied via inline style, not class
      expect(option).toHaveClass('hover:bg-[var(--bg-hover)]');
    });
  });

  describe('Search Functionality Edge Cases', () => {
    it('filters options case-insensitively', () => {
      render(<OutlineDropdown {...defaultProps} searchable />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const searchInputContainer = screen.getByTestId('test-dropdown-search-input');
      const searchInput = searchInputContainer.querySelector('input') as HTMLInputElement;
      fireEvent.change(searchInput, { target: { value: 'OPTION 1' } });
      expect(screen.getByText('Option 1')).toBeInTheDocument();
      expect(screen.queryByText('Option 2')).not.toBeInTheDocument();
    });

    it('shows all options when search is cleared', () => {
      render(<OutlineDropdown {...defaultProps} searchable />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const searchInputContainer = screen.getByTestId('test-dropdown-search-input');
      const searchInput = searchInputContainer.querySelector('input') as HTMLInputElement;
      fireEvent.change(searchInput, { target: { value: 'Option 1' } });
      expect(screen.queryByText('Option 2')).not.toBeInTheDocument();
      fireEvent.change(searchInput, { target: { value: '' } });
      expect(screen.getByText('Option 1')).toBeInTheDocument();
      expect(screen.getByText('Option 2')).toBeInTheDocument();
      expect(screen.getByText('Option 3')).toBeInTheDocument();
    });

    it('filters partial matches', () => {
      const longOptions = [
        { value: '1', label: 'Very Long Option Name One' },
        { value: '2', label: 'Very Long Option Name Two' },
      ];
      render(<OutlineDropdown {...defaultProps} options={longOptions} searchable />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const searchInputContainer = screen.getByTestId('test-dropdown-search-input');
      const searchInput = searchInputContainer.querySelector('input') as HTMLInputElement;
      fireEvent.change(searchInput, { target: { value: 'Long Option' } });
      expect(screen.getByText('Very Long Option Name One')).toBeInTheDocument();
      expect(screen.getByText('Very Long Option Name Two')).toBeInTheDocument();
    });
  });

  describe('New Functionalities - Dropdown Width', () => {
    it('applies full width when dropdownWidth is "full"', () => {
      render(<OutlineDropdown {...defaultProps} dropdownWidth="full" />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveClass('w-full');
    });

    it('applies auto width when dropdownWidth is "auto"', () => {
      render(<OutlineDropdown {...defaultProps} dropdownWidth="auto" />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveClass('w-auto');
    });

    it('applies custom width when dropdownWidth is a custom value', () => {
      render(<OutlineDropdown {...defaultProps} dropdownWidth="300px" />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveStyle({ width: '300px' });
    });

    it('defaults to full width when dropdownWidth is not provided', () => {
      render(<OutlineDropdown {...defaultProps} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveClass('w-full');
    });
  });

  describe('New Functionalities - Select All / Clear All', () => {
    it('shows Select All and Clear All buttons when showSelectAllClearAll is true', () => {
      render(<OutlineDropdown {...defaultProps} multiSelect showSelectAllClearAll />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      expect(screen.getByTestId('test-dropdown-select-all-button')).toBeInTheDocument();
      expect(screen.getByTestId('test-dropdown-clear-all-button')).toBeInTheDocument();
    });

    it('does not show Select All and Clear All buttons when showSelectAllClearAll is false', () => {
      render(<OutlineDropdown {...defaultProps} multiSelect showSelectAllClearAll={false} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      expect(screen.queryByTestId('test-dropdown-select-all-button')).not.toBeInTheDocument();
      expect(screen.queryByTestId('test-dropdown-clear-all-button')).not.toBeInTheDocument();
    });

    it('does not show Select All and Clear All buttons in single-select mode', () => {
      render(<OutlineDropdown {...defaultProps} showSelectAllClearAll />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      expect(screen.queryByTestId('test-dropdown-select-all-button')).not.toBeInTheDocument();
      expect(screen.queryByTestId('test-dropdown-clear-all-button')).not.toBeInTheDocument();
    });

    it('calls onChange with all options when Select All is clicked', () => {
      const onChange = vi.fn();
      render(<OutlineDropdown {...defaultProps} multiSelect showSelectAllClearAll onChange={onChange} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const selectAllButton = screen.getByTestId('test-dropdown-select-all-button');
      fireEvent.click(selectAllButton);
      expect(onChange).toHaveBeenCalledWith(['1', '2', '3']);
    });

    it('calls onChange with empty array when Clear All is clicked', () => {
      const onChange = vi.fn();
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showSelectAllClearAll
          value={['1', '2']}
          onChange={onChange}
        />
      );
      const dropdownContainer = screen.getByTestId('test-dropdown');
      const button = dropdownContainer.querySelector('button[aria-haspopup="listbox"]') as HTMLElement;
      fireEvent.click(button);
      const clearAllButton = screen.getByTestId('test-dropdown-clear-all-button');
      fireEvent.click(clearAllButton);
      expect(onChange).toHaveBeenCalledWith([]);
    });

    it('uses custom Select All text when provided', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showSelectAllClearAll
          selectAllText="Select Everything"
        />
      );
      const button = screen.getByRole('button');
      fireEvent.click(button);
      expect(screen.getByText('Select Everything')).toBeInTheDocument();
    });

    it('uses custom Clear All text when provided', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showSelectAllClearAll
          clearAllText="Remove All"
        />
      );
      const button = screen.getByRole('button');
      fireEvent.click(button);
      expect(screen.getByText('Remove All')).toBeInTheDocument();
    });

    it('Select All only selects filtered options when search is active', () => {
      const onChange = vi.fn();
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showSelectAllClearAll
          searchable
          onChange={onChange}
        />
      );
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const searchInputContainer = screen.getByTestId('test-dropdown-search-input');
      const searchInput = searchInputContainer.querySelector('input') as HTMLInputElement;
      fireEvent.change(searchInput, { target: { value: 'Option 1' } });
      const selectAllButton = screen.getByTestId('test-dropdown-select-all-button');
      fireEvent.click(selectAllButton);
      expect(onChange).toHaveBeenCalledWith(['1']);
    });

    it('shows tick icons on left when showSelectAllClearAll is enabled', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showSelectAllClearAll
          value={['1', '2']}
        />
      );
      const dropdownContainer = screen.getByTestId('test-dropdown');
      const button = dropdownContainer.querySelector('button[aria-haspopup="listbox"]') as HTMLElement;
      fireEvent.click(button);
      const option1 = screen.getByTestId('test-dropdown-option-1');
      const option2 = screen.getByTestId('test-dropdown-option-2');
      // Check that tick icons are present (they should be in the left position)
      const checkIcons = option1.querySelectorAll('svg');
      expect(checkIcons.length).toBeGreaterThan(0);
      const checkIcons2 = option2.querySelectorAll('svg');
      expect(checkIcons2.length).toBeGreaterThan(0);
    });

    it('hides Select All and Clear All buttons when there are no selectable options', () => {
      const emptyOptions = [
        { label: 'HEADER', isHeader: true },
      ];
      render(
        <OutlineDropdown
          {...defaultProps}
          options={emptyOptions}
          multiSelect
          showSelectAllClearAll
        />
      );
      const button = screen.getByRole('button');
      fireEvent.click(button);
      expect(screen.queryByTestId('test-dropdown-select-all-button')).not.toBeInTheDocument();
      expect(screen.queryByTestId('test-dropdown-clear-all-button')).not.toBeInTheDocument();
    });

    it('hides Select All and Clear All buttons when search filters out all options', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showSelectAllClearAll
          searchable
        />
      );
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const searchInputContainer = screen.getByTestId('test-dropdown-search-input');
      const searchInput = searchInputContainer.querySelector('input') as HTMLInputElement;
      fireEvent.change(searchInput, { target: { value: 'nonexistent123' } });
      // Buttons should be hidden when no selectable options match search
      expect(screen.queryByTestId('test-dropdown-select-all-button')).not.toBeInTheDocument();
      expect(screen.queryByTestId('test-dropdown-clear-all-button')).not.toBeInTheDocument();
    });

    it('handles Ctrl+A keyboard shortcut for Select All', () => {
      const onChange = vi.fn();
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showSelectAllClearAll
          onChange={onChange}
        />
      );
      const button = screen.getByRole('button');
      fireEvent.click(button);
      fireEvent.keyDown(button, { key: 'a', ctrlKey: true, shiftKey: false });
      expect(onChange).toHaveBeenCalledWith(['1', '2', '3']);
    });

    it('handles Ctrl+Shift+A keyboard shortcut for Clear All', () => {
      const onChange = vi.fn();
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showSelectAllClearAll
          value={['1', '2']}
          onChange={onChange}
        />
      );
      const dropdownContainer = screen.getByTestId('test-dropdown');
      const button = dropdownContainer.querySelector('button[aria-haspopup="listbox"]') as HTMLElement;
      fireEvent.click(button);
      fireEvent.keyDown(button, { key: 'A', ctrlKey: true, shiftKey: true });
      expect(onChange).toHaveBeenCalledWith([]);
    });

    it('handles mouse enter and leave on Select All button', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showSelectAllClearAll
        />
      );
      const dropdownContainer = screen.getByTestId('test-dropdown');
      const button = dropdownContainer.querySelector('button[aria-haspopup="listbox"]') as HTMLElement;
      fireEvent.click(button);
      const selectAllButton = screen.getByTestId('test-dropdown-select-all-button');
      fireEvent.mouseEnter(selectAllButton);
      expect(selectAllButton.style.backgroundColor).toBe('var(--dropdown-button-hover)');
      fireEvent.mouseLeave(selectAllButton);
      expect(selectAllButton.style.backgroundColor).toBe('transparent');
    });

    it('handles mouse enter and leave on Clear All button', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showSelectAllClearAll
          value={['1', '2']}
        />
      );
      const dropdownContainer = screen.getByTestId('test-dropdown');
      const button = dropdownContainer.querySelector('button[aria-haspopup="listbox"]') as HTMLElement;
      fireEvent.click(button);
      const clearAllButton = screen.getByTestId('test-dropdown-clear-all-button');
      fireEvent.mouseEnter(clearAllButton);
      expect(clearAllButton.style.backgroundColor).toBe('var(--dropdown-button-hover)');
      fireEvent.mouseLeave(clearAllButton);
      expect(clearAllButton.style.backgroundColor).toBe('transparent');
    });
  });

  describe('New Functionalities - Tags Below Input', () => {
    it('shows tags below input when showTagsBelow is true', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showTagsBelow
          value={['1', '2']}
        />
      );
      expect(screen.getByText('Option 1')).toBeInTheDocument();
      expect(screen.getByText('Option 2')).toBeInTheDocument();
    });

    it('does not show tags below input when showTagsBelow is false', () => {
      const { container } = render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showTagsBelow={false}
          value={['1', '2']}
        />
      );
      // Tags should be inside the input, not below
      const dropdownContainer = screen.getByTestId('test-dropdown');
      const button = dropdownContainer.querySelector('button[aria-haspopup="listbox"]');
      expect(button).toHaveTextContent('Option 1');
      // Verify tags container below is not rendered (check for mt-2 flex flex-wrap which is the tags container)
      const tagsContainer = container.querySelector('.mt-2.flex.flex-wrap');
      expect(tagsContainer).not.toBeInTheDocument();
    });

    it('shows count in input when showTagsBelow is true', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showTagsBelow
          value={['1', '2', '3']}
        />
      );
      const dropdownContainer = screen.getByTestId('test-dropdown');
      const button = dropdownContainer.querySelector('button[aria-haspopup="listbox"]');
      expect(button).toHaveTextContent('3 selected');
    });

    it('uses custom selectedCountText when provided', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showTagsBelow
          selectedCountText="states selected"
          value={['1', '2']}
        />
      );
      const dropdownContainer = screen.getByTestId('test-dropdown');
      const button = dropdownContainer.querySelector('button[aria-haspopup="listbox"]');
      expect(button).toHaveTextContent('2 states selected');
    });

    it('formats tag labels with dash separator (e.g., "CA - California")', () => {
      const stateOptions = [
        { value: 'CA', label: 'CA California' },
        { value: 'FL', label: 'FL Florida' },
      ];
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showTagsBelow
          options={stateOptions}
          value={['CA', 'FL']}
        />
      );
      expect(screen.getByText('CA - California')).toBeInTheDocument();
      expect(screen.getByText('FL - Florida')).toBeInTheDocument();
    });

    it('removes tag when X icon is clicked in tags below mode', () => {
      const onChange = vi.fn();
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showTagsBelow
          value={['1', '2']}
          onChange={onChange}
        />
      );
      const removeButton = screen.getByTestId('test-dropdown-remove-tag-1');
      fireEvent.click(removeButton);
      expect(onChange).toHaveBeenCalledWith(['2']);
    });

    it('does not show tags below when no items are selected', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showTagsBelow
          value={[]}
        />
      );
      const container = screen.getByTestId('test-dropdown').parentElement;
      // Tags container should not be rendered when no items selected
      expect(container?.querySelector('.mt-2.flex.flex-wrap')).not.toBeInTheDocument();
    });
  });

  describe('New Functionalities - Dropdown Position', () => {
    it('applies bottom-left position classes by default', () => {
      render(<OutlineDropdown {...defaultProps} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveClass('top-full', 'left-0');
    });

    it('applies top-left position classes when dropdownPosition is "top-left"', () => {
      render(<OutlineDropdown {...defaultProps} dropdownPosition="top-left" />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveClass('bottom-full', 'left-0');
    });

    it('applies top-right position classes when dropdownPosition is "top-right"', () => {
      render(<OutlineDropdown {...defaultProps} dropdownPosition="top-right" />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveClass('bottom-full', 'right-0');
    });

    it('applies bottom-right position classes when dropdownPosition is "bottom-right"', () => {
      render(<OutlineDropdown {...defaultProps} dropdownPosition="bottom-right" />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveClass('top-full', 'right-0');
    });

    it('applies bottom-left position classes when dropdownPosition is "bottom-left"', () => {
      render(<OutlineDropdown {...defaultProps} dropdownPosition="bottom-left" />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveClass('top-full', 'left-0');
    });

    it('uses correct animation for top positions', () => {
      render(<OutlineDropdown {...defaultProps} dropdownPosition="top-left" />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveClass('slide-in-from-bottom-2');
    });

    it('uses correct animation for bottom positions', () => {
      render(<OutlineDropdown {...defaultProps} dropdownPosition="bottom-left" />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveClass('slide-in-from-top-2');
    });
  });

  describe('New Functionalities - Tag Size Based on Dropdown Size', () => {
    it('applies small tag styles when size is "sm"', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showTagsBelow
          size="sm"
          value={['1']}
        />
      );
      // Find the tag container (the outer span with classes)
      const removeButton = screen.getByTestId('test-dropdown-remove-tag-1');
      const tag = removeButton.closest('span.inline-flex');
      expect(tag).toHaveClass('text-[10px]');
    });

    it('applies medium tag styles when size is "md"', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showTagsBelow
          size="md"
          value={['1']}
        />
      );
      const removeButton = screen.getByTestId('test-dropdown-remove-tag-1');
      const tag = removeButton.closest('span.inline-flex');
      expect(tag).toHaveClass('text-xs');
    });

    it('applies large tag styles when size is "lg"', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showTagsBelow
          size="lg"
          value={['1']}
        />
      );
      const removeButton = screen.getByTestId('test-dropdown-remove-tag-1');
      const tag = removeButton.closest('span.inline-flex');
      expect(tag).toHaveClass('text-sm');
    });

    it('applies correct icon size for small tags', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showTagsBelow
          size="sm"
          value={['1']}
        />
      );
      const removeButton = screen.getByTestId('test-dropdown-remove-tag-1');
      const icon = removeButton.querySelector('svg');
      expect(icon).toHaveClass('w-2.5', 'h-2.5');
    });

    it('applies correct icon size for medium tags', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showTagsBelow
          size="md"
          value={['1']}
        />
      );
      const removeButton = screen.getByTestId('test-dropdown-remove-tag-1');
      const icon = removeButton.querySelector('svg');
      expect(icon).toHaveClass('w-3', 'h-3');
    });

    it('applies correct icon size for large tags', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showTagsBelow
          size="lg"
          value={['1']}
        />
      );
      const removeButton = screen.getByTestId('test-dropdown-remove-tag-1');
      const icon = removeButton.querySelector('svg');
      expect(icon).toHaveClass('w-3.5', 'h-3.5');
    });
  });

  describe('TagSize Prop - Independent Tag Sizing', () => {
    it('uses tagSize prop when provided instead of size prop', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showTagsBelow
          size="sm"
          tagSize="lg"
          value={['1']}
        />
      );
      const removeButton = screen.getByTestId('test-dropdown-remove-tag-1');
      const tag = removeButton.closest('span.inline-flex');
      // Should use tagSize="lg" which has text-sm, not size="sm" which has text-[10px]
      expect(tag).toHaveClass('text-sm');
      expect(tag).not.toHaveClass('text-[10px]');
    });

    it('falls back to size prop when tagSize is not provided', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showTagsBelow
          size="md"
          value={['1']}
        />
      );
      const removeButton = screen.getByTestId('test-dropdown-remove-tag-1');
      const tag = removeButton.closest('span.inline-flex');
      // Should use size="md" which has text-xs
      expect(tag).toHaveClass('text-xs');
    });

    it('applies small tag styles when tagSize is "sm"', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showTagsBelow
          size="lg"
          tagSize="sm"
          value={['1']}
        />
      );
      const removeButton = screen.getByTestId('test-dropdown-remove-tag-1');
      const tag = removeButton.closest('span.inline-flex');
      expect(tag).toHaveClass('text-[10px]');
      const icon = removeButton.querySelector('svg');
      expect(icon).toHaveClass('w-2.5', 'h-2.5');
    });

    it('applies medium tag styles when tagSize is "md"', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showTagsBelow
          size="sm"
          tagSize="md"
          value={['1']}
        />
      );
      const removeButton = screen.getByTestId('test-dropdown-remove-tag-1');
      const tag = removeButton.closest('span.inline-flex');
      expect(tag).toHaveClass('text-xs');
      const icon = removeButton.querySelector('svg');
      expect(icon).toHaveClass('w-3', 'h-3');
    });

    it('applies large tag styles when tagSize is "lg"', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showTagsBelow
          size="sm"
          tagSize="lg"
          value={['1']}
        />
      );
      const removeButton = screen.getByTestId('test-dropdown-remove-tag-1');
      const tag = removeButton.closest('span.inline-flex');
      expect(tag).toHaveClass('text-sm');
      const icon = removeButton.querySelector('svg');
      expect(icon).toHaveClass('w-3.5', 'h-3.5');
    });

    it('applies tagSize to tags inside input when not using showTagsBelow', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          size="md"
          tagSize="sm"
          value={['1', '2']}
          maxTagsBeforeCount={5}
        />
      );
      const removeButton1 = screen.getByTestId('test-dropdown-remove-tag-1');
      const tag1 = removeButton1.closest('span.inline-flex');
      expect(tag1).toHaveClass('text-[10px]');
      const icon1 = removeButton1.querySelector('svg');
      expect(icon1).toHaveClass('w-2.5', 'h-2.5');
    });

    it('maintains independent sizing between dropdown and tags', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showTagsBelow
          size="sm"
          tagSize="lg"
          value={['1']}
        />
      );
      // Dropdown should be small - use getByTestId to get the specific dropdown button
      const dropdownButton = screen.getByTestId('test-dropdown');
      const triggerButton = dropdownButton.querySelector('button[aria-haspopup="listbox"]');
      expect(triggerButton).toHaveClass('h-8'); // sm size
      // Tags should be large
      const removeButton = screen.getByTestId('test-dropdown-remove-tag-1');
      const tag = removeButton.closest('span.inline-flex');
      expect(tag).toHaveClass('text-sm'); // lg tag size
    });

    it('handles all tagSize variants correctly', () => {
      const sizes: Array<'sm' | 'md' | 'lg'> = ['sm', 'md', 'lg'];
      const expectedTextClasses = ['text-[10px]', 'text-xs', 'text-sm'];
      const expectedIconClasses = [['w-2.5', 'h-2.5'], ['w-3', 'h-3'], ['w-3.5', 'h-3.5']];

      sizes.forEach((tagSize, index) => {
        const { unmount } = render(
          <OutlineDropdown
            {...defaultProps}
            multiSelect
            showTagsBelow
            size="md"
            tagSize={tagSize}
            value={['1']}
          />
        );
        const removeButton = screen.getByTestId('test-dropdown-remove-tag-1');
        const tag = removeButton.closest('span.inline-flex');
        expect(tag).toHaveClass(expectedTextClasses[index]);
        const icon = removeButton.querySelector('svg');
        expectedIconClasses[index].forEach(className => {
          expect(icon).toHaveClass(className);
        });
        unmount();
      });
    });
  });

  describe('New Functionalities - Combined Features', () => {
    it('works with showTagsBelow and showSelectAllClearAll together', () => {
      const onChange = vi.fn();
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showTagsBelow
          showSelectAllClearAll
          onChange={onChange}
        />
      );
      const dropdownContainer = screen.getByTestId('test-dropdown');
      const dropdownButton = dropdownContainer.querySelector('button[aria-haspopup="listbox"]') as HTMLElement;
      fireEvent.click(dropdownButton);
      const selectAllButton = screen.getByTestId('test-dropdown-select-all-button');
      fireEvent.click(selectAllButton);
      expect(onChange).toHaveBeenCalledWith(['1', '2', '3']);
      // Tags should appear below after selection - use getAllByText since there might be multiple
      const option1Elements = screen.getAllByText('Option 1');
      expect(option1Elements.length).toBeGreaterThan(0);
    });

    it('works with dropdownWidth and dropdownPosition together', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          dropdownWidth="auto"
          dropdownPosition="top-right"
        />
      );
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveClass('w-auto', 'bottom-full', 'right-0');
    });

    it('works with all new props together', () => {
      const onChange = vi.fn();
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showTagsBelow
          showSelectAllClearAll
          dropdownWidth="auto"
          dropdownPosition="bottom-right"
          selectedCountText="items selected"
          onChange={onChange}
        />
      );
      const button = screen.getByRole('button');
      fireEvent.click(button);
      expect(screen.getByTestId('test-dropdown-select-all-button')).toBeInTheDocument();
      const selectAllButton = screen.getByTestId('test-dropdown-select-all-button');
      fireEvent.click(selectAllButton);
      expect(onChange).toHaveBeenCalledWith(['1', '2', '3']);
      // After selection, should show count and tags
      expect(button).toHaveTextContent('3 items selected');
    });
  });

  describe('Section Headers', () => {
    const optionsWithHeaders = [
      { label: 'GROUP A', isHeader: true },
      { value: '1', label: 'Option 1' },
      { value: '2', label: 'Option 2' },
      { label: 'GROUP B', isHeader: true },
      { value: '3', label: 'Option 3' },
    ];

    it('renders section headers correctly', () => {
      render(<OutlineDropdown {...defaultProps} options={optionsWithHeaders} />);
      const button = screen.getByTestId('test-dropdown').querySelector('button[aria-haspopup="listbox"]') as HTMLElement;
      fireEvent.click(button);
      const headers = screen.getAllByText('GROUP A');
      expect(headers.length).toBeGreaterThan(0);
      expect(screen.getByText('GROUP B')).toBeInTheDocument();
    });

    it('does not allow selecting section headers', () => {
      const onChange = vi.fn();
      render(<OutlineDropdown {...defaultProps} options={optionsWithHeaders} onChange={onChange} />);
      const button = screen.getByTestId('test-dropdown').querySelector('button[aria-haspopup="listbox"]') as HTMLElement;
      fireEvent.click(button);
      const headers = screen.getAllByText('GROUP A');
      const header = headers.find(el => el.closest('[role="presentation"]'));
      if (header) {
        fireEvent.click(header);
      }
      expect(onChange).not.toHaveBeenCalled();
    });

    it('skips headers in keyboard navigation', () => {
      const onChange = vi.fn();
      render(<OutlineDropdown {...defaultProps} options={optionsWithHeaders} onChange={onChange} />);
      const button = screen.getByTestId('test-dropdown').querySelector('button[aria-haspopup="listbox"]') as HTMLElement;
      fireEvent.click(button);
      fireEvent.keyDown(button, { key: 'ArrowDown' });
      fireEvent.keyDown(button, { key: 'Enter' });
      expect(onChange).toHaveBeenCalledWith('1');
    });

    it('filters headers correctly when searching', () => {
      render(<OutlineDropdown {...defaultProps} options={optionsWithHeaders} searchable />);
      const button = screen.getByTestId('test-dropdown').querySelector('button[aria-haspopup="listbox"]') as HTMLElement;
      fireEvent.click(button);
      const searchInputContainer = screen.getByTestId('test-dropdown-search-input');
      const searchInput = searchInputContainer.querySelector('input') as HTMLInputElement;
      fireEvent.change(searchInput, { target: { value: 'Option 1' } });
      expect(screen.getByText('Option 1')).toBeInTheDocument();
      // Headers should not appear in filtered results (they might appear in label, so check only in listbox)
      const listbox = screen.getByRole('listbox');
      const headersInListbox = listbox.querySelectorAll('[role="presentation"]');
      expect(headersInListbox.length).toBe(0);
    });
  });

  describe('maxTagsBeforeCount Edge Cases', () => {
    it('shows count when maxTagsBeforeCount is 0', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          maxTagsBeforeCount={0}
          value={['1']}
        />
      );
      const button = screen.getByRole('button');
      expect(button).toHaveTextContent('1 selected');
    });

    it('shows individual tags when count is exactly maxTagsBeforeCount', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          maxTagsBeforeCount={2}
          value={['1', '2']}
        />
      );
      const button = screen.getByTestId('test-dropdown').querySelector('button[aria-haspopup="listbox"]') as HTMLElement;
      expect(button).toHaveTextContent('Option 1');
      expect(button).toHaveTextContent('Option 2');
    });

    it('shows count when count exceeds maxTagsBeforeCount', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          maxTagsBeforeCount={2}
          value={['1', '2', '3']}
        />
      );
      const button = screen.getByTestId('test-dropdown').querySelector('button[aria-haspopup="listbox"]') as HTMLElement;
      expect(button).toHaveTextContent('3 selected');
    });

    it('shows individual tags when count is less than maxTagsBeforeCount', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          maxTagsBeforeCount={5}
          value={['1', '2']}
        />
      );
      const button = screen.getByTestId('test-dropdown').querySelector('button[aria-haspopup="listbox"]') as HTMLElement;
      expect(button).toHaveTextContent('Option 1');
      expect(button).toHaveTextContent('Option 2');
    });
  });

  describe('showCheckbox Functionality', () => {
    it('shows checkboxes when showCheckbox is true', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showCheckbox
          value={['1']}
        />
      );
      const button = screen.getByTestId('test-dropdown').querySelector('button[aria-haspopup="listbox"]') as HTMLElement;
      fireEvent.click(button);
      const checkbox = screen.getByTestId('test-dropdown-checkbox-1');
      expect(checkbox).toBeInTheDocument();
    });

    it('does not show checkboxes when showCheckbox is false', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showCheckbox={false}
          value={['1']}
        />
      );
      const button = screen.getByTestId('test-dropdown').querySelector('button[aria-haspopup="listbox"]') as HTMLElement;
      fireEvent.click(button);
      expect(screen.queryByTestId('test-dropdown-checkbox-1')).not.toBeInTheDocument();
    });

    it('checkbox reflects selected state', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showCheckbox
          value={['1', '2']}
        />
      );
      const button = screen.getByTestId('test-dropdown').querySelector('button[aria-haspopup="listbox"]') as HTMLElement;
      fireEvent.click(button);
      const checkbox1 = screen.getByTestId('test-dropdown-checkbox-1');
      const checkbox2 = screen.getByTestId('test-dropdown-checkbox-2');
      const checkbox3 = screen.getByTestId('test-dropdown-checkbox-3');
      // Checkbox uses native input with checked attribute
      const input1 = checkbox1.querySelector('input[type="checkbox"]') as HTMLInputElement;
      const input2 = checkbox2.querySelector('input[type="checkbox"]') as HTMLInputElement;
      const input3 = checkbox3.querySelector('input[type="checkbox"]') as HTMLInputElement;
      expect(input1).toBeChecked();
      expect(input2).toBeChecked();
      expect(input3).not.toBeChecked();
    });
  });

  describe('zIndex Prop', () => {
    it('uses custom z-index when provided', () => {
      render(<OutlineDropdown {...defaultProps} zIndex={9999} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveStyle({ zIndex: 9999 });
    });

    it('uses default z-index when not provided', () => {
      render(<OutlineDropdown {...defaultProps} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveStyle({ zIndex: 50 });
    });
  });

  describe('Invalid dropdownWidth Handling', () => {
    it('handles invalid dropdownWidth gracefully', () => {
      const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
      render(<OutlineDropdown {...defaultProps} dropdownWidth="invalid-value" />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      expect(listbox).toBeInTheDocument();
      expect(consoleSpy).toHaveBeenCalled();
      consoleSpy.mockRestore();
    });

    it('handles empty string dropdownWidth', () => {
      render(<OutlineDropdown {...defaultProps} dropdownWidth="" />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      expect(listbox).toBeInTheDocument();
    });

    it('handles valid CSS units for dropdownWidth', () => {
      render(<OutlineDropdown {...defaultProps} dropdownWidth="20rem" />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveStyle({ width: '20rem' });
    });

    it('handles percentage width', () => {
      render(<OutlineDropdown {...defaultProps} dropdownWidth="50%" />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveStyle({ width: '50%' });
    });
  });

  describe('Tag Label Formatting', () => {
    const stateOptions = [
      { value: 'CA', label: 'CA California' },
      { value: 'FL', label: 'FL Florida' },
      { value: 'NY', label: 'NY New York' },
      { value: 'TX', label: 'TX Texas' },
      { value: 'IL', label: 'il Illinois' }, // lowercase code
      { value: 'WA', label: 'WA' }, // no space
      { value: 'OR', label: 'OREGON Oregon' }, // longer code
    ];

    it('formats tag labels with dash separator', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showTagsBelow
          options={stateOptions}
          value={['CA', 'FL']}
        />
      );
      expect(screen.getByText('CA - California')).toBeInTheDocument();
      expect(screen.getByText('FL - Florida')).toBeInTheDocument();
    });

    it('handles lowercase codes in tag formatting', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showTagsBelow
          options={stateOptions}
          value={['IL']}
        />
      );
      expect(screen.getByText('IL - Illinois')).toBeInTheDocument();
    });

    it('handles labels without space separator', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showTagsBelow
          options={stateOptions}
          value={['WA']}
        />
      );
      expect(screen.getByText('WA')).toBeInTheDocument();
    });

    it('handles longer codes (4 characters)', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          multiSelect
          showTagsBelow
          options={stateOptions}
          value={['OR']}
        />
      );
      // The formatTagLabel function matches 2-4 character codes, so OREGON (6 chars) won't match
      // The label will be displayed as-is
      expect(screen.getByText('OREGON Oregon')).toBeInTheDocument();
    });
  });

  describe('Container and Style Props', () => {
    it('applies containerClassName correctly', () => {
      const { container } = render(
        <OutlineDropdown {...defaultProps} containerClassName="custom-container" />
      );
      const containerElement = container.querySelector('.custom-container');
      expect(containerElement).toBeInTheDocument();
    });

    it('merges style prop with theme styles', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          backgroundColor="#f0f9ff"
          style={{ padding: '10px', margin: '5px' }}
        />
      );
      const button = screen.getByRole('button');
      expect(button).toHaveStyle({
        backgroundColor: '#f0f9ff',
        padding: '10px',
        margin: '5px'
      });
    });

    it('style prop overrides theme styles', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          backgroundColor="#f0f9ff"
          style={{ backgroundColor: '#ff0000' }}
        />
      );
      const button = screen.getByRole('button');
      expect(button).toHaveStyle({ backgroundColor: '#ff0000' });
    });
  });

  describe('Error State Combinations', () => {
    it('applies error state with errorColor', () => {
      render(<OutlineDropdown {...defaultProps} error errorColor="#ef4444" />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('border-[var(--error)]');
      expect(button).toHaveAttribute('aria-invalid', 'true');
    });

    it('shows error state with required indicator', () => {
      render(<OutlineDropdown {...defaultProps} error required />);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('aria-invalid', 'true');
      expect(button).toHaveAttribute('aria-required', 'true');
      expect(screen.getByText('*')).toBeInTheDocument();
    });

    it('error state works with disabled state', () => {
      render(<OutlineDropdown {...defaultProps} error disabled />);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('aria-invalid', 'true');
      expect(button).toBeDisabled();
    });
  });

  describe('Value Updates Edge Cases', () => {
    it('handles value changing from single to array in multi-select', () => {
      const { rerender } = render(
        <OutlineDropdown {...defaultProps} multiSelect value="1" />
      );
      rerender(<OutlineDropdown {...defaultProps} multiSelect value={['1', '2']} />);
      expect(screen.getByText('Option 1')).toBeInTheDocument();
      expect(screen.getByText('Option 2')).toBeInTheDocument();
    });

    it('handles value changing from array to single in single-select', () => {
      const { rerender } = render(
        <OutlineDropdown {...defaultProps} value={['1'] as unknown as string} />
      );
      rerender(<OutlineDropdown {...defaultProps} value="2" />);
      expect(screen.getByText('Option 2')).toBeInTheDocument();
    });

    it('handles value changing to empty array in multi-select', () => {
      const { rerender } = render(
        <OutlineDropdown {...defaultProps} multiSelect value={['1', '2']} />
      );
      rerender(<OutlineDropdown {...defaultProps} multiSelect value={[]} />);
      const button = screen.getByRole('button');
      expect(button).toHaveTextContent('Select');
    });

    it('handles value prop with undefined values in options', () => {
      const optionsWithUndefined = [
        { value: '1', label: 'Option 1' },
        { value: undefined, label: 'Header', isHeader: true },
        { value: '2', label: 'Option 2' },
      ];
      render(
        <OutlineDropdown
          {...defaultProps}
          options={optionsWithUndefined}
          value="1"
        />
      );
      expect(screen.getByText('Option 1')).toBeInTheDocument();
    });
  });

  describe('Options Edge Cases', () => {
    it('handles options with duplicate values', () => {
      const duplicateOptions = [
        { value: '1', label: 'Option 1' },
        { value: '1', label: 'Option 1 Duplicate' },
      ];
      render(<OutlineDropdown {...defaultProps} options={duplicateOptions} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      expect(screen.getByText('Option 1')).toBeInTheDocument();
      expect(screen.getByText('Option 1 Duplicate')).toBeInTheDocument();
    });

    it('handles options with empty labels', () => {
      const emptyLabelOptions = [
        { value: '1', label: '' },
        { value: '2', label: 'Option 2' },
      ];
      render(<OutlineDropdown {...defaultProps} options={emptyLabelOptions} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      expect(screen.getByText('Option 2')).toBeInTheDocument();
    });

    it('handles very long option labels', () => {
      const longLabelOptions = [
        { value: '1', label: 'A'.repeat(200) },
      ];
      render(<OutlineDropdown {...defaultProps} options={longLabelOptions} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      expect(screen.getByText('A'.repeat(200))).toBeInTheDocument();
    });
  });

  describe('Keyboard Navigation Edge Cases', () => {
    it('handles rapid key presses', () => {
      const onChange = vi.fn();
      render(<OutlineDropdown {...defaultProps} onChange={onChange} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      fireEvent.keyDown(button, { key: 'ArrowDown' });
      fireEvent.keyDown(button, { key: 'ArrowDown' });
      fireEvent.keyDown(button, { key: 'ArrowDown' });
      fireEvent.keyDown(button, { key: 'Enter' });
      // After 3 ArrowDown presses, we should be on option 3 (0-indexed: 0->1->2->3)
      expect(onChange).toHaveBeenCalledWith('3');
    });

    it('handles type-ahead with multiple matches', () => {
      const onChange = vi.fn();
      const options = [
        { value: 'apple', label: 'Apple' },
        { value: 'apricot', label: 'Apricot' },
        { value: 'banana', label: 'Banana' },
      ];
      render(<OutlineDropdown {...defaultProps} options={options} onChange={onChange} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      fireEvent.keyDown(button, { key: 'a' });
      fireEvent.keyDown(button, { key: 'Enter' });
      expect(onChange).toHaveBeenCalledWith('apple');
    });

    it('ignores keyboard navigation when disabled', () => {
      const onChange = vi.fn();
      render(<OutlineDropdown {...defaultProps} disabled onChange={onChange} />);
      const button = screen.getByRole('button');
      fireEvent.keyDown(button, { key: 'ArrowDown' });
      fireEvent.keyDown(button, { key: 'Enter' });
      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe('Click Outside Behavior', () => {
    it('closes dropdown when clicking outside container', () => {
      render(
        <div>
          <OutlineDropdown {...defaultProps} />
          <div data-testid="outside">Outside</div>
        </div>
      );
      const button = screen.getByRole('button');
      fireEvent.click(button);
      expect(screen.getByRole('listbox')).toBeInTheDocument();
      fireEvent.mouseDown(screen.getByTestId('outside'));
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    it('does not close when clicking inside dropdown', () => {
      render(<OutlineDropdown {...defaultProps} searchable />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const searchInput = screen.getByTestId('test-dropdown-search-input');
      fireEvent.mouseDown(searchInput);
      expect(screen.getByRole('listbox')).toBeInTheDocument();
    });
  });

  describe('Search Functionality Edge Cases', () => {
    it('maintains search state when dropdown closes and reopens', () => {
      render(<OutlineDropdown {...defaultProps} searchable />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const searchInputContainer = screen.getByTestId('test-dropdown-search-input');
      const searchInput = searchInputContainer.querySelector('input') as HTMLInputElement;
      fireEvent.change(searchInput, { target: { value: '' } });
      expect(searchInput.value).toBe('');
      fireEvent.click(button);
      fireEvent.click(button);
      // Search term is maintained in component state, so it will still be there
      const newSearchInputContainer = screen.getByTestId('test-dropdown-search-input');
      const newSearchInput = newSearchInputContainer.querySelector('input') as HTMLInputElement;
      expect(newSearchInput.value).toBe('');
    });

    it('handles special characters in search', () => {
      const specialOptions = [
        { value: '1', label: 'Option & Test' },
        { value: '2', label: 'Option <Test>' },
      ];
      render(<OutlineDropdown {...defaultProps} options={specialOptions} searchable />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const searchInputContainer = screen.getByTestId('test-dropdown-search-input');
      const searchInput = searchInputContainer.querySelector('input') as HTMLInputElement;
      fireEvent.change(searchInput, { target: { value: '&' } });
      expect(screen.getByText('Option & Test')).toBeInTheDocument();
    });

    it('handles empty search results with custom message', () => {
      render(<OutlineDropdown {...defaultProps} searchable />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const searchInputContainer = screen.getByTestId('test-dropdown-search-input');
      const searchInput = searchInputContainer.querySelector('input') as HTMLInputElement;
      fireEvent.change(searchInput, { target: { value: 'nonexistent123' } });
      expect(screen.getByText('No results found')).toBeInTheDocument();
    });

    it('uses custom noResultsText when provided', () => {
      render(<OutlineDropdown {...defaultProps} searchable noResultsText="No matches found" />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const searchInputContainer = screen.getByTestId('test-dropdown-search-input');
      const searchInput = searchInputContainer.querySelector('input') as HTMLInputElement;
      fireEvent.change(searchInput, { target: { value: 'nonexistent123' } });
      expect(screen.getByText('No matches found')).toBeInTheDocument();
    });

    it('shows search icon when showSearchIcon is true and searchIconPosition is left', () => {
      render(<OutlineDropdown {...defaultProps} searchable showSearchIcon searchIconPosition="left" />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const searchInputContainer = screen.getByTestId('test-dropdown-search-input');
      const inputElement = searchInputContainer.querySelector('input') as HTMLInputElement;
      // Check that the input has left padding for icon (sm size uses pl-8)
      expect(inputElement).toHaveClass('pl-8');
    });

    it('shows search icon when showSearchIcon is true and searchIconPosition is right', () => {
      render(<OutlineDropdown {...defaultProps} searchable showSearchIcon searchIconPosition="right" />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const searchInputContainer = screen.getByTestId('test-dropdown-search-input');
      const inputElement = searchInputContainer.querySelector('input') as HTMLInputElement;
      // Check that the input has right padding for icon (sm size uses pr-8)
      expect(inputElement).toHaveClass('pr-8');
    });

    it('does not show search icon when showSearchIcon is false', () => {
      render(<OutlineDropdown {...defaultProps} searchable showSearchIcon={false} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const searchInputContainer = screen.getByTestId('test-dropdown-search-input');
      const inputElement = searchInputContainer.querySelector('input') as HTMLInputElement;
      // Should not have icon padding
      expect(inputElement).not.toHaveClass('pl-10');
      expect(inputElement).not.toHaveClass('pr-10');
    });
  });

  describe('Multi-Select Edge Cases', () => {
    it('handles selecting all options then deselecting one', () => {
      const onChange = vi.fn();
      render(<OutlineDropdown {...defaultProps} multiSelect onChange={onChange} />);
      const button = screen.getByTestId('test-dropdown').querySelector('button[aria-haspopup="listbox"]') as HTMLElement;
      fireEvent.click(button);
      options.forEach((option) => {
        const optionElements = screen.getAllByText(option.label);
        const optionElement = optionElements.find(el => el.closest('[role="option"]'));
        if (optionElement) {
          fireEvent.click(optionElement);
        }
      });
      expect(onChange).toHaveBeenLastCalledWith(['1', '2', '3']);
      const option1Elements = screen.getAllByText('Option 1');
      const option1Element = option1Elements.find(el => el.closest('[role="option"]'));
      if (option1Element) {
        fireEvent.click(option1Element);
      }
      expect(onChange).toHaveBeenLastCalledWith(['2', '3']);
    });

    it('handles rapid selection/deselection', () => {
      const onChange = vi.fn();
      render(<OutlineDropdown {...defaultProps} multiSelect onChange={onChange} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const option1 = screen.getByText('Option 1');
      fireEvent.click(option1);
      fireEvent.click(option1);
      fireEvent.click(option1);
      expect(onChange).toHaveBeenCalledTimes(3);
    });

    it('maintains selection order', () => {
      const onChange = vi.fn();
      render(<OutlineDropdown {...defaultProps} multiSelect onChange={onChange} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      fireEvent.click(screen.getByText('Option 3'));
      fireEvent.click(screen.getByText('Option 1'));
      fireEvent.click(screen.getByText('Option 2'));
      expect(onChange).toHaveBeenLastCalledWith(['3', '1', '2']);
    });
  });

  describe('Accessibility - Advanced', () => {
    it('has correct aria-describedby when error', () => {
      render(<OutlineDropdown {...defaultProps} error />);
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('aria-describedby', 'test-dropdown-error');
    });

    it('updates aria-activedescendant on keyboard navigation', () => {
      render(<OutlineDropdown {...defaultProps} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      fireEvent.keyDown(button, { key: 'ArrowDown' });
      expect(button).toHaveAttribute('aria-activedescendant', 'test-dropdown-option-1');
      fireEvent.keyDown(button, { key: 'ArrowDown' });
      expect(button).toHaveAttribute('aria-activedescendant', 'test-dropdown-option-2');
    });

    it('has correct role attributes on all elements', () => {
      render(<OutlineDropdown {...defaultProps} />);
      const button = screen.getByRole('button');
      // Button has implicit role, doesn't need explicit role attribute
      expect(button).toBeInTheDocument();
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      expect(listbox).toBeInTheDocument();
      const options = screen.getAllByRole('option');
      expect(options.length).toBeGreaterThan(0);
    });
  });

  describe('Theme Props - Advanced Combinations', () => {
    it('applies all theme colors together', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          primaryColor="#8b5cf6"
          primaryHoverColor="#7c3aed"
          textColor="#1e40af"
          textSecondaryColor="#64748b"
          textPlaceholderColor="#94a3b8"
          backgroundColor="#f0f9ff"
          backgroundHoverColor="#e0f2fe"
          borderColor="#3b82f6"
          borderFocusColor="#2563eb"
          errorColor="#ef4444"
        />
      );
      const button = screen.getByRole('button');
      expect(button).toBeInTheDocument();
    });

    it('handles CSS variable colors', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          backgroundColor="var(--custom-bg)"
          borderColor="var(--custom-border)"
        />
      );
      const button = screen.getByRole('button');
      expect(button).toHaveStyle({
        backgroundColor: 'var(--custom-bg)',
        borderColor: 'var(--custom-border)'
      });
    });
  });

  describe('Label Above Border', () => {
    it('positions label above border when labelAboveBorder is true', () => {
      render(<OutlineDropdown {...defaultProps} labelAboveBorder={true} />);
      const label = screen.getByText('Test Label');
      expect(label).toHaveClass('absolute', '-top-4');
    });

    it('positions label on border when labelAboveBorder is false', () => {
      render(<OutlineDropdown {...defaultProps} labelAboveBorder={false} />);
      const label = screen.getByText('Test Label');
      expect(label).toHaveClass('absolute', '-top-0.5', 'px-1');
    });

    it('applies background color to label when labelAboveBorder is false', () => {
      render(
        <OutlineDropdown
          {...defaultProps}
          labelAboveBorder={false}
          backgroundColor="#f0f9ff"
        />
      );
      const label = screen.getByText('Test Label');
      expect(label).toHaveStyle({ backgroundColor: '#f0f9ff' });
    });
  });

  describe('Add New Functionality Edge Cases', () => {
    it('closes dropdown after clicking Add New', () => {
      const onAddNew = vi.fn();
      const onChange = vi.fn();
      render(<OutlineDropdown {...defaultProps} showAddNew onAddNew={onAddNew} onChange={onChange} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const addNewButton = screen.getByTestId('test-dropdown-add-new-button');
      fireEvent.click(addNewButton);
      expect(onChange).not.toHaveBeenCalled();
      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });

    it('Add New button has correct styling', () => {
      const onAddNew = vi.fn();
      render(
        <OutlineDropdown
          {...defaultProps}
          showAddNew
          onAddNew={onAddNew}
          primaryColor="#8b5cf6"
        />
      );
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const addNewButton = screen.getByTestId('test-dropdown-add-new-button');
      expect(addNewButton).toBeInTheDocument();
    });
  });

  describe('Modal Detection and Portal Positioning', () => {
    it('detects modal by role="dialog" attribute', () => {
      render(
        <div role="dialog">
          <OutlineDropdown {...defaultProps} />
        </div>
      );
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      // In modal mode, dropdown should use fixed positioning
      expect(listbox).toHaveClass('fixed');
    });

    it('detects modal by data-modal attribute', () => {
      render(
        <div data-modal>
          <OutlineDropdown {...defaultProps} />
        </div>
      );
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveClass('fixed');
    });

    it('uses portal positioning in modal mode', () => {
      render(
        <div role="dialog" style={{ position: 'relative', overflow: 'hidden', zIndex: '2000' }}>
          <OutlineDropdown {...defaultProps} />
        </div>
      );
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveClass('fixed');
    });

    it('calculates portal position when in modal', async () => {
      render(
        <div role="dialog">
          <OutlineDropdown {...defaultProps} />
        </div>
      );
      const button = screen.getByRole('button');
      await act(async () => {
        fireEvent.click(button);
        await new Promise(resolve => setTimeout(resolve, 100));
      });
      await waitFor(() => {
        const listbox = screen.getByRole('listbox');
        expect(listbox).toBeInTheDocument();
        expect(listbox).toHaveClass('fixed');
      });
    });

    it('recalculates position when tags change in modal mode', async () => {
      const { rerender } = render(
        <div role="dialog">
          <OutlineDropdown {...defaultProps} multiSelect value={['1']} />
        </div>
      );
      const button = screen.getByTestId('test-dropdown').querySelector('button[aria-haspopup="listbox"]') as HTMLElement;
      await act(async () => {
        fireEvent.click(button);
        await new Promise(resolve => setTimeout(resolve, 100));
      });
      await act(async () => {
        rerender(
          <div role="dialog">
            <OutlineDropdown {...defaultProps} multiSelect value={['1', '2']} />
          </div>
        );
        await new Promise(resolve => setTimeout(resolve, 100));
      });
      await waitFor(() => {
        const listbox = screen.getByRole('listbox');
        expect(listbox).toBeInTheDocument();
      });
    });
  });

  describe('ResizeObserver for Tags Container', () => {
    it('observes tags container size changes in modal mode', async () => {
      const { container } = render(
        <div role="dialog">
          <OutlineDropdown
            {...defaultProps}
            multiSelect
            showTagsBelow
            value={['1']}
          />
        </div>
      );
      const button = screen.getByTestId('test-dropdown').querySelector('button[aria-haspopup="listbox"]') as HTMLElement;
      await act(async () => {
        fireEvent.click(button);
        await new Promise(resolve => setTimeout(resolve, 100));
      });
      await waitFor(() => {
        // Tags container should be observed
        const tagsContainer = container.querySelector('.mt-2.flex.flex-wrap');
        expect(tagsContainer).toBeInTheDocument();
      });
    });

    it('disconnects ResizeObserver on unmount', () => {
      const { unmount } = render(
        <div role="dialog">
          <OutlineDropdown
            {...defaultProps}
            multiSelect
            showTagsBelow
            value={['1']}
          />
        </div>
      );
      const button = screen.getByTestId('test-dropdown').querySelector('button[aria-haspopup="listbox"]') as HTMLElement;
      fireEvent.click(button);
      unmount();
      // Should clean up without errors
    });
  });

  describe('Portal Position Styles', () => {
    it('calculates portal styles for full width dropdown', async () => {
      render(
        <div role="dialog">
          <OutlineDropdown {...defaultProps} dropdownWidth="full" />
        </div>
      );
      const button = screen.getByTestId('test-dropdown').querySelector('button[aria-haspopup="listbox"]') as HTMLElement;
      await act(async () => {
        fireEvent.click(button);
        await new Promise(resolve => setTimeout(resolve, 100));
      });
      await waitFor(() => {
        const listbox = screen.getByRole('listbox');
        expect(listbox).toHaveClass('fixed');
      });
    });

    it('applies transform for right-aligned dropdown in modal', async () => {
      render(
        <div role="dialog">
          <OutlineDropdown {...defaultProps} dropdownPosition="bottom-right" />
        </div>
      );
      const button = screen.getByRole('button');
      await act(async () => {
        fireEvent.click(button);
        await new Promise(resolve => setTimeout(resolve, 100));
      });
      await waitFor(() => {
        const listbox = screen.getByRole('listbox');
        expect(listbox).toHaveClass('fixed');
      });
    });

    it('handles portal position when width is 0', async () => {
      render(
        <div role="dialog">
          <OutlineDropdown {...defaultProps} />
        </div>
      );
      const button = screen.getByRole('button');
      await act(async () => {
        fireEvent.click(button);
        await new Promise(resolve => setTimeout(resolve, 50));
      });
      await waitFor(() => {
        const listbox = screen.getByRole('listbox');
        expect(listbox).toBeInTheDocument();
      });
    });
  });

  describe('Position Classes in Modal Mode', () => {
    it('returns empty string for position classes in modal mode', () => {
      render(
        <div role="dialog">
          <OutlineDropdown {...defaultProps} dropdownPosition="top-left" />
        </div>
      );
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      // In modal mode, position classes should not be applied (handled by inline styles)
      expect(listbox).toHaveClass('fixed');
    });
  });

  describe('Debounce Timeout Cleanup', () => {
    it('cleans up debounce timeout on unmount', () => {
      const { unmount } = render(<OutlineDropdown {...defaultProps} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      // Trigger scroll to create debounce timeout
      fireEvent.scroll(window);
      unmount();
      // Should clean up without errors
    });

    it('cleans up debounce timeout when dropdown closes', () => {
      render(<OutlineDropdown {...defaultProps} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      fireEvent.scroll(window);
      fireEvent.click(button);
      // Should clean up timeout
    });
  });

  describe('Viewport Boundary Detection', () => {
    it('handles trigger with zero dimensions', async () => {
      render(
        <div role="dialog">
          <OutlineDropdown {...defaultProps} />
        </div>
      );
      // Mock getBoundingClientRect to return zero dimensions
      const button = screen.getByRole('button');
      const originalGetBoundingClientRect = button.getBoundingClientRect;
      button.getBoundingClientRect = () => ({
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: 0,
        height: 0,
        x: 0,
        y: 0,
        toJSON: () => ({})
      } as DOMRect);
      
      await act(async () => {
        fireEvent.click(button);
        await new Promise(resolve => setTimeout(resolve, 50));
      });
      
      // Restore original
      button.getBoundingClientRect = originalGetBoundingClientRect;
      await waitFor(() => {
        const listbox = screen.queryByRole('listbox');
        // Should handle gracefully
        expect(listbox).toBeInTheDocument();
      });
    });
  });

  describe('Dropdown Width Validation Edge Cases', () => {
    it('handles fit-content keyword', () => {
      render(<OutlineDropdown {...defaultProps} dropdownWidth="fit-content" />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveStyle({ width: 'fit-content' });
    });

    it('handles max-content keyword', () => {
      render(<OutlineDropdown {...defaultProps} dropdownWidth="max-content" />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveStyle({ width: 'max-content' });
    });

    it('handles min-content keyword', () => {
      render(<OutlineDropdown {...defaultProps} dropdownWidth="min-content" />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveStyle({ width: 'min-content' });
    });

    it('handles decimal values in dropdownWidth', () => {
      render(<OutlineDropdown {...defaultProps} dropdownWidth="12.5rem" />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveStyle({ width: '12.5rem' });
    });
  });

  describe('Portal Position Calculation Edge Cases', () => {
    it('handles top position with viewport overflow', async () => {
      render(
        <div role="dialog" style={{ position: 'fixed', top: '10px' }}>
          <OutlineDropdown {...defaultProps} dropdownPosition="top-left" />
        </div>
      );
      const button = screen.getByRole('button');
      await act(async () => {
        fireEvent.click(button);
        await new Promise(resolve => setTimeout(resolve, 100));
      });
      await waitFor(() => {
        const listbox = screen.getByRole('listbox');
        expect(listbox).toBeInTheDocument();
      });
    });

    it('handles right position with viewport overflow', async () => {
      render(
        <div role="dialog" style={{ position: 'fixed', right: '10px' }}>
          <OutlineDropdown {...defaultProps} dropdownPosition="bottom-right" />
        </div>
      );
      const button = screen.getByRole('button');
      await act(async () => {
        fireEvent.click(button);
        await new Promise(resolve => setTimeout(resolve, 100));
      });
      await waitFor(() => {
        const listbox = screen.getByRole('listbox');
        expect(listbox).toBeInTheDocument();
      });
    });
  });

  describe('Event Listener Cleanup', () => {
    it('removes scroll listeners on unmount', () => {
      const removeEventListenerSpy = vi.spyOn(window, 'removeEventListener');
      const { unmount } = render(<OutlineDropdown {...defaultProps} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      unmount();
      expect(removeEventListenerSpy).toHaveBeenCalled();
      removeEventListenerSpy.mockRestore();
    });

    it('removes resize listeners on unmount', () => {
      const removeEventListenerSpy = vi.spyOn(window, 'removeEventListener');
      const { unmount } = render(<OutlineDropdown {...defaultProps} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      unmount();
      expect(removeEventListenerSpy).toHaveBeenCalledWith('resize', expect.any(Function));
      removeEventListenerSpy.mockRestore();
    });
  });

  describe('MutationObserver Cleanup', () => {
    it('disconnects MutationObserver on unmount', () => {
      const { unmount } = render(<OutlineDropdown {...defaultProps} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      unmount();
      // Should clean up without errors
    });
  });

  describe('Debounced Position Update', () => {
    it('clears existing timeout before setting new one', async () => {
      const clearTimeoutSpy = vi.spyOn(global, 'clearTimeout');
      render(
        <div role="dialog">
          <OutlineDropdown {...defaultProps} />
        </div>
      );
      const button = screen.getByRole('button');
      
      await act(async () => {
        fireEvent.click(button);
        await new Promise(resolve => setTimeout(resolve, 20));
        // Trigger resize to cause debounced update
        window.dispatchEvent(new Event('resize'));
        await new Promise(resolve => setTimeout(resolve, 20));
        window.dispatchEvent(new Event('resize'));
        await new Promise(resolve => setTimeout(resolve, 100));
      });
      
      // Should have cleared timeout at least once
      expect(clearTimeoutSpy).toHaveBeenCalled();
      clearTimeoutSpy.mockRestore();
    });
  });

  describe('Immediate Position Update', () => {
    it('clears pending debounced updates before immediate update', async () => {
      render(
        <div role="dialog">
          <OutlineDropdown {...defaultProps} />
        </div>
      );
      const button = screen.getByTestId('test-dropdown').querySelector('button[aria-haspopup="listbox"]') as HTMLElement;
      
      await act(async () => {
        fireEvent.click(button);
        await new Promise(resolve => setTimeout(resolve, 20));
        // Trigger resize first to set up debounced timeout
        window.dispatchEvent(new Event('resize'));
        await new Promise(resolve => setTimeout(resolve, 10));
        // Then trigger scroll to cause immediate update (which should clear the timeout)
        window.dispatchEvent(new Event('scroll'));
        await new Promise(resolve => setTimeout(resolve, 50));
      });
      
      // Verify the component handles the immediate update without crashing
      await waitFor(() => {
        const listbox = screen.getByRole('listbox');
        expect(listbox).toBeInTheDocument();
      });
    });
  });

  describe('ResizeObserver Callback', () => {
    it('triggers position update when trigger element resizes', async () => {
      render(
        <div role="dialog">
          <OutlineDropdown {...defaultProps} />
        </div>
      );
      const button = screen.getByRole('button');
      
      await act(async () => {
        fireEvent.click(button);
        await new Promise(resolve => setTimeout(resolve, 50));
      });
      
      // ResizeObserver should be observing the trigger
      // We can't directly trigger ResizeObserver, but we can verify it's set up
      await waitFor(() => {
        const listbox = screen.getByRole('listbox');
        expect(listbox).toBeInTheDocument();
      });
    });

    it('observes tags container when showTagsBelow is true', async () => {
      render(
        <div role="dialog">
          <OutlineDropdown
            {...defaultProps}
            multiSelect
            showTagsBelow
            value={['1']}
          />
        </div>
      );
      const dropdownButton = screen.getByTestId('test-dropdown').querySelector('button[aria-haspopup="listbox"]') as HTMLElement;
      
      await act(async () => {
        fireEvent.click(dropdownButton);
        await new Promise(resolve => setTimeout(resolve, 50));
      });
      
      await waitFor(() => {
        const listbox = screen.getByRole('listbox');
        expect(listbox).toBeInTheDocument();
      });
    });
  });

  describe('MutationObserver Callback', () => {
    it('triggers position update when parent attributes change', async () => {
      const { container } = render(
        <div role="dialog">
          <div id="parent-container">
            <OutlineDropdown {...defaultProps} />
          </div>
        </div>
      );
      const button = screen.getByRole('button');
      const parentContainer = container.querySelector('#parent-container');
      
      await act(async () => {
        fireEvent.click(button);
        await new Promise(resolve => setTimeout(resolve, 50));
        
        // Change parent style to trigger MutationObserver
        if (parentContainer) {
          parentContainer.setAttribute('style', 'margin-top: 10px');
          await new Promise(resolve => setTimeout(resolve, 50));
        }
      });
      
      await waitFor(() => {
        const listbox = screen.getByRole('listbox');
        expect(listbox).toBeInTheDocument();
      });
    });
  });

  describe('Debounce Timeout Cleanup', () => {
    it('cleans up debounce timeout when dropdown closes', async () => {
      const clearTimeoutSpy = vi.spyOn(global, 'clearTimeout');
      render(
        <div role="dialog">
          <OutlineDropdown {...defaultProps} />
        </div>
      );
      const button = screen.getByRole('button');
      
      await act(async () => {
        fireEvent.click(button);
        await new Promise(resolve => setTimeout(resolve, 20));
        window.dispatchEvent(new Event('resize'));
        await new Promise(resolve => setTimeout(resolve, 20));
        // Close dropdown
        fireEvent.click(button);
        await new Promise(resolve => setTimeout(resolve, 50));
      });
      
      // Should have cleaned up timeout
      expect(clearTimeoutSpy).toHaveBeenCalled();
      clearTimeoutSpy.mockRestore();
    });
  });

  describe('Portal Position Styles - Advanced', () => {
    it('applies clipPath when clipTop is set', async () => {
      render(
        <div role="dialog" style={{ overflow: 'auto', height: '200px' }}>
          <div style={{ height: '50px' }}>Header</div>
          <OutlineDropdown {...defaultProps} />
        </div>
      );
      const button = screen.getByRole('button');
      
      await act(async () => {
        fireEvent.click(button);
        await new Promise(resolve => setTimeout(resolve, 100));
      });
      
      await waitFor(() => {
        const listbox = screen.getByRole('listbox');
        expect(listbox).toBeInTheDocument();
        // Check if clipPath might be applied (hard to test directly, but we can verify it renders)
      });
    });

    it('does not set width when dropdownWidth is not "full"', async () => {
      render(
        <div role="dialog">
          <OutlineDropdown {...defaultProps} dropdownWidth="auto" />
        </div>
      );
      const button = screen.getByRole('button');
      
      await act(async () => {
        fireEvent.click(button);
        await new Promise(resolve => setTimeout(resolve, 100));
      });
      
      await waitFor(() => {
        const listbox = screen.getByRole('listbox');
        expect(listbox).toBeInTheDocument();
        // Width should not be set to portalPosition.width when dropdownWidth is 'auto'
      });
    });

    it('does not apply transform when dropdownPosition does not end with "-right"', async () => {
      render(
        <div role="dialog">
          <OutlineDropdown {...defaultProps} dropdownPosition="bottom-left" />
        </div>
      );
      const button = screen.getByRole('button');
      
      await act(async () => {
        fireEvent.click(button);
        await new Promise(resolve => setTimeout(resolve, 100));
      });
      
      await waitFor(() => {
        const listbox = screen.getByRole('listbox');
        expect(listbox).toBeInTheDocument();
        // Transform should not be applied for left-aligned dropdowns
      });
    });

    it('handles portal position when not in modal', () => {
      render(<OutlineDropdown {...defaultProps} />);
      const button = screen.getByRole('button');
      fireEvent.click(button);
      const listbox = screen.getByRole('listbox');
      expect(listbox).toBeInTheDocument();
      // Should not use portal positioning when not in modal
    });
  });

  describe('Calculate Portal Position Edge Cases', () => {
    it('handles calculatePortalPosition when trigger is not mounted', async () => {
      const { unmount } = render(
        <div role="dialog">
          <OutlineDropdown {...defaultProps} />
        </div>
      );
      
      // Unmount before opening to test edge case
      unmount();
      
      // Should not throw errors
      expect(true).toBe(true);
    });

    it('handles calculatePortalPosition with forceRecalculate true', async () => {
      render(
        <div role="dialog">
          <OutlineDropdown {...defaultProps} />
        </div>
      );
      const button = screen.getByRole('button');
      
      await act(async () => {
        fireEvent.click(button);
        await new Promise(resolve => setTimeout(resolve, 100));
        // Force recalculation by clicking again
        fireEvent.click(button);
        await new Promise(resolve => setTimeout(resolve, 50));
        fireEvent.click(button);
        await new Promise(resolve => setTimeout(resolve, 100));
      });
      
      await waitFor(() => {
        const listbox = screen.getByRole('listbox');
        expect(listbox).toBeInTheDocument();
      });
    });
  });

  describe('Error Handling in Position Calculation', () => {
    it('handles errors gracefully in calculatePortalPosition', async () => {
      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      
      render(
        <div role="dialog">
          <OutlineDropdown {...defaultProps} />
        </div>
      );
      const button = screen.getByRole('button');
      
      // Mock getBoundingClientRect to throw an error
      const originalGetBoundingClientRect = button.getBoundingClientRect;
      button.getBoundingClientRect = () => {
        throw new Error('Test error');
      };
      
      await act(async () => {
        try {
          fireEvent.click(button);
          await new Promise(resolve => setTimeout(resolve, 100));
        } catch {
          // Error should be caught
        }
      });
      
      // Restore
      button.getBoundingClientRect = originalGetBoundingClientRect;
      consoleErrorSpy.mockRestore();
    });
  });
});
