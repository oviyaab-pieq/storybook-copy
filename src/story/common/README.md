# Tree component – usage in Storybook

This document summarizes how to use the `Tree` component and how it integrates with the Storybook theme switcher and our UI primitives.

Getting the styles

- PrimeReact structure CSS is loaded by the component (`primereact.min.css`).
- The color theme is loaded dynamically at runtime based on either:
  - `themeName` prop: `orange | black | purple`, or
  - the global `data-theme` attribute that Storybook sets via the theme toolbar.
- Theme CSS files are served from `/themes/custom-orange/theme.css`, `/themes/custom-black/theme.css`, and `/themes/custom-purple/theme.css`.

Dynamic theming

```tsx
<Tree value={nodes} />                     // follows document.documentElement.dataset.theme
<Tree value={nodes} themeName="black" />   // force a theme for this instance
<Tree value={nodes} themeName="purple" />   // force a theme for this instance
```

Storybook controls

- Controls are limited to `value`, `selectionMode`, `filter`, and `loading` for clarity. Variant/size are not exposed in stories anymore.

Selections

```tsx
// single
<Tree selectionMode="single" selectionKeys={selectedKey} onSelectionChange={(e) => setSelectedKey(e.value as string)} />

// multiple / checkbox
<Tree selectionMode="multiple" selectionKeys={selectedKeys} onSelectionChange={(e) => setSelectedKeys(e.value as Record<string, boolean>)} />
<Tree selectionMode="checkbox" selectionKeys={selectedKeys} onSelectionChange={(e) => setSelectedKeys(e.value as Record<string, boolean>)} />
```

Actions area (right side)

- Build actions with `nodeTemplate` and your own `Button` + `Modal`. The previous `showActions` and built‑in action props have been removed for simplicity.

Example from stories

```tsx
// Right‑aligned text buttons (+ / delete) that open a Modal
nodeTemplate={(node) => (
  <div className="flex items-center justify-between w-full">
    <span>{node.label}</span>
    <div className="flex items-center gap-1">
      <Button dataTestId="tree-action-add" variant="text" onClick={(e) => { e.stopPropagation(); openModal(node); }}>
        <Plus size={14} />
      </Button>
      <Button dataTestId="tree-action-delete" variant="text" onClick={(e) => { e.stopPropagation(); openModal(node); }}>
        <Trash2 size={14} />
      </Button>
    </div>
  </div>
)}
```

Modal usage in stories

```tsx
<Modal isOpen={isOpen} onClose={close} dataTestId="tree-actions-modal" type="custom">
  <Modal.Header onClose={close}>
    <Modal.Title>Action</Modal.Title>
  </Modal.Header>
  <Modal.Body>
    <p className="text-sm text-gray-600">Node: <strong>{activeNode?.label}</strong></p>
  </Modal.Body>
  <Modal.Footer>
    <Button dataTestId="tree-modal-cancel" variant="outline" onClick={close}>Cancel</Button>
    <Button dataTestId="tree-modal-confirm" variant="contained" onClick={close}>Confirm</Button>
  </Modal.Footer>
  </Modal>
```

Testing & coverage

Use the focused commands for the `Tree` suite:

```
npm run test:run -- -t Tree
npm run test:coverage -- -t Tree
```

Coverage for `Tree.tsx` is ≥ 90% across all metrics (currently >96% lines/statements, 100% branches/functions).

# Storybook Guide

Quick guide for building and documenting UI components with Storybook.

## Current Storybook Stories

### Available Components (16 Total)
- **ActionsCellRenderer**: Dropdown actions for AG Grid table cells with configurable action items
- **Badge**: Status indicators, codes, and labels with customizable styling
- **BarChart**: Responsive bar chart with vertical/horizontal layouts and customization
- **Button**: All variants (contained, text, outline, cell), sizes, states, and interactions
- **Card**: Display cards with auto-fill container and responsive layout
- **ContactInformationCard**: Dynamic form component with configurable fields, sectional layouts, and comprehensive form validation
- **DataGrid**: Advanced AG Grid-based table with minimal defaults, editable cells, dynamic colors, and comprehensive features (search, filtering, pagination, column moving explicitly enabled)
- **DynamicTable**: Flexible HTML table component that accepts any custom components in cells, any row data structure, and any Lucid icons
- **ErrorBoundary**: Error boundary wrapper with fallback UI and error handling
- **FileUpload**: Drag-and-drop file upload with validation, preview, multiple file support, and comprehensive accessibility features
- **LineChart**: Responsive line chart with multiple lines and customization
- **Loading**: Flexible loading component with spinner and text, supports theme colors (orange, black, purple) via CSS variables
- **Modal**: Alert types (success, error, warning, info), confirmation dialogs, form modals, side panels (left/right), and compositional patterns
- **OutlineDropdown**: Advanced dropdown with floating label, single/multi-select, search, section headers, checkboxes, add new, modal detection, portal positioning, and comprehensive customization
- **OutlineInput**: Multi-variant input component with floating label
- **OutlineTextarea**: Multi-variant textarea component with floating label
- **PrimeTabView**: Feature-rich tab navigation built on PrimeReact with dynamic theming, icons, closable tabs, and multiple variants
- **ProfileDropdown**: User profile dropdown with authentication integration
- **ProgressBar**: Progress indicator with status and target support
- **TabNavigation**: Responsive tab navigation with icons, state management, and accessibility features
- **Textarea**: All sizes, states, validation, and accessibility features
- **Toast**: Notification system with context provider, multiple types (success, error, warning, info), and positioning options

### Tree (PrimeReact-based)
- A powerful hierarchical Tree built on PrimeReact with our theming and conveniences.
- Dynamic theme swapping tied to Storybook toolbar or override via prop.
- Rich examples in `Tree.stories.tsx`: basic, single/multiple/checkbox selection, filtering, variants, sizes, large dataset, drag & drop, context menu, custom styling, interactive controls, and actions with modal.

Props (high-level)
- `value?: TreeNodeData[]` — nodes to render.
- `selectionMode?: 'single' | 'multiple' | 'checkbox' | null` — selection behavior.
- `selectionKeys?` and `onSelectionChange?` — controlled selection state.
- `expandedKeys?` and `onToggle?` — controlled expansion state.
- `filter?`, `filterValue?`, `onFilterValueChange?` — filtering.
- `nodeTemplate?` — full control over row content.
- `variant?: 'default' | 'bordered' | 'striped' | 'compact'` and `size?: 'sm' | 'md' | 'lg'` — styling helpers.
- `showActions?: boolean`, `onAdd?`, `onDelete?`, `actionsColor?`, `actionAddIcon?`, `actionDeleteIcon?`, `actionIcons?` — right‑side actions (or compose your own with `nodeTemplate`).
- `themeName?: 'orange' | 'black' | 'purple'` — optional override; otherwise auto-follows Storybook `data-theme`.

Dynamic Theme
- The component injects a `<link id="pieq-tree-theme-css">` to `/themes/custom-<theme>/theme.css` and updates automatically when the Storybook toolbar theme changes.
- To force a theme for a single instance: `<Tree themeName="black" />`.
- When `themeName` is not provided, the component observes `document.documentElement.dataset.theme` and updates accordingly.

Actions Patterns
- Built-in actions (Add/Delete): enable with `showActions` and provide `onAdd`/`onDelete`. Swap icons via `actionAddIcon` / `actionDeleteIcon` (e.g., Lucide), or pass class names through `actionIcons`.
- Full custom row actions: set `showActions={false}` and add your own buttons in `nodeTemplate` (e.g., use your `Button` variant="text" to open a `Modal`).

Story snippets
```tsx
// Right-side actions using our Button (text variant) and Modal
<Tree
  value={nodes}
  nodeTemplate={(node) => (
    <div className="flex items-center justify-between w-full">
      <span>{node.label}</span>
      <div className="flex items-center gap-1">
        <Button dataTestId="tree-action-add" variant="text" onClick={(e) => { e.stopPropagation(); open(node); }}>
          <Plus size={14} />
        </Button>
        <Button dataTestId="tree-action-delete" variant="text" onClick={(e) => { e.stopPropagation(); remove(node); }}>
          <Trash2 size={14} />
        </Button>
      </div>
    </div>
  )}
/>
```

Testing
- Tree unit tests live in `src/test/Tree.test.tsx` (PrimeReact `Tree` is mocked). Coverage for `src/components/common/Tree.tsx` is 100% (statements/branches/functions/lines) with handler coverage and actions verified.

### Story Features
- **Interactive Controls**: Live prop editing and real-time testing
- **Accessibility**: ARIA attributes, keyboard navigation, and screen reader support demonstrations
- **Documentation**: Auto-generated component docs with usage examples

## Quick Start

### Essential Commands
```bash
# Start Storybook development server
npm run storybook
```

Storybook runs at `http://localhost:6006`

## What is Storybook?
- **Component isolation** - Develop components without full app context
- **Visual testing** - See all component states and variations
- **Living documentation** - Auto-generated docs that stay updated
- **Team collaboration** - Share component library with designers

## Our Storybook Philosophy: "One Dynamic Content, Many Variants"

We follow a specific pattern for creating stories that emphasizes:
- **One component** with **multiple story variants** showing different states
- **Dynamic content** that can be easily modified through Storybook controls
- **Comprehensive coverage** of all component states and use cases
- **Clean, organized** story structure that's easy to navigate

## Creating Stories

### File Structure
```
src/story/
└── common/           # UI components
    ├── ActionsCellRenderer.stories.tsx
    ├── AllVariants.stories.tsx
    ├── Badge.stories.tsx
    ├── Button.stories.tsx
    ├── Card.stories.tsx
    ├── CommissionSplitTable.stories.tsx
    ├── ContactInformationCard.stories.tsx
    ├── DataGrid.stories.tsx
    ├── DynamicTable.stories.tsx
    ├── ErrorBoundary.stories.tsx
    ├── FileUpload.stories.tsx
    ├── Modal.stories.tsx
    ├── OutlineDropdown.stories.tsx
    ├── OutlineInput.stories.tsx
    ├── OutlineTextarea.stories.tsx
    ├── PrimeTabView.stories.tsx
    ├── ProfileDropdown.stories.tsx
    ├── README.md
    ├── TabNavigation.stories.tsx
    ├── Textarea.stories.tsx
    └── Toast.stories.tsx

### Notes for Textarea, FileUpload, and Toast

- Textarea: No focus color change; uses CSS variables with fallbacks for border/background via inline styles. Supports `resizable` prop for manual resizing ('both', 'vertical', 'horizontal', 'none') and `backgroundFillColor` for custom background fill. Always pass `dataTestId`.
- FileUpload: Supports drag-and-drop with visual feedback, file validation (type and size), preview with remove functionality, and multiple file support. Validation errors show via browser alert. Always pass `dataTestId`.
- Toast: Requires `ToastProvider` wrapper for context. Use `useToast` hook for programmatic control. Supports multiple positions and auto-dismiss with manual close option.

## Available Stories

### Toggle Component (PrimeReact InputSwitch)
The `Toggle` component wraps PrimeReact's `InputSwitch` and follows the same dynamic theme mechanism as `Tree`.

Key points
- Dynamic theme CSS is loaded from `/themes/custom-{orange|black|purple}/theme.css` and follows Storybook toolbar theme (`data-theme`) unless overridden via `themeName` prop.
- Sizes use a scale transform for consistent visual change: `sm` = 0.7, `md` = 0.9, `lg` = 1.1.
- Label positioning supported: `left`, `right`, `top`, `bottom`.

### Stories

-   **Default:** Uncontrolled toggle following global theme.
-   **Disabled:** Non-interactive state.
-   **Sizes:** `sm`, `md`, `lg` visual scaling.
-   **Label Positions:** `left`, `right`, `top`, `bottom`.
-   **Controlled:** External state management with boolean `onChange`.
-   **ThemeOverride:** Force orange/black/purple via `themeName` per instance.

### Example

```tsx
import type { Meta, StoryObj } from '@storybook/react-vite';
import Toggle from '../../components/common/Toggle';

const meta: Meta<typeof Toggle> = {
  title: 'Components/Toggle',
  component: Toggle,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    dataTestId: 'toggle-default',
    label: 'Default Toggle',
  },
};

export const Sizes: Story = {
  args: {
    dataTestId: 'toggle-sizes',
    label: 'Large Toggle',
    size: 'lg',
  },
};

export const ThemeOverride: Story = {
  args: {
    dataTestId: 'toggle-themed',
    label: 'Orange Themed Toggle',
    themeName: 'orange',
    defaultChecked: true,
  },
};
```

### ActionsCellRenderer
A reusable dropdown actions component designed for AG Grid table cells. Displays a trigger button that opens a dropdown menu with configurable actions. The menu can be aligned relative to the trigger button (left, center, or right).
**Props:**
- `actions` (ActionItem[]) - Array of action items to display
- `buttonIcon?` (React.ReactNode) - Custom icon for trigger button (default: MoreVertical)
- `iconOrientation?` ('horizontal' | 'vertical', default: 'horizontal') - Icon orientation
- `iconColor?` (string) - Color for the icon
- `buttonClassName?` (string) - Additional CSS classes for trigger button
- `dataTestId?` (string) - Test ID for the trigger button
- `headerTitle?` (string) - Optional header title displayed at the top of the dropdown
- `headerBadge?` (string | number) - Optional header badge displayed on the right side of the header
- `headerLogo?` (React.ReactNode) - Optional header logo displayed on the right side of the header (takes priority over badge)
- `headerPadding?` (string) - Optional header padding class (defaults to 'px-3 py-2')
- `headerGap?` (string) - Optional gap between header title and badge/logo
- `maxHeight?` (string | number) - Optional max height for the dropdown list
- `dropdownWidth?` (string | number) - Optional width for the dropdown menu
- `menuAlignment?` ('left' | 'center' | 'right', default: 'right') - Menu alignment relative to the trigger button
- `hoverBgRadius?` ('none' | 'rounded' | 'curved' | 'circular') - Controls border-radius of the hover background (defaults to 'none')
- `hoverBgPadding?` ('p-1' | 'p-2' | 'p-3') - Controls padding applied when the hover background appears
- `hoverBgColor?` (string) - Controls the background color + opacity during hover
- `hoverBgRadius?` ('none' | 'rounded' | 'curved' | 'circular', default: 'none') - Border radius of hover background
- `hoverBgPadding?` ('p-1' | 'p-2' | 'p-3') - Padding of hover background
- `hoverBgColor?` (string) - Background color on hover (Tailwind class or color value)
**ActionItem Interface:**
- `text` (string) - Text label for the action
- `icon?` (React.ReactNode) - Optional icon to display
- `onClick` (() => void) - Function to call when clicked
- `className?` (string) - Additional CSS classes for styling
**Menu Alignment:**
- `'left'` - Menu opens on the left side of the trigger (menu right edge aligns with button left edge)
- `'center'` - Menu opens centered relative to the trigger (menu center aligns with button center)
- `'right'` - Menu opens on the right side of the trigger (default, menu left edge aligns with button left edge)
**Example Usage:**
```typescript
import { Edit, Eye, Trash2 } from 'lucide-react';
import ActionsCellRenderer from '../../components/common/ActionsCellRenderer';
const actions = [
  {
    text: 'View',
    icon: <Eye className="w-4 h-4" />,
    onClick: () => {}
  },
  {
    text: 'Edit',
    icon: <Edit className="w-4 h-4" />,
    onClick: () => {}
  },
  {
    text: 'Delete',
    icon: <Trash2 className="w-4 h-4" />,
    onClick: () => {},
    className: 'text-red-600 hover:bg-red-50'
  }
];
// Right alignment (default)
<ActionsCellRenderer
  actions={actions}
  menuAlignment="right"
  dataTestId="user-actions"
/>

// Left alignment
<ActionsCellRenderer
  actions={actions}
  menuAlignment="left"
  dataTestId="user-actions-left"
/>

// Center alignment
<ActionsCellRenderer
  actions={actions}
  menuAlignment="center"
  dataTestId="user-actions-center"
/>
```
**In AG Grid Column Definition:**
```typescript
{
  field: 'actions',
  headerName: 'Actions',
  cellRenderer: () => <ActionsCellRenderer actions={userActions} menuAlignment="left" />,
  sortable: false,
  filter: false
}
```
### Badge
A reusable Badge component for displaying status indicators, codes, or labels with consistent styling.
**Props:**
- `text` (string) - The text content to display in the badge
- `icon?` (ReactNode) - Optional icon rendered before the text. Margin is automatically applied when text is present.
- `className?` (string) - Additional Tailwind CSS classes for custom styling
**Example Usage:**
```typescript
import Badge from '../../components/common/Badge';
import { Star } from 'lucide-react';
// Status badge with custom colors
<Badge
  text="Active"
  className="bg-green-100 text-green-800 border-green-200"
/>
// Code badge
<Badge
  text="ADMIN"
  className="bg-blue-100 text-blue-800 border-blue-200"
/>
// Warning badge
<Badge
  text="Pending"
  className="bg-yellow-100 text-yellow-800 border-yellow-200"
/>
// Badge with icon
<Badge
  text="Approved"
  icon={<Star className="w-3 h-3" aria-hidden="true" />}
  className="bg-green-100 text-green-800 border-green-200"
/>;
```
**Common Badge Styles:**
```typescript
// Status indicators
const statusStyles = {
  active: 'bg-green-100 text-green-800 border-green-200',
  inactive: 'bg-gray-100 text-gray-800 border-gray-200',
  pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  error: 'bg-red-100 text-red-800 border-red-200'
};
// In table cell renderer
cellRenderer: (params) => (
  <Badge
    text={params.value}
    className={statusStyles[params.value.toLowerCase()]}
  />
)
```
### DataGrid
An advanced DataGrid component built on AG Grid with minimal defaults, editable cells, dynamic colors, and comprehensive features. All advanced features (search, filters, sorting, pagination) must be explicitly enabled.
**Props:**
- `dataTestId` (string) - Required test identifier
- `rowData` (Record<string, unknown>[]) - Array of data objects to display
- `columnDefs` (ColDef[]) - AG Grid column definitions
- `height?` (string) - Grid height (CSS string or number)
- `enableSearch?` (boolean) - Enable search functionality
- `searchPlaceholder?` (string) - Placeholder text for search input
- `enablePagination?` (boolean) - Enable pagination
- `pageSize?` (number) - Number of rows per page
- `enableSorting?` (boolean) - Enable column sorting
- `enableFiltering?` (boolean) - Enable column filtering
- `enableColumnResize?` (boolean) - Enable column resizing
- `enableColumnMoving?` (boolean) - Enable column moving
- `enableRowHover?` (boolean) - Enable row hover effects
- `enableRowSelection?` (boolean) - Enable row selection
- `editable?` (boolean) - Enable cell editing
- `headerColor?` (string) - Custom header background color
- `hoverColor?` (string) - Custom row hover color
- `cellEditColor?` (string) - Custom cell editing highlight color
- `onCellValueChanged?` (function) - Cell value change handler
- `onRowClicked?` (function) - Row click handler
- `onSelectionChanged?` (function) - Selection change handler
- `className?` (string) - Additional CSS classes
- `autoSizeColumns?` (boolean) - Auto-size columns to fit content while remaining responsive to container width
- `autoSizeSkipHeader?` (boolean) - When autoSizeColumns is true, skip header in size calculation (default: false = includes both header and body)
- `columnWidths?` (Record<string, number>) - Column-specific widths in pixels (field -> width mapping). Columns with explicit widths will not use flex or auto-sizing.
**Filter Configuration:**
```typescript
interface FilterConfig {
  field: string;
  placeholder: string;
  options: { value: string; label: string }[];
}
```
**Example Usage:**
```typescript
import { ColDef } from 'ag-grid-community';
import DataGrid from '../../components/common/DataGrid';
import Badge from '../../components/common/Badge';
import ActionsCellRenderer from '../../components/common/ActionsCellRenderer';
const userData = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Inactive' }
];
const columnDefs: ColDef[] = [
  { field: 'name', headerName: 'Name', flex: 1.5 },
  { field: 'email', headerName: 'Email', flex: 2 },
  { field: 'role', headerName: 'Role', flex: 1 },
  {
    field: 'status',
    headerName: 'Status',
    flex: 1,
    cellRenderer: (params) => (
      <Badge
        text={params.value}
        className={params.value === 'Active'
          ? 'bg-green-100 text-green-800 border-green-200'
          : 'bg-gray-100 text-gray-800 border-gray-200'
        }
      />
    )
  },
  {
    field: 'actions',
    headerName: 'Actions',
    cellRenderer: () => <ActionsCellRenderer actions={userActions} />,
    sortable: false,
    filter: false
  }
];
<DataGrid
  dataTestId="user-data-grid"
  rowData={userData}
  columnDefs={columnDefs}
  height="500px"
  // Minimal defaults - no search, filters, sorting, pagination
  // Features must be explicitly enabled:
  // enableSearch={true}
  // enablePagination={true}
  // enableSorting={true}
  // enableFiltering={true}
  // editable={true}
  // headerColor="#3b82f6"
  // hoverColor="#dbeafe"
  // cellEditColor="#10b981"
  // autoSizeColumns={true}  // Auto-size columns to fit content while remaining responsive to container width
  // autoSizeSkipHeader={false}  // Include both header and body in sizing (default)
  // columnWidths={{ id: 80, name: 250 }}  // Custom column widths in pixels (explicit widths take precedence)
/>
```
**Available Stories:**
- **Default** - Minimal DataGrid with no extra features (default behavior, fixed columns)
- **WithPagination** - Paginated data with custom page sizes (explicitly enabled, fixed columns)
- **WithSearch** - Search functionality with custom placeholders (explicitly enabled, fixed columns)
- **WithBadges** - Status indicators with custom badge styling and filters (explicitly enabled, fixed columns)
- **WithActions** - Actions column with dropdown menus (explicitly enabled, fixed columns)
- **Editable** - Editable cells with minimal defaults (explicitly enabled, fixed columns)
- **ColorCustomization** - Dynamic colors with minimal defaults (explicitly enabled, fixed columns)
- **Advanced** - Advanced features with pagination, sorting, filtering, resizing (fixed columns)
- **WithDynamicRowHeight** - Custom row heights based on content
- **LargeDataset** - Performance testing with large datasets
- **LoadingState** - Loading states and skeleton screens
- **NoData** - Empty state handling and messaging

#### Lazy Loading

- Stories include a lazy loading variant using the infinite row model. Configure `visibleRows` and `loadableRows` (default 5 each). Initially only `visibleRows` render; additional rows fetch on scroll and remain cached when scrolling back.

#### Zustand Store

- All DataGrid stories source their data from a shared Zustand cache (500 rows) to keep examples consistent and performant.

**Story Features:**
- **Interactive Controls** - Real-time color customization, editable toggles, feature toggles
- **Dynamic Colors** - Header, hover, and cell edit color customization with immediate visual feedback
- **Comprehensive Testing** - All features demonstrated with working examples
- **Accessibility** - Keyboard navigation, screen reader support, ARIA attributes
- **Performance** - Large dataset handling, efficient rendering, memory management

### DynamicTable Component
A flexible HTML table component that accepts any custom components in cells, any row data structure, and any Lucid icons. Perfect for building custom tables from external projects.

**Props:**
- `data` (Record<string, unknown>[]) - Array of row data objects with any structure
- `columns` (DynamicColumnDef[]) - Column definitions with custom cell renderers
- `onCellValueChange?` (function) - Callback when cell value changes
- `onRowClick?` (function) - Callback when row is clicked
- `showBorder?` (boolean) - Show/hide outer border (default: false)
- `rowHeight?` (number) - Row height in pixels (default: 60)
- `headerHeight?` (number) - Header height in pixels (default: 48)
- `className?` (string) - Additional CSS classes
- `style?` (React.CSSProperties) - Additional inline styles
- `getRowId?` (string | function) - Row ID field name or function
- `getRowClass?` (function) - Custom row class function
- `dataTestId?` (string) - Test identifier (default: 'dynamic-table')

**Column Definition (DynamicColumnDef):**
- `field` (string) - Field name in row data (required)
- `headerName?` (string) - Column header text (defaults to field name)
- `width?` (number) - Column width in pixels
- `cellRenderer?` (function) - Custom cell renderer: `(value, rowData, rowIndex) => React.ReactNode`
- `cellStyle?` (object | function) - Static or dynamic cell styles
- `headerStyle?` (object) - Header cell styles
- `editable?` (boolean) - Whether column is editable

**Example Usage:**
```typescript
import DynamicTable, { DynamicColumnDef } from '../../components/common/DynamicTable';
import OutlineInput from '../../components/common/OutlineInput';
import OutlineDropdown from '../../components/common/OutlineDropdown';
import { Edit, Trash2 } from 'lucide-react';

const columns: DynamicColumnDef[] = [
  {
    field: 'order',
    headerName: 'Order',
    width: 80,
    cellRenderer: (value) => <span>{value as number}</span>
  },
  {
    field: 'role',
    headerName: 'Role',
    width: 150,
    cellRenderer: (value, rowData) => (
      <OutlineDropdown
        dataTestId={`role-${rowData.id}`}
        options={roleOptions}
        value={value as string}
        onChange={(val) => handleChange(rowData.id, 'role', val)}
        size="sm"
      />
    )
  },
  {
    field: 'name',
    headerName: 'Name',
    width: 200,
    cellRenderer: (value, rowData) => (
      <OutlineInput
        dataTestId={`name-${rowData.id}`}
        value={value as string}
        onChange={(e) => handleChange(rowData.id, 'name', e.target.value)}
        size="sm"
      />
    )
  }
];

const data = [
  { id: '1', order: 1, role: 'Agency', name: 'Main Line Business' },
  { id: '2', order: 2, role: 'Sales Leader', name: 'John Doe' },
];

<DynamicTable
  data={data}
  columns={columns}
  onCellValueChange={(rowId, field, value) => {
    console.log(`Row ${rowId}, field ${field} changed to ${value}`);
  }}
  showBorder={true}
  getRowId="id"
  dataTestId="commission-table"
/>
```

**Available Stories:**
- **CommissionSplitHierarchy** - Commission split table with OutlineDropdown and OutlineInput components
- **WithIcons** - Table with Lucid icons (Edit, Eye, Trash2) in cells
- **MixedComponents** - Table combining OutlineInput and OutlineDropdown in different columns
- **WithDatePickers** - Table with OutlineInput components configured as date pickers
- **WithTextareas** - Table with OutlineTextarea components for multi-line text input
- **WithToggles** - Table with Toggle components for boolean values
- **WithBadges** - Table with Badge components for status display
- **WithFileUploads** - Table with file upload functionality
- **Comprehensive** - Table demonstrating all field component types together

**Key Features:**
- **Custom Cell Renderers** - Use any React component in table cells
- **Flexible Data Structure** - Accepts any row data structure
- **Row Interactions** - Click handlers and custom row styling
- **Dynamic Styling** - Custom styles for cells, headers, and rows
- **Accessibility** - Proper HTML table structure with semantic elements
- **Performance** - Efficient rendering with large datasets

### FileUpload Component
A comprehensive file upload component with drag-and-drop support, file validation, preview functionality, and multiple file handling capabilities.

**Props:**
- `dataTestId` (string) - Required test identifier
- `label?` (string) - Upload area label
- `accept?` (string) - Accepted file types (default: "*")
- `multiple?` (boolean) - Allow multiple files (default: false)
- `maxSize?` (number) - Maximum file size in MB (default: 500)
- `onFileSelected?` (function) - File selection callback
- `disabled?` (boolean) - Disabled state
- `error?` (boolean) - Error state styling
- `success?` (boolean) - Success state styling
- `placeholder?` (string) - Custom placeholder text
- `helperText?` (string) - Helper text below upload area
- `showFileSize?` (boolean) - Show file size in preview (default: true)
- `showRemoveButton?` (boolean) - Show remove button for files (default: true)
- `className?` (string) - Additional CSS classes
- `containerClassName?` (string) - Container CSS classes

**Example Usage:**
```typescript
import type { Meta, StoryObj } from '@storybook/react-vite';
import FileUpload from '../../components/common/FileUpload';

const meta: Meta<typeof FileUpload> = {
  title: 'Components/FileUpload',
  component: FileUpload,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    accept: {
      control: 'text',
      description: 'Accepted file types (e.g., ".pdf,.doc,.docx")',
    },
    multiple: {
      control: 'boolean',
      description: 'Allow multiple file selection',
    },
    maxSize: {
      control: { type: 'number', min: 1, max: 1000, step: 1 },
      description: 'Maximum file size in MB',
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled state',
    },
    error: {
      control: 'boolean',
      description: 'Error state styling',
    },
    success: {
      control: 'boolean',
      description: 'Success state styling',
    },
    showFileSize: {
      control: 'boolean',
      description: 'Show file size in preview',
    },
    showRemoveButton: {
      control: 'boolean',
      description: 'Show remove button for files',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic variants
export const Default: Story = {
  args: {
    dataTestId: 'default-file-upload',
    label: 'Upload File',
    placeholder: 'Drag and drop your file here',
  },
};

export const MultipleFiles: Story = {
  args: {
    dataTestId: 'multiple-file-upload',
    label: 'Upload Multiple Files',
    multiple: true,
    maxSize: 10,
    placeholder: 'Drag and drop your files here',
  },
};

export const DocumentUpload: Story = {
  args: {
    dataTestId: 'document-upload',
    label: 'Upload Document',
    accept: '.pdf,.doc,.docx',
    maxSize: 5,
    helperText: 'PDF and Word documents only. Maximum 5MB.',
  },
};

export const ImageUpload: Story = {
  args: {
    dataTestId: 'image-upload',
    label: 'Upload Image',
    accept: '.jpg,.jpeg,.png,.gif',
    maxSize: 2,
    multiple: false,
    helperText: 'Images only. Maximum 2MB.',
  },
};

// States
export const Error: Story = {
  args: {
    dataTestId: 'error-file-upload',
    label: 'Upload File',
    error: true,
    helperText: 'Please upload a valid file',
  },
};

export const Success: Story = {
  args: {
    dataTestId: 'success-file-upload',
    label: 'Upload File',
    success: true,
    helperText: 'File uploaded successfully',
  },
};

export const Disabled: Story = {
  args: {
    dataTestId: 'disabled-file-upload',
    label: 'Upload File',
    disabled: true,
    helperText: 'File upload is currently disabled',
  },
};

// Without preview features
export const NoPreview: Story = {
  args: {
    dataTestId: 'no-preview-upload',
    label: 'Upload File',
    showFileSize: false,
    showRemoveButton: false,
    helperText: 'Files will be processed automatically',
  },
};
```

**Available Stories:**
- **Default**: Basic file upload with single file support
- **MultipleFiles**: Multiple file upload with file management
- **DocumentUpload**: Document-specific upload with validation
- **ImageUpload**: Image-specific upload with size limits
- **Error**: File upload in error state
- **Success**: File upload in success state
- **Disabled**: Disabled file upload state
- **NoPreview**: File upload without preview features

**Key Features:**
- **Drag & Drop**: Full drag-and-drop support with visual feedback
- **File Validation**: Type and size validation with error messages
- **File Preview**: Shows selected files with name and size
- **Multiple Files**: Support for single or multiple file selection
- **Remove Files**: Individual file removal and "Remove All" functionality
- **Accessibility**: Full keyboard navigation and screen reader support
- **Custom Styling**: Error, success, and disabled states
- **File Types**: Configurable accepted file types with wildcard support
- **Mouse Interactions**: Hover effects and visual feedback
- **Edge Cases**: Handles empty files, files without extensions, and validation errors

### ContactInformationCard Component
A dynamic form component with configurable fields, sectional layouts, and comprehensive form validation capabilities.

**Key Props:**
- `dataTestId` (string) - Required test identifier
- `formData` (Record<string, string>) - Form data object
- `onInputChange` (function) - Input change handler
- `onDropdownChange` (function) - Dropdown change handler
- `title?` (string) - Form title
- `fieldConfigs?` (FieldGroup[]) - Custom field configuration
- `size?` (sm|md|lg) - Form size

**FieldConfig Interface:**
- `id` (string) - Unique field identifier
- `type` ('input' | 'dropdown') - Field type
- `label` (string) - Field label
- `variant?` (string) - Input variant (user, email, phone, calendar, etc.)
- `mask?` ('none' | 'ssn' | 'us-phone') - Input masking
- `gridCols?` (1|2|3|4|6|12) - Grid column span
- `fullWidth?` (boolean) - Full width field

**FieldGroup Interface:**
- `id` (string) - Unique group identifier
- `fields` (FieldConfig[]) - Array of field configurations
- `sectionTitle?` (string) - Section heading text
- `sectionIcon?` (ReactNode) - Section icon
- `isSectionDivider?` (boolean) - Render as section divider

**Example Usage:**
```typescript
import ContactInformationCard from '../../components/common/ContactInformationCard';
import { User } from 'lucide-react';

// Basic usage with default fields
<ContactInformationCard
  dataTestId="contact-form"
  title="Contact Information"
  icon={<User className="w-4 h-4" />}
  formData={{
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phoneNumber: '5551234567'
  }}
  onInputChange={(field, value) => {}}
  onDropdownChange={(field, value) => {}}
/>

// Custom field configuration
<ContactInformationCard
  dataTestId="dynamic-form"
  title="Dynamic Form"
  formData={{ name: 'Jane', email: 'jane@example.com' }}
  fieldConfigs={[
    {
      id: 'personal-section',
      fields: [],
      isSectionDivider: true,
      sectionTitle: 'Personal Information',
      sectionIcon: <User className="w-4 h-4" />
    },
    {
      id: 'personal-fields',
      fields: [
        {
          id: 'name',
          type: 'input',
          label: 'Full Name *',
          variant: 'user',
          placeholder: 'Enter full name',
          fullWidth: true
        },
        {
          id: 'email',
          type: 'input',
          label: 'Email Address *',
          variant: 'email',
          placeholder: 'Enter email',
          fullWidth: true
        }
      ]
    }
  ]}
  onInputChange={(field, value) => {}}
  onDropdownChange={(field, value) => {}}
/>
```

**Available Stories:**
- **Default**: Basic form with 8 default fields
- **DynamicFields**: Custom field configuration with sections
- **MinimalFields**: Simple form with essential fields only
- **ExtendedFields**: Comprehensive form with calendar and address fields

**Key Features:**
- Configurable fields with OutlineInput and OutlineDropdown components
- Sectional layouts with dividers and icons
- Responsive grid system (1-12 columns)
- Validation states (error, success, required)
- Full accessibility support

### Button Component
A versatile button component with multiple variants, sizes, states, and interactive features.

**Props:**
- `dataTestId` (string) - Required test identifier
- `variant?: 'contained' | 'text' | 'outline' | 'cell'` - Button style variant
- `size?: 'sm' | 'md' | 'lg'` - Button size
- `disabled?: boolean` - Disabled state
- `isLoading?: boolean` - Loading state with spinner
- `leftElement?: React.ReactNode` - Left side element (icon, text, etc.)
- `rightElement?: React.ReactNode` - Right side element (icon, text, etc.)
- `icon?: React.ReactNode` - Icon element (for icon buttons)
- `iconPosition?: 'left' | 'right'` - Icon position
- `className?: string` - Additional CSS classes

**Example Usage:**
```typescript
import type { Meta, StoryObj } from '@storybook/react-vite';
import Button from '../../components/common/Button';
import { Plus, ArrowRight, Save, Download } from 'lucide-react';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['contained', 'text', 'outline', 'cell'],
      description: 'Button style variant',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Button size',
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled state',
    },
    isLoading: {
      control: 'boolean',
      description: 'Loading state with spinner',
    },
    children: {
      control: 'text',
      description: 'Button text content',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic variants
export const Contained: Story = {
  args: {
    dataTestId: 'contained-button',
    variant: 'contained',
    children: 'Contained Button',
  },
};

export const Text: Story = {
  args: {
    dataTestId: 'text-button',
    variant: 'text',
    children: 'Text Button',
  },
};

export const Outline: Story = {
  args: {
    dataTestId: 'outline-button',
    variant: 'outline',
    children: 'Outline Button',
  },
};

export const Cell: Story = {
  args: {
    dataTestId: 'cell-button',
    variant: 'cell',
    children: 'Cell Button',
  },
};

// With icons
export const WithLeftIcon: Story = {
  args: {
    dataTestId: 'left-icon-button',
    variant: 'contained',
    children: 'Add Item',
    leftElement: <Plus className="w-4 h-4" />,
  },
};

export const WithRightIcon: Story = {
  args: {
    dataTestId: 'right-icon-button',
    variant: 'contained',
    children: 'Continue',
    rightElement: <ArrowRight className="w-4 h-4" />,
  },
};

export const IconOnly: Story = {
  args: {
    dataTestId: 'icon-only-button',
    variant: 'contained',
    icon: <Save className="w-4 h-4" />,
    'aria-label': 'Save',
  },
};

// States
export const Loading: Story = {
  args: {
    dataTestId: 'loading-button',
    variant: 'contained',
    children: 'Loading...',
    isLoading: true,
  },
};

export const Disabled: Story = {
  args: {
    dataTestId: 'disabled-button',
    variant: 'contained',
    children: 'Disabled Button',
    disabled: true,
  },
};

// Size variations
export const Small: Story = {
  args: {
    dataTestId: 'small-button',
    variant: 'contained',
    size: 'sm',
    children: 'Small Button',
  },
};

export const Large: Story = {
  args: {
    dataTestId: 'large-button',
    variant: 'contained',
    size: 'lg',
    children: 'Large Button',
  },
};
```

**Button Stories:**
- **Contained**: Primary button with solid background
- **Text**: Text-only button with no background
- **Outline**: Button with border and transparent background
- **Cell**: Button designed for table cells
- **WithLeftIcon**: Button with icon on the left
- **WithRightIcon**: Button with icon on the right
- **IconOnly**: Button with only an icon (no text)
- **Loading**: Button in loading state with spinner
- **Disabled**: Disabled button state
- **Small**: Compact button size
- **Large**: Large button size

### OutlineDropdown Component
An advanced dropdown component with floating label, supporting single/multi-select, search functionality, section headers, checkboxes, add-new feature, modal detection, portal positioning, and comprehensive customization options.

**Props:**
- `dataTestId` (string) - Required test identifier
- `label?` (string) - Floating label text
- `options` (DropdownOption<T>[]) - Array of dropdown options (required)
- `value?` (T | T[]) - Selected value(s)
- `onChange` ((value: T | T[]) => void) - Change handler (required)
- `placeholder?` (string) - Placeholder text
- `multiSelect?` (boolean) - Enable multi-select mode
- `showCheckbox?` (boolean) - Show checkboxes for multi-select options
- `showSelectAllClearAll?` (boolean) - Show "Select All" and "Clear All" buttons
- `selectAllText?` (string) - Text for "Select All" button (default: "Select All")
- `clearAllText?` (string) - Text for "Clear All" button (default: "Clear All")
- `maxTagsBeforeCount?` (number) - Max tags before showing count (default: 3)
- `showTagsBelow?` (boolean) - Show tags below input field (default: false)
- `selectedCountText?` (string) - Custom text for selected count
- `searchable?` (boolean) - Enable search functionality
- `searchPlaceholder?` (string) - Placeholder for search input
- `showSearchIcon?` (boolean) - Show search icon in search input (default: false)
- `searchIconPosition?` ('left' | 'right') - Position of search icon in search input (only used when showSearchIcon is true, default: 'left')
- `noResultsText?` (string) - Custom text to display when no search results are found (default: "No results found")
- `onSearch?` ((searchTerm: string) => void) - Search callback
- `showAddNew?` (boolean) - Show "Add New" option
- `addNewText?` (string) - Text for "Add New" button
- `onAddNew?` (() => void) - Add new callback
- `variant?` ('default' | 'compact' | 'with-elements') - Visual variant
- `elementPosition?` ('left' | 'right') - Element position for with-elements variant
- `size?` ('sm' | 'md' | 'lg') - Component size
- `disabled?` (boolean) - Disabled state
- `error?` (boolean) - Error state
- `required?` (boolean) - Required field indicator
- `labelAboveBorder?` (boolean) - Position label above border
- `dropdownWidth?` ('full' | 'auto' | string) - Dropdown panel width
- `dropdownPosition?` ('top-left' | 'top-right' | 'bottom-left' | 'bottom-right') - Dropdown position
- `zIndex?` (number) - Custom z-index (default: 50, or 10000 in modal)
- `className?` (string) - Additional CSS classes
- `containerClassName?` (string) - Container CSS classes
- `style?` (React.CSSProperties) - Inline styles
- `...themeProps` (ThemeProps) - All standard theme properties

**DropdownOption Interface:**
```typescript
interface DropdownOption<T = string> {
  label: string;
  value?: T;
  leftElement?: React.ReactNode;
  rightElement?: React.ReactNode;
  isHeader?: boolean;  // Mark as section header (non-selectable)
}
```

**Example Usage:**
```typescript
import type { Meta, StoryObj } from '@storybook/react-vite';
import OutlineDropdown from '../../components/common/OutlineDropdown';

const meta: Meta<typeof OutlineDropdown> = {
  title: 'Components/OutlineDropdown',
  component: OutlineDropdown,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    multiSelect: {
      control: 'boolean',
      description: 'Enable multi-select mode',
    },
    showCheckbox: {
      control: 'boolean',
      description: 'Show checkboxes for multi-select',
    },
    searchable: {
      control: 'boolean',
      description: 'Enable search functionality',
    },
    dropdownWidth: {
      control: 'select',
      options: ['full', 'auto', '300px', '400px', '500px'],
      description: 'Dropdown panel width',
    },
    dropdownPosition: {
      control: 'select',
      options: ['top-left', 'top-right', 'bottom-left', 'bottom-right'],
      description: 'Dropdown position relative to trigger',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleOptions = [
  { label: 'California', value: 'CA' },
  { label: 'New York', value: 'NY' },
  { label: 'Texas', value: 'TX' },
  { label: 'Florida', value: 'FL' },
];

// Basic single-select
export const Default: Story = {
  args: {
    dataTestId: 'outline-dropdown-default',
    label: 'Select State',
    placeholder: 'Choose a state',
    options: sampleOptions,
    onChange: () => {},
  },
};

// Multi-select with checkboxes
export const MultiSelect: Story = {
  args: {
    dataTestId: 'outline-dropdown-multi',
    label: 'Select States',
    placeholder: 'Choose multiple states',
    options: sampleOptions,
    multiSelect: true,
    showCheckbox: true,
    showSelectAllClearAll: true,
    onChange: () => {},
  },
};

// With section headers
export const WithHeaders: Story = {
  args: {
    dataTestId: 'outline-dropdown-headers',
    label: 'Select Item',
    options: [
      { label: 'Fruits', isHeader: true },
      { label: 'Apple', value: 'apple' },
      { label: 'Banana', value: 'banana' },
      { label: 'Vegetables', isHeader: true },
      { label: 'Carrot', value: 'carrot' },
    ],
    onChange: () => {},
  },
};

// With search
export const Searchable: Story = {
  args: {
    dataTestId: 'outline-dropdown-search',
    label: 'Search States',
    placeholder: 'Type to search...',
    options: sampleOptions,
    searchable: true,
    searchPlaceholder: 'Search states...',
    onChange: () => {},
  },
};

// Tags below input
export const TagsBelow: Story = {
  args: {
    dataTestId: 'outline-dropdown-tags-below',
    label: 'Selected Items',
    options: sampleOptions,
    multiSelect: true,
    showTagsBelow: true,
    maxTagsBeforeCount: 2,
    value: ['CA', 'NY', 'TX'],
    onChange: () => {},
  },
};

// Custom dropdown width and position
export const CustomWidthPosition: Story = {
  args: {
    dataTestId: 'outline-dropdown-custom',
    label: 'Custom Dropdown',
    options: sampleOptions,
    dropdownWidth: '400px',
    dropdownPosition: 'top-right',
    onChange: () => {},
  },
};
```

**Available Stories:**
- **Default**: Basic single-select dropdown with floating label
- **MultiSelect**: Multi-select with checkboxes and Select All/Clear All
- **WithHeaders**: Dropdown with section headers for organization
- **Searchable**: Dropdown with search functionality
- **TagsBelow**: Multi-select with tags displayed below input
- **CustomWidthPosition**: Custom dropdown width and position
- **WithAddNew**: Dropdown with "Add New" option
- **InModal**: Dropdown inside modal (automatic portal positioning)
- **AllVariants**: All visual variants (default, compact, with-elements)
- **AllSizes**: All size variants (sm, md, lg)
- **States**: Error, disabled, required states

**Key Features:**
- ✅ **Floating Label** - Label animates above input when focused or has value
- ✅ **Modal Detection** - Automatically detects modals and uses portal positioning
- ✅ **Viewport Boundaries** - Automatic position adjustment when near edges
- ✅ **Section Headers** - Organize options with non-selectable headers
- ✅ **Checkboxes** - Visual checkboxes for multi-select options
- ✅ **Search** - Built-in search with filtering
- ✅ **Add New** - Option to add new items dynamically
- ✅ **Smart Tags** - Configurable tag display with count summary
- ✅ **Accessibility** - Full ARIA support, keyboard navigation

### Modal Component
A flexible modal component with alert types, confirmation dialogs, and form modals.

**Props:**
- `dataTestId` (string) - Required test identifier
- `onClose` (function) - Close handler function
- `type?: 'alert' | 'confirmation' | 'form'` - Modal type
- `title?: string` - Modal title
- `message?: string` - Modal message
- `alertType?: 'success' | 'error' | 'warning' | 'info'` - Alert type
- `confirmText?: string` - Confirm button text
- `cancelText?: string` - Cancel button text
- `onConfirm?: function` - Confirm handler
- `formFields?: array` - Form fields for form modal
- `submitText?: string` - Submit button text
- `onSubmit?: function` - Submit handler
- `isLoading?: boolean` - Loading state
- `size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'` - Modal size (3xl covers full page with no gaps)
- `position?: 'center' | 'left' | 'right'` - Modal position (default: 'center')
  - `'center'` - Centered modal (default behavior)
  - `'left'` - Left side panel that slides in from the left, occupies full height
  - `'right'` - Right side panel that slides in from the right, occupies full height
- `closeOnBackdropClick?: boolean` - Whether the modal should close when clicking outside (default: false)
- `autoFocus?: boolean` - Whether the modal should automatically receive focus when opened (default: false)
- `showBorder?: boolean` - Controls whether border lines appear in the modal header and footer (default: true). When set to false, border lines separating header, body, and footer sections are hidden. Automatically applies to all Modal.Header and Modal.Footer components.

**Example Usage:**
```typescript
import type { Meta, StoryObj } from '@storybook/react-vite';
import Modal from '../../components/common/Modal';

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['alert', 'confirmation', 'form'],
      description: 'Modal type',
    },
    alertType: {
      control: 'select',
      options: ['success', 'error', 'warning', 'info'],
      description: 'Alert type for alert modals',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl', '2xl', '3xl'],
      description: 'Modal size',
    },
    position: {
      control: 'select',
      options: ['center', 'left', 'right'],
      description: 'Modal position - center (default), left (side panel), or right (side panel)',
    },
    isLoading: {
      control: 'boolean',
      description: 'Loading state',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Alert modals
export const SuccessAlert: Story = {
  args: {
    dataTestId: 'success-alert-modal',
    type: 'alert',
    alertType: 'success',
    title: 'Success!',
    message: 'Operation completed successfully.',
    onClose: () => {},
  },
};

export const ErrorAlert: Story = {
  args: {
    dataTestId: 'error-alert-modal',
    type: 'alert',
    alertType: 'error',
    title: 'Error!',
    message: 'Something went wrong. Please try again.',
    onClose: () => {},
  },
};

export const WarningAlert: Story = {
  args: {
    dataTestId: 'warning-alert-modal',
    type: 'alert',
    alertType: 'warning',
    title: 'Warning!',
    message: 'Please review your input before proceeding.',
    onClose: () => {},
  },
};

export const InfoAlert: Story = {
  args: {
    dataTestId: 'info-alert-modal',
    type: 'alert',
    alertType: 'info',
    title: 'Information',
    message: 'This is an informational message.',
    onClose: () => {},
  },
};

// Confirmation modal
export const Confirmation: Story = {
  args: {
    dataTestId: 'confirmation-modal',
    type: 'confirmation',
    title: 'Confirm Action',
    message: 'Are you sure you want to delete this item?',
    confirmText: 'Delete',
    cancelText: 'Cancel',
    onConfirm: () => {},
    onClose: () => {},
  },
};

// Form modal
export const FormModal: Story = {
  args: {
    dataTestId: 'form-modal',
    type: 'form',
    title: 'Create User',
    formFields: [
      { name: 'name', label: 'Name', type: 'text', placeholder: 'Enter name', required: true },
      { name: 'email', label: 'Email', type: 'email', placeholder: 'Enter email', required: true },
    ],
    submitText: 'Create User',
    onSubmit: () => {},
    onClose: () => {},
  },
};

// Size variations
export const SmallModal: Story = {
  args: {
    dataTestId: 'small-modal',
    type: 'alert',
    alertType: 'info',
    title: 'Small Modal',
    message: 'This is a small modal.',
    size: 'sm',
    onClose: () => {},
  },
};

export const LargeModal: Story = {
  args: {
    dataTestId: 'large-modal',
    type: 'alert',
    alertType: 'info',
    title: 'Large Modal',
    message: 'This is a large modal with more content.',
    size: 'lg',
    onClose: () => {},
  },
};
```

**Modal Stories:**
- **SuccessAlert**: Success alert with green styling
- **ErrorAlert**: Error alert with red styling
- **WarningAlert**: Warning alert with yellow styling
- **InfoAlert**: Info alert with blue styling
- **Confirmation**: Confirmation dialog with confirm/cancel buttons
- **FormModal**: Form modal with input fields
- **SmallModal**: Small size modal
- **LargeModal**: Large size modal
- **TwoXLargeModal**: 2XL modal (85% width) with comprehensive content
- **ThreeXLargeModal**: 3XL modal (full page, 100vw x 100vh) with no gaps - perfect for full-page forms, dashboards, or comprehensive data views

**Modal Sizes:**
- `sm`: Very small modal (320px max-width, 30% width)
- `md`: Medium modal (512px max-width, 40% width) - default
- `lg`: Large modal (672px max-width, 55% width)
- `xl`: Extra large modal (896px max-width, 70% width)
- `2xl`: 2XL modal (1152px max-width, 85% width)
- `3xl`: 3XL modal (full page, 100vw x 100vh) - covers entire viewport with no gaps, padding, or rounded corners

### PerformanceBar Component

The `PerformanceBar` component provides a visual performance indicator with a gradient bar, customizable labels, and a midpoint line. It's ideal for displaying progress, targets, or performance metrics.

**Key Features:**
- Gradient performance bar with customizable thickness
- Target positioning with arrow indicator
- Delta and target labels with full customization
- Midpoint line for reference (50% mark)
- Fully responsive and accessible

**Basic Usage:**
```tsx
import { PerformanceBar } from '@pieq-insurance/storybook-components';

<PerformanceBar
  targetValue={75}
  targetLabelText="Target: 75%"
  deltaLabelText="+2.5%"
/>
```

**Advanced Usage:**
```tsx
<PerformanceBar
  targetValue={65}
  thickness="lg"
  targetLabelText="Performance Goal"
  targetLabelFontSize="md"
  targetLabelColor="#2e0b54"
  targetLabelPosition="center"
  deltaLabelText="+0.8%"
  deltaLabelColor="#00C48C"
  deltaLabelFontWeight={600}
  arrowSize={12}
  arrowColor="#000"
  showMidpointLine={true}
  midpointLineColor="#666"
  midpointLineWidth={2}
  midpointLineHeightMultiplier={3}
/>
```

**Props:**
- `targetValue` (number, required): Performance value (0-100)
- `thickness` (BarThickness): Bar thickness - 'xs' | 'sm' | 'base' | 'md' | 'lg' | 'xl'
- `targetLabelText` (string): Bottom label text
- `targetLabelFontSize` (TextSize): Label font size
- `targetLabelColor` (string): Label color
- `targetLabelPosition` (TextPosition): Label alignment - 'left' | 'center' | 'right'
- `targetLabelFontFamily` (string): Label font family
- `deltaLabelText` (string): Top label text (usually delta/change)
- `deltaLabelFontSize` (TextSize): Delta font size
- `deltaLabelColor` (string): Delta color
- `deltaLabelFontWeight` (string | number): Delta font weight
- `arrowSize` (number): Arrow size in pixels
- `arrowColor` (string): Arrow color
- `showMidpointLine` (boolean): Show 50% reference line
- `midpointLineColor` (string): Midpoint line color
- `midpointLineWidth` (number): Midpoint line width in pixels
- `midpointLineHeightMultiplier` (number): Line height relative to bar thickness

**Storybook Controls:**
All props are available as controls in Storybook for interactive testing and customization.

### Card Component
```typescript
import type { Meta, StoryObj } from '@storybook/react-vite';
import Card from '../../components/common/Card';
import { Package } from 'lucide-react';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    dataTestId: {
      control: 'text',
      description: 'Test identifier for the card',
    },
    title: {
      control: 'text',
      description: 'Card title',
    },
    value: {
      control: 'text',
      description: 'Main value displayed in the card',
    },
    subtitle: {
      control: 'text',
      description: 'Optional subtitle text',
    },
    icon: {
      control: false,
      description: 'Optional icon component',
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes',
    },
    leftBorder: {
      control: 'boolean',
      description: 'Show left border',
    },
    leftBorderColor: {
      control: 'color',
      description: 'Color of the left border',
    },
    rightText: {
      control: 'text',
      description: 'Text to display on the right side',
    },
    spacing: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      description: 'Vertical spacing between elements',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Story variants
export const Default: Story = {
  args: {
    dataTestId: 'default-card',
    title: 'Total Products',
    value: '25',
  },
};

export const WithIcon: Story = {
  args: {
    dataTestId: 'card-with-icon',
    title: 'Avg Commission',
    value: '$241',
    subtitle: 'Base commission rate',
    icon: <Package className="w-5 h-5 text-green-500" />,
  },
};
```

#### Card — Dynamic Title Size and Multiple Subtitles (Story)

- Title size is configurable using `titleSize` with sizes: `'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl'`.
- Value size is configurable using `valueSize` with sizes: `'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl'` (default: `'2xl'`).
- Subtitle size is configurable using `subtitleSize` with sizes: `'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl'` (default: `'sm'`).
- Icon size is configurable using `iconSize` with sizes: `'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl'` (optional).
- Use `subtitles` to provide multiple rows: `{ text, size?, color?, value? }`. Each row can have independent size and color; the `value` renders right-aligned.
- When `height` is set, the card content scales dynamically - the value section expands to fill available space while maintaining configured text sizes.

```tsx
export const DynamicSize: Story = {
  args: {
    dataTestId: 'card-dynamic-size',
    title: 'Edit Summary',
    value: '',
    titleSize: 'lg',
    valueSize: '2xl',
    subtitleSize: 'sm',
    subtitles: [
      { text: 'Prim', size: 'sm', color: 'green', value: '5' },
      { text: 'Secondary detail in blue', size: 'sm', color: '#2563eb', value: '0' },
      { text: 'Tertiary note', size: 'sm', color: '#10b981', value: '0' },
    ],
    icon: 'None',
  },
};

export const DynamicHeightAndSizes: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card
        dataTestId="card-small-height"
        title="Small Card"
        value="1,234"
        subtitle="Compact view"
        titleSize="sm"
        valueSize="lg"
        subtitleSize="xs"
        height={150}
        icon={<Package className="w-5 h-5 text-green-500" />}
      />
      <Card
        dataTestId="card-medium-height"
        title="Medium Card"
        value="5,678"
        subtitle="Standard view"
        titleSize="base"
        valueSize="2xl"
        subtitleSize="sm"
        height={200}
        icon={<Users className="w-5 h-5 text-blue-500" />}
      />
      <Card
        dataTestId="card-large-height"
        title="Large Card"
        value="9,012"
        subtitle="Expanded view"
        titleSize="lg"
        valueSize="2xl"
        subtitleSize="base"
        height={300}
        icon={<TrendingUp className="w-5 h-5 text-purple-500" />}
      />
    </div>
  ),
};
```

**Card Stories:**
- **Default**: Basic card with title and value
- **WithIcon**: Card with icon in top-right corner

### Toast Component
A comprehensive notification system with context provider, multiple types, flexible positioning, and extensive customization options.

**Props:**
- `ToastProvider`: Context provider for toast management
  - `position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center'`
  - `maxToasts?: number` (default: 5)
  - `dataTestId?: string`
  - `className?: string`
- `useToast`: Hook for programmatic toast control
  - `success(message, title?, options?)` - Show success toast
  - `error(message, title?, options?)` - Show error toast
  - `warning(message, title?, options?)` - Show warning toast
  - `info(message, title?, options?)` - Show info toast
  - `show(type, message, title?, options?)` - Show toast with custom type
  - `dismiss(id)` - Dismiss specific toast by ID
  - `clearAll()` - Clear all toasts
- `ToastTrigger`: Button component to trigger toasts
  - `type: ToastType` - Toast type (success, error, warning, info)
  - `message: string` - Toast message
  - `title?: string` - Toast title
  - `duration?: number` - Auto-close duration
  - `dataTestId?: string`
  - `className?: string`
- `Toast`: Individual toast notification component
  - **Required:** `id: string`, `type: ToastType`, `message: string`
  - **Optional:** `title?: string`, `duration?: number`, `onClose?: (id: string) => void`
  - **Customization:**
    - `customTitleTextColor?: string` - Custom color for title text
    - `customMessageTextColor?: string` - Custom color for message text
    - `customIcon?: ReactNode` - Custom icon element (replaces default icon)
    - `iconStyle?: React.CSSProperties` - Custom styles for icon positioning/styling
    - `customCloseIconColor?: string` - Custom color for close icon
    - `closeIconStyle?: React.CSSProperties` - Custom styles for close icon (includes default cursor: pointer)
    - `customBorderColor?: string` - Custom color for left border (only when hideLeftBorder is false)
    - `messageAlignment?: 'left' | 'center' | 'right'` - Message text alignment
    - `hideIcon?: boolean` - Hide the icon (default: false)
    - `hideLeftBorder?: boolean` - Hide the left border (default: false)
  - **Styling:** `className?: string`, `style?: React.CSSProperties`
  - **Theme Props:** Supports all ThemeProps for comprehensive theming

**Example Usage:**
```typescript
import type { Meta, StoryObj } from '@storybook/react-vite';
import Toast, { ToastProvider, ToastTrigger, useToast } from '../../components/common/Toast';

// Provider setup
const meta: Meta<typeof ToastProvider> = {
  title: 'Components/Toast',
  component: ToastProvider,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <ToastProvider dataTestId="story-toast-provider" position="top-right">
        <Story />
      </ToastProvider>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Story variants
export const Success: Story = {
  render: () => {
    const toast = useToast();
    return (
      <ToastTrigger
        dataTestId="success-trigger"
        type="success"
        title="Success"
        message="Operation completed successfully!"
        duration={3000}
      />
    );
  },
};

export const Error: Story = {
  render: () => {
    const toast = useToast();
    return (
      <ToastTrigger
        dataTestId="error-trigger"
        type="error"
        title="Error"
        message="Something went wrong. Please try again."
        duration={5000}
      />
    );
  },
};

export const Warning: Story = {
  render: () => {
    const toast = useToast();
    return (
      <ToastTrigger
        dataTestId="warning-trigger"
        type="warning"
        title="Warning"
        message="Please review your input before proceeding."
        duration={4000}
      />
    );
  },
};

export const Info: Story = {
  render: () => {
    const toast = useToast();
    return (
      <ToastTrigger
        dataTestId="info-trigger"
        type="info"
        title="Information"
        message="New feature available in the latest update."
        duration={6000}
      />
    );
  },
};
```

**Toast Stories:**
- **Success**: Green notification with checkmark icon
- **Error**: Red notification with X icon
- **Warning**: Yellow notification with warning triangle icon
- **Info**: Blue notification with info icon
- **Custom Toast**: Fully customized toast with custom icon, colors, alignment, and styling

**Custom Toast Example:**
```typescript
// Custom icon component
const CustomTickIcon = () => (
  <div style={{
    width: '18px',
    height: '18px',
    borderRadius: '50%',
    backgroundColor: '#000000',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  }}>
    <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
      <path
        d="M13.3333 4L6 11.3333L2.66667 8"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

export const CustomToast: Story = {
  args: {
    dataTestId: 'toast-custom-story',
    id: 'toast-custom',
    type: 'success',
    title: 'Success',
    message: 'Account group created successfully',
    duration: 0,
    hideLeftBorder: true,
    customMessageTextColor: '#0a0a0a',
    customIcon: <CustomTickIcon />,
    messageAlignment: 'center',
    closeIconStyle: { marginTop: '-5px' },
    customCloseIconColor: '#0e0e0e',
    customTitleTextColor: '#050505'
  }
};
```

### ProfileDropdown Component
A user profile dropdown component with authentication integration and responsive design.

**Props:**
- `dataTestId` (string) - Required test identifier
- `user` (object) - User object with name, email, and avatar
- `onLogout` (function) - Logout handler function
- `onProfileClick?: function` - Profile click handler
- `className?: string` - Additional CSS classes

**User Object:**
- `name` (string) - User's display name
- `email` (string) - User's email address
- `avatar` (string) - Avatar image URL

**Example Usage:**
```typescript
import type { Meta, StoryObj } from '@storybook/react-vite';
import ProfileDropdown from '../../components/common/ProfileDropdown';

const meta: Meta<typeof ProfileDropdown> = {
  title: 'Components/ProfileDropdown',
  component: ProfileDropdown,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onLogout: {
      action: 'logout',
      description: 'Logout handler function',
    },
    onProfileClick: {
      action: 'profileClick',
      description: 'Profile click handler',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleUser = {
  name: 'John Doe',
  email: 'john.doe@example.com',
  avatar: '/path/to/avatar.jpg',
};

export const Default: Story = {
  args: {
    dataTestId: 'profile-dropdown',
    user: sampleUser,
    onLogout: () => {},
  },
};

export const WithProfileClick: Story = {
  args: {
    dataTestId: 'profile-dropdown-click',
    user: sampleUser,
    onLogout: () => {},
    onProfileClick: () => {},
  },
};

export const WithoutAvatar: Story = {
  args: {
    dataTestId: 'profile-dropdown-no-avatar',
    user: {
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
    },
    onLogout: () => {},
  },
};
```

**ProfileDropdown Stories:**
- **Default**: Basic profile dropdown with user info
- **WithProfileClick**: Profile dropdown with profile click handler
- **WithoutAvatar**: Profile dropdown without avatar image

### TabNavigation Component
A responsive tab navigation component with icon support, state management, and accessibility features.

**Props:**
- `dataTestId` (string) - Required test identifier
- `tabs` (array) - Array of tab objects
- `activeTab` (string) - Currently active tab ID
- `onTabChange` (function) - Tab change handler
- `className?: string` - Additional CSS classes
- `containerClassName?: string` - Container CSS classes

**Tab Object:**
- `id` (string) - Unique tab identifier
- `label` (string) - Tab display label
- `icon?: React.ReactNode` - Optional tab icon

**Example Usage:**
```typescript
import type { Meta, StoryObj } from '@storybook/react-vite';
import TabNavigation from '../../components/common/TabNavigation';
import { User, Shield, Settings, DollarSign } from 'lucide-react';

const meta: Meta<typeof TabNavigation> = {
  title: 'Components/TabNavigation',
  component: TabNavigation,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onTabChange: {
      action: 'tabChange',
      description: 'Tab change handler',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const agentTabs = [
  { id: 'personal-info', label: 'Personal Info', icon: <User /> },
  { id: 'licensing', label: 'Licensing & Appointments', icon: <Shield /> },
  { id: 'compliance', label: 'Compliance', icon: <Settings /> },
  { id: 'compensation', label: 'Compensation', icon: <DollarSign /> },
];

const simpleTabs = [
  { id: 'tab1', label: 'Tab 1' },
  { id: 'tab2', label: 'Tab 2' },
  { id: 'tab3', label: 'Tab 3' },
];

export const WithIcons: Story = {
  args: {
    dataTestId: 'tab-navigation-icons',
    tabs: agentTabs,
    activeTab: 'personal-info',
    onTabChange: () => {},
  },
};

export const WithoutIcons: Story = {
  args: {
    dataTestId: 'tab-navigation-simple',
    tabs: simpleTabs,
    activeTab: 'tab1',
    onTabChange: () => {},
  },
};

export const LongLabels: Story = {
  args: {
    dataTestId: 'tab-navigation-long',
    tabs: [
      { id: 'very-long-tab', label: 'Very Long Tab Label That Might Wrap', icon: <User /> },
      { id: 'another-long-tab', label: 'Another Long Tab Label', icon: <Shield /> },
      { id: 'short', label: 'Short', icon: <Settings /> },
    ],
    activeTab: 'very-long-tab',
    onTabChange: () => {},
  },
};
```

**TabNavigation Stories:**
- **WithIcons**: Tab navigation with icons and labels
- **WithoutIcons**: Simple tab navigation without icons
- **LongLabels**: Tab navigation with long labels to test responsive behavior

### PrimeTabView Component (PrimeReact-based)
A feature-rich tab navigation component built on PrimeReact TabView with dynamic theming, icon support, closable tabs, and comprehensive customization options. Perfect for organizing content into different sections with a more feature-rich interface than the basic TabNavigation component.

**Props:**
- `panels` (array) - Array of tab panel objects (required)
- `dataTestId?: string` - Test identifier (default: 'prime-tab-view')
- `activeIndex?: number` - Index of the currently active tab (default: 0)
- `onTabChange?: (e: TabViewTabChangeEvent) => void` - Callback when tab changes
- `onTabClose?: (e: TabViewTabCloseEvent) => void` - Callback when tab closes
- `scrollable?: boolean` - Enable scrolling when tabs overflow (default: false)
- `variant?: 'default' | 'bordered' | 'pills' | 'minimal'` - Visual variant (default: 'default')
- `size?: 'sm' | 'md' | 'lg'` - Size variant (default: 'md')
- `className?: string` - Custom CSS class for the tab view container
- `style?: React.CSSProperties` - Custom inline styles
- `panelContainerClassName?: string` - CSS class for the panel container
- `panelContainerStyle?: React.CSSProperties` - Inline styles for the panel container
- `ariaLabel?: string` - ARIA label for accessibility
- `ariaLabelledBy?: string` - ARIA labelledby for accessibility
- `themeName?: 'orange' | 'black' | 'purple'` - Optional theme override; otherwise auto-follows Storybook `data-theme`

**Panel Object:**
- `id?: string | number` - Unique panel identifier (used as React key)
- `header` (string) - Tab header text (required)
- `headerTemplate?: React.ReactNode` - Custom header template
- `content` (React.ReactNode) - Tab panel content (required)
- `disabled?: boolean` - Disable the tab
- `closable?: boolean` - Show close button on tab
- `leftIcon?: React.ReactNode` - Left icon (supports React components or PrimeIcons string classes)
- `rightIcon?: React.ReactNode` - Right icon (supports React components or PrimeIcons string classes)
- `className?: string` - CSS class for the panel
- `contentClassName?: string` - CSS class for the panel content

**Dynamic Theme:**
- The component injects a `<link id="pieq-primetabview-theme-css">` to `/themes/custom-<theme>/theme.css` and updates automatically when the Storybook toolbar theme changes.
- To force a theme for a single instance: `<PrimeTabView themeName="black" />`.
- When `themeName` is not provided, the component observes `document.documentElement.dataset.theme` and updates accordingly.

**Example Usage:**
```typescript
import type { Meta, StoryObj } from '@storybook/react-vite';
import PrimeTabView from '../../components/common/PrimeTabView';
import { Home, FileText, Shield } from 'lucide-react';

const meta: Meta<typeof PrimeTabView> = {
  title: 'Components/PrimeTabView',
  component: PrimeTabView,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const panels = [
  {
    id: 'home',
    header: 'Home',
    leftIcon: <Home className="w-4 h-4" />,
    content: <div className="p-4">Home content</div>,
  },
  {
    id: 'documents',
    header: 'Documents',
    leftIcon: <FileText className="w-4 h-4" />,
    closable: true,
    content: <div className="p-4">Documents content</div>,
  },
  {
    id: 'security',
    header: 'Security',
    leftIcon: <Shield className="w-4 h-4" />,
    content: <div className="p-4">Security content</div>,
  },
];

export const Default: Story = {
  args: {
    dataTestId: 'prime-tab-view-default',
    panels,
  },
};

export const WithIcons: Story = {
  args: {
    dataTestId: 'prime-tab-view-icons',
    panels,
  },
};

export const Closable: Story = {
  args: {
    dataTestId: 'prime-tab-view-closable',
    panels: panels.map(p => ({ ...p, closable: true })),
  },
};

export const Variants: Story = {
  args: {
    dataTestId: 'prime-tab-view-variants',
    panels,
    variant: 'pills',
  },
};
```

**PrimeTabView Stories:**
- **Default**: Basic tabs with content
- **WithIcons**: Tabs with left icons (Lucide React components)
- **Closable**: Tabs with close buttons
- **WithDisabled**: Tabs with disabled state
- **Scrollable**: Scrollable tabs when content overflows
- **Variants**: Different visual variants (default, bordered, pills, minimal)
- **Sizes**: Different size variants (sm, md, lg)

**Testing:**
- PrimeTabView unit tests live in `src/test/PrimeTabView.test.tsx` (PrimeReact `TabView` and `TabPanel` are mocked). Coverage for `src/components/common/PrimeTabView.tsx` is comprehensive with 58 test cases covering rendering, panel props, active tab control, styling, accessibility, theme support, icon rendering, edge cases, and memoization.

### Textarea Component
A multi-variant textarea component with validation states, custom styling, and accessibility features.

**Props:**
- `dataTestId` (string) - Required test identifier
- `label?: string` - Textarea label
- `placeholder?: string` - Placeholder text
- `size?: 'sm' | 'md' | 'lg'` - Textarea size
- `error?: boolean` - Error state
- `success?: boolean` - Success state
- `disabled?: boolean` - Disabled state
- `leftIcon?: React.ReactNode` - Left side icon
- `rightIcon?: React.ReactNode` - Right side icon
- `className?: string` - Additional CSS classes
- `containerClassName?: string` - Container CSS classes
- `backgroundColor?: string` - Custom background color
- `borderWidth?: number` - Custom border width (defaults to 2px, set to 0 to remove border)
- `borderColor?: string` - Custom border color
- `showBorder?: boolean` - Optional flag to show/hide border (defaults to true if borderWidth is not 0)
- `resizable?: 'both' | 'vertical' | 'horizontal' | 'none'` - Allow manual resizing (default: 'none')
- `backgroundFillColor?: string` - Background fill color for the textarea (applies to entire area including padding)

**Example Usage:**
```typescript
import type { Meta, StoryObj } from '@storybook/react-vite';
import Textarea from '../../components/common/Textarea';
import { FileText, MessageSquare } from 'lucide-react';

const meta: Meta<typeof Textarea> = {
  title: 'Components/Textarea',
  component: Textarea,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Textarea size',
    },
    error: {
      control: 'boolean',
      description: 'Error state',
    },
    success: {
      control: 'boolean',
      description: 'Success state',
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled state',
    },
    borderWidth: {
      control: { type: 'number', min: 0, max: 10, step: 1 },
      description: 'Border width in pixels',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic variants
export const Default: Story = {
  args: {
    dataTestId: 'default-textarea',
    label: 'Description',
    placeholder: 'Enter description...',
  },
};

export const WithLabel: Story = {
  args: {
    dataTestId: 'labeled-textarea',
    label: 'Comments',
    placeholder: 'Enter your comments here...',
    size: 'md',
  },
};

export const Large: Story = {
  args: {
    dataTestId: 'large-textarea',
    label: 'Large Textarea',
    placeholder: 'This is a large textarea...',
    size: 'lg',
  },
};

export const Small: Story = {
  args: {
    dataTestId: 'small-textarea',
    label: 'Small Textarea',
    placeholder: 'Small textarea...',
    size: 'sm',
  },
};

// With icons
export const WithLeftIcon: Story = {
  args: {
    dataTestId: 'left-icon-textarea',
    label: 'Notes',
    placeholder: 'Add your notes...',
    leftIcon: <FileText className="w-4 h-4" />,
  },
};

export const WithRightIcon: Story = {
  args: {
    dataTestId: 'right-icon-textarea',
    label: 'Message',
    placeholder: 'Type your message...',
    rightIcon: <MessageSquare className="w-4 h-4" />,
  },
};

// States
export const Error: Story = {
  args: {
    dataTestId: 'error-textarea',
    label: 'Error Textarea',
    placeholder: 'This textarea has an error...',
    error: true,
  },
};

export const Success: Story = {
  args: {
    dataTestId: 'success-textarea',
    label: 'Success Textarea',
    placeholder: 'This textarea is valid...',
    success: true,
  },
};

export const Disabled: Story = {
  args: {
    dataTestId: 'disabled-textarea',
    label: 'Disabled Textarea',
    placeholder: 'This textarea is disabled...',
    disabled: true,
  },
};

// Custom styling
export const CustomBorder: Story = {
  args: {
    dataTestId: 'custom-border-textarea',
    label: 'Custom Border',
    placeholder: 'Textarea with custom border...',
    borderWidth: 3,
    borderColor: '#3b82f6',
  },
};

export const CustomBackground: Story = {
  args: {
    dataTestId: 'custom-bg-textarea',
    label: 'Custom Background',
    placeholder: 'Textarea with custom background...',
    backgroundColor: '#f8fafc',
  },
};

export const Required: Story = {
  args: {
    dataTestId: 'required-textarea',
    label: 'Required Field',
    placeholder: 'This field is required...',
    required: true,
  },
};
```

**Textarea Stories:**
- **Default**: Basic textarea with placeholder
- **WithLabel**: Textarea with label
- **Large**: Large size textarea
- **Small**: Small size textarea
- **WithLeftIcon**: Textarea with left icon
- **WithRightIcon**: Textarea with right icon
- **Error**: Textarea in error state
- **Success**: Textarea in success state
- **Disabled**: Disabled textarea
- **CustomBorder**: Textarea with custom border styling
- **CustomBackground**: Textarea with custom background color
- **CustomBackground**: Textarea with custom background color
- **Required**: Required textarea with asterisk

### BarChart Component
A responsive bar chart component built on Recharts with support for vertical and horizontal layouts, tooltips, legends, and custom styling.

**Props:**
- `data` (BarChartData[]) - Array of data objects
- `dataKey` (keyof T) - Key for X-axis
- `barDataKeys` ({ key, color?, name? }[]) - Configuration for bars
- `height` (number | string) - Chart height
- `width` (number | string) - Chart width
- `barSize` (number) - Size of bars
- `showLegend` (boolean) - Show legend
- `showTooltip` (boolean) - Show tooltip
- `showGrid` (boolean) - Show grid
- `enableHorizontalChart` (boolean) - Switch to horizontal layout
- `tooltipTextColor` (string) - Color of tooltip text

**Example Usage:**
```tsx
import BarChart from '../../components/common/BarChart';

const data = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
];

<BarChart
  data={data}
  dataKey="name"
  barDataKeys={[{ key: 'value', name: 'Sales', color: '#3b82f6' }]}
  height={300}
/>
```

### LineChart Component
A responsive line chart component built on Recharts with support for multiple lines, custom colors, dots, and various line types.

**Props:**
- `data` (LineChartData[]) - Array of data objects
- `dataKey` (keyof T) - Key for X-axis
- `lineDataKeys` ({ key, color?, name? }[]) - Configuration for lines
- `height` (number | string) - Chart height
- `width` (number | string) - Chart width
- `showLegend` (boolean) - Show legend
- `showTooltip` (boolean) - Show tooltip
- `showGrid` (boolean) - Show grid
- `showDots` (boolean) - Show dots on lines
- `lineType` (string) - Type of line curve (e.g., 'monotone')
- `dotSize` (number) - Size of dots

**Example Usage:**
```tsx
import LineChart from '../../components/common/LineChart';

<LineChart
  data={data}
  dataKey="name"
  lineDataKeys={[{ key: 'value', name: 'Sales', color: '#3b82f6' }]}
  height={300}
/>
```

### ProgressBar Component
A progress bar component with support for status colors, target values, and custom styling.

**Props:**
- `label` (string) - Label text
- `value` (number) - Current value (0-100)
- `target` (number) - Target value
- `status` ('below par' | 'par' | 'above par') - Status for coloring
- `color` (string) - Custom color
- `showDot` (boolean) - Show indicator dot
- `showValue` (boolean) - Show percentage text
- `width` (number) - Width percentage
- `badgeColor` (string) - Custom badge color

**Example Usage:**
```tsx
import ProgressBar from '../../components/common/ProgressBar';

<ProgressBar
  label="Completion"
  value={75}
  status="above par"
  showValue
/>
```

### Loading Component
A flexible loading component with spinner and text. Supports theme colors (orange, black, purple) via CSS variables and customizable props for colors, sizes, and text.

**Props:**
- `dataTestId` (string) - Required test identifier
- `text` (string, default: 'Loading...') - Loading text to display below the spinner
- `spinnerColor` (string) - Custom spinner color (overrides theme). Can use CSS variables like `var(--primary)` or hex colors
- `textColor` (string) - Custom text color
- `size` ('sm' | 'md' | 'lg' | 'xl', default: 'md') - Size of the spinner
- `spinnerSize` (number) - Custom spinner size in pixels (overrides size prop)
- `fullScreen` (boolean, default: false) - Whether to show full screen layout
- `backgroundColor` (string) - Custom background color (only applies when fullScreen is true)
- `className` (string) - Additional CSS classes for the container
- `spinnerClassName` (string) - Additional CSS classes for the spinner
- `textClassName` (string) - Additional CSS classes for the text
- `borderWidth` (number, default: 2) - Spinner border width in pixels
- `centered` (boolean, default: true) - Whether to center the loading component

**Example Usage:**
```tsx
import Loading from '../../components/common/Loading';

// Basic usage
<Loading dataTestId="loading-spinner" text="Loading..." />

// Custom text
<Loading 
  dataTestId="loading-custom"
  text="Loading agent details..."
/>

// Full screen layout (matches screenshot UI)
<Loading 
  dataTestId="loading-fullscreen"
  text="Loading agents..."
  fullScreen={true}
  backgroundColor="#ffffff"
/>

// Custom colors
<Loading 
  dataTestId="loading-colored"
  text="Loading..."
  spinnerColor="#3b82f6"
  textColor="#1f2937"
/>

// Custom size
<Loading 
  dataTestId="loading-large"
  text="Loading..."
  size="lg"
/>

// Using theme variable
<Loading 
  dataTestId="loading-theme"
  text="Loading..."
  spinnerColor="var(--primary)"
/>
```

**Loading Stories:**
- **Default**: Basic loading with default text and medium size
- **WithCustomText**: Loading with custom text message
- **Small**: Small spinner size (16px)
- **Large**: Large spinner size (48px)
- **ExtraLarge**: Extra large spinner size (64px)
- **WithCustomColor**: Custom spinner and text colors
- **FullScreen**: Full screen layout with centered spinner and text
- **WithoutText**: Spinner only without text
- **ThickBorder**: Spinner with thick border (4px)
- **ThinBorder**: Spinner with thin border (1px)

**Theme Support:**
The component automatically adapts to the current theme via CSS variables:
- **Orange theme**: Uses `var(--primary)` which resolves to orange (#e06500)
- **Black theme**: Uses `var(--primary)` which resolves to black (#000000)
- **Purple theme**: Uses `var(--primary)` which resolves to purple (#5F22D9)

**Size Mapping:**
- `sm`: 16px spinner, `text-sm` text
- `md`: 32px spinner, `text-base` text (default)
- `lg`: 48px spinner, `text-lg` text
- `xl`: 64px spinner, `text-xl` text

**Usage Pattern (matching screenshot):**
```tsx
<div className="min-h-screen bg-white">
  <div className="flex justify-center items-center min-h-screen">
    <Loading 
      dataTestId="agent-loading"
      text="Loading agents..."
      size="md"
      fullScreen={true}
      backgroundColor="#ffffff"
    />
  </div>
</div>
```

### Basic Story Template

```typescript
import type { Meta, StoryObj } from '@storybook/react-vite';
import Button from '../../components/common/Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A versatile button component with multiple variants.'
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['contained', 'text', 'outline'],
      description: 'Button style variant',
    },
    children: {
      control: 'text',
      description: 'Button text content',
    },
    disabled: {
      control: 'boolean',
      description: 'Disable the button',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic variants
export const Primary: Story = {
  args: {
    dataTestId: 'primary-button',
    variant: 'contained',
    children: 'Primary Button',
  },
};

export const Secondary: Story = {
  args: {
    dataTestId: 'secondary-button',
    variant: 'text',
    children: 'Secondary Button',
  },
};

// State variations
export const Loading: Story = {
  args: {
    dataTestId: 'loading-button',
    children: 'Loading...',
    isLoading: true,
  },
};

export const Disabled: Story = {
  args: {
    dataTestId: 'disabled-button',
    children: 'Disabled Button',
    disabled: true,
  },
};
```

## Story Patterns

**Basic Variants** - Show different styles
**State Variations** - Show loading, disabled, error states
**Content Variations** - Show with icons, different text
**Interactive Examples** - Show click handlers and interactions

## Best Practices

### 1. Data Test IDs (REQUIRED)
Always include `dataTestId` in story args:
```typescript
export const Primary: Story = {
  args: {
    dataTestId: 'primary-button', // Required!
    variant: 'contained',
    children: 'Primary Button',
  },
};
```

### 2. Story Organization
- **File naming**: `ComponentName.stories.tsx`
- **Story naming**: Use PascalCase (e.g., `Primary`, `Loading`, `WithIcon`)
- **Order**: Basic → States → Variations → Interactive

### 3. Controls Configuration
```typescript
argTypes: {
  // Text input
  textProp: { control: 'text' },
  
  // Boolean toggle
  booleanProp: { control: 'boolean' },
  
  // Select dropdown
  selectProp: { 
    control: 'select',
    options: ['option1', 'option2'] 
  },
  
  // Disable complex props
  complexProp: { control: false },
}
```

## Common Issues & Solutions

**Story not appearing?**
- Check file is in `src/story/` directory
- Ensure file ends with `.stories.tsx`

**Controls not working?**
- Verify `argTypes` are properly configured
- Check prop names match component interface

**Type errors?**
- Ensure component props are properly typed
- Import types correctly

## Quick Reference

```typescript
// Basic story structure
const meta: Meta<typeof Component> = {
  title: 'Components/ComponentName',
  component: Component,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  argTypes: { /* controls */ },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { dataTestId: 'default-component' },
};
```

## TabNavigation Usage

### Why TabNavigation?
- **Form Organization**: Break complex forms into manageable sections
- **User Experience**: Reduce cognitive load with clear content separation
- **Mobile Friendly**: Responsive design with horizontal scrolling
- **Accessibility**: Full keyboard navigation and screen reader support

### Example Usage
```typescript
// Agent creation form with multiple sections
const agentTabs = [
  { id: 'personal-info', label: 'Personal Info', icon: <User /> },
  { id: 'licensing', label: 'Licensing & Appointments', icon: <Shield /> },
  { id: 'compliance', label: 'Compliance', icon: <Settings /> }
];

<TabNavigation
  dataTestId="agent-form-tabs"
  tabs={agentTabs}
  activeTab={activeTab}
  onTabChange={setActiveTab}
/>
```

## Current Storybook Configuration

### Storybook Version
- **Storybook**: ^9.1.4
- **React Vite Plugin**: ^9.1.4
- **Port**: 6006 (http://localhost:6006)

### Story Structure
```
src/story/common/
├── ActionsCellRenderer.stories.tsx
├── AllVariants.stories.tsx
├── Badge.stories.tsx
├── Button.stories.tsx
├── Card.stories.tsx
├── ContactInformationCard.stories.tsx
├── DataGrid.stories.tsx
├── ErrorBoundary.stories.tsx
├── FileUpload.stories.tsx
├── Loading.stories.tsx
├── Modal.stories.tsx
├── OutlineDropdown.stories.tsx
├── OutlineInput.stories.tsx
├── OutlineTextarea.stories.tsx
├── ProfileDropdown.stories.tsx
├── README.md
├── TabNavigation.stories.tsx
├── Textarea.stories.tsx
└── Toast.stories.tsx
```

### Story Features
- **Interactive Controls**: Live prop editing and real-time testing
- **Accessibility**: ARIA attributes, keyboard navigation, and screen reader support demonstrations
- **Documentation**: Auto-generated component docs with usage examples
- **Responsive Testing**: Mobile, tablet, and desktop viewport testing
- **Theme Support**: Light/dark mode testing capabilities

## Resources
- [Storybook Docs](https://storybook.js.org/docs)
- [React Storybook](https://storybook.js.org/docs/react/get-started/introduction)
- [AG Grid Documentation](https://www.ag-grid.com/react-data-grid/)
- [Lucide React Icons](https://lucide.dev/)

