# @pieq-insurance/storybook-components

**Version:** 1.0.30

A production-ready React component library for Pieq Insurance applications with comprehensive TypeScript support, accessibility features, and intelligent design system integration..

## ✨ Features

- 🎨 **Complete UI Components** - Button, Card, Input, Modal, DataGrid, ProgressBar, and more
- 🔐 **Accessibility First** - WCAG 2.1 compliant with ARIA support
- 📱 **Responsive Design** - Mobile-first approach with Tailwind CSS
- 🎯 **Type Safe** - Full TypeScript support with comprehensive prop types
- 🛡️ **Error Handling** - Built-in ErrorBoundary and validation
- 🔌 **Flexible** - Highly customizable with theme support
- 📊 **Data Visualization** - Advanced DataGrid with AG Grid integration, PieChart, BarChart, and LineChart
- 🎭 **Interactive** - Dropdowns, Modals, and Toast notifications

## 📁 AWS CodeArtifact Setup

This section contains instructions for configuring AWS CodeArtifact to access the private `@pieq-insurance/storybook-components` package.

### **AWS CodeArtifact Configuration**

Before using the library, you need to configure AWS CodeArtifact for accessing the private `@pieq-insurance/storybook-components` package.

**Configure AWS SSO:**
```bash
# Configure AWS SSO (as per Confluence documentation)
aws configure sso
```

**Get Authorization Token:**
```bash
# Get CodeArtifact token
aws codeartifact get-authorization-token \
  --domain pieq \
  --domain-owner YOUR_ACCOUNT_ID \
  --query authorizationToken \
  --output text \
  --region us-east-1
```

**Create .npmrc File:**
Create a `.npmrc` file in the project root (this file is gitignored for security):

```ini
# Default registry = public npm
registry=https://registry.npmjs.org/

# Private scope @pieq-insurance
@pieq-insurance:registry=https://pieq-YOUR_ACCOUNT_ID.d.codeartifact.us-east-1.amazonaws.com/npm/pieq-insurance/
//pieq-YOUR_ACCOUNT_ID.d.codeartifact.us-east-1.amazonaws.com/npm/pieq-insurance/:_authToken=PASTE_YOUR_TOKEN_HERE
```

**Important:** 
- Replace `YOUR_ACCOUNT_ID` with your actual AWS account ID (check with your DevOps team or AWS console)
- Replace `PASTE_YOUR_TOKEN_HERE` with the token received from the AWS command above

**Install Dependencies:**
```bash
npm install @pieq-insurance/storybook-components@1.0.30
```

> **Note**: This package requires `react ^19.1.0` and `react-dom ^19.1.0` as peer dependencies. Make sure to install them alongside the library.

---

## 📦 Third-Party Dependencies

This library uses several third-party packages to provide comprehensive functionality. Below is a complete list of all dependencies with their versions and purposes:

### **Core Dependencies**

#### **React & React DOM**
- `react ^19.1.0` - Core React library for building UI components
- `react-dom ^19.1.0` - React DOM renderer for web applications
  - **Why**: Foundation for all React components in the library

#### **UI Component Libraries**

- **`ag-grid-community ^34.2.0`** - Advanced DataGrid core functionality
  - **Why**: Provides powerful data grid features including sorting, filtering, pagination, column management, and cell editing for the DataGrid component

- **`ag-grid-react ^34.2.0`** - React wrapper for AG Grid
  - **Why**: React-specific bindings and components for AG Grid integration

- **`primereact ^10.9.7`** - PrimeReact component library
  - **Why**: Used for Tree and Toggle components with comprehensive features and accessibility support

- **`primeicons ^7.0.0`** - Icon library for PrimeReact
  - **Why**: Provides icons used in PrimeReact components (Tree, Toggle, etc.)

- **`lucide-react ^0.536.0`** - Icon library
  - **Why**: Modern, customizable icon library used throughout components for consistent iconography

- **`react-calendar ^6.0.0`** - Calendar component
  - **Why**: Provides the calendar popup functionality for date input fields

- **`react-date-picker ^12.0.1`** - Date picker component
  - **Why**: Wraps react-calendar with date picker functionality for Input component calendar variant

#### **Data Visualization**

- **`recharts ^3.3.0`** - Charting library built on D3.js
  - **Why**: Powers the PieChart component with interactive pie and donut charts, tooltips, and legends

#### **State Management**

- **`zustand ^5.0.8`** - Lightweight state management
  - **Why**: Used for shared state management in DataGrid stories and examples, providing efficient state updates and caching

#### **Styling & Utilities**

- **`tailwind-merge ^3.3.1`** - Utility for merging Tailwind CSS classes
  - **Why**: Intelligently merges Tailwind CSS classes to prevent conflicts and optimize class combinations

- **`clsx ^2.1.1`** - Utility for constructing className strings
  - **Why**: Used alongside tailwind-merge for conditional class name construction in components

#### **Error Monitoring**

- **`@sentry/react ^10.0.0`** - Error tracking and monitoring
  - **Why**: Provides error boundary functionality and error reporting for production applications

### **Development Dependencies**

#### **Build Tools**

- **`vite ^6.0.1`** - Next-generation build tool
  - **Why**: Fast build tool and dev server for modern web development

- **`@vitejs/plugin-react ^4.6.0`** - Vite plugin for React
  - **Why**: Enables React support in Vite with Fast Refresh

- **`typescript ~5.8.3`** - TypeScript compiler
  - **Why**: Provides type safety and enhanced developer experience

#### **Styling**

- **`tailwindcss ^4.1.11`** - Utility-first CSS framework
  - **Why**: Provides utility classes for rapid UI development and consistent design system

- **`@tailwindcss/vite ^4.1.11`** - Tailwind CSS Vite plugin
  - **Why**: Integrates Tailwind CSS with Vite for optimal build performance

#### **Storybook**

- **`storybook ^9.1.10`** - Component development environment
  - **Why**: Interactive component development, documentation, and visual testing

- **`@storybook/react-vite ^9.1.10`** - Storybook integration for React + Vite
  - **Why**: Enables Storybook to work with React and Vite build system

- **`eslint-plugin-storybook ^9.1.4`** - ESLint plugin for Storybook
  - **Why**: Linting rules specific to Storybook stories and configurations

#### **Testing**

- **`vitest ^3.2.4`** - Fast unit test framework
  - **Why**: Fast test runner with Vite integration, providing excellent performance and developer experience

- **`@vitest/coverage-v8 ^3.2.4`** - Code coverage tool
  - **Why**: Generates code coverage reports for test suites

- **`@testing-library/react ^16.3.0`** - React testing utilities
  - **Why**: Simple and complete testing utilities for React components that encourage best practices

- **`@testing-library/jest-dom ^6.6.4`** - Custom Jest matchers
  - **Why**: Provides custom DOM element matchers for more descriptive assertions

- **`@testing-library/user-event ^14.6.1`** - User interaction simulation
  - **Why**: Simulates real user interactions (clicks, typing, etc.) for more realistic tests

- **`@testing-library/dom ^10.4.1`** - DOM testing utilities
  - **Why**: Core DOM testing utilities used by React Testing Library

- **`jsdom ^26.1.0`** - JavaScript DOM implementation
  - **Why**: Provides a DOM environment for Node.js testing, enabling browser-like testing without a real browser

#### **Linting & Code Quality**

- **`eslint ^9.30.1`** - JavaScript linter
  - **Why**: Identifies and reports on patterns in JavaScript/TypeScript code

- **`@eslint/js ^9.30.1`** - ESLint JavaScript configuration
  - **Why**: Core ESLint JavaScript rules and configuration

- **`typescript-eslint ^8.35.1`** - TypeScript ESLint plugin
  - **Why**: ESLint rules specifically for TypeScript code

- **`eslint-plugin-react-hooks ^5.2.0`** - React Hooks linting rules
  - **Why**: Enforces Rules of Hooks and ensures proper hook usage

- **`eslint-plugin-react-refresh ^0.4.20`** - React Fast Refresh linting
  - **Why**: Ensures components are compatible with React Fast Refresh

- **`globals ^16.3.0`** - Global variables for ESLint
  - **Why**: Provides global variable definitions for ESLint configuration

#### **Type Definitions**

- **`@types/node ^24.5.2`** - TypeScript types for Node.js
  - **Why**: Type definitions for Node.js APIs

- **`@types/react ^19.1.8`** - TypeScript types for React
  - **Why**: Type definitions for React library

- **`@types/react-dom ^19.1.6`** - TypeScript types for React DOM
  - **Why**: Type definitions for React DOM library

---

## 🔧 Development & Testing

### **Test Coverage**
The DataGrid component has comprehensive test coverage with **317 test cases** covering:

- ✅ **95%+ Code Coverage** - Statements, branches, functions, and lines
- ✅ **Editable Functionality** - Cell editing with validation
- ✅ **Dynamic Colors** - Header, hover, and cell edit color customization
- ✅ **Search & Filtering** - Debounced search and custom filters
- ✅ **Actions Menu** - Row actions with icons and disabled states
- ✅ **Badge Columns** - Status indicators with custom styling
- ✅ **Event Handling** - Row clicks, selection changes, and cell value changes
- ✅ **Accessibility** - Keyboard navigation and ARIA attributes
- ✅ **Error Handling** - Edge cases and malformed data
- ✅ **Performance** - Large datasets and memory management
- ✅ **Integration** - Complex scenarios with multiple features

### **Development Commands**
```bash
# Start Storybook development server
npm run storybook

# Build the library
npm run build

# Run all tests
npm run test

# Run tests with coverage
npm run test:coverage

# Run linting
npm run lint
```

### **Tree Component (Updated)**
The `Tree` component now supports dynamic theming and simplified actions:

- Dynamic theme: pass `themeName="orange" | "black" | "purple"` or rely on global `data-theme` set by Storybook.
- Actions: render your own per‑node actions with `nodeTemplate` (use `Button` + `Modal`). The previous `showActions` flag and action props have been removed from the component API.

Storybook updates for Tree

- Controls reduced to: `value`, `selectionMode`, `filter`, `loading` (variant/size controls removed from stories).
- The `WithActions` story demonstrates actions using `nodeTemplate` + `Button` (text) and `Modal`.

Example – custom actions via nodeTemplate

```tsx
<Tree
  value={nodes}
  selectionMode="checkbox"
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
/>
```

Coverage

- Dedicated test suite with 25+ scenarios
- 95%+ coverage target (currently 96%+ on lines/statements; 100% branches/functions)

Run focused tests and coverage for `Tree`:

```bash
npm run test:run -- -t Tree
npm run test:coverage -- -t Tree
```

### **PieChart Component**
The `PieChart` component provides a customizable and interactive way to visualize data.

- **Customization**: Supports both 'pie' and 'donut' chart variants.
- **Interactive Elements**: Includes tooltips and a legend, which can be toggled.
- **Labels**: Data labels can be positioned outside the chart for clarity, or fully customized with `customLabel`.
- **Custom Tooltips**: Fully customizable tooltips with `customTooltip` prop for enhanced data display.
- **Custom Labels**: Dynamic label rendering with `customLabel` prop for flexible label positioning and content.
- **Custom Legend**: Fully customizable legend with `customLegend` prop for dynamic legend rendering and styling.
- **Styling**: Fully stylable with support for custom colors for each data segment.

#### **Basic Usage**
```tsx
import { PieChart } from '@pieq-insurance/storybook-components';

const pieData = [
  { name: 'Food Cost', value: 4567, color: '#0088FE' },
  { name: 'Labor Cost', value: 8532, color: '#00C49F' },
  { name: 'Utilities', value: 2109, color: '#FFBB28' },
];

<PieChart
  data={pieData}
  variant="donut"
  outerRadius="80%"
  showLegend
  showTooltip
  labelPosition="outside"
/>
```

#### **Custom Tooltip**
```tsx
import { PieChart } from '@pieq-insurance/storybook-components';
import type { PieChartProps } from '@pieq-insurance/storybook-components';

const dataWithRules = [
  { name: 'Agency', value: 10.5, color: '#D3D3D3', rules: 8 },
  { name: 'Sales Leader', value: 5.8, color: '#808080', rules: 4 },
  { name: 'Agent', value: 4.2, color: '#FF8042', rules: 3 },
];

<PieChart
  data={dataWithRules}
  variant="pie"
  showTooltip
  customTooltip={({ name, value, additionalInfo }) => {
    const rules = additionalInfo?.rules || 0;
    return (
      <div style={{
        backgroundColor: 'white',
        padding: '12px 16px',
        borderRadius: '8px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
      }}>
        <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>
          {name}
        </div>
        <div>
          {value.toFixed(1)}% ({rules} {rules === 1 ? 'rule' : 'rules'})
        </div>
      </div>
    );
  }}
/>
```

#### **Custom Label**
```tsx
import { PieChart } from '@pieq-insurance/storybook-components';
import type { PieLabelRenderProps } from 'recharts';

<PieChart
  data={pieData}
  variant="donut"
  customLabel={(props: PieLabelRenderProps) => {
    const { cx, cy, midAngle, outerRadius, innerRadius, value } = props;
    
    if (!cx || !cy || midAngle == null || !outerRadius || !innerRadius || value == null) {
      return null;
    }

    const RADIAN = Math.PI / 180;
    const numCx = Number(cx);
    const numCy = Number(cy);
    const numOuterRadius = Number(outerRadius);
    const numInnerRadius = Number(innerRadius);
    const numMidAngle = Number(midAngle);
    
    // Position label in the middle of the donut
    const radius = numInnerRadius + (numOuterRadius - numInnerRadius) * 0.5;
    const x = numCx + radius * Math.cos(-numMidAngle * RADIAN);
    const y = numCy + radius * Math.sin(-numMidAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="12px"
        fontWeight="bold"
      >
        {typeof value === 'number' ? value.toFixed(1) : value}%
      </text>
    );
  }}
/>
```

#### **Custom Legend**
```tsx
import { PieChart } from '@pieq-insurance/storybook-components';

const pieData = [
  { name: 'Agent', value: 5.2, color: '#ff6b35' },
  { name: 'Sales Leader', value: 4.8, color: '#6c757d' },
  { name: 'Agency', value: 10.5, color: '#adb5bd' },
];

<PieChart
  data={pieData}
  variant="pie"
  showLegend
  customLegend={({ payload }) => {
    if (!payload || payload.length === 0) {
      return null;
    }

    return (
      <div style={{
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        gap: '16px',
        marginTop: '20px',
      }}>
        {payload.map((entry, index) => {
          const entryObj = entry as Record<string, unknown>;
          const payloadData = entryObj.payload as Record<string, unknown> | undefined;
          const dataSource = payloadData || entryObj;
          
          const name = typeof dataSource.name === 'string' ? dataSource.name : '';
          const value = typeof dataSource.value === 'number' ? dataSource.value : 0;
          const color = typeof dataSource.color === 'string' ? dataSource.color : '#000';
          
          return (
            <div key={`legend-item-${index}`} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{
                width: '12px',
                height: '12px',
                backgroundColor: color,
                borderRadius: '2px',
              }} />
              <span style={{ fontSize: '14px' }}>
                {name} ({value.toFixed(1)}%)
              </span>
            </div>
          );
        })}
      </div>
    );
  }}
/>
```

#### **Combined Custom Tooltip, Label, and Legend**
```tsx
<PieChart
  data={dataWithRules}
  variant="donut"
  showTooltip
  showLegend
  customTooltip={({ name, value, additionalInfo }) => {
    // Custom tooltip implementation
    return <div>{name}: {value}%</div>;
  }}
  customLabel={(props: PieLabelRenderProps) => {
    // Custom label implementation
    const { value } = props;
    return <text>{value}%</text>;
  }}
  customLegend={({ payload }) => {
    // Custom legend implementation
    return <div>{/* Your custom legend */}</div>;
  }}
/>
```

**Test Coverage**
- The component is thoroughly tested with a dedicated suite covering various props, custom tooltips, custom labels, custom legend, and user interactions.
- **100% Code Coverage** - All new features (customTooltip, customLabel, and customLegend) are fully tested.

Run focused tests and coverage for `PieChart`:

```bash
npm run test:run -- -t PieChart
npm run test:coverage -- -t PieChart
```

### **PerformanceBar Component**
The `PerformanceBar` component provides a visual performance indicator with a gradient bar, customizable labels, and a midpoint line. It's ideal for displaying progress, targets, or performance metrics.

#### **Basic Usage**
```tsx
import { PerformanceBar } from '@pieq-insurance/storybook-components';

<PerformanceBar
  targetValue={65}
  thickness="sm"
  targetLabelText="Target: 65%"
  deltaLabelText="+0.8%"
  showMidpointLine={true}
/>
```

#### **Props**

**Required:**
- `targetValue` (number) - Current performance value (0-100)

**Optional:**
- `thickness` (`'xs' | 'sm' | 'base' | 'md' | 'lg' | 'xl'`) - Bar thickness (default: 'xs')

**Target Label Props (Bottom Text):**
- `targetLabelText` (string) - Text displayed below the bar
- `targetLabelFontSize` (`'xs' | 'sm' | 'base' | 'md' | 'lg' | 'xl'`) - Font size (default: 'sm')
- `targetLabelColor` (string) - Text color (default: '#000000ff')
- `targetLabelPosition` (`'left' | 'center' | 'right'`) - Text alignment (default: 'center')
- `targetLabelFontFamily` (string) - Font family (default: 'sans-serif')

**Delta Label Props (Top Text):**
- `deltaLabelText` (string) - Text displayed above the bar (e.g., change indicator)
- `deltaLabelFontSize` (`'xs' | 'sm' | 'base' | 'md' | 'lg' | 'xl'`) - Font size (default: 'xs')
- `deltaLabelColor` (string) - Text color (default: '#00C48C')
- `deltaLabelFontWeight` (string | number) - Font weight (default: 300)

**Arrow Props:**
- `arrowSize` (number) - Size of the arrow indicator in pixels (default: 10)
- `arrowColor` (string) - Arrow color (default: '#000')

**Midpoint Line Props:**
- `showMidpointLine` (boolean) - Show/hide the midpoint line at 50% (default: true)
- `midpointLineColor` (string) - Line color (default: '#000000')
- `midpointLineWidth` (number) - Line width in pixels (default: 2)
- `midpointLineHeightMultiplier` (number) - Height relative to bar thickness (default: 5)

#### **Advanced Examples**

**Custom Styling:**
```tsx
<PerformanceBar
  targetValue={75}
  thickness="md"
  targetLabelText="Performance: 75%"
  targetLabelFontSize="base"
  targetLabelColor="#2e0b54"
  targetLabelPosition="left"
  deltaLabelText="+1.2%"
  deltaLabelFontSize="sm"
  deltaLabelColor="#00C48C"
  deltaLabelFontWeight={600}
  arrowSize={14}
  arrowColor="#000"
  showMidpointLine={true}
  midpointLineColor="#000000"
  midpointLineWidth={2}
  midpointLineHeightMultiplier={3}
/>
```

**Without Midpoint Line:**
```tsx
<PerformanceBar
  targetValue={45}
  thickness="lg"
  targetLabelText="Below Target: 45%"
  deltaLabelText="-0.5%"
  deltaLabelColor="#E02020"
  showMidpointLine={false}
/>
```

**Features:**
- **Gradient Bar**: Red-to-yellow-to-green gradient for visual performance indication
- **Customizable Labels**: Top (delta) and bottom (target) labels with full styling control
- **Arrow Indicator**: Points to the current value on the bar
- **Midpoint Line**: Optional vertical line at 50% for reference
- **Responsive**: Adapts to container width
- **Flexible Sizing**: Multiple thickness options from xs to xl

### **BarChart Component**
The `BarChart` component provides a responsive bar chart with support for vertical and horizontal layouts.

#### **Basic Usage**
```tsx
import { BarChart } from '@pieq-insurance/storybook-components';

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

### **LineChart Component**
The `LineChart` component provides a responsive line chart with support for multiple lines and customization.

#### **Basic Usage**
```tsx
import { LineChart } from '@pieq-insurance/storybook-components';

<LineChart
  data={data}
  dataKey="name"
  lineDataKeys={[{ key: 'value', name: 'Sales', color: '#3b82f6' }]}
  height={300}
/>
```

### **ProgressBar Component**
The `ProgressBar` component displays progress with status colors and target values.

#### **Basic Usage**
```tsx
import { ProgressBar } from '@pieq-insurance/storybook-components';

<ProgressBar
  label="Completion"
  value={75}
  status="above par"
  showValue
/>
```

### **CommissionSplitTable Component**
The `CommissionSplitTable` component provides a specialized data grid for displaying and editing commission split distributions across multiple agent levels. It features editable input fields with percentage display, dynamic column discovery, automatic totals calculation, and color-coded validation.

#### **Basic Usage**
```tsx
import { CommissionSplitTable } from '@pieq-insurance/storybook-components';

const sampleCommissionData = [
  {
    role: 'Agent',
    level1: { value: 22, percentage: 22.0 },
    level2: { value: 0.96, percentage: 0.96 },
  },
  {
    role: 'Sales Leader',
    level1: { value: 0, percentage: 0.0 },
    level2: { value: 0, percentage: 0.0 },
  },
];

<CommissionSplitTable
  data={sampleCommissionData}
  edit={true}
  expectedTotal={100}
  onCellValueChange={(rowId, level, value) => {
    console.log(`Updated ${rowId}.${level} to ${value}`);
  }}
/>
```

#### **Commission Split Summary View**
The component can be configured for a read-only summary view, which is ideal for displaying aggregated commission data.
- `plainText={true}`: Renders values as plain text instead of input boxes.
- `showTotalRow={false}`: Hides the automatic "Total" row.
- `showTerminalNodesBadge={true}`: Displays a circular badge for the `terminalNodes` column.

```tsx
import { CommissionSplitTable } from '@pieq-insurance/storybook-components';

const summaryData = [
    {
        role: 'Commission',
        terminalNodes: { value: 2, percentage: 0 },
        agentAvg: { value: 6.2, percentage: 0 },
    },
    {
        role: 'Overall Average',
        terminalNodes: { value: 4, percentage: 0 },
        agentAvg: { value: 3.1, percentage: 0 },
    },
];

<CommissionSplitTable
  data={summaryData}
  plainText={true}
  showTotalRow={false}
  showTerminalNodesBadge={true}
  roleColumnHeader="Commission Type"
/>
```

#### **Dynamic Rows and Columns**
The summary view also supports dynamic rows and columns, allowing you to adjust the table's dimensions on the fly.

```tsx
// Example from the "WithDynamicCommissionSplitSummary" story
<CommissionSplitTable
  data={transformedData} // Data is generated dynamically based on numRows and numCols
  edit={false}
  showPercentages={false}
  showTotalRow={false}
  plainText={true}
  roleColumnHeader="Commission type"
/>
```

### **Checkbox Component**
The `Checkbox` component has been enhanced with extensive customization options for styling and behavior.

#### **New Features**
- **Custom Shapes**: Support for `square`, `rounded`, and `circle` shapes.
- **Border Styling**: Customize `borderType` (solid, dashed, dotted), `borderSize`, and `borderColor`.
- **Size Control**: Predefined sizes (`small`, `medium`, `large`) or custom numeric pixel values.
- **Indeterminate State**: Visual support for indeterminate state (minus icon).
- **Color Customization**: Full control over `checkedBgColor`, `uncheckedBgColor`, and `tickColor`.

#### **Usage Example**
```tsx
import { Checkbox } from '@pieq-insurance/storybook-components';

// Basic usage
<Checkbox 
  dataTestId="basic-checkbox" 
  label="Accept Terms" 
  checked={isChecked} 
  onChange={setIsChecked} 
/>

// Advanced customization
<Checkbox
  dataTestId="custom-checkbox"
  label="Custom Style"
  shape="circle"
  size="large"
  borderType="dashed"
  checkedBgColor="#10b981"
  tickColor="white"
  indeterminate={isIndeterminate}
/>
```

### **OutlineDropdown Component**
The `OutlineDropdown` component is an advanced dropdown with floating label, supporting single/multi-select, search functionality, section headers, checkboxes, and comprehensive customization options.

#### **Props**

**Required:**
- `dataTestId` (string) - Test identifier for the component
- `options` (DropdownOption<T>[]) - Array of dropdown options
- `onChange` ((value: T | T[]) => void) - Change handler function

**Basic Props:**
- `label?` (string) - Floating label text
- `placeholder?` (string) - Placeholder text when no value is selected
- `value?` (T | T[]) - Selected value(s) - single value for single-select, array for multi-select
- `disabled?` (boolean) - Disabled state
- `error?` (boolean) - Error state styling
- `required?` (boolean) - Required field indicator (asterisk)
- `size?` ('sm' | 'md' | 'lg') - Component size (default: 'md')
- `labelAboveBorder?` (boolean) - Position label above border (default: true)

**Selection Modes:**
- `multiSelect?` (boolean) - Enable multi-select mode
- `showCheckbox?` (boolean) - Show checkboxes for multi-select options
- `showSelectAllClearAll?` (boolean) - Show "Select All" and "Clear All" buttons in multi-select mode (buttons are automatically hidden when there are no selectable options)
- `selectAllText?` (string) - Text for "Select All" button (default: "Select All")
- `clearAllText?` (string) - Text for "Clear All" button (default: "Clear All")

**Tag Display:**
- `maxTagsBeforeCount?` (number) - Max number of tags to show before switching to count display (default: 3, set to 0 to always show count)
- `showTagsBelow?` (boolean) - Show selected tags below the input field instead of inside it (default: false)
- `selectedCountText?` (string) - Custom text for selected count (e.g., "states selected", default: "selected")

**Search Functionality:**
- `searchable?` (boolean) - Enable search functionality
- `searchPlaceholder?` (string) - Placeholder text for search input
- `showSearchIcon?` (boolean) - Show search icon in search input (default: false)
- `searchIconPosition?` ('left' | 'right') - Position of search icon in search input (only used when showSearchIcon is true, default: 'left')
- `noResultsText?` (string) - Custom text to display when no search results are found (default: "No results found")
- `onSearch?` ((searchTerm: string) => void) - Search callback function

**Add New Feature:**
- `showAddNew?` (boolean) - Show "Add New" option at the bottom of dropdown
- `addNewText?` (string) - Text for "Add New" button
- `onAddNew?` (() => void) - Callback when "Add New" is clicked

**Styling & Layout:**
- `variant?` ('default' | 'compact' | 'with-elements') - Visual variant
- `elementPosition?` ('left' | 'right') - Position of left/right elements (for 'with-elements' variant)
- `className?` (string) - Additional CSS classes for the component
- `containerClassName?` (string) - Additional CSS classes for the container
- `style?` (React.CSSProperties) - Inline styles

**Dropdown Panel:**
- `dropdownWidth?` ('full' | 'auto' | string) - Width of dropdown panel: 'full' (matches input width), 'auto' (content-based), or custom CSS value (e.g., '300px', '20rem')
- `dropdownPosition?` ('top-left' | 'top-right' | 'bottom-left' | 'bottom-right') - Position of dropdown panel relative to trigger (default: 'bottom-left')
- `zIndex?` (number) - Custom z-index for dropdown (default: 50, or 10000 in modal)

**Theme Props:**
All standard `ThemeProps` are supported (primaryColor, textColor, borderColor, etc.)

#### **DropdownOption Interface**
```typescript
interface DropdownOption<T = string> {
  label: string;
  value?: T;
  leftElement?: React.ReactNode;  // Left element (for 'with-elements' variant)
  rightElement?: React.ReactNode; // Right element (for 'with-elements' variant)
  isHeader?: boolean;              // Mark as section header (non-selectable)
}
```

#### **Usage Examples**

**Basic Single-Select:**
```tsx
import { OutlineDropdown } from '@pieq-insurance/storybook-components';

<OutlineDropdown
  dataTestId="state-dropdown"
  label="State"
  placeholder="Select a state"
  options={[
    { label: 'California', value: 'CA' },
    { label: 'New York', value: 'NY' },
    { label: 'Texas', value: 'TX' },
  ]}
  value="CA"
  onChange={(value) => console.log(value)}
/>
```

**Multi-Select with Checkboxes:**
```tsx
<OutlineDropdown
  dataTestId="multi-select-dropdown"
  label="Select States"
  placeholder="Choose states"
  options={[
    { label: 'California', value: 'CA' },
    { label: 'New York', value: 'NY' },
    { label: 'Texas', value: 'TX' },
  ]}
  multiSelect
  showCheckbox
  showSelectAllClearAll
  maxTagsBeforeCount={3}
  value={['CA', 'NY']}
  onChange={(values) => console.log(values)}
/>
```

**With Section Headers:**
```tsx
<OutlineDropdown
  dataTestId="grouped-dropdown"
  label="Category"
  options={[
    { label: 'Fruits', isHeader: true },
    { label: 'Apple', value: 'apple' },
    { label: 'Banana', value: 'banana' },
    { label: 'Vegetables', isHeader: true },
    { label: 'Carrot', value: 'carrot' },
    { label: 'Broccoli', value: 'broccoli' },
  ]}
  onChange={(value) => {}}
/>
```

**With Search:**
```tsx
<OutlineDropdown
  dataTestId="searchable-dropdown"
  label="Search States"
  placeholder="Type to search..."
  options={stateOptions}
  searchable
  searchPlaceholder="Search states..."
  onSearch={(term) => console.log('Searching:', term)}
  onChange={(value) => {}}
/>
```

**With Add New:**
```tsx
<OutlineDropdown
  dataTestId="add-new-dropdown"
  label="Add Item"
  options={existingOptions}
  showAddNew
  addNewText="Add New Item"
  onAddNew={() => {
    // Handle add new logic
    console.log('Add new clicked');
  }}
  onChange={(value) => {}}
/>
```

**Tags Below Input:**
```tsx
<OutlineDropdown
  dataTestId="tags-below-dropdown"
  label="Selected Items"
  options={options}
  multiSelect
  showTagsBelow
  maxTagsBeforeCount={2}
  selectedCountText="items selected"
  value={['1', '2', '3']}
  onChange={(values) => {}}
/>
```

**Custom Dropdown Width and Position:**
```tsx
<OutlineDropdown
  dataTestId="custom-dropdown"
  label="Custom Dropdown"
  options={options}
  dropdownWidth="400px"
  dropdownPosition="top-right"
  zIndex={9999}
  onChange={(value) => {}}
/>
```

**With Elements Variant:**
```tsx
import { User, Building } from 'lucide-react';

<OutlineDropdown
  dataTestId="elements-dropdown"
  label="Select Type"
  variant="with-elements"
  elementPosition="left"
  options={[
    { label: 'Individual', value: 'individual', leftElement: <User /> },
    { label: 'Business', value: 'business', leftElement: <Building /> },
  ]}
  onChange={(value) => {}}
/>
```

**In Modal (Automatic Portal Positioning):**
```tsx
<Modal isOpen={true} onClose={() => {}}>
  <Modal.Body>
    <OutlineDropdown
      dataTestId="modal-dropdown"
      label="Select Option"
      options={options}
      // Automatically detects modal and uses portal positioning
      onChange={(value) => {}}
    />
  </Modal.Body>
</Modal>
```

#### **Key Features**
- ✅ **Floating Label** - Label animates above input when focused or has value
- ✅ **Single/Multi-Select** - Support for both selection modes
- ✅ **Section Headers** - Organize options with non-selectable headers
- ✅ **Checkboxes** - Visual checkboxes for multi-select options
- ✅ **Search** - Built-in search functionality with filtering
- ✅ **Add New** - Option to add new items dynamically
- ✅ **Smart Tags** - Configurable tag display with count summary
- ✅ **Tags Below** - Option to display tags below input field
- ✅ **Modal Detection** - Automatically detects modals and uses portal positioning
- ✅ **Viewport Boundaries** - Automatic position adjustment when near viewport edges
- ✅ **Custom Width** - Flexible dropdown width options
- ✅ **Custom Position** - Four position options (top/bottom, left/right)
- ✅ **Accessibility** - Full ARIA support, keyboard navigation, screen reader friendly
- ✅ **Theme Support** - Full theme customization via ThemeProps

#### **Advanced Features**

**Modal Portal Positioning:**
The component automatically detects when it's inside a modal (by checking for `role="dialog"`, `data-modal` attribute, or high z-index with overflow) and uses portal positioning with fixed coordinates. This ensures the dropdown is always visible and properly positioned within modals.

**Viewport Boundary Detection:**
When the dropdown would overflow the viewport, it automatically adjusts its position:
- Top overflow: Flips to bottom
- Bottom overflow: Flips to top
- Left overflow: Adjusts to stay within viewport
- Right overflow: Adjusts to stay within viewport

**Tag Label Formatting:**
Tags automatically format labels with 2-4 letter codes (case-insensitive):
- "CA California" → "CA - California"
- "ny New York" → "NY - New York"

### **Test Structure**
```
src/test/
├── DataGrid.test.tsx          # 317 comprehensive test cases
├── CommissionSplitTable.test.tsx # CommissionSplitTable tests
├── PieChart.test.tsx          # PieChart component tests
├── Button.test.tsx            # Button component tests
├── Card.test.tsx              # Card component tests
├── Input.test.tsx             # Input component tests
├── Modal.test.tsx             # Modal component tests
├── ContactInformationCard.test.tsx  # Contact form tests
└── ...                        # Other component tests
```

### **Component Structure**
```
src/
├── components/
│   └── common/
│       ├── DataGrid.tsx       # Main DataGrid component (920 lines)
│       ├── CommissionSplitTable.tsx # CommissionSplitTable component
│       ├── PieChart.tsx       # PieChart component
│       ├── Button.tsx         # Button component
│       ├── Card.tsx           # Card component
│       ├── Input.tsx          # Input component
│       ├── Modal.tsx          # Modal component
│       └── ...                # Other components
├── story/
│   └── common/
│       ├── DataGrid.stories.tsx    # DataGrid Storybook stories (1000+ lines, 13 stories)
│       ├── CommissionSplitTable.stories.tsx # CommissionSplitTable stories
│       ├── PieChart.stories.tsx    # PieChart stories
│       ├── Tree.stories.tsx        # Tree stories (themes, selection, filtering, custom actions)
│       ├── Button.stories.tsx      # Button stories
│       ├── Card.stories.tsx        # Card stories
│       └── ...                     # Other component stories
├── test/
│   ├── DataGrid.test.tsx      # DataGrid tests (7270 lines)
│   ├── CommissionSplitTable.test.tsx # CommissionSplitTable tests
│   ├── PieChart.test.tsx      # PieChart tests
│   ├── Tree.test.tsx          # Tree tests (comprehensive; 90%+ coverage)
│   ├── Button.test.tsx        # Button tests
│   └── ...                    # Other component tests
├── css/
│   └── datagrid.css           # DataGrid custom styles (570 lines)
└── utils/
    ├── cn.tsx                 # Class name utility
    └── debounce.ts            # Debounce utility
```

---

## 🚀 Quick Start

### **Basic Setup**
```tsx
import React from 'react';
import { Button, Card, Input, Modal, OutlineInput, OutlineDropdown, OutlineTextarea } from '@pieq-insurance/storybook-components';

function App() {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  return (
    <div className="p-8">
      <Card className="max-w-md mx-auto">
        <div className="p-6 space-y-4">
          <h2 className="text-xl font-semibold">Welcome to Pieq Insurance</h2>
          
          <Input 
            dataTestId="email-input" 
            placeholder="Enter your email"
            type="email"
          />
          
          <OutlineInput
            dataTestId="outline-email-input"
            label="Email"
            placeholder="Enter your email"
            type="email"
          />

          <Button 
            dataTestId="submit-btn" 
            variant="contained"
            onClick={() => setIsModalOpen(true)}
          >
            Get Started
          </Button>
        </div>
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Welcome!"
        message="Thank you for choosing Pieq Insurance."
        type="alert"
        alertType="success"
      />
    </div>
  );
}

export default App;
```

### **Advanced DataGrid Setup**
```tsx
import React from 'react';
import { DataGrid } from '@pieq-insurance/storybook-components';
import { ColDef } from 'ag-grid-community';

const columnDefs: ColDef[] = [
  { headerName: 'Name', field: 'name', flex: 2 },
  { headerName: 'Email', field: 'email', flex: 2 },
  { headerName: 'Status', field: 'status', flex: 1 },
];

const sampleData = [
  { id: 1, name: 'John Doe', email: 'john@example.com', status: 'Active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', status: 'Inactive' },
];

function UserManagement() {
  return (
    <DataGrid
      rowData={sampleData}
      columnDefs={columnDefs}
      enableSearch={true}
      searchPlaceholder="Search users..."
      pageSize={10}
      enableColumnResize={true}
      
      // New features
      editable={true}
      onCellValueChanged={(event) => {
      }}
      
      // Dynamic colors
      headerColor="#3b82f6"
      hoverColor="#dbeafe"
      cellEditColor="#10b981"
      
      // Actions menu
      actions={[
        { label: 'Edit', onClick: (rowData) => {} },
        { label: 'Delete', onClick: (rowData) => {} }
      ]}
    />
  );
}
```

### **Storybook Integration**
The DataGrid component includes comprehensive Storybook stories for interactive development:

#### **Available Stories**
- **Default** - Basic DataGrid with essential features
- **WithPagination** - Paginated data with custom page sizes
- **WithSearch** - Search functionality with custom placeholders
- **WithMultipleFilters** - Advanced filtering with multiple custom filters
- **Advanced** - Complete feature showcase with all capabilities
- **WithBadges** - Status indicators with custom badge styling
- **WithActions** - Row-level actions with icons and disabled states
- **WithDynamicRowHeight** - Custom row heights based on content
- **LargeDataset** - Performance testing with large datasets
- **LoadingState** - Loading states and skeleton screens
- **NoData** - Empty state handling and messaging
- **Editable** - Cell editing functionality with validation
- **ColorCustomization** - Complete color customization demo with header, hover, and cell edit colors

#### **Storybook Controls**
```tsx
// Interactive controls available in Storybook
{
  // Core Functionality
  editable: { control: 'boolean' },        // Enable/disable cell editing
  enableSearch: { control: 'boolean' },    // Search functionality
  enableFiltering: { control: 'boolean' }, // Filter functionality
  enablePagination: { control: 'boolean' }, // Pagination
  enableSorting: { control: 'boolean' },   // Column sorting
  enableColumnResize: { control: 'boolean' }, // Column resizing
  enableColumnMoving: { control: 'boolean' }, // Column moving
  enableRowHover: { control: 'boolean' },  // Row hover effects
  enableRowSelection: { control: 'boolean' }, // Row selection
  
  // Configuration
  pageSize: { control: 'number' },         // Page size
  searchPlaceholder: { control: 'text' },   // Search placeholder text
  height: { control: 'text' },            // Grid height
  rowSelection: { control: 'select', options: ['single', 'multiple'] }, // Row selection mode
  
  // Dynamic Colors (available in Editable story)
  headerColor: { control: 'color' },      // Header background color
  hoverColor: { control: 'color' },       // Row hover color
  cellEditColor: { control: 'color' },    // Cell editing highlight color
}
```

#### **Interactive Development**
```bash
# Start Storybook for interactive development
npm run storybook

# Navigate to DataGrid stories
# http://localhost:6006/?path=/story/components-datagrid--default
# http://localhost:6006/?path=/story/components-datagrid--editable
# http://localhost:6006/?path=/story/components-datagrid--color-customization
# http://localhost:6006/?path=/story/components-datagrid--advanced
# http://localhost:6006/?path=/story/components-datagrid--with-actions
# http://localhost:6006/?path=/story/components-datagrid--with-badges
```

---

## 🎨 Component Library

### **Available Components**

The library exports the following components:

- **ActionsCellRenderer** - Custom cell renderer for DataGrid actions
- **Badge** - Status indicator badges with customizable styling and optional leading icons
- **BarChart** - Responsive bar chart with vertical/horizontal layouts
- **Button** - Versatile button component with multiple variants
- **Card** - Container component with title, value, and subtitle support
- **CommissionSplitTable** - Specialized table for commission split distributions
- **ContactInformationCard** - Dynamic form component for contact information
- **DataGrid** - Advanced data grid with AG Grid integration
- **Dropdown** - Select dropdown component
- **ErrorBoundary** - React error boundary with Sentry integration
- **FileUpload** - File upload component with drag-and-drop support, file validation, and integrated form fields with flexible positioning
- **Input** - Text input component with validation
- **LineChart** - Responsive line chart with multiple lines and customization
- **Modal** - Modal dialog component with multiple sizes and types
- **OutlineDropdown** - Outlined style dropdown component
- **OutlineInput** - Outlined style input component
- **OutlineTextarea** - Outlined style textarea component
- **PerformanceBar** - Visual performance indicator with gradient bar and customizable labels
- **PieChart** - Interactive pie and donut chart component
- **PrimeTabView** - Tab view component based on PrimeReact
- **ProfileDropdown** - User profile dropdown menu
- **ProgressBar** - Progress indicator with status and target support
- **TabNavigation** - Custom tab navigation component
- **Textarea** - Multi-line text input component
- **Toast** - Toast notification component with container support
- **Toggle** - Toggle switch component
- **Tree** - Hierarchical tree component with selection and filtering

### **Core Components**

#### **Sidebar**

The `Sidebar` component provides a responsive and themeable navigation panel for your application. It supports multi-level navigation, dynamic icons, subheadings, and a user profile section.

##### **Basic Usage**
```tsx
import { Sidebar } from '@pieq-insurance/storybook-components';
import { Home, Users, Settings, Folder, FileText } from 'lucide-react';

const navigationItems = [
  {
    id: 'general',
    title: 'General',
    isSubheading: true,
  },
  {
    id: 'dashboard',
    title: 'Dashboard',
    icon: Home,
    url: '/dashboard',
  },
  {
    id: 'master-data',
    title: 'Master Data',
    icon: Folder,
    children: [
      { id: 'products', title: 'Products', icon: FileText, url: '/products' },
    ],
  },
];

const userProfile = {
  name: 'John Doe',
  role: 'Administrator',
  email: 'john.doe@example.com',
};

<Sidebar
  title="My App"
  subtitle="Admin Panel"
  navigationItems={navigationItems}
  user={userProfile}
  activeItem="dashboard"
  collapsed={false}
  onItemClick={(item) => {}}
  onCollapseChange={(collapsed) => {}}
  onLogout={() => {}}
/>
```

##### **Props**

| Prop               | Type                                         | Description                                                                 | Default     |
| ------------------ | -------------------------------------------- | --------------------------------------------------------------------------- | ----------- |
| `logo`             | `ReactNode`                                  | A custom logo to display in the header.                                     | `undefined` |
| `title`            | `string`                                     | The main title to display in the header.                                    | `''`        |
| `subtitle`         | `string`                                     | A subtitle to display below the main title.                                 | `undefined` |
| `navigationItems`  | `NavigationItem[]`                           | An array of navigation items to display in the sidebar.                     | `[]`        |
| `activeItem`       | `string`                                     | The ID of the currently active navigation item.                             | `''`        |
| `onItemClick`      | `(item: NavigationItem) => void`             | Callback function when a navigation item is clicked.                        | `undefined` |
| `className`        | `string`                                     | Custom CSS classes to apply to the main container.                          | `undefined` |
| `collapsed`        | `boolean`                                    | Whether the sidebar is collapsed.                                           | `false`     |
| `onCollapseChange` | `(collapsed: boolean) => void`               | Callback function when the collapsed state changes.                         | `undefined` |
| `user`             | `UserProfile`                                | The user profile object to display at the bottom of the sidebar.            | `undefined` |
| `onLogout`         | `() => void`                                 | Callback function when the logout button is clicked.                        | `undefined` |
| `...themeProps`    | `ThemeProps`                                 | All standard theme properties for customizing colors.                       | `undefined` |

#### **Button**
```tsx
import { Button } from '@pieq-insurance/storybook-components';

// Variants
<Button variant="contained">Primary Button</Button>
<Button variant="outline">Outline Button</Button>
<Button variant="text">Text Button</Button>
<Button variant="cell">Cell Button</Button>

// With icons
<Button 
  variant="contained" 
  leftElement={<DownloadIcon />}
  rightElement={<ArrowRightIcon />}
>
  Download
</Button>

// Loading state
<Button variant="contained" isLoading>
  Processing...
</Button>
```

#### **Input & Form Components**
```tsx
import { Input, Textarea, Dropdown, ContactInformationCard, OutlineInput, OutlineDropdown, OutlineTextarea } from '@pieq-insurance/storybook-components';

// Input with validation
<Input
  dataTestId="email-input"
  placeholder="Enter email"
  type="email"
  required
  error="Invalid email format"
/>

<OutlineInput
  dataTestId="outline-email-input"
  label="Email"
  placeholder="Enter email"
  type="email"
  required
  error
/>

// Textarea
<Textarea
  placeholder="Enter description"
  rows={4}
  maxLength={500}
/>

<OutlineTextarea
  dataTestId="outline-description-textarea"
  label="Description"
  placeholder="Enter description"
  rows={4}
  maxLength={500}
/>

// Dropdown
<Dropdown
  options={[
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
  ]}
  placeholder="Select an option"
  onSelect={(value) => {}}
/>

<OutlineDropdown
  dataTestId="outline-select-dropdown"
  label="Select an option"
  options={[
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
  ]}
  placeholder="Select an option"
  onChange={(value) => {}}
/>

// ContactInformationCard - Dynamic form
<ContactInformationCard
  dataTestId="contact-form"
  title="Contact Information"
  formData={formData}
  onInputChange={handleInputChange}
  onDropdownChange={handleDropdownChange}
/>
```

#### **Layout Components**
```tsx
import { Card, Badge, TabNavigation } from '@pieq-insurance/storybook-components';
import { Star } from 'lucide-react';

// Card
<Card className="p-6">
  <h3>Card Title</h3>
  <p>Card content goes here</p>
</Card>

// Badge
<Badge text="Active" className="bg-green-100 text-green-800" />
<Badge text="Pending" className="bg-yellow-100 text-yellow-800" />
<Badge
  text="Approved"
  icon={<Star className="w-3 h-3" />}
  className="bg-green-100 text-green-800"
/>

// Tab Navigation
<TabNavigation
  tabs={[
    { id: 'tab1', label: 'Overview', content: <OverviewContent /> },
    { id: 'tab2', label: 'Details', content: <DetailsContent /> },
  ]}
  activeTab="tab1"
  onTabChange={(tabId) => setActiveTab(tabId)}
/>
```

#### **Card – Dynamic Title Size and Multiple Subtitles**

- **New Props**:
  - `leftBorder` (boolean): Controls whether the card has a left border.
  - `leftBorderColor` (string): Custom color for left border (defaults to grey).
  - `rightText` (string): Text to display on the right side.
  - `rightTextSize` (TextSize): Size of the right text.
  - `rightTextColor` (string): Color of the right text.
  - `enableRightTextBorder` (boolean): Enable border around right text.
  - `rightTextBorderColor` (string): Color of the right text border.
  - `rightTextBorderThickness` (string): Thickness of the right text border.
  - `rightTextBorderRadius` (string): Border radius of the right text border.
  - `spacing` (Spacing): Controls vertical spacing between internal elements (includes 'xs' option).

- Card title size is configurable via `titleSize`: `'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl'` (default: 'sm').
- Card value size is configurable via `valueSize`: `'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl'` (default: '2xl').
- Card subtitle size is configurable via `subtitleSize`: `'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl'` (default: 'sm').
- Icon size is configurable via `iconSize`: `'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl'` (optional).
- Multiple subtitles can be provided using `subtitles` with items `{ text, size?, color?, value? }`. The `value` appears right-aligned and adopts the same size and color as the subtitle text.
- When `height` is set, the card content scales dynamically - the value section expands to fill available space while maintaining configured text sizes.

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

#### **FileUpload Component**
The `FileUpload` component provides a flexible file upload interface with drag-and-drop functionality, file validation, multiple file support, and optional form fields with flexible positioning.

##### **Basic Usage**
```tsx
import { FileUpload } from '@pieq-insurance/storybook-components';

<FileUpload
  dataTestId="file-upload"
  label="Upload File"
  accept=".pdf,.doc,.docx"
  maxFileSize={5000000}
  maxSizeUnit="MB"
  multiple={true}
  onFileSelected={(files) => {
    // Handle selected files
     onError={(error) => {
    // Handle upload error
  }}
/>
```

##### **With Form Fields**
The FileUpload component supports integrated form fields that can be positioned around the upload area:

```tsx
<FileUpload
  dataTestId="file-upload-with-form"
  label="Statement File"
  required={true}
  accept=".xlsx,.xls,.csv"
  maxFileSize={50}
  maxSizeUnit="MB"
  placeholder="Drag and drop your file here"
  customSubtitle="Supported formats: XLSX, XLS, CSV (Max 50MB)"
  
  // Form configuration
  formFields={[
    // First row: Single field
    [
      {
        name: 'statementType',
        type: 'dropdown',
        label: 'Commission Statement Type',
        required: true,
        helperText: 'Select a configured setup to auto-populate carrier and product type',
        options: [
          { value: 'type1', label: 'Type 1 - Standard Commission' },
          { value: 'type2', label: 'Type 2 - Premium Commission' },
        ],
      }
    ],
    // Second row: Two fields side by side
    [
      {
        name: 'carrier',
        type: 'input',
        label: 'Carrier',
        required: true,
        inputProps: { type: 'text' }
      },
      {
        name: 'productType',
        type: 'input',
        label: 'Product Type',
        required: true,
        inputProps: { type: 'text' }
      }
    ],
    // Third row: Date fields
    [
      {
        name: 'accountingCycle',
        type: 'input',
        label: 'Accounting Cycle',
        required: true,
        helperText: 'Date when the commission statement will be processed',
        inputProps: { type: 'date' }
      },
      {
        name: 'statementDate',
        type: 'input',
        label: 'Statement Date',
        required: false,
        helperText: 'Date of the commission statement period',
        inputProps: { type: 'date' }
      }
    ]
  ]}
  
  // Form positioning: 'left' | 'right' | 'top' | 'bottom'
  formPosition="left"
  
  // Form spacing
  formGap={20} // Default gap (used as fallback)
  formRowGap={24} // Gap between rows
  formFieldGap={16} // Gap between fields in a row
  
  // Controlled form data
  formData={formData}
  onFormChange={(newFormData) => {
    setFormData(newFormData);
  }}
  
  // Action buttons
  showActionButtons={true}
  cancelButtonText="Cancel"
  uploadButtonText="Upload & Process"
  onCancel={() => {
    // Handle cancel
  }}
  onUpload={() => {
    // Handle upload with file and form data
  }}
  
  onFileSelected={(file) => {
    // Handle file selection
  }}
/>
```

##### **Form Field Configuration**
Form fields support flexible layouts with custom flex ratios and minimum widths:

```tsx
formFields={[
  [
    {
      name: 'field1',
      type: 'input', // or 'dropdown'
      label: 'Field Label',
      required: true,
      helperText: 'Help text',
      error: false,
      disabled: false,
      
      // Layout control
      flex: 2, // Custom flex ratio (default: 1 for equal width)
      minWidth: '200px', // Minimum width to prevent too narrow on mobile
      
      // For input fields
      inputProps: {
        type: 'text', // 'text', 'email', 'date', 'number', etc.
        placeholder: 'Enter value',
        // ... any other OutlineInput props
      },
      
      // For dropdown fields
      options: [
        { value: 'option1', label: 'Option 1' },
        { value: 'option2', label: 'Option 2' },
      ],
      dropdownProps: {
        placeholder: 'Select option',
        // ... any other OutlineDropdown props
      },
      
      // Default value
      defaultValue: 'default',
    }
  ]
]}
```

##### **Advanced Features**

**Custom Flex Layouts:**
```tsx
formFields={[
  [
    {
      name: 'wideField',
      type: 'input',
      label: 'Wide Field',
      flex: 2, // Takes twice the space
    },
    {
      name: 'narrowField1',
      type: 'input',
      label: 'Narrow 1',
      flex: 1, // Equal width
    },
    {
      name: 'narrowField2',
      type: 'input',
      label: 'Narrow 2',
      flex: 1, // Equal width
      minWidth: '150px', // Prevents too narrow
    }
  ]
]}
```

**File Validation:**
```tsx
<FileUpload
  dataTestId="validated-upload"
  accept=".png,.jpg,.jpeg"
  maxFileSize={2}
  maxSizeUnit="MB"
  requiredWidth={200}
  requiredHeight={200}
  onFileSelected={(file) => {
    // File validated: correct type, size, and dimensions
  }}
/>
```

**Click-to-Upload Mode:**
```tsx
<FileUpload
  dataTestId="click-upload"
  clickToUpload={true}
  showBrowseButton={true} // Show browse button (default: true)
  uploadText="Click to upload workspace logo"
  customSubtitle="PNG, JPG up to 2MB"
  accept=".png,.jpg,.jpeg"
  maxFileSize={2}
/>
```

**Multiple Files:**
```tsx
<FileUpload
  dataTestId="multi-file"
  multiple={true}
  showFileSize={true}
  showRemoveButton={true}
  onFileSelected={(files) => {
    // Array of files
  }}
/>
```

##### **Props**

**Core Props:**
- `dataTestId` (required) - Test ID for the component
- `label` - Label text for the upload field
- `required` - Show asterisk for required field
- `accept` - File types to accept (e.g., ".pdf,.doc" or "*" for all)
- `multiple` - Allow multiple file selection
- `maxFileSize` - Maximum file size (unit controlled by `maxSizeUnit`)
- `maxSizeUnit` - Unit for maxFileSize: 'KB' | 'MB' (default: 'MB')
- `onFileSelected` - Callback when files are selected

**Validation Props:**
- `requiredWidth` - Required image width in pixels
- `requiredHeight` - Required image height in pixels
- `error` - Show error state styling
- `success` - Show success state styling
- `helperText` - Additional help text

**Display Props:**
- `clickToUpload` - Enable click-to-upload functionality
- `showBrowseButton` - Show browse button when clickToUpload is true
- `uploadText` - Custom upload text
- `customSubtitle` - Custom subtitle text
- `showFileSize` - Show file size in preview
- `showRemoveButton` - Show remove button for files
- `boxHeight` - Custom box height (number or string)
- `boxWidth` - Custom box width (number or string)
- `backgroundColor` - Custom background color

**Form Props:**
- `formFields` - Array of rows, where each row is an array of form field configurations
- `formPosition` - Position of form: 'left' | 'right' | 'top' | 'bottom' (default: 'right')
- `formData` - Controlled form data object
- `onFormChange` - Callback when form values change
- `formGap` - Gap between form fields (default: 25px, used as fallback)
- `formRowGap` - Gap between form rows (default: uses formGap)
- `formFieldGap` - Gap between fields within a row (default: uses formGap)
- `formClassName` - Custom className for form container

**Action Button Props:**
- `showActionButtons` - Show cancel and upload buttons (default: false)
- `cancelButtonText` - Text for cancel button (default: 'Cancel')
- `uploadButtonText` - Text for upload button (default: 'Upload & Process')
- `cancelButtonLeftElement` - Optional left element for cancel button (e.g., icon)
- `cancelButtonRightElement` - Optional right element for cancel button
- `uploadButtonLeftElement` - Optional left element for upload button
- `uploadButtonRightElement` - Optional right element for upload button
- `onCancel` - Callback when cancel button is clicked
- `onUpload` - Callback when upload button is clicked

##### **Features:**
- ✅ **Drag & Drop** - Intuitive drag-and-drop file upload
- ✅ **Click to Upload** - Click anywhere on the upload area to select files
- ✅ **File Validation** - Type, size, and dimension validation with inline error messages
- ✅ **Multiple Files** - Support for multiple file selection with individual remove buttons
- ✅ **Image Previews** - Automatic image previews for uploaded images
- ✅ **File Previews** - Centered file preview layout for non-image files (icon, name, size)
- ✅ **Form Integration** - Integrated form fields with flexible positioning and layouts
- ✅ **Flexible Layouts** - Custom flex ratios and minimum widths for responsive forms
- ✅ **Action Buttons** - Optional cancel and upload buttons with custom text and icons
- ✅ **Controlled/Uncontrolled** - Support for both controlled and uncontrolled form data

#### **Toggle Switch**
```tsx
import { Toggle } from '@pieq-insurance/storybook-components';

<Toggle
  dataTestId="toggle-switch"
  checked={isEnabled}
  onChange={(checked) => setIsEnabled(checked)}
  label="Enable notifications"
  disabled={false}
/>
```

#### **PrimeTabView**
```tsx
import { PrimeTabView } from '@pieq-insurance/storybook-components';

const panels = [
  {
    id: 'tab1',
    header: 'Overview',
    content: <OverviewContent />,
    leftIcon: <HomeIcon />,
  },
  {
    id: 'tab2',
    header: 'Details',
    content: <DetailsContent />,
    closable: true,
  },
];

<PrimeTabView
  dataTestId="prime-tab-view"
  panels={panels}
  activeIndex={0}
  onTabChange={(e) => {}}
  onTabClose={(e) => {}}
  variant="bordered"
/>
```

#### **Interactive Components**
```tsx
import { Modal, Toast, ProfileDropdown } from '@pieq-insurance/storybook-components';

// Modal - Props-based
<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Confirm Action"
  message="Are you sure you want to proceed?"
  type="confirmation"
  confirmText="Yes, Continue"
  cancelText="Cancel"
/>

// Modal - Composition-based
<Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
  <Modal.Header>
    <h2>Custom Modal</h2>
  </Modal.Header>
  <Modal.Body>
    <p>Custom modal content</p>
  </Modal.Body>
  <Modal.Footer>
    <Button variant="outline" onClick={() => setIsOpen(false)}>
      Cancel
    </Button>
    <Button variant="contained" onClick={handleConfirm}>
      Confirm
    </Button>
  </Modal.Footer>
</Modal>

// Modal - Full Page (3xl size)
<Modal isOpen={isOpen} onClose={() => setIsOpen(false)} size="3xl">
  <Modal.Header>
    <h2>Full Page Modal</h2>
  </Modal.Header>
  <Modal.Body>
    <p>This modal covers the entire page with no gaps - perfect for full-page forms, dashboards, or comprehensive data views.</p>
  </Modal.Body>
  <Modal.Footer>
    <Button variant="outline" onClick={() => setIsOpen(false)}>
      Cancel
    </Button>
    <Button variant="contained" onClick={handleConfirm}>
      Save
    </Button>
  </Modal.Footer>
</Modal>

// Toast notifications
<Toast
  message="Operation completed successfully!"
  type="success"
  duration={3000}
  onClose={() => setShowToast(false)}
/>

// Profile Dropdown
<ProfileDropdown
  user={{
    name: 'John Doe',
    email: 'john@example.com',
    avatar: '/avatar.jpg'
  }}
  menuItems={[
    { label: 'Profile', onClick: () => navigate('/profile') },
    { label: 'Settings', onClick: () => navigate('/settings') },
    { label: 'Logout', onClick: handleLogout },
  ]}
/>
```

**Modal Sizes:**
- `sm`: Very small modal (320px max-width, 30% width)
- `md`: Medium modal (512px max-width, 40% width) - default
- `lg`: Large modal (672px max-width, 55% width)
- `xl`: Extra large modal (896px max-width, 70% width)
- `2xl`: 2XL modal (1152px max-width, 85% width)
- `3xl`: 3XL modal (full page, 100vw x 100vh) - covers entire viewport with no gaps, padding, or rounded corners. Perfect for full-page forms, dashboards, or comprehensive data views.

---

## 📊 DataGrid Component

### **Advanced DataGrid Features**
The DataGrid component now includes comprehensive features for data management, editing, and customization:

#### **Core Features**
- ✅ **Editable Cells** - Inline cell editing with validation
- ✅ **Dynamic Colors** - Customizable header, hover, and cell edit colors
- ✅ **Mandatory Fields Highlighting** - Highlight rows with missing required fields and display warning icons
- ✅ **Search & Filtering** - Built-in search with custom filters
- ✅ **Actions Menu** - Row-level actions with icons and disabled states
- ✅ **Badge Columns** - Status indicators with custom styling
- ✅ **Pagination** - Built-in pagination with customizable page sizes
- ✅ **Column Management** - Resizable, movable, and sortable columns
- ✅ **Row Selection** - Single and multiple row selection
- ✅ **Accessibility** - WCAG 2.1 compliant with keyboard navigation

#### **Basic Usage**
```tsx
import { DataGrid } from '@pieq-insurance/storybook-components';
import { ColDef } from 'ag-grid-community';

// Custom column definitions
const columnDefs: ColDef[] = [
  { field: 'name', headerName: 'Name', width: 150 },
  { field: 'email', headerName: 'Email', width: 200 },
  { field: 'department', headerName: 'Department', width: 120 },
  { field: 'status', headerName: 'Status', width: 100 },
];

// Basic DataGrid
<DataGrid
  rowData={data}
  columnDefs={columnDefs}
  enableSearch={true}
  searchPlaceholder="Search users..."
  pageSize={20}
/>
```

#### **Advanced Features**
```tsx
// DataGrid with all features
<DataGrid
  rowData={data}
  columnDefs={columnDefs}
  
  // Search & Filtering
  enableSearch={true}
  searchPlaceholder="Search users..."
  customFilters={[
    {
      id: 'status',
      label: 'Status',
      options: [
        { value: 'all', label: 'All Status' },
        { value: 'Active', label: 'Active' },
        { value: 'Inactive', label: 'Inactive' },
      ],
    },
  ]}
  
  // Pagination
  enablePagination={true}
  pageSize={20}
  
  // Column Management
  enableColumnResize={true}
  enableColumnMoving={true}
  enableSorting={true}
  
  // Column Auto-Sizing
  autoSizeColumns={true}  // Auto-size columns to fit content (no truncation)
  autoSizeSkipHeader={false}  // Include both header and body in sizing (default: false)
  
  // Row Interaction
  enableRowHover={true}
  enableRowSelection={true}
  rowSelection="multiple"
  
  // Event Handlers
  onRowClicked={(event) => {}}
  onSelectionChanged={(event) => {}}
  
  // Actions Menu
  actions={[
    {
      label: 'Edit',
      onClick: (rowData) => handleEdit(rowData.id),
      icon: 'edit'
    },
    {
      label: 'Delete',
      onClick: (rowData) => handleDelete(rowData.id),
      icon: 'delete',
      disabled: (rowData) => rowData.status === 'protected'
    },
  ]}
  
  // Badge Columns
  badgeColumns={[
    {
      field: 'status',
      headerName: 'Status',
      badgeVariants: {
        'Active': { className: 'badge-success', text: 'Active' },
        'Inactive': { className: 'badge-error', text: 'Inactive' }
      },
      defaultVariant: { className: 'badge-neutral', text: 'Unknown' }
    }
  ]}
  
  // Custom Styling
  headerColor="#3b82f6"
  hoverColor="#dbeafe"
  cellEditColor="#10b981"
  
  // Cell Editing
  editable={true}
  onCellValueChanged={(event) => {
  }}
  
  // Mandatory Fields Highlighting
  mandatoryFields={['name', 'email']}
  mandatoryFieldHighlightColor="#ffebee"  // Optional: custom highlight color
  
  // Highlight Column Highlighting
  highlightColumn="isActive"  // Field name to check for true values
  highlightColumnColor="#FEF2F2"  // Optional: custom highlight color (default: #FEF2F2)
/>
```

#### **Mandatory Fields Highlighting**
```tsx
// Highlight rows with missing mandatory fields
<DataGrid
  rowData={data}
  columnDefs={columnDefs}
  
  // Configure required fields
  mandatoryFields={['name', 'email']}
  
  // Optional: customize highlight color (supports any CSS color format)
  mandatoryFieldHighlightColor="hsla(329, 50%, 54%, 0.43)"  // Custom color
  // or
  mandatoryFieldHighlightColor="#ffebee"  // Hex
  // or
  mandatoryFieldHighlightColor="rgb(255, 235, 59)"  // RGB
  // or
  mandatoryFieldHighlightColor="rgba(255, 235, 59, 0.5)"  // RGBA
  // or
  mandatoryFieldHighlightColor="yellow"  // Named color
/>
```

**Features:**
- **Row Highlighting**: Entire rows are highlighted when any mandatory field has missing values (null, undefined, or empty string)
- **Warning Icon**: A red warning icon (AlertTriangle) appears in the first scrollable column for rows with missing mandatory fields
- **Always Visible**: Row highlighting works even when mandatory field columns are scrolled out of view (uses AG Grid `rowClassRules`)
- **Customizable Color**: Supports any CSS color format (hex, rgb, rgba, hsla, named colors)
- **Dynamic Updates**: Highlighting updates automatically when `mandatoryFields` prop changes
- **Hover Effect**: Automatically increases opacity by 0.1 for rgba/hsla colors on hover, or uses the same color for other formats

**Behavior Notes:**
- Missing values are detected for: `null`, `undefined`, or empty string (`''`)
- The warning column appears as the first scrollable column (before checkbox if enabled)
- The warning icon color is fixed red (`#dc2626`) and cannot be customized
- The highlight color applies exactly as provided (no opacity conversion for background)
- Row highlighting persists even when columns are scrolled horizontally

#### **Highlight Column Highlighting**
```tsx
// Highlight rows where a column has true value
<DataGrid
  rowData={data}
  columnDefs={columnDefs}
  
  // Configure highlight column
  highlightColumn="isActive"
  
  // Optional: customize highlight color (supports any CSS color format)
  highlightColumnColor="hsla(329, 50%, 54%, 0.43)"  // Custom color
  // or
  highlightColumnColor="#ffebee"  // Hex
  // or
  highlightColumnColor="rgb(255, 235, 59)"  // RGB
  // or
  highlightColumnColor="rgba(255, 235, 59, 0.5)"  // RGBA
  // or
  highlightColumnColor="yellow"  // Named color
/>
```

**Features:**
- **Row Highlighting**: Entire rows are highlighted when the specified column has a `true` value (strict boolean check)
- **Warning Icon**: A red warning icon (AlertTriangle) appears in the first scrollable column for rows with `true` values, matching the behavior of mandatory fields
- **Always Visible**: Row highlighting works even when the highlight column is scrolled out of view (uses AG Grid `rowClassRules`)
- **Customizable Color**: Supports any CSS color format (hex, rgb, rgba, hsla, named colors). Default: `#FEF2F2` (light red)
- **Dynamic Updates**: Highlighting updates automatically when `highlightColumn` or `highlightColumnColor` props change
- **Hover Effect**: Automatically increases opacity by 0.1 for rgba/hsla colors on hover, or uses the same color for other formats

**Behavior Notes:**
- Only rows with strictly `true` (boolean) values are highlighted
- Rows with `false`, `null`, `undefined`, or any other value (including truthy values like `1`, `"true"`, etc.) are not highlighted
- The warning column appears as the first scrollable column (after mandatory fields warning if both are enabled)
- The warning icon color is fixed red (`#dc2626`) and cannot be customized
- The highlight color applies exactly as provided (no opacity conversion for background)
- Row highlighting persists even when columns are scrolled horizontally

#### **Progress Columns with Custom Bars**
```tsx
const progressColumns = [
  {
    field: 'status',
    headerName: 'Progress',
    currentField: 'processed',
    totalField: 'total',
    width: 250,
    formatLabel: (current, total) => `${current}/${total} records`,
    progressVariants: {
      'In Progress': {
        color: '#4f46e5',
        labelColor: 'text-slate-700',
        labelSize: 'sm',
        barHeight: 8,
        barWidth: '100%',
        barBackgroundColor: '#e5e7eb',
      },
      Waiting: {
        color: '#6b7280',
        labelColor: '#374151',
        barHeight: 6,
        barWidth: '80%',
        barBackgroundColor: '#f3f4f6',
      },
      Error: {
        color: '#ef4444',
        labelColor: '#991b1b',
        status: 'below par',
        barHeight: 10,
        barWidth: '100%',
        barBackgroundColor: '#fee2e2',
      },
    },
    defaultVariant: {
      color: '#6b7280',
      labelColor: '#374151',
      labelSize: 'sm',
      barHeight: 8,
      barWidth: '100%',
      barBackgroundColor: '#e5e7eb',
    },
  },
];

<DataGrid
  rowData={uploadJobs}
  columnDefs={[
    { field: 'uploadDate', headerName: 'Upload Date', width: 120 },
    { field: 'uploadedBy', headerName: 'Uploaded By', width: 150 },
    { field: 'stage', headerName: 'Stage', width: 120 },
    { field: 'status', headerName: 'Status', width: 120 },
  ]}
  progressColumns={progressColumns}
  enableRowHover
  enableColumnResize
/>
```

**Features:**
- **Per-status styling**: `progressVariants` lets you tailor bar color, label color, label size, bar height, bar width, and bar background per status value (e.g., `In Progress`, `Waiting`, `Error`).
- **Default fallback**: `defaultVariant` applies when no matching value exists, guaranteeing the column always renders a bar.
- **Custom labels**: Use `formatLabel` to control the label text (e.g., `"45/120 records"` or `"45 of 120"`).
- **Status support**: Set `status: 'below par' | 'par' | 'above par'` to reuse the built-in ProgressBar badge colors when desired.
- **Responsive sizing**: `barWidth` accepts percentages or pixels, so bars can fill the cell or be constrained for compact layouts.
- **Accessible text**: `labelColor` accepts Tailwind classes (e.g., `text-slate-700`) or any CSS color string for precise contrast control.

**Behavior Notes:**
- `currentField` and `totalField` must reference numeric values in your `rowData`. Percentages are calculated automatically (`current / total * 100`).
- When `total` is `0` or missing, the bar renders at `0%` to avoid divide-by-zero errors.
- Each progress column renders inside the ag-Grid cell with padding/box-shadow removed, so bars align flush with table borders.
- You can mix multiple progress columns by supplying additional configs inside the `progressColumns` array.

#### **Column Auto-Sizing**
```tsx
// Auto-size columns to fit content while remaining responsive to container width
<DataGrid
  rowData={data}
  columnDefs={columnDefs}
  
  // Enable auto-sizing
  autoSizeColumns={true}
  
  // Control sizing behavior
  autoSizeSkipHeader={false}  // Default: includes both header and body data
  // autoSizeSkipHeader={true}  // Only uses body data (headers may truncate if longer than content)
/>
```

**Behavior:**
- When `autoSizeColumns={true}`: Columns automatically size to fit their content AND fill the container width
- **Content Visibility**: All content is fully visible - no text truncation. Columns are auto-sized based on content to determine minimum widths
- **Responsive to Container**: Columns automatically fit to the container width and adjust when the container resizes
- **Minimum Width Protection**: Auto-sized widths are stored as `minWidth` to prevent content from being cut off when columns are distributed
- **Smart Distribution**: Columns fill the available container space while respecting minimum widths based on content
- When `autoSizeSkipHeader={false}` (default): Columns sized based on both header text and cell content (whichever is wider)
- When `autoSizeSkipHeader={true}`: Columns sized based only on cell content (headers may truncate if longer than content)
- Columns with explicit widths (via `columnWidths` prop) will be excluded from auto-sizing
- **Resize Handling**: Columns automatically re-fit when the container or window is resized

**Recommended Usage Pattern:**
```tsx
// Combine auto-sizing with minWidth for best results
<DataGrid
  rowData={data}
  columnDefs={[
    { field: 'id', width: 80, pinned: 'left' },           // Fixed width, pinned column
    { field: 'name', flex: 1, minWidth: 150, maxWidth: 300 }, // Flexible with constraints
    { field: 'email', flex: 2, minWidth: 200 },           // Flexible, wider than name
    { field: 'status', width: 100 },                      // Fixed width
  ]}
  autoSizeColumns={true}  // Auto-size to content, then fit to container
  autoSizeSkipHeader={false}  // Include header in sizing calculation
/>
```

**How It Works:**
1. **Step 1**: Columns are auto-sized based on content to determine minimum widths needed
2. **Step 2**: These minimum widths are stored as `minWidth` to prevent content truncation
3. **Step 3**: Columns are then fitted to the container width using `sizeColumnsToFit()`
4. **Step 4**: When container resizes, columns automatically re-fit while respecting minimum widths

This ensures:
- ✅ All content is visible (no truncation)
- ✅ Columns fill the container width
- ✅ Columns respond to container size changes
- ✅ Minimum widths prevent content from being cut off

#### **Custom Column Widths**
```tsx
// Specify exact pixel widths for individual columns
<DataGrid
  rowData={data}
  columnDefs={columnDefs}
  
  // Set custom widths: small columns for ID/status, larger for names/emails
  columnWidths={{
    id: 80,        // Small column
    status: 100,   // Small column
    name: 250,     // Medium column
    email: 300,    // Large column
    description: 400, // Extra large column
  }}
/>
```

**Behavior:**
- Columns with explicit widths will use the specified pixel width
- Explicit widths take precedence over `flex` sizing and `autoSizeColumns`
- Columns without explicit widths will use the default behavior (flex or auto-sizing)
- You can mix explicit widths with auto-sizing - only columns without explicit widths will be auto-sized
- Columns with explicit widths will not be affected by the `autoSizeColumns` prop

#### **Dynamic Color Customization**
```tsx
// Custom header, hover, and cell edit colors
<DataGrid
  rowData={data}
  columnDefs={columnDefs}
  
  // Header styling
  headerColor="#1e40af"  // Custom header background
  // Automatically calculates contrast text color
  
  // Row hover styling
  hoverColor="#f0f9ff"   // Custom hover background
  
  // Cell editing styling
  cellEditColor="#059669" // Custom cell edit highlight
  editable={true}
/>
```

#### **Badge Column Configuration**
```tsx
// Status indicators with custom styling
const badgeColumns = [
  {
    field: 'priority',
    headerName: 'Priority',
    badgeVariants: {
      'High': { className: 'badge-error', text: 'High Priority' },
      'Medium': { className: 'badge-warning', text: 'Medium Priority' },
      'Low': { className: 'badge-info', text: 'Low Priority' }
    },
    defaultVariant: { className: 'badge-neutral', text: 'Unknown' }
  }
];

<DataGrid
  rowData={data}
  columnDefs={columnDefs}
  badgeColumns={badgeColumns}
/>
```

#### **Actions Menu with Icons**
```tsx
// Row actions with custom icons and disabled states
const actions = [
  {
    label: 'View',
    onClick: (rowData) => viewUser(rowData.id),
    icon: 'eye'
  },
  {
    label: 'Edit',
    onClick: (rowData) => editUser(rowData.id),
    icon: 'edit',
    disabled: (rowData) => rowData.role === 'admin'
  },
  {
    label: 'Delete',
    onClick: (rowData) => deleteUser(rowData.id),
    icon: 'delete',
    disabled: (rowData) => rowData.status === 'protected'
  }
];

<DataGrid
  rowData={data}
  columnDefs={columnDefs}
  actions={actions}
/>
```

#### **Custom Filters**
```tsx
// Advanced filtering with multiple options
const customFilters = [
  {
    id: 'department',
    label: 'Department',
    options: [
      { value: 'all', label: 'All Departments' },
      { value: 'IT', label: 'Information Technology' },
      { value: 'HR', label: 'Human Resources' },
      { value: 'Finance', label: 'Finance' }
    ],
    defaultValue: 'all'
  },
  {
    id: 'status',
    label: 'Status',
    options: [
      { value: 'all', label: 'All Status' },
      { value: 'Active', label: 'Active' },
      { value: 'Inactive', label: 'Inactive' },
      { value: 'Pending', label: 'Pending' }
    ],
    defaultValue: 'all'
  }
];

<DataGrid
  rowData={data}
  columnDefs={columnDefs}
  enableFiltering={true}
  customFilters={customFilters}
  onFilterChange={(filters) => {}}
/>
```

#### **Event Handling**
```tsx
// Comprehensive event handling
<DataGrid
  rowData={data}
  columnDefs={columnDefs}
  
  // Row events
  onRowClicked={(event) => {
  }}
  
  // Selection events
  onSelectionChanged={(event) => {
  }}
  
  // Cell editing events
  editable={true}
  onCellValueChanged={(event) => {
  }}
  
  // Search events
  onSearchChange={(searchTerm) => {
  }}
  
  // Filter events
  onFilterChange={(filters) => {
  }}
/>
```

#### **Accessibility Features**
```tsx
// WCAG 2.1 compliant with keyboard navigation
<DataGrid
  rowData={data}
  columnDefs={columnDefs}
  
  // Accessibility attributes
  dataTestId="user-data-grid"
  
  // Keyboard navigation
  enableRowHover={true}
  
  // Screen reader support
  enableRowSelection={true}
  rowSelection="multiple"
  
  // ARIA labels
  searchPlaceholder="Search users by name, email, or department"
/>
```

#### Lazy Loading

- Supports AG Grid's infinite row model. Configure `visibleRows` for initial rows and `loadableRows` for rows per request (defaults: 5 each). Rows beyond the initial set are fetched on scroll; already-loaded rows are retained in cache to avoid refetch when scrolling back.

#### Zustand Store

- A shared Zustand store holds a 500‑row dataset used across DataGrid stories/examples, ensuring consistent, cached data sourcing.

---

## 🛡️ Error Handling

### **ErrorBoundary Component**
```tsx
import { ErrorBoundary } from '@pieq-insurance/storybook-components';

function App() {
  return (
    <ErrorBoundary
      fallback={<div>Something went wrong. Please refresh the page.</div>}
      onError={(error, errorInfo) => {
        console.error('Error caught by boundary:', error, errorInfo);
        // Send to error reporting service
      }}
    >
      <YourAppContent />
    </ErrorBoundary>
  );
}
```

### **Form Validation**
```tsx
import { Input } from '@pieq-insurance/storybook-components';

function FormWithValidation() {
  const [errors, setErrors] = useState({});

  return (
    <form>
      <Input
        dataTestId="email-input"
        placeholder="Enter email"
        type="email"
        required
        error={errors.email}
        onChange={(e) => {
          const email = e.target.value;
          if (!email.includes('@')) {
            setErrors(prev => ({ ...prev, email: 'Invalid email format' }));
          } else {
            setErrors(prev => ({ ...prev, email: '' }));
          }
        }}
      />
    </form>
  );
}
```

---

## 🎨 Styling & Theming

### **Global Theme System**

> **Note:** `ThemeProvider` and `useTheme` are available for theme management. If not exported from the main package, import them from the appropriate path in your project.

```tsx
import { ThemeProvider, useTheme } from '@pieq-insurance/storybook-components';

// Set theme globally for your entire app
function App() {
  return (
    <ThemeProvider defaultThemeName="orange">
      {/* All components automatically use orange theme */}
      <Button dataTestId="btn">Orange Button</Button>
      <Input dataTestId="input" placeholder="Orange themed input" />
    </ThemeProvider>
  );
}

// Switch to black theme
function App() {
  return (
    <ThemeProvider defaultThemeName="black">
      {/* All components automatically use black theme */}
      <Button dataTestId="btn">Black Button</Button>
      <Input dataTestId="input" placeholder="Black themed input" />
    </ThemeProvider>
  );
}

<ThemeProvider defaultThemeName="purple">
  {/* All components automatically use purple theme */}
</ThemeProvider>
```

### **Component-Level Theme Customization**
```tsx
// Override specific components with custom colors
<Button 
  dataTestId="custom-btn"
  primaryColor="#ff0000"
  primaryHoverColor="#cc0000"
  textColor="#ffffff"
>
  Custom Red Button
</Button>

<Input 
  dataTestId="custom-input"
  primaryColor="#10b981"
  borderColor="#10b981"
  textColor="#ffffff"
  placeholder="Green themed input"
/>

<Card 
  dataTestId="custom-card"
  title="Custom Card"
  value="100"
  primaryColor="#8b5cf6"
  backgroundColor="#f3f4f6"
  textColor="#8b5cf6"
/>
```

### **Dynamic Theme Switching**
```tsx
import { ThemeProvider, useTheme } from '@pieq-insurance/storybook-components';

function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  
  return (
    <div>
      <button onClick={() => setTheme('orange')}>Orange Theme</button>
      <button onClick={() => setTheme('black')}>Black Theme</button>
      <button onClick={() => setTheme('purple')}>Purple Theme</button>
      <p>Current theme: {theme}</p>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider defaultThemeName="orange">
      <ThemeSwitcher />
      {/* Your app components */}
    </ThemeProvider>
  );
}
```

### **Environment-Based Theme Configuration**
```bash
# .env for Project A (Orange theme)
REACT_APP_THEME=orange

# .env for Project B (Black theme)  
REACT_APP_THEME=black

# .env for Project C (Purple theme)
REACT_APP_THEME=purple
```

```tsx
// In your App component
function App() {
  const theme = process.env.REACT_APP_THEME || 'orange'; // can also be 'black' or 'purple'
  
  return (
    <ThemeProvider defaultThemeName={theme}>
      {/* Your app components */}
    </ThemeProvider>
  );
}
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

#### **Data Visualization**
```tsx
import { PieChart } from '@pieq-insurance/storybook-components';
import type { PieLabelRenderProps } from 'recharts';

const pieData = [
  { name: 'Food Cost', value: 4567, color: '#0088FE' },
  { name: 'Labor Cost', value: 8532, color: '#00C49F' },
  { name: 'Utilities', value: 2109, color: '#FFBB28' },
  { name: 'Rent', value: 5500, color: '#FF8042' },
];

// Basic PieChart
<PieChart
  data={pieData}
  variant="donut"
  outerRadius="80%"
  showLegend
  showTooltip
  labelPosition="outside"
/>

// With Custom Tooltip, Label, and Legend
<PieChart
  data={pieData}
  variant="donut"
  showTooltip
  showLegend
  customTooltip={({ name, value, additionalInfo }) => (
    <div style={{ padding: '12px', backgroundColor: 'white', borderRadius: '8px' }}>
      <strong>{name}</strong>: ${value.toLocaleString()}
      {additionalInfo?.rules && <div>{additionalInfo.rules} rules</div>}
    </div>
  )}
  customLabel={(props: PieLabelRenderProps) => {
    const { value, cx, cy, midAngle, outerRadius, innerRadius } = props;
    if (!value || !cx || !cy || midAngle == null) return null;
    
    const RADIAN = Math.PI / 180;
    const radius = Number(innerRadius) + (Number(outerRadius) - Number(innerRadius)) * 0.5;
    const x = Number(cx) + radius * Math.cos(-Number(midAngle) * RADIAN);
    const y = Number(cy) + radius * Math.sin(-Number(midAngle) * RADIAN);
    
    return (
      <text x={x} y={y} fill="white" textAnchor="middle" fontSize="12px" fontWeight="bold">
        {typeof value === 'number' ? value.toFixed(1) : value}%
      </text>
    );
  }}
  customLegend={({ payload }) => {
    if (!payload || payload.length === 0) return null;
    
    return (
      <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'center', gap: '16px', marginTop: '20px' }}>
        {payload.map((entry, index) => {
          const entryObj = entry as Record<string, unknown>;
          const payloadData = entryObj.payload as Record<string, unknown> | undefined;
          const dataSource = payloadData || entryObj;
          
          const name = typeof dataSource.name === 'string' ? dataSource.name : '';
          const value = typeof dataSource.value === 'number' ? dataSource.value : 0;
          const color = typeof dataSource.color === 'string' ? dataSource.color : '#000';
          
          return (
            <div key={`legend-item-${index}`} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '12px', height: '12px', backgroundColor: color, borderRadius: '2px' }} />
              <span style={{ fontSize: '14px' }}>{name} ({value.toFixed(1)}%)</span>
            </div>
          );
        })}
      </div>
    );
  }}
/>
```

### **Tailwind CSS Integration**
```tsx
// Use Tailwind classes directly
<Button 
  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
  variant="contained"
>
  Custom Styled Button
</Button>

// Card with custom styling
<Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-8">
  <h2 className="text-2xl font-bold mb-4">Gradient Card</h2>
  <p>Beautiful gradient background</p>
</Card>
```

### **CSS Variables Support**
```css
/* In your global CSS */
:root {
  --primary: #3b82f6;
  --primary-hover: #2563eb;
  --bg-hover: #f8fafc;
  --border-color: #e2e8f0;
  --text-primary: #1e293b;
  --text-secondary: #64748b;
}
```

---

## ⚛️ React Integration

### **Custom Hooks**
```tsx
import { useState, useEffect } from 'react';
import { Modal } from '@pieq-insurance/storybook-components';

// Custom hook for modal management
export function useModal() {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return { isOpen, openModal, closeModal };
}

// Usage
function MyComponent() {
  const { isOpen, openModal, closeModal } = useModal();

  return (
    <>
      <Button onClick={openModal}>Open Modal</Button>
      <Modal isOpen={isOpen} onClose={closeModal}>
        <Modal.Body>Modal content</Modal.Body>
      </Modal>
    </>
  );
}
```

### **Context Integration**
```tsx
import React, { createContext, useContext } from 'react';
import { Toast } from '@pieq-insurance/storybook-components';

// Toast context
const ToastContext = createContext();

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    
    setTimeout(() => {
      setToasts(prev => prev.filter(toast => toast.id !== id));
    }, 3000);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toasts.map(toast => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
        />
      ))}
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
```

---

## 🛠️ Utilities

### **Class Name Utility**
```tsx
import { cn } from '@pieq-insurance/storybook-components';

// Merge and conditionally apply Tailwind classes
<div className={cn(
  'base-class',
  isActive && 'active-class',
  isDisabled && 'disabled-class',
  customClassName
)}>
  Content
</div>
```

The `cn` utility intelligently merges Tailwind CSS classes and handles conditional class application, preventing conflicts and optimizing class combinations.

## 📚 TypeScript Support

### **Type Definitions**
```tsx
import type { 
  ButtonProps,
  CardProps,
  InputProps,
  ModalProps,
  DataGridProps,
  DropdownOption,
  ToastType,
  BadgeVariant
} from '@pieq-insurance/storybook-components';

// Use with your own types
interface User {
  id: string;
  name: string;
  email: string;
  status: 'active' | 'inactive';
}

// Type-safe component props
const userCard: CardProps = {
  className: 'p-4',
  children: <UserProfile user={user} />
};

const buttonProps: ButtonProps = {
  variant: 'contained',
  onClick: () => {},
  children: 'Click me'
};
```

---

## 🚀 Advanced Usage

### **Custom Component Composition**
```tsx
import { Card, Button, Input, Modal, ContactInformationCard } from '@pieq-insurance/storybook-components';

// Custom form component
function UserForm({ onSubmit, initialData }) {
  const [formData, setFormData] = useState(initialData || {});
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold mb-4">User Information</h2>
      
      <div className="space-y-4">
        <Input
          label="Name"
          value={formData.name}
          onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
        />
        
        <Input
          label="Email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
        />
      </div>

      <div className="flex gap-2 mt-6">
        <Button 
          variant="outline" 
          onClick={() => setIsModalOpen(true)}
        >
          Cancel
        </Button>
        <Button 
          variant="contained" 
          onClick={() => onSubmit(formData)}
        >
          Save
        </Button>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Discard Changes?"
        message="Are you sure you want to discard your changes?"
        type="confirmation"
        confirmText="Discard"
        cancelText="Keep Editing"
        onConfirm={() => {
          setIsModalOpen(false);
          // Handle discard logic
        }}
      />
    </Card>
  );
}

// ContactInformationCard with custom fields
function ContactForm() {
  const [formData, setFormData] = useState({});
  
  const fieldConfigs = [
    {
      id: 'personal-fields',
      fields: [
        { id: 'firstName', type: 'input', label: 'First Name', variant: 'user', gridCols: 6 },
        { id: 'lastName', type: 'input', label: 'Last Name', variant: 'user', gridCols: 6 },
        { id: 'email', type: 'input', label: 'Email', variant: 'email', fullWidth: true }
      ]
    }
  ];

  return (
    <ContactInformationCard
      dataTestId="contact-form"
      title="Contact Details"
      formData={formData}
      fieldConfigs={fieldConfigs}
      onInputChange={(field, value) => setFormData(prev => ({ ...prev, [field]: value }))}
      onDropdownChange={(field, value) => setFormData(prev => ({ ...prev, [field]: value }))}
    />
  );
}
```

### **Theme Customization**
```tsx
// Custom theme provider
import { createContext, useContext } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  const themeClasses = {
    light: 'bg-white text-gray-900',
    dark: 'bg-gray-900 text-white',
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div className={themeClasses[theme]}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

// Usage with components
function ThemedApp() {
  return (
    <ThemeProvider>
      <Card className="p-6">
        <Button variant="contained">Themed Button</Button>
      </Card>
    </ThemeProvider>
  );
}
```

---

## 📖 Examples

### **Complete Dashboard Setup**
```tsx
import React from 'react';
import { 
  Card, 
  Button, 
  DataGrid, 
  Modal, 
  Toast,
  TabNavigation,
  ProfileDropdown,
  ContactInformationCard
} from '@pieq-insurance/storybook-components';

function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [showModal, setShowModal] = useState(false);
  const [users, setUsers] = useState([]);

  const tabs = [
    { 
      id: 'overview', 
      label: 'Overview', 
      content: <OverviewContent users={users} /> 
    },
    { 
      id: 'users', 
      label: 'Users', 
      content: <UsersTable users={users} /> 
    },
    { 
      id: 'settings', 
      label: 'Settings', 
      content: <SettingsPanel /> 
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-semibold">Dashboard</h1>
            <ProfileDropdown
              user={{ name: 'John Doe', email: 'john@example.com' }}
              menuItems={[
                { label: 'Profile', onClick: () => {} },
                { label: 'Settings', onClick: () => setActiveTab('settings') },
                { label: 'Logout', onClick: () => {} },
              ]}
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Button 
            variant="contained" 
            onClick={() => setShowModal(true)}
          >
            Add New User
          </Button>
        </div>

        <TabNavigation
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      </main>

      {/* Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Add New User"
        type="form"
        formFields={[
          { name: 'name', label: 'Name', type: 'text', required: true },
          { name: 'email', label: 'Email', type: 'email', required: true },
        ]}
        submitText="Create User"
        onSubmit={(data) => {
          setUsers(prev => [...prev, { ...data, id: Date.now() }]);
          setShowModal(false);
        }}
      />
    </div>
  );
}

export default Dashboard;
```

---

## 📝 Changelog

### **Latest Updates - DataGrid Component**

#### **✨ New Features**
- **Editable Cells** - Inline cell editing with `editable` prop and `onCellValueChanged` callback
- **Dynamic Colors** - Customizable header, hover, and cell edit colors with automatic contrast calculation
- **Enhanced Actions Menu** - Row-level actions with icons, disabled states, and portal rendering
- **Badge Columns** - Status indicators with custom styling and variant mapping
- **Advanced Filtering** - Custom filters with multiple options and debounced updates
- **Comprehensive Testing** - 317 test cases with 95%+ code coverage

#### **🎨 Styling Improvements**
- **Header Colors** - `headerColor` prop with automatic text contrast calculation
- **Hover Colors** - `hoverColor` prop for custom row hover styling
- **Cell Edit Colors** - `cellEditColor` prop for custom cell editing highlights
- **CSS Variables** - Dynamic styling with CSS custom properties

#### **🔧 Technical Enhancements**
- **Type Safety** - Full TypeScript support with comprehensive prop types
- **Accessibility** - WCAG 2.1 compliant with keyboard navigation
- **Performance** - Optimized rendering with debounced search and filters
- **Error Handling** - Robust error boundaries and edge case handling

#### **📊 Test Coverage**
- **317 Test Cases** - Comprehensive coverage of all features
- **95%+ Coverage** - Statements, branches, functions, and lines
- **Edge Cases** - Malformed data, rapid changes, and error scenarios
- **Integration Tests** - Complex scenarios with multiple features enabled

#### **📚 Storybook Stories**
- **13 Focused Stories** - Comprehensive coverage of all DataGrid features
- **Core Functionality** - Default, WithPagination, WithSearch, Editable stories
- **Advanced Features** - WithActions, WithBadges, WithMultipleFilters, Advanced stories
- **Edge Cases** - LoadingState, NoData, LargeDataset, WithDynamicRowHeight stories
- **Color Customization** - ColorCustomization story with header, hover, and cell edit colors
- **Interactive Controls** - Real-time color customization with immediate visual feedback
- **Simplified Interface** - Clean, focused stories with comprehensive color testing

See [CHANGELOG.md](./CHANGELOG.md) for detailed version history and breaking changes.

## 📄 License

UNLICENSED - Private use only

---

**Made with ❤️ by the Pieq Insurance Team**
