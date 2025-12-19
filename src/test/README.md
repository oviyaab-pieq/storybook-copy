# Tree component tests – quick reference

This repository includes a comprehensive test suite for the `Tree` component (`src/components/common/Tree.tsx`). The suite validates selection modes, filtering, expansion, custom node templates, actions, accessibility attributes, and dynamic behaviors.

Run tests and coverage

```
npm run test:run -- -t Tree
npm run test:coverage -- -t Tree
```

Key coverage notes

- The mocked PrimeReact `Tree` is defined inside `src/test/Tree.test.tsx` and exposes triggers for handlers that are not naturally invoked by clicks (e.g., `onFilterValueChange`, `onExpand`, `onCollapse`, `onUnselect`, `onDragDrop`, `onContextMenuSelectionChange`).
- Coverage targets for `Tree.tsx` are ≥ 90% across statements/branches/functions/lines, currently 100%.

What is tested

- Selection modes: `single`, `multiple`, `checkbox`
- Node events: `onSelect`, `onContextMenu`, `onUnselect`
- Expansion: `expandedKeys` + `onToggle`, explicit expand/collapse triggers
- Filtering: `filter`, `filterPlaceholder`, `filterMode`, and `onFilterValueChange`
- Variants/sizes: `variant` and `size` class application
- Customization: `nodeTemplate`, `contentClassName`, `contentStyle`
- Actions area: custom actions via `nodeTemplate` using `Button` + `Modal` (the component no longer exposes built‑in action buttons)
- Misc: virtual scroll props are passed through (mock ensures render)

Linting tests

```
npm run lint
```

We import `@testing-library/jest-dom/vitest` at the top of `Tree.test.tsx` so Jest DOM matchers (e.g. `toBeInTheDocument`, `toHaveAttribute`) are recognized by Vitest + TypeScript.

# Testing Guide

Quick guide for testing React components with Vitest and React Testing Library.

## Quick Start

### Essential Commands
```bash
# Run all tests (watch mode)
npm run test

# Run tests once
npm run test:run

# Generate coverage report
npm run test:coverage
```

### Run Specific Tests
```bash
# Test specific file
npm run test:run Button.test.tsx

# Test files matching pattern
npm run test:run -- Button

# Test with verbose output
npm run test:run -- --reporter=verbose Button.test.tsx
```

## Testing Stack
- **Vitest**: ^3.2.4 - Fast test runner with Vite integration
- **React Testing Library**: ^16.3.0 - Component testing utilities
- **Jest DOM**: ^6.6.4 - DOM matchers and assertions
- **User Event**: ^14.6.1 - User interaction simulation
- **JSdom**: ^26.1.0 - DOM environment for testing
- **Coverage V8**: ^3.2.4 - Code coverage reporting

## Writing Tests

### Basic Test Template
```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom';
import Button from '../components/Button';

describe('Button', () => {
  it('renders with text', () => {
    render(<Button dataTestId="test-button">Click me</Button>);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('handles click events', () => {
    const handleClick = vi.fn();
    render(<Button dataTestId="test-button" onClick={handleClick}>Click me</Button>);
    
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

### Common Test Patterns

**Props Testing**
```typescript
it('applies custom className', () => {
  render(<Button dataTestId="test-button" className="custom-class">Click me</Button>);
  expect(screen.getByRole('button')).toHaveClass('custom-class');
});
```

**User Interactions**
```typescript
import userEvent from '@testing-library/user-event';

it('handles user input', async () => {
  const user = userEvent.setup();
  render(<OutlineInput dataTestId="test-input" />);
  
  await user.type(screen.getByTestId('test-input').querySelector('input')!, 'test value');
  expect(screen.getByTestId('test-input').querySelector('input')).toHaveValue('test value');
});
```

**Async Operations**
```typescript
it('shows loading state', async () => {
  render(<AsyncComponent />);
  expect(screen.getByText('Loading...')).toBeInTheDocument();
  
  await waitFor(() => {
    expect(screen.getByText('Data loaded')).toBeInTheDocument();
  });
});
```

## Best Practices

### 1. Data Test IDs (REQUIRED)
Every component MUST include `dataTestId?: string` prop:

```typescript
// Component
interface ButtonProps {
  dataTestId?: string;
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ dataTestId, children }) => (
  <button data-testid={dataTestId}>{children}</button>
);

// Test
it('renders with test id', () => {
  render(<Button dataTestId="test-button">Click me</Button>);
  expect(screen.getByTestId('test-button')).toBeInTheDocument();
});
```

### 2. Theme Testing
Test components with different themes and theme props:

```typescript
import { ThemeProvider } from '../contexts/ThemeContext';

// Test with global theme
it('renders with orange theme', () => {
  render(
    <ThemeProvider defaultThemeName="orange">
      <Button dataTestId="test-button">Orange Button</Button>
    </ThemeProvider>
  );
  expect(screen.getByTestId('test-button')).toBeInTheDocument();
});

// Test with black theme
it('renders with black theme', () => {
  render(
    <ThemeProvider defaultThemeName="black">
      <Button dataTestId="test-button">Black Button</Button>
    </ThemeProvider>
  );
  expect(screen.getByTestId('test-button')).toBeInTheDocument();
});

// Test with custom theme props
it('applies custom theme props', () => {
  render(
    <Button 
      dataTestId="test-button"
      primaryColor="#ff0000"
      primaryHoverColor="#cc0000"
      textColor="#ffffff"
    >
      Custom Button
    </Button>
  );
  
  const button = screen.getByTestId('test-button');
  expect(button).toHaveStyle('--primary: #ff0000');
  expect(button).toHaveStyle('--primary-hover: #cc0000');
  expect(button).toHaveStyle('--text-primary: #ffffff');
});
```

### 2. Test Organization
```typescript
describe('Button Component', () => {
  describe('Rendering', () => {
    it('should render with default props', () => {});
  });

  describe('Interactions', () => {
    it('should call onClick when clicked', () => {});
  });
});
```

### 3. Router Testing
```typescript
import { BrowserRouter } from 'react-router';

const RouterWrapper = ({ children }: { children: React.ReactNode }) => (
  <BrowserRouter>{children}</BrowserRouter>
);

it('renders with router context', () => {
  render(
    <RouterWrapper>
      <ComponentWithRouter />
    </RouterWrapper>
  );
});
```

## Common Issues & Solutions

**Element not found?**
- Check `data-testid` attributes
- Verify component needs router context
- Use `screen.debug()` to see DOM

**Async operations failing?**
- Use `waitFor()` for async operations
- Import: `import { waitFor } from '@testing-library/react'`

**Mock functions not working?**
```typescript
const mockFn = vi.fn();
// Use mockFn in your test
expect(mockFn).toHaveBeenCalledTimes(1);
```

## Component Test Examples

### PrimeTabView Component

The PrimeTabView component has comprehensive test coverage with 58 tests covering all aspects:

```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import PrimeTabView, { PrimeTabPanel } from '../components/common/PrimeTabView';

describe('PrimeTabView Component', () => {
  const mockPanels: PrimeTabPanel[] = [
    {
      id: 'tab1',
      header: 'Home',
      content: <div>Home Content</div>,
    },
    {
      id: 'tab2',
      header: 'Documents',
      content: <div>Documents Content</div>,
    },
  ];

  it('renders all panels', () => {
    render(<PrimeTabView panels={mockPanels} />);
    expect(screen.getByTestId('tab-panel-Home')).toBeInTheDocument();
    expect(screen.getByTestId('tab-panel-Documents')).toBeInTheDocument();
  });

  it('calls onTabChange when tab changes', () => {
    const handleTabChange = vi.fn();
    render(<PrimeTabView panels={mockPanels} onTabChange={handleTabChange} />);
    
    fireEvent.click(screen.getByTestId('tab-change-trigger'));
    expect(handleTabChange).toHaveBeenCalledTimes(1);
    expect(handleTabChange).toHaveBeenCalledWith(
      expect.objectContaining({ index: 1 })
    );
  });

  it('loads theme CSS dynamically', async () => {
    render(<PrimeTabView panels={mockPanels} themeName="orange" />);
    
    await waitFor(() => {
      const link = document.getElementById('pieq-primetabview-theme-css');
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute('href', 'https://cdn.pieq.ai/preprod/prime-react-themes/custom-orange/theme.css');
    });
  });
});
```

**Test Categories for PrimeTabView:**

1. **Rendering Tests** - Basic rendering, dataTestId, empty panels, all panels and content
2. **Panel Props** - Headers, custom header templates, disabled panels, closable panels, icons (React components and string classes), className, contentClassName, panel IDs as keys
3. **Active Tab Control** - Default activeIndex, custom activeIndex, onTabChange callback, onTabClose callback, optional handlers
4. **Styling and Customization** - Custom className, custom style, panelContainerClassName, panelContainerStyle, variant classes (default, bordered, pills, minimal), size classes (sm, md, lg), combined variant and size classes
5. **Scrollable** - Default scrollable state, enabling scrollable
6. **Accessibility** - aria-label, aria-labelledby, absence of aria attributes when not provided
7. **Theme Support** - Theme CSS loading with themeName prop, document data-theme observation, theme updates, observer cleanup, theme prop override behavior
8. **Theme Props** - Theme props through useThemeProps, combining theme styles with custom styles
9. **Icon Rendering** - Undefined icons, React element icons, string icons (PrimeIcons), other icon types
10. **Edge Cases** - Mixed ID types, very long panel arrays, complex content, rapid prop changes
11. **Memoization** - Variant class memoization, updating variant classes, updating size classes

**Key Coverage Notes:**
- The mocked PrimeReact `TabView` and `TabPanel` are defined inside `src/test/PrimeTabView.test.tsx` and expose triggers for handlers that are not naturally invoked by clicks (e.g., `onTabChange`, `onTabClose`).
- Coverage targets for `PrimeTabView.tsx` are comprehensive with 58 test cases covering all major functionality.
- Theme loading and observation are thoroughly tested with async/await patterns.

### TabNavigation Component

The TabNavigation component has comprehensive test coverage with 30 tests covering all aspects:

```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import TabNavigation from '../components/common/TabNavigation';

describe('TabNavigation Component', () => {
  const mockTabs = [
    { id: 'tab1', label: 'Tab 1' },
    { id: 'tab2', label: 'Tab 2' },
    { id: 'tab3', label: 'Tab 3' }
  ];

  it('renders all tabs with correct labels', () => {
    render(
      <TabNavigation
        dataTestId="test-tab-nav"
        tabs={mockTabs}
        activeTab="tab1"
        onTabChange={vi.fn()}
      />
    );
    
    expect(screen.getByText('Tab 1')).toBeInTheDocument();
    expect(screen.getByText('Tab 2')).toBeInTheDocument();
    expect(screen.getByText('Tab 3')).toBeInTheDocument();
  });

  it('highlights the active tab', () => {
    render(
      <TabNavigation
        dataTestId="test-tab-nav"
        tabs={mockTabs}
        activeTab="tab2"
        onTabChange={vi.fn()}
      />
    );
    
    const activeTab = screen.getByTestId('test-tab-nav-tab-tab2');
    expect(activeTab).toHaveClass('bg-white', 'text-gray-900', 'shadow-sm');
  });

  it('calls onTabChange when tab is clicked', () => {
    const mockOnTabChange = vi.fn();
    render(
      <TabNavigation
        dataTestId="test-tab-nav"
        tabs={mockTabs}
        activeTab="tab1"
        onTabChange={mockOnTabChange}
      />
    );
    
    fireEvent.click(screen.getByTestId('test-tab-nav-tab-tab2'));
    expect(mockOnTabChange).toHaveBeenCalledWith('tab2');
  });
});
```

### DataGrid Component

The DataGrid component has comprehensive test coverage with 317 test cases achieving 95%+ code coverage:

```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import DataGrid from '../components/common/DataGrid';
import { ColDef } from 'ag-grid-community';

describe('DataGrid Component', () => {
  const mockColumnDefs: ColDef[] = [
    { field: 'id', headerName: 'ID', width: 80 },
    { field: 'name', headerName: 'Name', width: 150 },
    { field: 'email', headerName: 'Email', width: 200 },
    { field: 'age', headerName: 'Age', width: 80, type: 'numericColumn' },
    { field: 'department', headerName: 'Department', width: 120 },
  ];

  const mockRowData = [
    { id: 1, name: 'John Doe', email: 'john@example.com', age: 30, department: 'Engineering' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 28, department: 'Marketing' },
  ];

  it('renders with minimal defaults (no search, filters, sorting, pagination)', () => {
    render(
      <DataGrid
        dataTestId="test-data-grid"
        rowData={mockRowData}
        columnDefs={mockColumnDefs}
        height="400px"
        // All features disabled by default
      />
    );
    
    expect(screen.getByTestId('test-data-grid')).toBeInTheDocument();
    // No search input should be present
    expect(screen.queryByPlaceholderText('Search...')).not.toBeInTheDocument();
  });

  it('handles editable cells with onCellValueChanged', () => {
    const mockOnCellValueChanged = vi.fn();
    render(
      <DataGrid
        dataTestId="editable-data-grid"
        rowData={mockRowData}
        columnDefs={mockColumnDefs}
        editable={true}
        onCellValueChanged={mockOnCellValueChanged}
      />
    );
    
    expect(screen.getByTestId('editable-data-grid')).toBeInTheDocument();
  });

  it('applies dynamic colors correctly', () => {
    render(
      <DataGrid
        dataTestId="colored-data-grid"
        rowData={mockRowData}
        columnDefs={mockColumnDefs}
        headerColor="#3b82f6"
        hoverColor="#dbeafe"
        cellEditColor="#10b981"
      />
    );
    
    const gridContainer = screen.getByTestId('colored-data-grid');
    expect(gridContainer).toHaveStyle('--ag-header-background-color: #3b82f6');
    expect(gridContainer).toHaveStyle('--ag-row-hover-color: #dbeafe');
    expect(gridContainer).toHaveStyle('--ag-cell-focus-border-color: #10b981');
  });
});
```

**Test Categories for DataGrid:**

1. **Rendering Tests** - Basic rendering with minimal defaults (no search, filters, sorting, pagination)
2. **Editable Functionality** - Cell editing, onCellValueChanged callback, validation
3. **Dynamic Colors** - Header, hover, and cell edit color customization
4. **Search & Filtering** - Search functionality, filter integration, custom filters (explicitly enabled)
5. **Pagination** - Page size, navigation, data pagination (explicitly enabled)
6. **Sorting & Resizing** - Column sorting, resizing, moving (explicitly enabled)
7. **Row Interactions** - Row hover, selection, click events
8. **Accessibility** - Keyboard navigation, screen reader support, ARIA attributes
9. **Performance** - Large datasets, efficient rendering, memory management
10. **Edge Cases** - Empty data, malformed data, error handling
11. **Integration** - AG Grid integration, module registration, event handling
12. **State Management** - Complex state scenarios, rapid changes, cleanup

**Key Testing Principles:**
- **Minimal Defaults**: All features (search, filters, sorting, pagination, column moving) are disabled by default
- **Explicit Enablement**: Features only work when explicitly enabled via props
- **Badge Integration**: Properly reuses the Badge component for status columns
- **Color Customization**: Dynamic header, hover, and cell edit colors
- **Editable Cells**: Click-to-edit functionality with change callbacks
- **Fixed Columns**: Column moving is disabled by default for minimal defaults
- **Auto-Sizing Columns**: When `autoSizeColumns={true}`, columns auto-size to fit content AND remain responsive to container width. Auto-sized widths are stored as `minWidth` to prevent content truncation. Columns automatically re-fit when container resizes.

### ContactInformationCard Component

The ContactInformationCard component has comprehensive test coverage with 50+ tests covering all dynamic features:

```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ContactInformationCard, { FieldGroup } from '../components/common/ContactInformationCard';

describe('ContactInformationCard Component', () => {
  const mockFormData = {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    phoneNumber: '5551234567'
  };

  it('renders with default fields', () => {
    render(
      <ContactInformationCard
        dataTestId="contact-form"
        formData={mockFormData}
        onInputChange={vi.fn()}
        onDropdownChange={vi.fn()}
      />
    );
    
    expect(screen.getByTestId('contact-form')).toBeInTheDocument();
    expect(screen.getByTestId('contact-form-firstName')).toBeInTheDocument();
    expect(screen.getByTestId('contact-form-email')).toBeInTheDocument();
  });

  it('handles dynamic field configuration', () => {
    const fieldConfigs: FieldGroup[] = [
      {
        id: 'personal-fields',
        fields: [
          { id: 'name', type: 'input', label: 'Full Name', variant: 'user', fullWidth: true }
        ]
      }
    ];

    render(
      <ContactInformationCard
        dataTestId="dynamic-form"
        formData={{ name: 'Jane' }}
        fieldConfigs={fieldConfigs}
        onInputChange={vi.fn()}
        onDropdownChange={vi.fn()}
      />
    );
    
    expect(screen.getByTestId('dynamic-form-name')).toBeInTheDocument();
  });

  it('renders section dividers with icons', () => {
    const fieldConfigs: FieldGroup[] = [
      {
        id: 'section-divider',
        fields: [],
        isSectionDivider: true,
        sectionTitle: 'Personal Info',
        sectionIcon: <User className="w-4 h-4" />
      }
    ];

    render(
      <ContactInformationCard
        dataTestId="sectioned-form"
        formData={{}}
        fieldConfigs={fieldConfigs}
        onInputChange={vi.fn()}
        onDropdownChange={vi.fn()}
      />
    );
    
    expect(screen.getByText('Personal Info')).toBeInTheDocument();
  });
});
```

### OutlineDropdown Component
The `OutlineDropdown` component has comprehensive test coverage with **217+ test cases** achieving **95%+ code coverage** across all metrics.

#### **Test Categories**

1. **Rendering Tests** - Basic rendering, label display, placeholder, dataTestId, empty states
2. **Single-Select Functionality** - Value selection, onChange callbacks, option display
3. **Multi-Select Functionality** - Multiple selection, tag display, count summary, immediate updates
4. **Section Headers** - Header rendering, non-selectable headers, filtering with headers
5. **Checkbox Support** - Checkbox display, selection state, visual feedback
6. **Search Functionality** - Search input, filtering, search callbacks, clearing search, search icon positioning, custom no results text
7. **Add New Feature** - Add new button, callback handling, styling
8. **Tag Display** - Tag rendering, maxTagsBeforeCount, count display, tag removal
9. **Tags Below** - Tags displayed below input, ResizeObserver integration
10. **Keyboard Navigation** - Arrow keys, Enter/Space, Escape, Home/End, type-ahead search
11. **Click Outside** - Dropdown closes on outside click, maintains state
12. **Modal Detection** - Detects modals by role/dataset, portal positioning, position recalculation
13. **Portal Positioning** - Fixed positioning in modals, position calculation, viewport boundaries
14. **Dropdown Width** - Full width, auto width, custom CSS values, validation
15. **Dropdown Position** - All four positions (top/bottom, left/right), transform application
16. **Z-Index** - Custom z-index, modal z-index, constants usage
17. **Size Variants** - Small, medium, large sizes
18. **State Variants** - Disabled, error, required states
19. **Variant Types** - Default, compact, with-elements variants
20. **Element Positioning** - Left/right element positions
21. **Value Updates** - Controlled/uncontrolled, array to single, single to array
22. **Options Edge Cases** - Empty options, undefined values, duplicate values
23. **Accessibility** - ARIA attributes, keyboard navigation, screen reader support
24. **Theme Props** - Theme customization, CSS variables, color application
25. **Event Handling** - Click events, keyboard events, search events
26. **Edge Cases** - Zero dimensions, unmounted triggers, invalid dropdownWidth
27. **Performance** - Debouncing, ResizeObserver cleanup, MutationObserver cleanup
28. **Search Icon** - Optional search icon with configurable position (left/right)
29. **No Results Text** - Customizable "No results found" message
30. **Select All/Clear All Visibility** - Buttons hidden when no selectable options available

#### **Key Test Features**

- **Comprehensive Coverage**: 217+ test cases covering all props, features, and edge cases
- **Modal Detection**: Tests verify modal detection by `role="dialog"`, `data-modal`, and z-index/overflow fallback
- **Portal Positioning**: Tests verify fixed positioning in modals with proper coordinate calculation
- **Viewport Boundaries**: Tests verify automatic position adjustment when near viewport edges
- **Tag Formatting**: Tests verify automatic formatting of labels with 2-4 letter codes
- **Accessibility**: Tests verify ARIA attributes, keyboard navigation, and screen reader support
- **Event Cleanup**: Tests verify proper cleanup of event listeners, observers, and timeouts
- **Edge Cases**: Tests handle zero dimensions, unmounted components, invalid values

#### **Run Tests**
```bash
# Run OutlineDropdown tests
npm run test:run -- OutlineDropdown

# Run with coverage
npm run test:coverage -- OutlineDropdown
```

### Notes: Textarea, FileUpload, ContactInformationCard

- **OutlineDropdown**: Tests cover single/multi-select, section headers, checkboxes, search, add new, tag display, modal detection, portal positioning, viewport boundaries, keyboard navigation, accessibility, search icon positioning, customizable no results text, Select All/Clear All visibility logic, and comprehensive edge cases. 217+ test cases with 95%+ coverage.
- **OutlineInput**: Tests cover custom input dimensions (inputWidth), masked inputs, icons, password visibility, date picker, file upload, validation states, and comprehensive edge cases. 1000+ test cases with 95%+ coverage.
- Textarea: Tests verify no focus border color change, inline border/background styling via CSS vars with fallbacks, size/state variants, extensive event coverage, accessibility attributes, resizable prop functionality ('both', 'vertical', 'horizontal', 'none'), and backgroundFillColor support.
- FileUpload: Tests cover drag-and-drop functionality, file validation (type and size), preview with remove buttons, multiple file support, disabled states, mouse interactions (hover effects), edge cases (empty files, files without extensions), and comprehensive accessibility features.
- ContactInformationCard: Tests cover dynamic field rendering, sectional layouts with dividers and icons, responsive grid system (1-12 columns), validation states (error, success, required), masked input handling (SSN, US phone), dropdown integration, and comprehensive form validation.

### FileUpload Component

The FileUpload component has comprehensive test coverage with 50+ tests achieving 80%+ code coverage across all metrics:

```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom';
import FileUpload from '../components/common/FileUpload';

describe('FileUpload Component', () => {
  const defaultProps = {
    dataTestId: 'file-upload-test',
    onFileSelected: vi.fn(),
  };

  it('renders with default props', () => {
    render(<FileUpload {...defaultProps} />);
    expect(screen.getByTestId('file-upload-test')).toBeInTheDocument();
  });

  it('handles drag and drop events', () => {
    render(<FileUpload {...defaultProps} />);
    const dropZone = screen.getByTestId('file-upload-test');
    
    fireEvent.dragEnter(dropZone);
    expect(dropZone).toHaveClass('border-blue-500', 'bg-blue-50');
    
    fireEvent.dragLeave(dropZone);
    expect(dropZone).not.toHaveClass('border-blue-500', 'bg-blue-50');
  });

  it('validates file types', async () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    render(<FileUpload {...defaultProps} accept=".txt" />);
    
    const fileInput = screen.getByTestId('file-upload-test');
    const file = new File(['test'], 'test.jpg', { type: 'image/jpeg' });
    
    fireEvent.change(fileInput, { target: { files: [file] } });
    
    await waitFor(() => {
      expect(alertSpy).toHaveBeenCalledWith('test.jpg: Invalid file type. Allowed: txt');
    });
    
    alertSpy.mockRestore();
  });

  it('validates file size', async () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    render(<FileUpload {...defaultProps} maxFileSize={1} />);
    
    const fileInput = screen.getByTestId('file-upload-test');
    const file = new File(['x'.repeat(2 * 1024 * 1024)], 'large.txt', { type: 'text/plain' });
    
    fireEvent.change(fileInput, { target: { files: [file] } });
    
    await waitFor(() => {
      expect(alertSpy).toHaveBeenCalledWith('large.txt: File size exceeds 1MB limit');
    });
    
    alertSpy.mockRestore();
  });

  it('handles multiple file selection', async () => {
    const onFileSelected = vi.fn();
    render(<FileUpload {...defaultProps} multiple={true} onFileSelected={onFileSelected} />);
    
    const fileInput = screen.getByTestId('file-upload-test');
    const file1 = new File(['test1'], 'test1.txt', { type: 'text/plain' });
    const file2 = new File(['test2'], 'test2.txt', { type: 'text/plain' });
    
    fireEvent.change(fileInput, { target: { files: [file1, file2] } });
    
    await waitFor(() => {
      expect(onFileSelected).toHaveBeenCalledWith([file1, file2]);
      expect(screen.getByText('test1.txt')).toBeInTheDocument();
      expect(screen.getByText('test2.txt')).toBeInTheDocument();
    });
  });

  it('handles file removal', async () => {
    const onFileSelected = vi.fn();
    render(<FileUpload {...defaultProps} onFileSelected={onFileSelected} />);
    
    const fileInput = screen.getByTestId('file-upload-test');
    const file = new File(['test'], 'test.txt', { type: 'text/plain' });
    
    fireEvent.change(fileInput, { target: { files: [file] } });
    
    await waitFor(() => {
      expect(screen.getByText('test.txt')).toBeInTheDocument();
    });
    
    const removeButton = screen.getByTestId('remove-file-0');
    fireEvent.click(removeButton);
    
    await waitFor(() => {
      expect(onFileSelected).toHaveBeenCalledWith(null);
      expect(screen.queryByText('test.txt')).not.toBeInTheDocument();
    });
  });

  it('handles disabled state', () => {
    render(<FileUpload {...defaultProps} disabled={true} />);
    const fileInput = screen.getByTestId('file-upload-test');
    expect(fileInput).toBeDisabled();
  });

  it('handles mouse interactions', () => {
    render(<FileUpload {...defaultProps} />);
    const dropZone = screen.getByTestId('file-upload-test');
    
    fireEvent.mouseEnter(dropZone);
    expect(dropZone).toHaveClass('border-gray-400');
    
    fireEvent.mouseLeave(dropZone);
    expect(dropZone).not.toHaveClass('border-gray-400');
  });
});
```

### Test Categories for FileUpload

1. **Rendering Tests** - Basic rendering, custom dataTestId, label display
2. **Drag & Drop Functionality** - Drag enter, leave, over, drop events with visual feedback
3. **File Selection** - Input change events, file handling, multiple file support
4. **File Validation** - Type validation, size validation, error messages
5. **File Preview** - File display, size formatting, remove buttons
6. **File Management** - Individual removal, remove all functionality
7. **User Interactions** - Browse button clicks, keyboard navigation
8. **Mouse Events** - Hover effects, visual feedback
9. **Disabled States** - Disabled file input, disabled interactions
10. **Edge Cases** - Empty files, files without extensions, validation errors
11. **Accessibility** - ARIA attributes, keyboard navigation, screen reader support
12. **Real-world Scenarios** - Document uploads, image uploads, mixed file types

### Test Categories for ContactInformationCard

1. **Rendering Tests** - Basic rendering, default fields, custom dataTestId
2. **Dynamic Field Configuration** - Custom field configs, field types, variants
3. **Sectional Layouts** - Section dividers, icons, images, titles
4. **Grid System** - Responsive columns (1-12), fullWidth fields
5. **Input Integration** - All OutlineInput variants, masking (SSN, US phone), validation states
6. **Dropdown Integration** - OutlineDropdown fields, options, search functionality
7. **Form Validation** - Error, success, required states, field validation
8. **User Interactions** - Input changes, dropdown selections, form submission
9. **Accessibility** - ARIA attributes, keyboard navigation, screen reader support
10. **Edge Cases** - Empty configs, missing data, invalid field types
11. **Real-world Scenarios** - Agent forms, contact forms, multi-section applications
12. **Performance** - Efficient rendering with many fields and sections

### Theme Testing Best Practices

#### **Global Theme Testing**
```typescript
import { ThemeProvider } from '../contexts/ThemeContext';

describe('Component Theme Integration', () => {
  it('renders with orange theme by default', () => {
    render(
      <ThemeProvider defaultThemeName="orange">
        <Button dataTestId="test-button">Orange Button</Button>
      </ThemeProvider>
    );
    expect(screen.getByTestId('test-button')).toBeInTheDocument();
  });

  it('renders with black theme', () => {
    render(
      <ThemeProvider defaultThemeName="black">
        <Button dataTestId="test-button">Black Button</Button>
      </ThemeProvider>
    );
    expect(screen.getByTestId('test-button')).toBeInTheDocument();
  });
});
```

#### **Component-Level Theme Props Testing**
```typescript
describe('Component Theme Props', () => {
  it('applies custom primary colors', () => {
    render(
      <Button 
        dataTestId="test-button"
        primaryColor="#ff0000"
        primaryHoverColor="#cc0000"
        textColor="#ffffff"
      >
        Custom Button
      </Button>
    );
    
    const button = screen.getByTestId('test-button');
    expect(button).toHaveStyle('--primary: #ff0000');
    expect(button).toHaveStyle('--primary-hover: #cc0000');
    expect(button).toHaveStyle('--text-primary: #ffffff');
  });

  it('applies custom background and border colors', () => {
    render(
      <OutlineInput 
        dataTestId="test-input"
        backgroundColor="#f0f0f0"
        borderColor="#333333"
        textColor="#000000"
        placeholder="Custom Input"
      />
    );
    
    const input = screen.getByTestId('test-input');
    expect(input).toHaveStyle('--bg-primary: #f0f0f0');
    expect(input).toHaveStyle('--input-border: #333333');
    expect(input).toHaveStyle('--text-primary: #000000');
  });
});
```

#### **Theme Context Testing**
```typescript
import { useTheme } from '../contexts/useTheme';

describe('Theme Context', () => {
  it('provides theme switching functionality', () => {
    const TestComponent = () => {
      const { theme, setTheme } = useTheme();
      return (
        <div>
          <span data-testid="current-theme">{theme}</span>
          <button onClick={() => setTheme('black')}>Switch to Black</button>
        </div>
      );
    };

    render(
      <ThemeProvider defaultThemeName="orange">
        <TestComponent />
      </ThemeProvider>
    );

    expect(screen.getByTestId('current-theme')).toHaveTextContent('orange');
    
    fireEvent.click(screen.getByText('Switch to Black'));
    expect(screen.getByTestId('current-theme')).toHaveTextContent('black');
  });
});
```

#### **CSS Variable Testing**
```typescript
describe('CSS Variable Application', () => {
  it('applies theme-specific CSS variables', () => {
    render(
      <ThemeProvider defaultThemeName="orange">
        <div data-testid="theme-container">
          <Button dataTestId="test-button">Test</Button>
        </div>
      </ThemeProvider>
    );

    const container = screen.getByTestId('theme-container');
    expect(container.closest('[data-theme]')).toHaveAttribute('data-theme', 'orange');
  });
});
```

### Test Categories for TabNavigation

1. **Rendering Tests** - Basic rendering, custom dataTestId, empty states
2. **Active Tab Styling** - Active/inactive states, hover effects
3. **User Interactions** - Click handling, keyboard navigation
4. **Custom Styling** - className and containerClassName props
5. **Responsive Design** - Mobile/desktop behavior, icon visibility
6. **Accessibility** - Button roles, focus management, data-testid attributes
7. **Edge Cases** - Special characters, empty labels, undefined states
8. **Real-world Scenarios** - Agent form tabs, rapid switching
9. **Performance** - Efficient rendering with many tabs

## Quick Reference

```typescript
// Common queries
screen.getByRole('button')
screen.getByTestId('test-id')
screen.getByText('text content')
screen.getByLabelText('label')

// Common assertions
expect(element).toBeInTheDocument()
expect(element).toHaveClass('class-name')
expect(element).toHaveValue('input value')
expect(mockFn).toHaveBeenCalledTimes(1)

// Common events
fireEvent.click(element)
fireEvent.change(input, { target: { value: 'text' } })
```

## Resources
- [Vitest Docs](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)

### Current Test Coverage

**Component Test Files:**
- `ActionsCellRenderer.test.tsx` - Dropdown actions for AG Grid cells with comprehensive interaction testing
- `Badge.test.tsx` - Status indicators and labels with styling and accessibility tests
- `Button.test.tsx` - All button variants and interactions with theme testing
- `Card.test.tsx` - Card component with auto-fill container and responsive layout tests
- `CommissionSplitTable.test.tsx` - Commission splits table with 100% coverage (155 tests), testing editable inputs, percentage display, totals calculation, validation color coding, cell renderers, and editors
- `ContactInformationCard.test.tsx` - Dynamic form component with configurable fields, sectional layouts, and comprehensive form validation
- `DataGrid.test.tsx` - Advanced AG Grid table with minimal defaults, editable cells, dynamic colors, and comprehensive features
- `DynamicTable.test.tsx` - Flexible HTML table component with 100% coverage (51 tests), testing custom cell renderers, row interactions, styling, row ID generation, and integration with custom components

- `ErrorBoundary.test.tsx` - Error boundary component with fallback UI testing
- `FileUpload.test.tsx` - Drag-and-drop file upload with validation, preview, and multiple file support
- `Header.test.tsx` - Application header component
- `Layout.test.tsx` - Main application layout
- `Modal.test.tsx` - Modal dialogs and forms with alert types and compositional patterns
- `Pages.test.tsx` - Page component integration tests
- `ProfileDropdown.test.tsx` - User profile dropdown
- `Sidebar.test.tsx` - Navigation sidebar
- `PrimeTabView.test.tsx` - Feature-rich tab navigation built on PrimeReact with dynamic theming, icons, closable tabs, and comprehensive test coverage (58 tests)
- `TabNavigation.test.tsx` - Tab navigation component with responsive design and accessibility
- `Textarea.test.tsx` - Textarea component with validation states and accessibility features
- `Toggle.test.tsx` - Custom iOS-style toggle component with controlled and uncontrolled states, disabled prop, custom color application, and theme integration.
- `Toast.test.tsx` - Notification system with context provider and positioning tests
- `themeUtils.test.tsx` - Theme utilities and context testing
- `utils.test.tsx` - Utility functions and helper methods

**Key Test Features:**
- **ActionsCellRenderer**: Dropdown actions for AG Grid cells with comprehensive interaction testing, including hover styling customization (`hoverBgRadius`, `hoverBgPadding`, `hoverBgColor`)
- **Badge**: Status indicators and labels with styling and accessibility tests
- **Button**: All button variants and interactions with theme testing
- **Card**: Auto-fill container and responsive layout tests with CardContainer integration
- **Calendar Input**: Required asterisk, popup positioning, Today/Clear actions
- **CommissionSplitTable**: 100% test coverage (155 tests) including dynamic column discovery, editable inputs, percentage display, totals calculation, validation color coding, cell renderers (CommissionSplitCellRenderer, TotalCellRenderer), cell editor (CommissionSplitCellEditor), value formatters/parsers, event handlers, edge cases, and useImperativeHandle methods
- **ContactInformationCard**: Dynamic field rendering, sectional layouts, responsive grids, validation states, masked inputs
- **DataGrid**: Advanced AG Grid integration, editable cells, dynamic colors, search, filtering, pagination, comprehensive feature testing
- **DynamicTable**: 100% test coverage (51 tests) including rendering with various data structures, custom cell renderers, row click handlers, cell and header styling, row ID generation (string, function, index), row class functions, edge cases (empty data, null values, missing fields), accessibility features, and integration with custom React components
- **Modal**: Alert types, form modals, confirmation dialogs with compositional patterns
- **ProfileDropdown**: User profile dropdown with authentication integration
- **Textarea**: All sizes, states, validation, and accessibility features
- **Toast**: Notification system with context provider, multiple types, and positioning tests
- **Theme Testing**: Global theme switching, component-level theme props, CSS variable application
- **FileUpload**: Drag-and-drop functionality, file validation (type and size), preview with remove buttons, multiple file support, disabled states, edge cases
- **PrimeTabView**: Feature-rich tab navigation with dynamic theming, icon support (React components and PrimeIcons), closable tabs, variants, sizes, accessibility, theme observation, and comprehensive edge case handling
- **Tab Navigation**: Responsive design, icon support, accessibility with keyboard navigation
- **Error Boundaries**: Error catching and fallback UI testing
- **Toggle:** Comprehensive tests for the custom iOS-style toggle, including state management, sizing, custom colors, and theme responsiveness.

# ProgressBar component tests – quick reference

The suite for `ProgressBar` (`src/components/common/ProgressBar.tsx`) covers rendering, value logic, styles, left element options, dot display, props, and edge cases.

## Run ProgressBar Tests

```
npm run test:run -- ProgressBar
npm run test:coverage -- ProgressBar
```

## What is tested

- Label rendering, text and dataTestId support
- Value and target display with conditional showValue, target formatting
- Custom colors for progress bar and badge
- Status badge text ("Par", etc.) and color overriding
- Dot display (showDot prop) and leftElement options (supports dot, button, icon, badge, none)
- Width styling with prop, className
- Size variants (labelSize, valueSize, targetSize)
- Value capping at 0–100, target-based percentage calculation
- Accessibility via dataTestId and semantic markup
- Subtitle, helperText, and all relevant props

## Edge Cases
- Handles negative and >100% values by capping
- Renders correctly if value or target are undefined
- Supports arbitrary leftElement ReactNode, with the round dot as the default Storybook left element.

## Storybook
- The ProgressBar stories demonstrate all controls, including the new default 'dot' left element.

## Example assertion
```typescript
import { render, screen } from '@testing-library/react';
import ProgressBar from '../components/common/ProgressBar';
// ...
it('renders dot when showDot is true', () => {
  const { container } = render(<ProgressBar label="Test" value={50} showDot dataTestId="progress-bar-test" />);
  const dot = container.querySelector('div[style*="transform: translate(-50%, -50%)"]');
  expect(dot).toBeInTheDocument();
});
```

## Coverage
Tests target 95%+ statements, branches, and functionality, covering all props, including dynamic left elements.