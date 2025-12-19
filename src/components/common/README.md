# Common Components

WCAG 2.1 AA compliant React components with reusable variants and comprehensive testing.

## Component Overview

This library contains 24 production-ready components with full TypeScript support, accessibility compliance, and comprehensive test coverage.

### Component List
1. **ActionsCellRenderer** - AG Grid cell actions dropdown
2. **Badge** - Status indicators and labels
3. **Button** - Multi-variant button component
4. **Card** - Display cards with auto-fill container
5. **CommissionSplitTable** - Commission splits table with editable inputs, percentage display, and validation color coding
6. **DataGrid** - Advanced AG Grid-based data table with minimal defaults, editable cells, dynamic colors, and comprehensive features (column moving disabled by default)
7. **Dropdown** - Single/multi-select dropdown
8. **ErrorBoundary** - Error boundary wrapper
9. **FileUpload** - Drag-and-drop file upload component with validation, preview, and multiple file support
10. **Input** - Multi-variant input component
11. **Modal** - Modal dialogs and forms with alert types and compositional patterns
12. **PerformanceBar** - Visual performance indicator with gradient bar and customizable labels
13. **ProfileDropdown** - User profile dropdown
14. **TabNavigation** - Responsive tab navigation
15. **Textarea** - Multi-variant textarea component
16. **Toast** - Notification system with context provider
17. **ContactInformationCard** - Dynamic form component with configurable fields and sectional layouts
18. **OutlineDropdown** - Single/multi-select dropdown with floating label
19. **OutlineInput** - Multi-variant input component with floating label
20. **OutlineTextarea** - Multi-variant textarea component with floating label
21. **Tooltip** - Flexible tooltip component with placement, arrows, delays, and interactive mode
22. **ContactInformationCard** - Dynamic form component with configurable fields and sectional layouts
23. **OutlineDropdown** - Single/multi-select dropdown with floating label
24. **OutlineInput** - Multi-variant input component with floating label
25. **OutlineTextarea** - Multi-variant textarea component with floating label
26. **BarChart** - Responsive bar chart with vertical/horizontal layouts
27. **LineChart** - Responsive line chart with multiple lines and customization
28. **ProgressBar** - Progress indicator with status and target support
29. **Loading** - Flexible loading component with spinner and text, supports theme colors (orange, black, purple)



### Button
```tsx
import Button from './components/common/Button';

<Button dataTestId="submit-btn" variant="contained" leftElement={<Plus />}>
  Submit
</Button>
```

**Variants:** `contained`, `text`, `outline`, `cell`  
**Sizes:** `sm`, `md`, `lg`  
**States:** `disabled`, `isLoading`  
**Required:** `dataTestId` (string)

### Input
```tsx
import Input from './components/common/Input';

<Input dataTestId="email-input" variant="email" label="Email" />
```

**Variants:** `default`, `email`, `password`, `search`, `user`, `phone`, `calendar`, `location`, `card`, `company`, `file`  
**Sizes:** `sm`, `md`, `lg`  
**States:** `error`, `success`, `disabled`  
**Masks:** `none`, `ssn`, `us-phone`  
**Required:** `dataTestId` (string)

Calendar-specific props (for `variant="calendar"`):
- `calendarSize?: 'sm' | 'md' | 'lg'` – calendar font scaling
- `calendarAccentColor?: string` – sets both selected-day background and the unified hover color across the calendar (days/months/years/navigation). If omitted, defaults from CSS variables are used.

Mask-specific props (for `mask` prop):
- `mask?: 'none' | 'ssn' | 'us-phone'` – applies input formatting
  - `ssn`: Formats as ###-##-#### (Social Security Number)
  - `us-phone`: Formats as (###) ###-#### (US Phone Number)
  - `none`: No formatting applied (default)

Mask behavior notes:
- Masked inputs provide both `value` (unmasked digits) and `maskedValue` (formatted display) in onChange events
- Formatting is applied automatically as user types
- Only numeric characters are accepted for SSN and phone masks
- The unmasked value is passed to form libraries (react-hook-form, etc.)

Label customization props:
- `labelClassName?: string` – Custom CSS classes to apply to the label element (e.g., `"text-blue-600 font-bold mb-4"`)
- `labelStyle?: React.CSSProperties` – Custom inline styles to apply to the label element (e.g., `{ color: '#8b5cf6', fontSize: '1.125rem', marginBottom: '1rem' }`)

Label customization notes:
- Both `labelClassName` and `labelStyle` can be used together; `labelStyle` will override conflicting properties from `labelClassName`
- Use `labelClassName` for Tailwind utility classes or custom CSS classes
- Use `labelStyle` for dynamic styling or when you need precise control over specific CSS properties
- Label spacing can be controlled via margin classes in `labelClassName` (e.g., `mb-4`) or `marginBottom` in `labelStyle`

Styling notes:
- Popup is borderless with a soft shadow (override via `--calendar-shadow`).
- Internal borders are removed; only the wrapper casts a shadow.

Asterisk for required:
- Pass the native `required` prop to show a red `*` next to the label and set proper ARIA attributes.

### OutlineInput
```tsx
import OutlineInput from './components/common/OutlineInput';
<OutlineInput dataTestId="email-input" label="Email" />
```
**Variants:** `default`, `email`, `password`, `search`, `user`, `phone`, `calendar`, `location`, `card`, `company`, `file`
**Sizes:** `sm`, `md`, `lg`
**States:** `error`, `disabled`
**Required:** `dataTestId` (string)

Label customization props:
- `labelClassName?: string` – Custom CSS classes to apply to the label element (e.g., `"text-blue-600 font-bold"`)
- `labelStyle?: React.CSSProperties` – Custom inline styles to apply to the label element (e.g., `{ color: '#8b5cf6', fontSize: '0.875rem', top: '-0.75rem' }`)

Label customization notes:
- Both `labelClassName` and `labelStyle` can be used together; `labelStyle` will override conflicting properties from `labelClassName`
- Use `labelClassName` for Tailwind utility classes or custom CSS classes
- Use `labelStyle` for dynamic styling or when you need precise control over specific CSS properties
- For OutlineInput, the label is absolutely positioned on the border; adjust the `top` property in `labelStyle` to control spacing from the input border

### Dropdown
```tsx
import Dropdown from './components/common/Dropdown';

<Dropdown dataTestId="select-dropdown" options={options} onChange={handleChange} />
```

**Variants:** `default`, `compact`, `with-elements`  
**Features:** Single/multi-select, search functionality, add-new feature  
**Required:** `dataTestId` (string), `options` (array), `onChange` (function)  
**Optional:** `variant` (default|compact|with-elements), `elementPosition` (left|right), `multiSelect` (boolean), `searchable` (boolean), `showAddNew` (boolean), `onAddNew` (function), `disabled` (boolean), `error` (boolean), `success` (boolean), `size` (sm|md|lg), `backgroundColor` (string), `borderWidth` (number), `borderColor` (string), `hoverColor` (string)

Behavior notes:
- Multi-select updates are immediate and the dropdown remains open for additional selections. Save/Cancel controls have been removed. If you need confirm actions, compose them outside the dropdown in your parent UI.

### OutlineDropdown
```tsx
import OutlineDropdown from './components/common/OutlineDropdown';
<OutlineDropdown dataTestId="select-dropdown" options={options} onChange={handleChange} />
```
**Variants:** `default`, `compact`, `with-elements`
**Features:** Single/multi-select, search functionality, add-new feature
**Required:** `dataTestId` (string), `options` (array), `onChange` (function)

### Modal
```tsx
import Modal from './components/common/Modal';

// Props-based usage
<Modal 
  dataTestId="alert-modal"
  type="alert"
  alertType="success"
  title="Success!"
  message="Operation completed successfully."
  onClose={handleClose}
/>

// Compositional usage
<Modal dataTestId="custom-modal" onClose={handleClose}>
  <Modal.Header>
    <Modal.Title>Custom Modal</Modal.Title>
  </Modal.Header>
  <Modal.Body>
    <p>Custom content here</p>
  </Modal.Body>
  <Modal.Footer>
    <Button onClick={handleClose}>Close</Button>
  </Modal.Footer>
</Modal>

// Side Panel usage (left or right)
<Modal dataTestId="side-panel-modal" onClose={handleClose} position="right" size="lg">
  <Modal.Header>
    <Modal.Title>Side Panel</Modal.Title>
  </Modal.Header>
  <Modal.Body>
    <p>This modal slides in from the side and occupies full height.</p>
  </Modal.Body>
  <Modal.Footer>
    <Button onClick={handleClose}>Close</Button>
  </Modal.Footer>
</Modal>

// Fixed dimensions usage (responsive with percentages)
<Modal 
  dataTestId="fixed-modal" 
  onClose={handleClose}
  height="60%"
  width="80%"
>
  <Modal.Header>
    <Modal.Title>Fixed Dimensions Modal</Modal.Title>
  </Modal.Header>
  <Modal.Body>
    <p>This modal has fixed dimensions that scale with screen size.</p>
  </Modal.Body>
  <Modal.Footer>
    <Button onClick={handleClose}>Close</Button>
  </Modal.Footer>
</Modal>

// Modal without borders
<Modal 
  dataTestId="no-border-modal" 
  onClose={handleClose}
  showBorder={false}
>
  <Modal.Header>
    <Modal.Title>Modal Without Borders</Modal.Title>
  </Modal.Header>
  <Modal.Body>
    <p>This modal has no border lines separating sections.</p>
  </Modal.Body>
  <Modal.Footer>
    <Button onClick={handleClose}>Close</Button>
  </Modal.Footer>
</Modal>
```

**Types:** `alert` (success|error|warning|info), `confirmation`, `form`  
**Required:** `dataTestId` (string), `onClose` (function)  
**Optional:** `title` (string), `message` (string), `alertType` (success|error|warning|info), `confirmText` (string), `cancelText` (string), `onConfirm` (function), `formFields` (array), `submitText` (string), `onSubmit` (function), `isLoading` (boolean), `size` (sm|md|lg|xl|2xl|3xl), `position` (center|left|right), `closeOnBackdropClick` (boolean), `autoFocus` (boolean), `height` (string), `width` (string), `showBorder` (boolean)

**Position Prop:**
- `position?: 'center' | 'left' | 'right'` - Controls modal positioning (default: 'center')
  - `'center'` - Centered modal (default behavior)
  - `'left'` - Left side panel that slides in from the left, occupies full height
  - `'right'` - Right side panel that slides in from the right, occupies full height

**Side Panel Features:**
- When `position` is set to `'left'` or `'right'`:
  - Modal slides in from the selected side with smooth animation
  - Occupies full viewport height (100vh)
  - Aligned to the left or right edge respectively
  - No rounded corners on the side edge
  - Width is controlled by the `size` prop (percentage-based)

**Fixed Dimensions Props:**
- `height?: string` - Sets a fixed height for the modal. Accepts any valid CSS dimension value (e.g., `"50%"`, `"60vh"`, `"500px"`, `"30rem"`). When provided, overrides the default size-based height calculations and sets `maxHeight` and `minHeight` to `undefined`. **Recommended:** Use percentage (`%`) or viewport units (`vh`) for responsive sizing that adapts to screen size.
- `width?: string` - Sets a fixed width for the modal. Accepts any valid CSS dimension value (e.g., `"80%"`, `"90vw"`, `"800px"`, `"40rem"`). When provided, overrides the default size-based width calculations and sets `maxWidth` and `minWidth` to `undefined`. **Recommended:** Use percentage (`%`) or viewport units (`vw`) for responsive sizing that adapts to screen size.

**Border Control Prop:**
- `showBorder?: boolean` - Controls whether border lines appear in the modal header and footer (default: `true`). When set to `false`, the border lines separating the header, body, and footer sections are hidden. This prop automatically applies to all `Modal.Header` and `Modal.Footer` components within the modal. You can also override it on individual Header or Footer components if needed.
  - **Default behavior:** `showBorder={true}` - Borders are shown by default
  - **Usage with composition pattern:** Setting `showBorder={false}` on the Modal component automatically applies to all Header and Footer components
  - **Individual override:** You can still set `showBorder` prop directly on `Modal.Header` or `Modal.Footer` to override the parent Modal's setting
  - **Props-based modals:** Works with `type="alert"`, `type="confirmation"`, and `type="form"` modals

**Note:** When both `height` and `width` props are provided, they take precedence over the `size` prop for dimension calculations. Using percentage values (e.g., `"60%"`, `"80%"`) ensures the modal scales responsively with the viewport size, making it work well across different screen sizes.

### PerformanceBar
```tsx
import { PerformanceBar } from './components/common/PerformanceBar';

<PerformanceBar
  targetValue={75}
  targetLabelText="Target: 75%"
  deltaLabelText="+2.5%"
/>
```

**Required:** `targetValue` (number)  
**Thickness Options:** `xs`, `sm`, `base`, `md`, `lg`, `xl`  
**Text Sizes:** `xs`, `sm`, `base`, `md`, `lg`, `xl`  
**Text Positions:** `left`, `center`, `right`

**Key Features:**
- Visual performance indicator with gradient bar
- Customizable thickness and colors
- Target positioning with arrow indicator
- Delta and target labels with full typography control
- Midpoint reference line (50% mark)
- Fully responsive and accessible

**Advanced Example:**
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

### Textarea
```tsx
import Textarea from './components/common/Textarea';

<Textarea dataTestId="description-textarea" label="Description" placeholder="Enter description..." />
```

**Sizes:** `sm`, `md`, `lg`  
**States:** `error`, `success`, `disabled`  
**Required:** `dataTestId` (string)  
**Optional:**
- `label` (string)
- `placeholder` (string)
- `leftIcon` (ReactNode)
- `rightIcon` (ReactNode)
- `size` (sm|md|lg)
- `error` (boolean)
- `success` (boolean)
- `disabled` (boolean)
- `className` (string)
- `containerClassName` (string)
- `backgroundColor` (string) – inline override; defaults to `var(--input-bg, transparent)`
- `borderWidth` (number) – inline override in px; defaults to `2` (set to 0 to remove border)
- `borderColor` (string) – inline override; defaults to `var(--input-border, #808080)`
- `showBorder?` (boolean) – Optional flag to show/hide border (defaults to true if borderWidth is not 0)
- `resizable?` ('both' | 'vertical' | 'horizontal' | 'none') – Allow manual resizing (default: 'none')
- `backgroundFillColor?` (string) – Background fill color for the textarea (applies to entire area including padding)
- `focusGrow?` (boolean) – Enable focus-grow behavior: fixed height/width when unfocused, grows to show all content when focused
- `height?` (string | number) – Explicit height for the textarea (e.g., "200px", 200). Takes precedence over size prop.
- `width?` (string | number) – Explicit width for the textarea (e.g., "500px", 500). Takes precedence over size prop.

Behavior notes:
- Focus does not change the border color (no focus color). A11y focus ring is preserved via `focus:ring-0` class.
- Border width and color are applied using inline styles and support CSS variable fallbacks for theming.
- Pass the native `required` prop to show a red `*` next to the label and set proper ARIA attributes on the textarea (`aria-required`).
- The `resizable` prop allows users to manually resize the textarea: 'both' (all directions), 'vertical' (height only), 'horizontal' (width only), or 'none' (no resizing, default).
- The `backgroundFillColor` prop applies a background color to the entire textarea area including padding, useful for visual distinction.
- The `focusGrow` prop enables a variant where the textarea maintains fixed dimensions when unfocused and automatically grows to show all content when focused. When focus is lost, it returns to the fixed dimensions. If focused again, it grows to show all content.
- The `height` and `width` props allow explicit control over textarea dimensions. When provided, they take precedence over the `size` prop. Numbers are automatically converted to pixels (e.g., `height={200}` becomes `height="200px"`).

Example with custom border:
```tsx
<Textarea
  dataTestId="notes-textarea"
  label="Notes"
  placeholder="Type here..."
  borderWidth={2}
  borderColor="#808080"
  backgroundColor="transparent"
/>
```

### OutlineTextarea
```tsx
import OutlineTextarea from './components/common/OutlineTextarea';
<OutlineTextarea dataTestId="description-textarea" label="Description" placeholder="Enter description..." />
```
**Sizes:** `sm`, `md`, `lg`  
**States:** `error`, `disabled`  
**Required:** `dataTestId` (string)  
**Optional:**
- `label` (string)
- `placeholder` (string)
- `size` (sm|md|lg)
- `error` (boolean)
- `disabled` (boolean)
- `className` (string)
- `focusGrow?` (boolean) – Enable focus-grow behavior: fixed height/width when unfocused, grows to show all content when focused
- `height?` (string | number) – Explicit height for the textarea (e.g., "200px", 200). Takes precedence over size prop.
- `width?` (string | number) – Explicit width for the textarea (e.g., "500px", 500). Takes precedence over size prop.

Behavior notes:
- The `focusGrow` prop enables a variant where the textarea maintains fixed dimensions when unfocused and automatically grows to show all content when focused. When focus is lost, it returns to the fixed dimensions. If focused again, it grows to show all content.
- The `height` and `width` props allow explicit control over textarea dimensions. When provided, they take precedence over the `size` prop. Numbers are automatically converted to pixels (e.g., `height={200}` becomes `height="200px"`).

### TabNavigation
```tsx
import TabNavigation from './components/common/TabNavigation';

const tabs = [
  { id: 'personal-info', label: 'Personal Info', icon: <User /> },
  { id: 'licensing', label: 'Licensing & Appointments', icon: <Shield /> },
  { id: 'compliance', label: 'Compliance', icon: <Settings /> }
];

<TabNavigation
  dataTestId="form-tabs"
  tabs={tabs}
  activeTab={activeTab}
  onTabChange={setActiveTab}
/>
```

**Features:** Responsive design, icon support, state management, accessibility  
**Required:** `dataTestId` (string), `tabs` (array), `activeTab` (string), `onTabChange` (function)  
**Optional:** `className` (string), `containerClassName` (string)

### ErrorBoundary
```tsx
import ErrorBoundary from './components/common/ErrorBoundary';

<ErrorBoundary fallback={<div>Something went wrong</div>}>
  <ComponentThatMightError />
</ErrorBoundary>
```

**Required:** `fallback` (ReactNode)  
**Optional:** `onError` (function), `isDevelopment` (boolean)

### FileUpload
```tsx
import FileUpload from './components/common/FileUpload';

<FileUpload
  dataTestId="file-upload"
  label="Upload Document"
  accept=".pdf,.doc,.docx"
  maxSize={10}
  multiple={true}
  onFileSelected={(files) => {}}
  showFileSize={true}
  showRemoveButton={true}
/>
```

**Required:** `dataTestId` (string)  
**Optional:**
- `label` (string) - Upload area label
- `accept` (string) - Accepted file types (default: "*")
- `multiple` (boolean) - Allow multiple files (default: false)
- `maxSize` (number) - Maximum file size (unit controlled by `maxSizeUnit` prop, default: 500)
- `maxSizeUnit` (`'KB' | 'MB'`) - Unit for maxSize (default: 'MB')
- `onFileSelected` ((files: File | File[] | null) => void) - File selection callback
- `disabled` (boolean) - Disabled state (default: false)
- `error` (boolean) - Error state styling (default: false)
- `success` (boolean) - Success state styling (default: false)
- `placeholder` (string) - Custom placeholder text (default: "Drag and drop your file here")
- `helperText` (string) - Helper text below upload area
- `showFileSize` (boolean) - Show file size in preview (default: true)
- `showRemoveButton` (boolean) - Show remove button for files (default: true)
- `clickToUpload` (boolean) - Enable click-to-upload mode (default: false)
- `showBrowseButton` (boolean) - Show browse button when `clickToUpload` is true (default: true). When false, only click-to-upload and drag & drop are available.
- `uploadText` (string) - Text displayed when `clickToUpload` is true (default: "Click to upload workspace logo")
- `requiredWidth` (number) - Required image width in pixels (validates image dimensions)
- `requiredHeight` (number) - Required image height in pixels (validates image dimensions)
- **Remove Files**: Individual file removal and "Remove All" functionality
- **Accessibility**: Full keyboard navigation and screen reader support
- **Custom Styling**: Error, success, and disabled states
- **File Types**: Configurable accepted file types with wildcard support
- **Image Dimension Validation**: Validates image width/height when `requiredWidth` or `requiredHeight` are provided
- **Click-to-Upload Mode**: Alternative UI mode for click-based uploads
- **Dynamic Box Sizing**: Customizable upload area dimensions with automatic dimension locking after file selection

**File Selection Callback:**
```tsx
// Single file mode
onFileSelected={(file) => {
  if (file) {
    // Handle selected file
  } else {
    // Handle file removal
  }
}}

// Multiple files mode
onFileSelected={(files) => {
  if (files && files.length > 0) {
    // Handle selected files
  } else {
    // Handle file removal
  }
}}
```

**Validation Examples:**
```tsx
// PDF and Word documents only
<FileUpload
  dataTestId="document-upload"
  accept=".pdf,.doc,.docx"
  maxSize={5}
  onFileSelected={handleDocumentUpload}
/>

// Images only
<FileUpload
  dataTestId="image-upload"
  accept=".jpg,.jpeg,.png,.gif"
  maxSize={2}
  multiple={true}
  onFileSelected={handleImageUpload}
/>

// Any file type
<FileUpload
  dataTestId="any-file-upload"
  accept="*"
  maxSize={100}
  onFileSelected={handleAnyFileUpload}
/>
```

### BarChart
```tsx
import BarChart from './components/common/BarChart';

const data = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
];

<BarChart
  data={data}
  dataKey="name"
  barDataKeys={[{ key: 'value', name: 'Sales', color: '#3b82f6' }]}
  height={300}
  xAxisLabel="Month"
  yAxisLabel="Revenue"
/>
```

**Props:**
- `data` (BarChartData[]): Array of data objects
- `dataKey` (keyof T): Key for X-axis
- `barDataKeys` ({ key, color?, name? }[]): Configuration for bars
- `height` (number | string): Chart height
- `width` (number | string): Chart width
- `barSize` (number): Size of bars
- `showLegend` (boolean): Show legend
- `showTooltip` (boolean): Show tooltip
- `showGrid` (boolean): Show grid
- `enableHorizontalChart` (boolean): Switch to horizontal layout
- `tooltipTextColor` (string): Color of tooltip text

### LineChart
```tsx
import LineChart from './components/common/LineChart';

<LineChart
  data={data}
  dataKey="name"
  lineDataKeys={[{ key: 'value', name: 'Sales', color: '#3b82f6' }]}
  height={300}
/>
```

**Props:**
- `data` (LineChartData[]): Array of data objects
- `dataKey` (keyof T): Key for X-axis
- `lineDataKeys` ({ key, color?, name? }[]): Configuration for lines
- `height` (number | string): Chart height
- `width` (number | string): Chart width
- `showLegend` (boolean): Show legend
- `showTooltip` (boolean): Show tooltip
- `showGrid` (boolean): Show grid
- `showDots` (boolean): Show dots on lines
- `lineType` (string): Type of line curve (e.g., 'monotone')
- `dotSize` (number): Size of dots

### ProgressBar
```tsx
import ProgressBar from './components/common/ProgressBar';

<ProgressBar
  label="Completion"
  value={75}
  status="above par"
  showValue
/>
```

**Props:**
- `label` (string): Label text
- `value` (number): Current value (0-100)
- `target` (number): Target value
- `status` ('below par' | 'par' | 'above par'): Status for coloring
- `color` (string): Custom color
- `showDot` (boolean): Show indicator dot
- `showValue` (boolean): Show percentage text
- `width` (number): Width percentage
- `badgeColor` (string): Custom badge color

### Card
```tsx
import Card, { CardContainer } from './components/common/Card';

<CardContainer autoFill={true}>
  <Card 
    dataTestId="product-card" 
    title="Total Products" 
    value="25" 
    subtitle="Across all carriers"
    icon={<Package className="w-5 h-5" />}
  />
</CardContainer>
```

**Required:** `dataTestId` (string), `title` (string), `value` (string|number)  
**Optional:**
- `subtitle` (string) - Single subtitle text displayed below the value
- `subtitleColor` (string) - Custom color for the subtitle text
- `subtitles` (Array<{ text: string; size?: TextSize; color?: string; value?: string | number }>) - Multiple subtitles array (overrides `subtitle` when provided)
- `titleSize` (`'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl'`) - Title font size (default: 'sm')
- `valueSize` (`'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl'`) - Value font size (default: '2xl')
- `subtitleSize` (`'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl'`) - Subtitle font size (default: 'sm')
- `iconSize` (`'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl'`) - Icon size (optional)
- `icon` (ReactNode) - Icon displayed next to the title
- `className` (string) - Additional CSS classes
- `style` (React.CSSProperties) - Inline styles
- `children` (ReactNode) - Custom content (when provided, replaces default card structure)
- `spacing` (`'sm' | 'md' | 'lg' | 'xl' | string`) - Vertical spacing between internal elements (default: 'md'). Can be a Tailwind class like 'mb-3'
- `width` (string | number) - Custom card width (e.g., '300px', '50%', or 300)
- `height` (string | number) - Custom card height (e.g., '200px', 'auto', or 200). When set, content scales dynamically - value section expands to fill available space
- `...themeProps` (ThemeProps) - Standard theme props for component-level theming (see Design System & Theming section)
- `leftBorder` (boolean) - Controls whether the card has a left border
- `leftBorderColor` (string) - Custom color for left border (defaults to grey)
- `rightText` (string) - Text to display on the right side (for 'withRightText' variant)
- `rightTextSize` (TextSize) - Size of the right text
- `rightTextColor` (string) - Color of the right text
- `rightTextAlign` (`'top' | 'center' | 'bottom'`) - Vertical alignment of the right text (defaults to 'center')
- `enableRightTextBorder` (boolean) - Enable border around right text
- `rightTextBorderColor` (string) - Color of the right text border
- `rightTextBorderThickness` (string) - Thickness of the right text border
- `rightTextBorderRadius` (string) - Border radius of the right text border
- `spacing` (Spacing) - Controls vertical spacing between internal elements (includes 'xs' option)
- `cardBackgroundColor` (string) - Background color of the card (defaults to white)
- `cardBackgroundOpacity` (number) - Opacity of the card background (0-1, defaults to 1)
- `titleSubtitleSpacing` (Spacing) - Controls spacing between title and subtitle (defaults to 'xs' for closer spacing)
- `variant` (`'default' | 'withToggle' | 'withBadge' | 'withDot' | 'withRightText'`) - Card variant type
- `toggle` (ToggleConfig) - Toggle configuration for 'withToggle' variant
- `badge` (BadgeConfig) - Badge configuration for 'withBadge' variant
- `dotColor` (string) - Color for the dot indicator (for 'withDot' variant)
- `showToggle` (boolean) - Boolean to show/hide toggle (default: true)
- `showBadge` (boolean) - Boolean to show/hide badge (default: true)
- `showDot` (boolean) - Boolean to show/hide dot (default: true)
- `leftElement` (ReactNode) - Custom element to display on the left (replaces dot)
- `expandedBackgroundColor` (string) - Background color when expanded (defaults to white if cardBackgroundColor is set, otherwise uses cardBackgroundColor)
- `hoverBackgroundColor` (string) - Background color on hover (optional, only applied when provided)
- `isExpanded` (boolean) - Controlled mode - whether the card is expanded
- `defaultExpanded` (boolean) - Uncontrolled mode - initial expanded state (default: false)
- `onExpandChange` ((expanded: boolean) => void) - Callback when expand state changes
- `expandableContent` (ReactNode) - Content to show when expanded
- `showExpandIcon` (boolean) - Show chevron icon to indicate expandable state (defaults to true)
- `expandIconPosition` (`'left' | 'right'`) - Position of the expand icon (defaults to 'left')
- `expandOnClick` (boolean) - Allow clicking anywhere on card to expand (defaults to true)
- `collapseOnClick` (boolean) - Allow clicking to collapse when expanded (defaults to true)

#### Card — Dynamic Title Size and Multiple Subtitles

- Title size can be changed via `titleSize`: `'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl'` (default: 'sm').
- Value size can be changed via `valueSize`: `'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl'` (default: '2xl').
- Subtitle size can be changed via `subtitleSize`: `'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl'` (default: 'sm').
- Icon size can be changed via `iconSize`: `'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl'` (optional).
- Multiple subtitles can be added using `subtitles`, each item supports `{ text, size?, color?, value? }`.
- When provided, `value` is rendered on the far right of the row and inherits the same size and color as the subtitle text.
- When `height` is set, the card uses flexbox layout to make content scale dynamically - the value section expands to fill available space while maintaining configured text sizes.

```tsx
<Card
  dataTestId="kpi-card"
  title="Edit Summary"
  value=""
  titleSize="lg"
  valueSize="2xl"
  subtitleSize="sm"
  subtitles={[
    { text: 'Prim', size: 'sm', color: 'green', value: '5' },
    { text: 'Secondary detail in blue', size: 'sm', color: '#2563eb', value: '0' },
    { text: 'Tertiary note', size: 'sm', color: '#10b981', value: '0' },
  ]}
  icon={null}
/>

// Card with dynamic height and different text sizes
<Card
  dataTestId="dynamic-height-card"
  title="Revenue"
  value="$12,345"
  subtitle="This month"
  titleSize="base"
  valueSize="2xl"
  subtitleSize="sm"
  height={250}
  icon={<DollarSign className="w-5 h-5 text-green-600" />}
/>
```

**Behavior notes:**
- When `children` is provided, the default card structure (title, value, subtitle) is replaced with custom content
- `spacing` controls the vertical margin between card sections (header, body, footer)
- Custom `width` and `height` allow precise control over card dimensions
- All theme props are supported for component-level customization

#### Card — Expandable Cards

Cards can be made expandable by providing `expandableContent`. When expanded, the card reveals additional content with smooth animations. Expandable cards support both controlled and uncontrolled modes.

**Expandable Props:**
- `expandableContent` (ReactNode) - Content to display when the card is expanded. Can be any React node, including nested cards, forms, lists, or custom components.
- `isExpanded` (boolean) - Controlled mode: explicitly control the expanded state
- `defaultExpanded` (boolean) - Uncontrolled mode: initial expanded state (default: false)
- `onExpandChange` ((expanded: boolean) => void) - Callback fired when the expand state changes
- `showExpandIcon` (boolean) - Show/hide the chevron icon indicating expandable state (default: true)
- `expandIconPosition` (`'left' | 'right'`) - Position of the expand icon relative to the card header (default: 'left')
- `expandOnClick` (boolean) - Allow clicking anywhere on the card to expand (default: true)
- `collapseOnClick` (boolean) - Allow clicking to collapse when expanded (default: true)
- `expandedBackgroundColor` (string) - Background color when expanded. If not provided, uses `cardBackgroundColor` (backward compatible)
- `hoverBackgroundColor` (string) - Background color on hover. Optional - only applied when provided (backward compatible)

**Basic Expandable Card:**
```tsx
<Card
  dataTestId="expandable-card"
  title="Product Details"
  value="25"
  subtitle="Total products"
  expandableContent={
    <div className="p-4">
      <p>Additional details about the products...</p>
      <ul className="list-disc list-inside mt-2">
        <li>Feature 1</li>
        <li>Feature 2</li>
        <li>Feature 3</li>
      </ul>
    </div>
  }
/>
```

**Expandable Card with Multiple Subtitles:**
```tsx
<Card
  dataTestId="expandable-card-with-subtitles"
  title="Revenue Summary"
  value="$50,000"
  subtitles={[
    { text: 'Q1 Revenue', value: '$12,000' },
    { text: 'Q2 Revenue', value: '$15,000' },
    { text: 'Rationale', value: 'Strong growth' }
  ]}
  expandableContent={
    <div className="p-4">
      <h3 className="font-semibold mb-2">Detailed Breakdown</h3>
      <p>Quarterly revenue analysis and projections...</p>
    </div>
  }
/>
```

**Expandable Card with Nested Cards:**
```tsx
import { CardContainer } from './components/common/Card';

<Card
  dataTestId="parent-card"
  title="Product Categories"
  value="5"
  expandableContent={
    <CardContainer>
      <Card dataTestId="nested-1" title="Category 1" value="10" />
      <Card dataTestId="nested-2" title="Category 2" value="15" />
      <Card dataTestId="nested-3" title="Category 3" value="20" />
    </CardContainer>
  }
/>
```

**Controlled Expandable Card:**
```tsx
const [isExpanded, setIsExpanded] = useState(false);

<Card
  dataTestId="controlled-card"
  title="Controlled Card"
  value="42"
  isExpanded={isExpanded}
  onExpandChange={setIsExpanded}
  expandableContent={<div>This card's state is controlled externally</div>}
/>

<button onClick={() => setIsExpanded(!isExpanded)}>
  {isExpanded ? 'Collapse' : 'Expand'}
</button>
```

**Expandable Card with Custom Styling:**
```tsx
<Card
  dataTestId="styled-expandable-card"
  title="Custom Styled Card"
  value="100"
  cardBackgroundColor="#f3f4f6"
  expandedBackgroundColor="#ffffff"
  hoverBackgroundColor="#e5e7eb"
  expandableContent={
    <div className="p-4 bg-white">
      <p>Content with custom background colors</p>
    </div>
  }
/>
```

**Expandable Card with Right Icon:**
```tsx
<Card
  dataTestId="right-icon-card"
  title="Right Icon Card"
  value="50"
  expandIconPosition="right"
  expandableContent={<div>Expand icon appears on the right</div>}
/>
```

**Expandable Card Without Icon:**
```tsx
<Card
  dataTestId="no-icon-card"
  title="No Icon Card"
  value="75"
  showExpandIcon={false}
  expandableContent={<div>No expand icon shown, but still expandable</div>}
/>
```

**Expandable Card with Disabled Click:**
```tsx
<Card
  dataTestId="manual-expand-card"
  title="Manual Expand"
  value="30"
  expandOnClick={false}
  collapseOnClick={false}
  expandableContent={<div>Must be controlled externally</div>}
/>
```

**Behavior Notes:**
- **Content Flexibility**: `expandableContent` accepts any React node, including nested `Card` components within `CardContainer`, forms, lists, or custom components
- **Controlled vs Uncontrolled**: Use `isExpanded` for controlled mode or `defaultExpanded` for uncontrolled mode
- **Click Behavior**: By default, clicking anywhere on the card toggles expansion. Set `expandOnClick={false}` or `collapseOnClick={false}` to disable specific behaviors
- **Interactive Elements**: Clicking on interactive elements (buttons, links, inputs) within the card does not trigger expansion/collapse
- **Icon Position**: The expand icon can be positioned on the left (default) or right side of the card header
- **Background Color**: When `expandedBackgroundColor` is provided, it's used when expanded. If not provided, `cardBackgroundColor` is maintained (backward compatible)
- **Hover Effect**: When `hoverBackgroundColor` is provided, the card background changes to that color on hover. If not provided, no hover background effect is applied (backward compatible)
- **Animation**: Expansion/collapse uses smooth CSS transitions (300ms ease-in-out)
- **Variant Compatibility**: Expandable cards work with all card variants (`withToggle`, `withBadge`, `withDot`, `withRightText`)
- **Text Wrapping**: Titles and subtitles automatically wrap to prevent overflow beyond card boundaries

### CardContainer
```tsx
import { CardContainer } from './components/common/Card';

<CardContainer autoFill={true}>
  {/* Cards automatically fill available space based on count */}
</CardContainer>
```

**Required:** `children` (ReactNode)  
**Optional:** `className` (string), `autoFill` (boolean, default: true)

**Auto-fill behavior:**
- **1 card**: Centered with max width
- **2 cards**: Side by side on tablet+
- **3 cards**: Three in a row on desktop
- **4 cards**: Four in a row on desktop
- **5+ cards**: Responsive grid with up to 5 columns

### ActionsCellRenderer
```tsx
import ActionsCellRenderer from './components/common/ActionsCellRenderer';
import { Edit, Eye, Trash2 } from 'lucide-react';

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

<ActionsCellRenderer
  actions={actions}
  menuAlignment="left"
  dataTestId="user-actions"
/>
```

**Required:** `actions` (ActionItem[])  
**Optional:** 
- `buttonIcon` (ReactNode) - Custom icon for trigger button
- `iconOrientation` ('horizontal' | 'vertical', default: 'horizontal')
- `iconColor` (string) - Color for the icon
- `buttonClassName` (string) - Additional CSS classes for trigger button
- `dataTestId` (string, default: 'actions-cell-button')
- `headerTitle` (string) - Optional header title
- `headerBadge` (string | number) - Optional header badge
- `headerLogo` (ReactNode) - Optional header logo
- `headerPadding` (string) - Optional header padding class
- `headerGap` (string) - Optional gap between header elements
- `maxHeight` (string | number) - Optional max height for dropdown list
- `dropdownWidth` (string | number) - Optional width for dropdown menu
- `menuAlignment` ('left' | 'center' | 'right', default: 'right') - Menu alignment relative to trigger button
- `hoverBgRadius?` ('none' | 'rounded' | 'curved' | 'circular') - Controls border-radius of the hover background (defaults to 'none')
- `hoverBgPadding?` ('p-1' | 'p-2' | 'p-3') - Controls padding applied when the hover background appears
- `hoverBgColor?` (string) - Controls the background color + opacity during hover
- `hoverBgRadius` ('none' | 'rounded' | 'curved' | 'circular', default: 'none') - Border radius of hover background
- `hoverBgPadding` ('p-1' | 'p-2' | 'p-3') - Padding of hover background
- `hoverBgColor` (string) - Background color on hover (Tailwind class or color value)

**Menu Alignment:**
- `'left'` - Menu opens on the left side of the trigger (menu right edge aligns with button left edge)
- `'center'` - Menu opens centered relative to the trigger (menu center aligns with button center)
- `'right'` - Menu opens on the right side of the trigger (default, menu left edge aligns with button left edge)

**ActionItem Interface:**
- `text` (string) - Text label for the action
- `icon?` (ReactNode) - Optional icon to display
- `onClick` (() => void) - Function to call when clicked
- `className?` (string) - Additional CSS classes for styling

### DataGrid
```tsx
import DataGrid from './components/common/DataGrid';
import { ColDef } from 'ag-grid-community';

const columnDefs: ColDef[] = [
  { field: 'name', headerName: 'Name', flex: 1.5 },
  { field: 'email', headerName: 'Email', flex: 2 },
  {
    field: 'status',
    headerName: 'Status',
    cellRenderer: (params) => (
      <Badge text={params.value} className="bg-green-100 text-green-800" />
    )
  }
];

<DataGrid 
  dataTestId="user-data-grid"
  rowData={userData} 
  columnDefs={columnDefs} 
  height="500px"
  // Minimal defaults - no search, filters, sorting, pagination, column moving
  // Features must be explicitly enabled:
  // enableSearch={true}
  // enablePagination={true}
  // enableSorting={true}
  // enableFiltering={true}
  // enableColumnMoving={true}
  // editable={true}
  // headerColor="#3b82f6"
  // hoverColor="#dbeafe"
  // cellEditColor="#10b981"
  // autoSizeColumns={true}  // Auto-size columns to fit content while remaining responsive to container width
  // autoSizeSkipHeader={false}  // Include both header and body in sizing (default)
  // columnWidths={{ id: 80, name: 250 }}  // Custom column widths in pixels (explicit widths take precedence)
/>
```

**Required:** `dataTestId` (string), `rowData` (array), `columnDefs` (ColDef[])  
**Optional:** `enableSearch` (boolean), `searchPlaceholder` (string), `enablePagination` (boolean), `pageSize` (number), `enableSorting` (boolean), `enableFiltering` (boolean), `enableColumnResize` (boolean), `enableColumnMoving` (boolean), `enableRowHover` (boolean), `editable` (boolean), `headerColor` (string), `hoverColor` (string), `cellEditColor` (string), `onCellValueChanged` (function), `height` (string), `className` (string), `autoSizeColumns` (boolean), `autoSizeSkipHeader` (boolean), `columnWidths` (Record<string, number>), `showBorder` (boolean), `dynamicHeight` (boolean), `loadableRows` (number), `mandatoryFields` (string[]), `mandatoryFieldHighlightColor` (string), `highlightColumn` (string), `highlightColumnColor` (string)

**Mandatory Fields Highlighting:**
- **`mandatoryFields`** (string[]): Array of field names that are required. Rows with missing values (null, undefined, or empty string) in any of these fields will be highlighted.
- **`mandatoryFieldHighlightColor`** (string): Customizable color for highlighting rows with missing mandatory fields. Supports any CSS color format (hex, rgb, rgba, hsla, named colors). Default: `#FEF2F2` (light red).
- **Warning Icon**: A warning icon (AlertTriangle) appears in the first scrollable column when mandatory fields are missing. The icon is fixed red color and scrolls with the table (not pinned).
- **Row Highlighting**: Entire rows are highlighted using AG Grid's `rowClassRules`, ensuring visibility even when required columns are scrolled out of view.
- **Dynamic Updates**: Highlighting updates automatically when `mandatoryFields` prop changes.

```tsx
// Basic usage with mandatory fields
<DataGrid 
  dataTestId="user-data-grid"
  rowData={userData} 
  columnDefs={columnDefs}
  mandatoryFields={['name', 'email']}
/>

// With custom highlight color
<DataGrid 
  dataTestId="user-data-grid"
  rowData={userData} 
  columnDefs={columnDefs}
  mandatoryFields={['name', 'email']}
  mandatoryFieldHighlightColor="hsla(329, 50%, 54%, 0.43)"  // Custom color
/>

// Supports any color format
<DataGrid 
  mandatoryFields={['name', 'email']}
  mandatoryFieldHighlightColor="#ffebee"  // Hex
  // or
  mandatoryFieldHighlightColor="rgb(255, 235, 59)"  // RGB
  // or
  mandatoryFieldHighlightColor="rgba(255, 235, 59, 0.5)"  // RGBA
  // or
  mandatoryFieldHighlightColor="yellow"  // Named color
/>
```

**Behavior Notes:**
- Missing values are detected for: `null`, `undefined`, or empty string (`''`)
- The warning column appears as the first scrollable column (before checkbox if enabled)
- Row highlighting works even if mandatory field columns are not visible (scrolled out)
- The highlight color applies exactly as provided (no opacity conversion for background)
- Hover state automatically increases opacity by 0.1 for rgba/hsla colors, or uses the same color for other formats
- The warning icon color is fixed red (`#dc2626`) and cannot be customized

**Highlight Column Highlighting:**
- **`highlightColumn`** (string): Field name to check for `true` values. Rows where this column has a strictly `true` value (boolean) will be highlighted.
- **`highlightColumnColor`** (string): Customizable color for highlighting rows with `true` values in the highlight column. Supports any CSS color format (hex, rgb, rgba, hsla, named colors). Default: `#FEF2F2` (light red, same as mandatory fields).
- **Warning Icon**: A red warning icon (AlertTriangle) appears in the first scrollable column for rows with `true` values, matching the behavior of mandatory fields.
- **Row Highlighting**: Entire rows are highlighted using AG Grid's `rowClassRules`, ensuring visibility even when the highlight column is scrolled out of view.
- **Dynamic Updates**: Highlighting updates automatically when `highlightColumn` or `highlightColumnColor` props change.

```tsx
// Basic usage with highlight column
<DataGrid 
  dataTestId="user-data-grid"
  rowData={userData} 
  columnDefs={columnDefs}
  highlightColumn="isActive"
/>

// With custom highlight color
<DataGrid 
  dataTestId="user-data-grid"
  rowData={userData} 
  columnDefs={columnDefs}
  highlightColumn="isActive"
  highlightColumnColor="hsla(329, 50%, 54%, 0.43)"  // Custom color
/>

// Supports any color format
<DataGrid 
  highlightColumn="isUrgent"
  highlightColumnColor="#ffebee"  // Hex
  // or
  highlightColumnColor="rgb(255, 235, 59)"  // RGB
  // or
  highlightColumnColor="rgba(255, 235, 59, 0.5)"  // RGBA
  // or
  highlightColumnColor="yellow"  // Named color
/>
```

**Behavior Notes:**
- Only rows with strictly `true` (boolean) values are highlighted
- Rows with `false`, `null`, `undefined`, or any other value (including truthy values like `1`, `"true"`, etc.) are not highlighted
- The warning column appears as the first scrollable column (after mandatory fields warning if both are enabled)
- Row highlighting works even if the highlight column is not visible (scrolled out)
- The highlight color applies exactly as provided (no opacity conversion for background)
- Hover state automatically increases opacity by 0.1 for rgba/hsla colors, or uses the same color for other formats
- The warning icon color is fixed red (`#dc2626`) and cannot be customized

**Auto-Sizing Behavior:**
- When `autoSizeColumns={true}`: Columns automatically size to fit their content AND fill the container width
- **Content Visibility**: All content is fully visible - no text truncation. Columns are auto-sized based on content to determine minimum widths
- **Responsive to Container**: Columns automatically fit to the container width and adjust when the container resizes
- **Minimum Width Protection**: Auto-sized widths are stored as `minWidth` to prevent content from being cut off when columns are distributed
- **Smart Distribution**: Columns fill the available container space while respecting minimum widths based on content
- **Resize Handling**: Columns automatically re-fit when the container or window is resized
- Columns with explicit widths (via `columnWidths` prop) will be excluded from auto-sizing

#### Lazy Loading

- Uses the infinite row model. Set `visibleRows` to control initial render count and `loadableRows` for chunk size per fetch (default: 5 for both). Loading rows render blank until data arrives; selection checkboxes appear only after data is loaded.

#### Zustand Store

- A 500‑row dataset is cached in a shared Zustand store and used to populate all DataGrid stories, ensuring consistent, cached data across variants.

### ProfileDropdown
```tsx
import ProfileDropdown from './components/common/ProfileDropdown';

<ProfileDropdown 
  dataTestId="user-profile"
  user={{
    name: "John Doe",
    email: "john@example.com",
    avatar: "/path/to/avatar.jpg"
  }}
  onLogout={handleLogout}
  onProfileClick={handleProfileClick}
/>
```

**Required:** `dataTestId` (string), `user` (User object), `onLogout` (function)  
**Optional:** `onProfileClick` (function), `className` (string)

**Features:**
- **User Display**: Shows user name, email, and avatar
- **Dropdown Actions**: Profile access and logout functionality
- **Responsive Design**: Mobile-friendly dropdown positioning

### Toast
```tsx
import Toast, { ToastProvider, ToastTrigger, useToast } from './components/common/Toast';

// Provider setup (wrap your app)
<ToastProvider dataTestId="toast-provider" position="top-right" maxToasts={5}>
  <App />
</ToastProvider>

// Hook usage
const toast = useToast();
toast.success("Operation completed successfully!");
toast.error("Something went wrong", "Error Title");
toast.warning("Please check your input");
toast.info("New feature available");

// Trigger component
<ToastTrigger 
  dataTestId="success-trigger"
  type="success"
  title="Success"
  message="Data saved successfully"
  duration={3000}
/>

// Direct Toast component with customization
<Toast
  dataTestId="custom-toast"
  id="toast-1"
  type="success"
  title="Success"
  message="Account group created successfully"
  customIcon={<CustomIcon />}
  customTitleTextColor="#8b5cf6"
  customMessageTextColor="#6366f1"
  customCloseIconColor="#ef4444"
  closeIconStyle={{ marginTop: '-2px', cursor: 'pointer' }}
  iconStyle={{ marginTop: '2px' }}
  customBorderColor="#8b5cf6"
  messageAlignment="center"
  hideIcon={false}
  hideLeftBorder={true}
  duration={0}
  onClose={(id) => console.log('Closed:', id)}
/>
```

**Types:** `success`, `error`, `warning`, `info`  
**Positions:** `top-right`, `top-left`, `bottom-right`, `bottom-left`, `top-center`, `bottom-center`  
**Required:** `dataTestId` (string), `id` (string), `type` (ToastType), `message` (string)  
**Optional:** 
- `title` (string) - Toast title text
- `duration` (number, default: 5000ms) - Auto-close duration (0 = no auto-close)
- `position` (string) - Toast container position
- `maxToasts` (number, default: 5) - Maximum number of concurrent toasts
- `className` (string) - Additional CSS classes
- `style` (React.CSSProperties) - Custom inline styles

**Customization Props:**
- `customTitleTextColor?: string` - Custom color for the title text
- `customMessageTextColor?: string` - Custom color for the message text
- `customIcon?: ReactNode` - Custom icon element (replaces default type-based icon)
- `iconStyle?: React.CSSProperties` - Custom CSS styles for the icon (padding, position, margin, transform)
- `customCloseIconColor?: string` - Custom color for the close icon
- `closeIconStyle?: React.CSSProperties` - Custom CSS styles for the close icon (padding, position, margin, cursor, etc.)
- `customBorderColor?: string` - Custom color for the left border (only applies when `hideLeftBorder` is false)
- `messageAlignment?: 'left' | 'center' | 'right'` - Text alignment for the message (defaults to center when no title, left when title exists)
- `hideIcon?: boolean` - Hide the icon (default: false)
- `hideLeftBorder?: boolean` - Hide the left border (default: false)

**Components:**
- **ToastProvider**: Context provider for toast management
- **useToast**: Hook for programmatic toast control
  - `success(message, title?, options?)` - Show success toast
  - `error(message, title?, options?)` - Show error toast
  - `warning(message, title?, options?)` - Show warning toast
  - `info(message, title?, options?)` - Show info toast
  - `show(type, message, title?, options?)` - Show toast with custom type
  - `dismiss(id)` - Dismiss specific toast by ID
  - `clearAll()` - Clear all toasts
- **ToastTrigger**: Button component to trigger toasts
- **Toast**: Individual toast notification component
- **ToastContainer**: Container component for managing multiple toasts

**Features:**
- **Auto-dismiss**: Configurable duration with manual close option
- **Multiple Positions**: Flexible positioning options (6 positions)
- **Context Management**: Global toast state management
- **Accessibility**: Screen reader support with proper ARIA attributes
- **Animation**: Smooth entrance and exit transitions
- **Queue Management**: Automatic limit on concurrent toasts
- **Custom Styling**: Full control over colors, icons, borders, and alignment
- **Flexible Icons**: Support for custom icons, badges, or any React element
- **Smart Alignment**: Automatic center alignment when no title, customizable alignment options
- **Responsive Layout**: Automatic spacing adjustment when icon is hidden

### Tooltip
```tsx
import Tooltip from './components/common/Tooltip';
import Button from './components/common/Button';

// Basic tooltip
<Tooltip
  dataTestId="basic-tooltip"
  content="This is a tooltip"
  placement="bottom"
>
  <Button dataTestId="trigger-btn">Hover me</Button>
</Tooltip>

// With header and action
<Tooltip
  dataTestId="advanced-tooltip"
  header="Formula:"
  content="(Beverage Sales / Total Sales) × 100"
  action={
    <Button 
      dataTestId="action-btn"
      variant="outline"
      style={{ padding: '4px 8px', fontSize: '12px' }}
    >
      Learn More
    </Button>
  }
  placement="bottom"
  backgroundColor="#6b46c1"
  textColor="#ffffff"
>
  <Button dataTestId="trigger-btn">Hover for info</Button>
</Tooltip>
```

**Placements:** `top`, `bottom`, `left`, `right`  
**Alignments:** `start`, `center`, `end`  
**Arrow Types:** `none`, `solid`, `outline`  
**Arrow Sizes:** `sm`, `md`, `lg`  
**Required:** `dataTestId` (string), `children` (ReactElement)  
**Optional:**
- `content` (ReactNode) - Tooltip content (string or React node)
- `header` (ReactNode) - Optional header content
- `action` (ReactNode) - Optional action element (button, logo, etc.)
- `placement` (top|bottom|left|right, default: 'bottom') - Tooltip placement relative to trigger
- `alignment` (start|center|end, default: 'center') - Alignment along the placement axis
- `arrowType` (none|solid|outline, default: 'solid') - Type of arrow to display
- `arrowSize` (sm|md|lg, default: 'md') - Size of the arrow
- `showDelay` (number, default: 0) - Show delay in milliseconds
- `hideDelay` (number, default: 0) - Hide delay in milliseconds
- `interactive` (boolean, default: false) - Whether tooltip can be hovered
- `backgroundColor` (string) - Background color (default: CSS variable --bg-primary or #6b46c1)
- `textColor` (string) - Text color (default: CSS variable --text-primary or #ffffff)
- `headerColor` (string) - Header text color (defaults to textColor)
- `open` (boolean) - Controlled visibility state
- `onOpenChange` ((open: boolean) => void) - Callback when visibility changes
- `className` (string) - Custom className for the tooltip
- `style` (React.CSSProperties) - Custom inline styles
- `offset` (number, default: 8) - Offset from trigger element in pixels
- `contentAlignment` (left|center|right, default: 'left') - Content alignment within tooltip
- `messageSize` (number, optional) - Message text size in pixels
- `headerSize` (number, optional) - Header text size in pixels
- `disabled` (boolean, default: false) - Whether to disable the tooltip
- **Theme Props**: Supports all standard theme props (primaryColor, backgroundColor, textColor, etc.)

**Features:**
- **Flexible Positioning**: 4 placements (top, bottom, left, right) with dynamic arrow positioning
- **Dynamic Arrow Position**: Control arrow position with pixels or percentage values (e.g., `50`, `"50%"`, `"25%"`)
- **Customizable Arrows**: Solid, outline, or no arrow with 3 size options
- **Custom Arrow Color**: Override default arrow color with `customArrowColor` prop for both solid and outline arrows
- **Adjustable Text Sizes**: Customize message and header text sizes in pixels
- **Delays**: Configurable show and hide delays for better UX
- **Interactive Mode**: Tooltip can be hovered for interactive content (buttons, links)
- **Controlled/Uncontrolled**: Supports both controlled and uncontrolled visibility states
- **Portal Rendering**: Uses React Portal for proper z-index stacking
- **Viewport Awareness**: Automatically adjusts position to stay within viewport
- **Accessibility**: Proper ARIA attributes and keyboard support (focus/blur)
- **Custom Styling**: Full color customization and theme prop support
- **Responsive**: Automatically repositions on window resize and scroll

**Placement Examples:**
```tsx
// Top placement with start alignment
<Tooltip
  dataTestId="top-start-tooltip"
  content="Top start aligned"
  placement="top"
  alignment="start"
>
  <Button dataTestId="trigger">Hover</Button>
</Tooltip>

// Right placement with center alignment (default)
<Tooltip
  dataTestId="right-tooltip"
  content="Right aligned"
  placement="right"
>
  <Button dataTestId="trigger">Hover</Button>
</Tooltip>
```

**Arrow Variants:**
```tsx
// Solid arrow (default)
<Tooltip
  dataTestId="solid-arrow"
  content="Solid arrow"
  arrowType="solid"
  arrowSize="md"
>
  <Button dataTestId="trigger">Solid</Button>
</Tooltip>

// Outline arrow
<Tooltip
  dataTestId="outline-arrow"
  content="Outline arrow"
  arrowType="outline"
  arrowSize="lg"
>
  <Button dataTestId="trigger">Outline</Button>
</Tooltip>

// No arrow
<Tooltip
  dataTestId="no-arrow"
  content="No arrow"
  arrowType="none"
>
  <Button dataTestId="trigger">No Arrow</Button>
</Tooltip>

// Custom message and header sizes
<Tooltip
  dataTestId="custom-sizes"
  header="Custom Header"
  content="Custom message size"
  headerSize={18}
  messageSize={14}
>
  <Button dataTestId="trigger">Custom Sizes</Button>
</Tooltip>

// Small message size
<Tooltip
  dataTestId="small-message"
  content="Small text (10px)"
  messageSize={10}
>
  <Button dataTestId="trigger">Small Text</Button>
</Tooltip>

// Large message size
<Tooltip
  dataTestId="large-message"
  content="Large text (20px)"
  messageSize={20}
>
  <Button dataTestId="trigger">Large Text</Button>
</Tooltip>
```

**Interactive Tooltip:**
```tsx
<Tooltip
  dataTestId="interactive-tooltip"
  content="You can hover over this tooltip and click the button!"
  action={
    <Button 
      dataTestId="tooltip-action"
      onClick={() => {}}
    >
      Click Me
    </Button>
  }
  interactive={true}
  hideDelay={300}
>
  <Button dataTestId="trigger">Interactive</Button>
</Tooltip>
```

**Controlled Mode:**
```tsx
const [isOpen, setIsOpen] = useState(false);

<Tooltip
  dataTestId="controlled-tooltip"
  content="Controlled tooltip"
  open={isOpen}
  onOpenChange={setIsOpen}
>
  <Button dataTestId="trigger">Controlled</Button>
</Tooltip>
```

**Behavior Notes:**
- Tooltip triggers on both hover (mouseenter/mouseleave) and focus (focus/blur) events
- When `interactive={true}`, tooltip stays open when hovering over the tooltip itself
- Tooltip automatically repositions to stay within viewport boundaries
- Portal rendering ensures tooltip appears above all other content (z-index: 9999)
- Delays are useful for preventing tooltips from appearing too quickly on accidental hovers
- When `disabled={true}`, tooltip will not show and only the trigger element is rendered
- Arrow position can be controlled dynamically with `arrowPosition` prop (pixels or percentage)
- When `arrowPosition` is not provided, defaults to center alignment
- `alignment` prop is deprecated but still supported for backward compatibility; `arrowPosition` takes precedence when both are provided
- `messageSize` and `headerSize` accept pixel values (e.g., `14`, `16`, `18`) to customize text sizes
- When `messageSize` or `headerSize` are not provided, default browser text sizes are used

### CommissionSplitTable
```tsx
import CommissionSplitTable, { CommissionSplitRow } from './components/common/CommissionSplitTable';

const commissionData: CommissionSplitRow[] = [
  {
    role: 'Agent',
    level1: { value: 50, percentage: 50 },
    level2: { value: 30, percentage: 30 },
    streetAgent: { value: 20, percentage: 20 }
  },
  {
    role: 'Sales Leader',
    level1: { value: 25, percentage: 25 },
    level2: { value: 25, percentage: 25 }
  }
];

<CommissionSplitTable
  data={commissionData}
  edit={true}
  inputBoxSize="md"
  showPercentages={true}
  expectedTotal={100}
  inputBorderColor="#ff6b35"
  onCellValueChange={(rowId, level, value) => {
    // Handle cell value change
  }}
/>
```

**Features:** Dynamic column discovery, editable inputs, percentage display, automatic totals, validation color coding  
**Required:** `data` (CommissionSplitRow[])  
**Optional:**
- `inputBoxSize` (sm|md|lg, default: 'md')
- `edit` (boolean, default: true)
- `inputBorderColor` (string, default: '#ff6b35')
- `showPercentages` (boolean, default: true)
- `totalFieldColors` (Record<string, string>, default: {})
- `expectedTotal` (number, default: 100)
- `onCellValueChange` ((rowId: string, level: string, value: number) => void)
- `className` (string)
- `style` (React.CSSProperties)
- `levels` (number, default: 5, legacy prop)

**Data Structure:**
- **CommissionSplitRow**: `{ role: string, [fieldName]: CommissionSplitValue | string }`
- **CommissionSplitValue**: `{ value: number, percentage: number }`
- Supports arbitrary field names (level1, level2, streetAgent, etc.)
- Column discovery is automatic from data structure

**Validation Colors:**
- **Green** (#10b981): Total matches expectedTotal ± 0.01
- **Amber** (#f59e0b): Total within ± 0.50 of expectedTotal
- **Red** (#ef4444): Total differs by > 0.50 from expectedTotal
- **Custom Colors**: Use `totalFieldColors` prop to override per field

**Behavior Notes:**
- Columns are discovered dynamically from data - no need to specify column names
- Totals row is automatically calculated and appended
- Input fields support real-time editing with Enter key or blur to save
- Percentage values update automatically when values change
- Total row shows color-coded validation feedback
- Supports both integer and decimal values (formatted to 2 decimal places)

### DynamicTable
A flexible, generic HTML table component that accepts any custom components in cells, any row data structure, and any Lucid icons. Perfect for building custom tables from external projects.

```tsx
import DynamicTable, { DynamicColumnDef } from './components/common/DynamicTable';
import OutlineInput from './components/common/OutlineInput';
import OutlineDropdown from './components/common/OutlineDropdown';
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
  },
  {
    field: 'actions',
    headerName: 'Actions',
    width: 100,
    cellRenderer: (value, rowData) => (
      <div className="flex gap-2">
        <button onClick={() => handleEdit(rowData.id)}>
          <Edit className="w-4 h-4" />
        </button>
        <button onClick={() => handleDelete(rowData.id)}>
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    )
  }
];

const data = [
  { id: '1', order: 1, role: 'Agency', name: 'Main Line Business' },
  { id: '2', order: 2, role: 'Sales Leader', name: 'John Doe' },
  { id: '3', order: 3, role: 'Agent', name: 'Jane Smith' },
];

<DynamicTable
  data={data}
  columns={columns}
  onCellValueChange={(rowId, field, value) => {
    // Handle cell value change
  }}
  onRowClick={(rowData) => {
    // Handle row click
  }}
  showBorder={true}
  rowHeight={60}
  headerHeight={48}
  getRowId="id"
  dataTestId="commission-split-table"
/>
```

**Features:** Custom cell renderers, any row data structure, row click handlers, custom styling, flexible row ID generation  
**Required:** `data` (Record<string, unknown>[]), `columns` (DynamicColumnDef[])  
**Optional:**
- `onCellValueChange` ((rowId: string | number, field: string, value: unknown) => void) - Callback when cell value changes
- `onRowClick` ((rowData: Record<string, unknown>) => void) - Callback when row is clicked
- `showBorder` (boolean, default: false) - Show/hide outer border
- `rowHeight` (number, default: 60) - Row height in pixels
- `headerHeight` (number, default: 48) - Header height in pixels
- `className` (string) - Additional CSS classes
- `style` (React.CSSProperties) - Additional inline styles
- `getRowId` (string | function) - Row ID field name or function
- `getRowClass` ((params: { data: Record<string, unknown> }) => string | string[]) - Custom row class function
- `dataTestId` (string, default: 'dynamic-table') - Test identifier

**Column Definition (DynamicColumnDef):**
- `field` (string) - Field name in row data (required)
- `headerName` (string) - Column header text (defaults to field name)
- `width` (number) - Column width in pixels
- `cellRenderer` ((value: unknown, rowData: Record<string, unknown>, rowIndex: number) => React.ReactNode) - Custom cell renderer
- `cellStyle` (React.CSSProperties | function) - Static or dynamic cell styles
- `headerStyle` (React.CSSProperties) - Header cell styles
- `editable` (boolean) - Whether column is editable (for future use)

**Behavior Notes:**
- Accepts any custom React components in cells via `cellRenderer`
- Supports any row data structure - no rigid schema required
- Row IDs can be generated from field name, function, or array index
- Custom styling available for cells, headers, and rows
- Fully accessible with proper HTML table structure
- Handles null/undefined values gracefully
- Supports large datasets efficiently

### ContactInformationCard
```tsx
import ContactInformationCard, { FieldConfig, FieldGroup } from './components/common/ContactInformationCard';

// Basic usage with default fields
<ContactInformationCard
  dataTestId="contact-form"
  title="Contact Information"
  formData={formData}
  onInputChange={handleInputChange}
  onDropdownChange={handleDropdownChange}
/>

// Dynamic usage with custom sections
const fieldConfigs: FieldGroup[] = [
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
      { id: 'firstName', type: 'input', label: 'First Name *', variant: 'user', gridCols: 6 },
      { id: 'lastName', type: 'input', label: 'Last Name *', variant: 'user', gridCols: 6 }
    ],
    gridCols: 2
  }
];

<ContactInformationCard
  dataTestId="dynamic-form"
  fieldConfigs={fieldConfigs}
  formData={formData}
  onInputChange={handleInputChange}
  onDropdownChange={handleDropdownChange}
/>
```

**Features:** Dynamic field configuration, sectional layouts, icon/image support, responsive grids  
**Required:** `dataTestId`, `formData`, `onInputChange`, `onDropdownChange`  
**Optional:** `title`, `icon`, `fieldConfigs`, `errors`, `success`, `required`, `className`, `size`, `customStyling`

**Key Interfaces:**
- **FieldConfig**: `id`, `type` (input|dropdown), `label`, `variant`, `gridCols`, `options`, `mask`
- **FieldGroup**: `id`, `fields`, `sectionTitle`, `sectionIcon`, `sectionImage`, `isSectionDivider`

**Dynamic Features:**
- **Configurable Fields**: Add/remove/customize any field type
- **Sectional Layouts**: Create sections with dividers and headings  
- **Icon/Image Support**: React icons or image URLs for section headers
- **Responsive Grids**: 1-12 column layouts with auto-responsive behavior
- **Field Variants**: All Input component variants supported
- **Validation States**: Error, success, and required field support

## ♿ WCAG 2.1 AA Compliance

- **Keyboard Navigation**: Full support for all interactive elements
- **Screen Reader Support**: Proper ARIA roles, labels, and state announcements
- **Focus Management**: Clear focus indicators and logical tab order
- **Error Handling**: Accessible error messages with live regions
- **State Announcements**: Dynamic content changes announced to assistive technology

## Lazy Loading

- DataGrid supports lazy loading using the infinite row model. Use `visibleRows` to set the initial number of rows and `loadableRows` to define how many rows load per scroll; defaults are 5 for both.

## Zustand Store

- A centralized Zustand store caches a 500‑row dataset for stories and examples, ensuring consistent data population from cache only.

## 🎨 Design System & Theming

### **Global Theme System**
All components support two built-in themes: **Orange** (default) and **Black**. Use the `ThemeProvider` to set the theme globally:

```tsx
import { ThemeProvider } from '@pieq-insurance/storybook-components';

function App() {
  return (
    <ThemeProvider defaultThemeName="orange">
      {/* All components use orange theme */}
    </ThemeProvider>
  );
}
```

### **Component-Level Theme Customization**
Every component supports individual theme props for maximum flexibility:

```tsx
// Custom red button
<Button 
  dataTestId="btn"
  primaryColor="#ff0000"
  primaryHoverColor="#cc0000"
  textColor="#ffffff"
>
  Red Button
</Button>

// Custom green input
<Input 
  dataTestId="input"
  primaryColor="#10b981"
  borderColor="#10b981"
  placeholder="Green themed input"
/>
```

### **Available Theme Props**
All components support these theme customization props:

```tsx
interface ThemeProps {
  // Primary colors
  primaryColor?: string;
  primaryHoverColor?: string;
  primaryActiveColor?: string;
  
  // Text colors
  textColor?: string;
  textSecondaryColor?: string;
  textPlaceholderColor?: string;
  textDisabledColor?: string;
  
  // Background colors
  backgroundColor?: string;
  backgroundHoverColor?: string;
  
  // Border colors
  borderColor?: string;
  borderFocusColor?: string;
  
  // State colors
  errorColor?: string;
  successColor?: string;
  warningColor?: string;
  infoColor?: string;
  
  // Shadow colors
  shadowFocusColor?: string;
  shadowErrorColor?: string;
  shadowSuccessColor?: string;
  
  // Overlay colors
  overlayLightColor?: string;
  overlayMediumColor?: string;
  overlayDarkColor?: string;
}
```

### **Built-in Themes**

#### **Orange Theme (Default)**
- **Primary**: `#e06500` (Orange)
- **Primary Hover**: `#d65a00`
- **Primary Active**: `#cc4f00`
- **Background**: `#ffffff` (White)
- **Text**: `#0a0a0a` (Dark)

#### **Black Theme**
- **Primary**: `#000000` (Black)
- **Primary Hover**: `#333333`
- **Primary Active**: `#1a1a1a`
- **Background**: `#ffffff` (White)
- **Text**: `#0a0a0a` (Dark)

### **CSS Variables**
Components use CSS variables for dynamic theming:

```css
/* Orange Theme */
[data-theme="orange"] {
  --primary: #e06500;
  --primary-hover: #d65a00;
  --primary-active: #cc4f00;
  --text-primary: #0a0a0a;
  --bg-primary: #ffffff;
}

/* Black Theme */
[data-theme="black"] {
  --primary: #000000;
  --primary-hover: #333333;
  --primary-active: #1a1a1a;
  --text-primary: #0a0a0a;
  --bg-primary: #ffffff;
}
```

### **Dynamic Theme Switching**
```tsx
import { useTheme } from '@pieq-insurance/storybook-components';

function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  
  return (
    <div>
      <button onClick={() => setTheme('orange')}>Orange Theme</button>
      <button onClick={() => setTheme('black')}>Black Theme</button>
      <button onClick={() => setTheme('purple')}>Purple Theme</button>
    </div>
  );
}
```

### **Environment-Based Configuration**
Set themes via environment variables for different projects:

```bash
# .env for Project A
REACT_APP_THEME=orange

# .env for Project B
REACT_APP_THEME=black

# .env for Project C
REACT_APP_THEME=purple
```

### **Legacy Color System**
- **Primary Orange**: `var(--primary)` (hover: `var(--primary-hover)`, active: `var(--primary-active)`)
- **Input Background**: `var(--input-bg)` (light creamy beige)
- **Error Border**: `var(--error)` (red)
- **Success Border**: `var(--success)` (green)
- **Text Colors**: `var(--text-primary)` (primary), `var(--text-secondary)` (secondary)

### Typography
- **Font Family**: Inter (applied globally)
- **Focus Effects**: Subtle border shadow for depth

### Spacing & Layout
- **Border Radius**: `rounded-xl` (12px)
- **Padding**: Consistent spacing across variants
- **Transitions**: Smooth 150-200ms animations

## ⚠️ Requirements

- **dataTestId is REQUIRED** for all components
- **Icon props accept any React element** (not just icons)
- **All components are fully accessible** out of the box
- **Variants provide consistent styling** across the application

## 🧪 Testing

### Test Coverage
- **Overall Coverage**: 95%+ for all components
- **Test Framework**: Vitest ^3.2.4 with React Testing Library ^16.3.0
- **Coverage Tool**: @vitest/coverage-v8 ^3.2.4
- **Command**: `npm run test:coverage`

### Component Coverage Details
- **ActionsCellRenderer**: Dropdown actions for AG Grid cells with comprehensive interaction testing
- **Badge**: Status indicators and labels with styling and accessibility tests
- **Card**: Auto-fill container and responsive layout tests with CardContainer integration
- **Button**: 100% statements, 50% branches, 100% functions, 100% lines - All button variants and interactions
- **CommissionSplitTable**: 100% statements, 100% branches, 100% functions, 100% lines - Commission splits table with 155 tests covering dynamic column discovery, editable inputs, percentage display, totals calculation, validation color coding, cell renderers, and cell editor
- **DynamicTable**: 100% statements, 100% branches, 100% functions, 100% lines - Flexible HTML table component with 51 tests covering custom cell renderers, row interactions, styling, row ID generation, and integration with custom components
- **Input**: 100% statements, 90% branches, 100% functions, 100% lines
- **Dropdown**: 98.42% statements, 99.15% branches, 87.5% functions, 98.42% lines
- **Modal**: 98.86% statements, 100% branches, 90% functions, 98.86% lines
- **Textarea**: 100% statements, 90% branches, 100% functions, 100% lines
- **TabNavigation**: 100% statements, 100% branches, 100% functions, 100% lines
- **ErrorBoundary**: 100% statements, 100% branches, 100% functions, 100% lines
- **FileUpload**: 96.03% statements, 90.9% branches, 80% functions, 96.03% lines
- **DataTable**: AG Grid integration with search and filtering tests
- **Card**: Auto-fill container and responsive layout tests
- **ProfileDropdown**: Authentication integration tests
- **ContactInformationCard**: Dynamic field rendering, sectional layouts, and comprehensive form validation tests
- **DataGrid**: AG Grid integration with search, filtering, pagination, editable cells, and dynamic colors
- **Dropdown**: 98.42% statements, 99.15% branches, 87.5% functions, 98.42% lines - Multi-select, search, add-new functionality
- **ErrorBoundary**: 100% statements, 100% branches, 100% functions, 100% lines - Error catching and fallback UI
- **Input**: 100% statements, 90% branches, 100% functions, 100% lines - All input variants including calendar and masking
- **Modal**: 98.86% statements, 100% branches, 90% functions, 98.86% lines - Alert types, form modals, confirmation dialogs
- **ProfileDropdown**: Authentication integration tests with user display and dropdown actions
- **TabNavigation**: 100% statements, 100% branches, 100% functions, 100% lines - Responsive design, icon support, accessibility
- **Textarea**: 100% statements, 90% branches, 100% functions, 100% lines - All sizes, states, validation, and accessibility
- **Toast**: Notification system with context provider, multiple types, and positioning tests

### Test Features
- **Accessibility**: Full keyboard and screen reader testing
- **Edge Cases**: Comprehensive error handling and state management
- **Performance**: Optimized rendering and cleanup
- **User Interactions**: Complete user event simulation
- **Responsive Design**: Mobile, tablet, and desktop testing

## 📚 Examples

### Custom Icons
```tsx
// Any React element can be used
<Input 
  leftElement={<div className="w-[var(--icon-size-sm)] h-[var(--icon-size-sm)] bg-blue-500 rounded-full">A</div>}
  dataTestId="custom-input"
/>
```

### Component States
```tsx
<Input 
  dataTestId="form-input"
  error={true}
  success={false}
  disabled={false}
/>
```

### Variant Combinations
```tsx
<Button 
  dataTestId="action-btn"
  variant="outline"
  size="lg"
  icon={<ArrowRight />}
  iconPosition="right"
>
  Continue
</Button>
```

### Dropdown with Search and Multi-select
```tsx
<Dropdown 
  dataTestId="states-dropdown"
  options={stateOptions}
  multiSelect={true}
  searchable={true}
  showAddNew={true}
  addNewText="Add New State"
  onAddNew={handleAddNewState}
  onChange={handleStatesChange}
/>
```

### Modal with Form
```tsx
<Modal 
  dataTestId="user-form-modal"
  type="form"
  title="Create User"
  formFields={[
    { name: 'name', label: 'Name', type: 'text', placeholder: 'Enter name', required: true },
    { name: 'email', label: 'Email', type: 'email', placeholder: 'Enter email', required: true }
  ]}
  submitText="Create User"
  onSubmit={handleUserSubmit}
  onClose={handleClose}
/>
```

### Textarea with Validation
```tsx
<Textarea 
  dataTestId="description-textarea"
  label="Description"
  placeholder="Enter description..."
  size="lg"
  error={hasError}
  success={isValid}
  leftIcon={<FileText />}
/>
```

### Textarea with Resizing
```tsx
// Resizable in all directions
<Textarea 
  dataTestId="resizable-textarea"
  label="Notes"
  placeholder="Enter notes..."
  resizable="both"
/>

// Resizable vertically only
<Textarea 
  dataTestId="vertical-resize-textarea"
  label="Comments"
  placeholder="Enter comments..."
  resizable="vertical"
/>

// Custom background fill
<Textarea 
  dataTestId="filled-textarea"
  label="Description"
  placeholder="Enter description..."
  backgroundFillColor="#f0f0f0"
  borderWidth={0}
/>
```

### Input with Masking
```tsx
<Input 
  dataTestId="ssn-input"
  label="Social Security Number"
  mask="ssn"
  placeholder="000-00-0000"
  required
/>

<Input 
  dataTestId="phone-input"
  label="Phone Number"
  mask="us-phone"
  placeholder="(000) 000-0000"
  variant="phone"
/>
```

### Input with Custom Label Styling
```tsx
// Using labelClassName for Tailwind classes
<Input 
  dataTestId="custom-label-input"
  label="Custom Styled Label"
  labelClassName="text-blue-600 font-bold text-sm uppercase tracking-wide mb-4"
  placeholder="Enter your text here"
/>

// Using labelStyle for inline styles
<Input 
  dataTestId="custom-label-style-input"
  label="Custom Styled Label"
  labelStyle={{
    color: '#8b5cf6',
    fontWeight: '600',
    fontSize: '1.125rem',
    marginBottom: '1rem'
  }}
  placeholder="Enter your text here"
/>

// Combined usage
<Input 
  dataTestId="combined-label-input"
  label="Custom Label"
  labelClassName="font-semibold italic"
  labelStyle={{ color: '#dc2626', fontSize: '1rem' }}
  placeholder="Enter your text here"
/>
```

### OutlineInput with Custom Label Styling
```tsx
// Using labelClassName
<OutlineInput 
  dataTestId="custom-label-outline-input"
  label="Custom Styled Label"
  labelClassName="text-blue-600 font-bold text-base uppercase tracking-wide"
  placeholder="Enter your text here"
/>

// Using labelStyle to adjust position and styling
<OutlineInput 
  dataTestId="custom-label-style-outline-input"
  label="Custom Styled Label"
  labelStyle={{
    color: '#8b5cf6',
    fontWeight: '600',
    fontSize: '0.875rem',
    top: '-0.75rem' // Adjust spacing from input border
  }}
  placeholder="Enter your text here"
/>
```

### TabNavigation with Icons
```tsx
const agentTabs = [
  { id: 'personal-info', label: 'Personal Info', icon: <User /> },
  { id: 'licensing', label: 'Licensing & Appointments', icon: <Shield /> },
  { id: 'compliance', label: 'Compliance', icon: <Settings /> },
  { id: 'compensation', label: 'Compensation', icon: <DollarSign /> }
];

<TabNavigation
  dataTestId="agent-form-tabs"
  tabs={agentTabs}
  activeTab={activeTab}
  onTabChange={setActiveTab}
  className="custom-tab-styles"
/>
```

### Toast Notifications
```tsx
// App setup with provider
<ToastProvider dataTestId="app-toasts" position="top-right" maxToasts={3}>
  <YourApp />
</ToastProvider>

// Using the hook in components
const toast = useToast();

const handleSave = async () => {
  try {
    await saveData();
    toast.success("Data saved successfully!", "Success");
  } catch (error) {
    toast.error("Failed to save data", "Error");
  }
};

// Using trigger components
<ToastTrigger 
  dataTestId="warning-trigger"
  type="warning"
  title="Warning"
  message="Please review your input"
  duration={4000}
/>
```

### ContactInformationCard with Dynamic Fields
```tsx
import ContactInformationCard, { FieldConfig, FieldGroup } from './components/common/ContactInformationCard';
import { User, MapPin } from 'lucide-react';

// Multi-section form with icons and images
const fieldConfigs: FieldGroup[] = [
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
      { id: 'firstName', type: 'input', label: 'First Name *', variant: 'user', gridCols: 6 },
      { id: 'lastName', type: 'input', label: 'Last Name *', variant: 'user', gridCols: 6 },
      { id: 'dateOfBirth', type: 'input', label: 'Date of Birth *', variant: 'calendar', gridCols: 6 }
    ],
    gridCols: 2
  },
  {
    id: 'contact-section',
    fields: [],
    isSectionDivider: true,
    sectionTitle: 'Contact Information',
    sectionImage: '/favicon.svg',
    sectionImageAlt: 'Contact Icon'
  },
  {
    id: 'contact-fields',
    fields: [
      { id: 'email', type: 'input', label: 'Email *', variant: 'email', gridCols: 6 },
      { id: 'phone', type: 'input', label: 'Phone *', variant: 'phone', mask: 'us-phone', gridCols: 6 }
    ],
    gridCols: 2
  }
];

<ContactInformationCard
  dataTestId="application-form"
  title="Application Form"
  formData={formData}
  fieldConfigs={fieldConfigs}
  onInputChange={handleInputChange}
  onDropdownChange={handleDropdownChange}
/>
```

### FileUpload with Validation and Multiple Files
```tsx
import FileUpload from './components/common/FileUpload';

// Document upload with validation
<FileUpload
  dataTestId="document-upload"
  label="Upload Required Documents"
  accept=".pdf,.doc,.docx"
  maxSize={10}
  multiple={true}
  showFileSize={true}
  showRemoveButton={true}
  helperText="Upload PDF or Word documents only. Maximum 10MB per file."
  onFileSelected={(files) => {
    if (files && files.length > 0) {
      console.log('Uploaded files:', files.map(f => f.name));
      // Handle file upload logic
    }
  }}
/>

// Image upload for profile pictures
<FileUpload
  dataTestId="profile-image-upload"
  label="Profile Picture"
  accept=".jpg,.jpeg,.png,.gif"
  maxSize={2}
  multiple={false}
  placeholder="Drag and drop your profile picture here"
  onFileSelected={(file) => {
    if (file) {
      console.log('Profile image:', file.name);
      // Handle image upload
    }
  }}
/>

// File upload with error state
<FileUpload
  dataTestId="error-upload"
  label="Upload File"
  error={true}
  helperText="Please upload a valid file"
  onFileSelected={handleFileUpload}
/>
```
The `Toggle` component wraps PrimeReact's `InputSwitch` for a polished, accessible boolean control. It supports dynamic theming (Orange/Black) via the same mechanism used by `Tree`, optional per-component theme override, label positioning, and size scaling.

### Props

| Prop              | Type                                   | Default     | Description                                                                 |
| ----------------- | -------------------------------------- | ----------- | --------------------------------------------------------------------------- |
| `dataTestId`      | `string`                               | (required)  | Unique identifier for testing purposes.                                     |
| `checked`         | `boolean`                              | `undefined` | Controlled state of the toggle.                                             |
| `defaultChecked`  | `boolean`                              | `false`     | Initial state for an uncontrolled toggle.                                   |
| `onChange`        | `(checked: boolean) => void`           | `undefined` | Called when the state changes.                                              |
| `disabled`        | `boolean`                              | `false`     | Disables interaction.                                                       |
| `size`            | `'sm' | 'md' | 'lg'`                   | `'md'`      | Visual size. Uses scale transform: sm=0.7, md=0.9, lg=1.1.                  |
| `label`           | `string`                               | `undefined` | Optional label text.                                                        |
| `labelPosition`   | `'left' | 'right' | 'top' | 'bottom'` | `'left'`    | Label position relative to the switch.                                      |
| `themeName`       | `'orange' | 'black' | 'purple'`                   | `undefined` | Optional per-component theme. If omitted, follows `document.documentElement[data-theme]`. |
| `className`       | `string`                               | `''`        | Extra classes for the control wrapper.                                      |
| `...themeProps`   | `ThemeProps`                           | `undefined` | Standard theme props mapped to CSS variables.                               |

Notes:
- PrimeReact size classes (`p-inputswitch-sm`, `p-inputswitch-lg`) are applied when available; scaling ensures consistent visual size regardless of theme CSS.
- The component dynamically injects `/themes/custom-{orange|black|purple}/theme.css`, mirroring `Tree`.

### Example Usage

```tsx
import Toggle from './components/common/Toggle';

// Uncontrolled
<Toggle dataTestId="my-toggle" label="Enable Notifications" />

// Controlled
const [isEnabled, setIsEnabled] = useState(true);
<Toggle
  dataTestId="settings-toggle"
  label="Dark Mode"
  labelPosition="right"
  checked={isEnabled}
  onChange={setIsEnabled}
  size="md"
/>
```

<Input 
  dataTestId="phone-input"
  label="Phone Number"
  mask="us-phone"
  placeholder="(000) 000-0000"
  variant="phone"
/>
```

### TabNavigation with Icons
```tsx
const agentTabs = [
  { id: 'personal-info', label: 'Personal Info', icon: <User /> },
  { id: 'licensing', label: 'Licensing & Appointments', icon: <Shield /> },
  { id: 'compliance', label: 'Compliance', icon: <Settings /> },
  { id: 'compensation', label: 'Compensation', icon: <DollarSign /> }
];

<TabNavigation
  dataTestId="agent-form-tabs"
  tabs={agentTabs}
  activeTab={activeTab}
  onTabChange={setActiveTab}
  className="custom-tab-styles"
/>
```

### Toast Notifications
```tsx
// App setup with provider
<ToastProvider dataTestId="app-toasts" position="top-right" maxToasts={3}>
  <YourApp />
</ToastProvider>

// Using the hook in components
const toast = useToast();

const handleSave = async () => {
  try {
    await saveData();
    toast.success("Data saved successfully!", "Success");
  } catch (error) {
    toast.error("Failed to save data", "Error");
  }
};

// Using trigger components
<ToastTrigger 
  dataTestId="warning-trigger"
  type="warning"
  title="Warning"
  message="Please review your input"
  duration={4000}
/>
```

### ContactInformationCard with Dynamic Fields
```tsx
import ContactInformationCard, { FieldConfig, FieldGroup } from './components/common/ContactInformationCard';
import { User, MapPin } from 'lucide-react';

// Multi-section form with icons and images
const fieldConfigs: FieldGroup[] = [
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
      { id: 'firstName', type: 'input', label: 'First Name *', variant: 'user', gridCols: 6 },
      { id: 'lastName', type: 'input', label: 'Last Name *', variant: 'user', gridCols: 6 },
      { id: 'dateOfBirth', type: 'input', label: 'Date of Birth *', variant: 'calendar', gridCols: 6 }
    ],
    gridCols: 2
  },
  {
    id: 'contact-section',
    fields: [],
    isSectionDivider: true,
    sectionTitle: 'Contact Information',
    sectionImage: '/favicon.svg',
    sectionImageAlt: 'Contact Icon'
  },
  {
    id: 'contact-fields',
    fields: [
      { id: 'email', type: 'input', label: 'Email *', variant: 'email', gridCols: 6 },
      { id: 'phone', type: 'input', label: 'Phone *', variant: 'phone', mask: 'us-phone', gridCols: 6 }
    ],
    gridCols: 2
  }
];

<ContactInformationCard
  dataTestId="application-form"
  title="Application Form"
  formData={formData}
  fieldConfigs={fieldConfigs}
  onInputChange={handleInputChange}
  onDropdownChange={handleDropdownChange}
/>
```

### FileUpload with Validation and Multiple Files
```tsx
import FileUpload from './components/common/FileUpload';

// Document upload with validation
<FileUpload
  dataTestId="document-upload"
  label="Upload Required Documents"
  accept=".pdf,.doc,.docx"
  maxSize={10}
  multiple={true}
  showFileSize={true}
  showRemoveButton={true}
  helperText="Upload PDF or Word documents only. Maximum 10MB per file."
  onFileSelected={(files) => {
    if (files && files.length > 0) {
      console.log('Uploaded files:', files.map(f => f.name));
      // Handle file upload logic
    }
  }}
/>

// Image upload for profile pictures
<FileUpload
  dataTestId="profile-image-upload"
  label="Profile Picture"
  accept=".jpg,.jpeg,.png,.gif"
  maxSize={2}
  multiple={false}
  placeholder="Drag and drop your profile picture here"
  onFileSelected={(file) => {
    if (file) {
      console.log('Profile image:', file.name);
      // Handle image upload
    }
  }}
/>

// File upload with error state
<FileUpload
  dataTestId="error-upload"
  label="Upload File"
  error={true}
  helperText="Please upload a valid file"
  onFileSelected={handleFileUpload}
/>
```
The `Toggle` component wraps PrimeReact's `InputSwitch` for a polished, accessible boolean control. It supports dynamic theming (Orange/Black) via the same mechanism used by `Tree`, optional per-component theme override, label positioning, and size scaling.

### Props

| Prop              | Type                                   | Default     | Description                                                                 |
| ----------------- | -------------------------------------- | ----------- | --------------------------------------------------------------------------- |
| `dataTestId`      | `string`                               | (required)  | Unique identifier for testing purposes.                                     |
| `checked`         | `boolean`                              | `undefined` | Controlled state of the toggle.                                             |
| `defaultChecked`  | `boolean`                              | `false`     | Initial state for an uncontrolled toggle.                                   |
| `onChange`        | `(checked: boolean) => void`           | `undefined` | Called when the state changes.                                              |
| `disabled`        | `boolean`                              | `false`     | Disables interaction.                                                       |
| `size`            | `'sm' | 'md' | 'lg'`                   | `'md'`      | Visual size. Uses scale transform: sm=0.7, md=0.9, lg=1.1.                  |
| `label`           | `string`                               | `undefined` | Optional label text.                                                        |
| `labelPosition`   | `'left' | 'right' | 'top' | 'bottom'` | `'left'`    | Label position relative to the switch.                                      |
| `themeName`       | `'orange' | 'black' | 'purple'`                   | `undefined` | Optional per-component theme. If omitted, follows `document.documentElement[data-theme]`. |
| `className`       | `string`                               | `''`        | Extra classes for the control wrapper.                                      |
| `...themeProps`   | `ThemeProps`                           | `undefined` | Standard theme props mapped to CSS variables.                               |

Notes:
- PrimeReact size classes (`p-inputswitch-sm`, `p-inputswitch-lg`) are applied when available; scaling ensures consistent visual size regardless of theme CSS.
- The component dynamically injects `/themes/custom-{orange|black|purple}/theme.css`, mirroring `Tree`.

### Example Usage

```tsx
import Toggle from './components/common/Toggle';

// Uncontrolled
<Toggle dataTestId="my-toggle" label="Enable Notifications" />

// Controlled
const [isEnabled, setIsEnabled] = useState(true);
<Toggle
  dataTestId="settings-toggle"
  label="Dark Mode"
  labelPosition="right"
  checked={isEnabled}
  onChange={setIsEnabled}
  size="md"
/>

// Force orange theme for this control
<Toggle dataTestId="themed-toggle" themeName="orange" />

// Follow global theme (set elsewhere)
document.documentElement.setAttribute('data-theme', 'black');
```

### Checkbox
```tsx
import Checkbox from './components/common/Checkbox';

<Checkbox 
  dataTestId="terms-checkbox" 
  label="I accept the terms and conditions" 
  onChange={(checked) => {}} 
/>
```

**Required:** `dataTestId` (string)  
**Optional:**
- `checked` (boolean)
- `onChange` ((checked: boolean) => void)
- `disabled` (boolean)
- `label` (string)
- `labelPosition` ('left' | 'right', default: 'right')
- `tickColor` (string, default: 'white')
- `borderType` ('solid' | 'dashed' | 'dotted' | 'none', default: 'solid')
- `borderSize` (number, default: 1)
- `borderColor` (string)
- `size` ('small' | 'medium' | 'large' | number, default: 'medium')
- `tickThickness` (number | string, default: 2)
- `shape` ('square' | 'rounded' | 'circle', default: 'rounded')
- `checkedBgColor` (string)
- `uncheckedBgColor` (string)
- `indeterminate` (boolean)
- `className` (string)
- `style` (React.CSSProperties)
- `...themeProps` (ThemeProps)

**Features:**
- **Customizable Appearance**: Control size, shape, border style, and colors.
- **Indeterminate State**: Supports indeterminate state with a minus icon.
- **Theming**: Integrates with the global theme system and supports component-level overrides.
- **Accessibility**: Uses native checkbox input for accessibility.

### Example Usage

```tsx
// Basic usage
<Checkbox 
  dataTestId="basic-checkbox" 
  label="Subscribe" 
/>

// Custom styled
<Checkbox 
  dataTestId="custom-checkbox" 
  label="Custom Checkbox" 
  tickColor="yellow" 
  checkedBgColor="purple" 
  shape="circle" 
  size="large" 
/>

// Indeterminate
<Checkbox 
  dataTestId="indeterminate-checkbox" 
  label="Select All" 
  indeterminate={true} 
/>
```

### Loading
```tsx
import Loading from './components/common/Loading';

<Loading 
  dataTestId="loading-spinner"
  text="Loading agent details..."
  size="md"
/>
```

**Required:** `dataTestId` (string)  
**Optional:**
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

**Features:**
- **Theme Support**: Automatically uses `var(--primary)` for spinner color, supporting orange, black, and purple themes
- **Customizable**: Full control over colors, sizes, text, and layout
- **Accessible**: Includes proper ARIA labels and roles for screen readers
- **Flexible Layout**: Supports both inline and full-screen layouts

**Size Mapping:**
- `sm`: 16px spinner, `text-sm` text
- `md`: 32px spinner, `text-base` text (default)
- `lg`: 48px spinner, `text-lg` text
- `xl`: 64px spinner, `text-xl` text

**Theme Integration:**
The component automatically adapts to the current theme via CSS variables:
- Orange theme: Uses `var(--primary)` which resolves to orange (#e06500)
- Black theme: Uses `var(--primary)` which resolves to black (#000000)
- Purple theme: Uses `var(--primary)` which resolves to purple (#5F22D9)

### Example Usage

```tsx
// Basic usage with default text
<Loading dataTestId="basic-loading" />

// Custom text
<Loading 
  dataTestId="custom-text-loading"
  text="Loading agent details..."
/>

// Full screen layout (matches screenshot UI)
<Loading 
  dataTestId="fullscreen-loading"
  text="Loading agents..."
  fullScreen={true}
  backgroundColor="#ffffff"
/>

// Custom colors
<Loading 
  dataTestId="custom-color-loading"
  text="Loading..."
  spinnerColor="#3b82f6"
  textColor="#1f2937"
/>

// Custom size
<Loading 
  dataTestId="large-loading"
  text="Loading..."
  size="lg"
/>

// Custom pixel size
<Loading 
  dataTestId="custom-size-loading"
  text="Loading..."
  spinnerSize={40}
/>

// Using theme variable
<Loading 
  dataTestId="theme-loading"
  text="Loading..."
  spinnerColor="var(--primary)"
/>

// Not centered
<Loading 
  dataTestId="not-centered-loading"
  text="Loading..."
  centered={false}
/>

// Custom border width
<Loading 
  dataTestId="thick-border-loading"
  text="Loading..."
  borderWidth={4}
/>

// Without text
<Loading 
  dataTestId="spinner-only"
  text=""
/>
```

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

**Alternative CSS Variable Approach:**
```tsx
<Loading 
  dataTestId="css-var-loading"
  text="Loading..."
  spinnerColor="var(--primary, #f97316)"
/>
```