import React, { useState, useMemo, useEffect } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ColDef, ModuleRegistry, AllCommunityModule, IDatasource, IGetRowsParams, ICellRendererParams } from 'ag-grid-community';
import DataGrid from '../../components/common/DataGrid';
import { DataGridProps } from '../../store/dataGridStore';
import { Edit, Trash2, Eye } from 'lucide-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { useDataGridStore, employeeData, employeeDataWithMissingFields, employeeDataWithHighlightColumn, progressData } from '../../store/dataGridStore';

// Register AG Grid modules for Storybook
ModuleRegistry.registerModules([AllCommunityModule]);

const IdCellRenderer: React.FC<ICellRendererParams> = (params) => {
  if (params.value !== undefined) {
    return <span>{params.value}</span>;
  }
  return null;
};

type StoryControl = {
  control?: unknown;
  description?: string;
  options?: string[];
  table?: {
    defaultValue?: { summary: string | number };
  };
};

const progressLabelSizeControl: StoryControl = {
  control: 'select',
  options: ['xs', 'sm', 'base', 'lg', 'xl', '2xl'],
  description: 'Text size for the progress bar label.',
  table: {
    defaultValue: { summary: 'sm' },
  },
};

const barHeightControl: StoryControl = {
  control: { type: 'number', min: 4, max: 32, step: 1 },
  description: 'Height of the progress bar in pixels.',
  table: {
    defaultValue: { summary: 8 },
  },
};

const barWidthControl: StoryControl = {
  control: 'text',
  description: 'Width of the progress bar container. Can be percentage (e.g., "100%") or pixels (e.g., "200px").',
  table: {
    defaultValue: { summary: '100%' },
  },
};

const progressBarColorControl: StoryControl = {
  control: 'color',
  description: 'Default color for the progress bar fill (when not in error state).',
};

const progressBarErrorColorControl: StoryControl = {
  control: 'color',
  description: 'Color for the progress bar when status is "Error".',
};

const progressBarBackgroundColorControl: StoryControl = {
  control: 'color',
  description: 'Background color for the progress bar track.',
};

const meta = {
  title: 'components/DataGrid',
  component: DataGrid,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A reusable AG Grid component with TypeScript support, built for cross-project compatibility.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: '100%', padding: '20px' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    dataTestId: {
      control: 'text',
      description: 'Test ID for the data grid container',
    },
    rowData: {
      control: 'object',
      description: 'Array of data objects to display in the grid',
    },
    columnDefs: {
      control: 'object',
      description: 'AG Grid column definitions',
    },
    visibleRows: {
      control: 'number',
      description: 'Number of rows to display to determine grid height',
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes',
    },
    enablePagination: {
      control: 'boolean',
      description: 'Enable pagination',
    },
    pageSize: {
      control: 'number',
      description: 'Number of rows per page',
    },
    enableSorting: {
      control: 'boolean',
      description: 'Enable column sorting',
    },
    enableFiltering: {
      control: 'boolean',
      description: 'Enable column filtering',
    },
    enableColumnResize: {
      control: 'boolean',
      description: 'Enable column resizing',
    },
    enableColumnMoving: {
      control: 'boolean',
      description: 'Enable column moving',
    },
    enableRowHover: {
      control: 'boolean',
      description: 'Enable row hover effects',
    },
    enableRowSelection: {
      control: 'boolean',
      description: 'Enable row selection',
    },
    rowSelection: {
      control: 'select',
      options: ['single', 'multiple'],
      description: 'Row selection mode',
    },
    loading: {
      control: 'boolean',
      description: 'Show loading state',
    },
    noRowsMessage: {
      control: 'text',
      description: 'Message to show when no data',
    },
    enableSearch: {
      control: 'boolean',
      description: 'Enable search functionality',
    },
    searchPlaceholder: {
      control: 'text',
      description: 'Placeholder text for search input',
    },
    headerColor: {
      control: 'color',
      description: 'Custom header background color',
    },
    hoverColor: {
      control: 'color',
      description: 'Custom row hover color',
    },
    cellEditColor: {
      control: 'color',
      description: 'Custom cell editing highlight color',
    },
    editable: {
      control: 'boolean',
      description: 'Enable cell editing',
    },
    enableCheckbox: {
      control: 'boolean',
      description: 'Enable checkbox selection',
    },
    textColor: {
      control: 'color',
      description: 'Text color for all columns',
    },
    columnTextColors: {
      control: 'object',
      description: 'Column-specific text colors (field -> color mapping)',
    },
    columnAlignments: {
      control: 'object',
      description: 'Column-specific text alignment (field -> left|center|right)',
    },
    dynamicHeight: {
      control: 'boolean',
      description: 'Enable dynamic height based on row count',
    },
    autoSizeColumns: {
      control: 'boolean',
      description: 'Auto-size columns to fit content (no truncation)',
    },
    autoSizeSkipHeader: {
      control: 'boolean',
      description: 'When autoSizeColumns is true, skip header in size calculation (false = includes both header and body, true = only body data)',
    },
    columnWidths: {
      control: 'object',
      description: 'Column-specific widths in pixels (field -> width mapping). Columns with explicit widths will not use flex or auto-sizing.',
    },
    viewportBasedRows: {
      control: 'boolean',
      description: 'Calculate visible rows based on viewport/screen height',
    },
    viewportOffset: {
      control: 'number',
      description: 'Offset in pixels to subtract from viewport height (for headers, footers, etc.)',
    },
    minViewportRows: {
      control: 'number',
      description: 'Minimum number of rows when using viewport-based calculation',
    },
    maxViewportRows: {
      control: 'number',
      description: 'Maximum number of rows when using viewport-based calculation',
    },
    mandatoryFields: {
      control: 'object',
      description: 'Array of field names that are required. Rows with missing values in these fields will be highlighted.',
    },
    mandatoryFieldHighlightColor: {
      control: 'color',
      description: 'Color for highlighting rows with missing mandatory fields (icon and background). Default is light red (#FEF2F2).',
    },
    highlightColumn: {
      control: 'text',
      description: 'Field name to check for true values. Rows where this column has a true value will be highlighted.',
    },
    highlightColumnColor: {
      control: 'color',
      description: 'Color for highlighting rows with true values in the highlight column. Default is light red (#FEF2F2).',
    },
    enableRowFocus: {
      control: 'boolean',
      description: 'Enable row focus on click to highlight the selected row.',
    },
    rowFocusBorderColor: {
      control: 'color',
      description: 'Custom border color for the focused row.',
    },
  },
  progressColumns: {
      control: 'object',
      description: 'Array of progress column configurations. Each config specifies field names for current/total values and optional status/color customization.',
  },
  progressLabelSize: progressLabelSizeControl,
    // Progress bar styling controls (Storybook-only, not part of DataGridProps)
    barHeight: barHeightControl,
    barWidth: barWidthControl,
    progressBarColor: progressBarColorControl,
    progressBarErrorColor: progressBarErrorColorControl,
    progressBarBackgroundColor: progressBarBackgroundColorControl,
  } as Meta<typeof DataGrid>['argTypes'];


export default meta;
type Story = StoryObj<typeof DataGrid>;

/* const employeeDataSource: IDatasource = {
  rowCount: undefined,
  getRows: (params: IGetRowsParams) => {
    const store = useDataGridStore.getState();
    if (store.rows.length === 0) {
      const rows = Array.from({ length: 500 }, (_, index) => ({
        id: index + 1,
        name: `Employee ${index + 1}`,
        email: `employee${index + 1}@example.com`,
        age: 22 + (index % 45),
        department: ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations', 'Legal', 'IT'][index % 8],
        salary: 45000 + (index % 60) * 1000,
        status: ['Active', 'Inactive', 'Pending', 'On Leave'][index % 4],
        location: ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Seattle', 'Boston', 'Miami', 'Denver'][index % 8],
        joinDate: new Date(2018 + (index % 6), index % 12, (index % 28) + 1).toISOString().split('T')[0],
      }));
      useDataGridStore.setState({ rows });
    }
    const rows = useDataGridStore.getState().rows;
    setTimeout(() => {
      const rowsThisPage = rows.slice(params.startRow, params.endRow);
      const lastRow = params.endRow >= rows.length ? rows.length : -1;
      params.successCallback(rowsThisPage, lastRow);
    }, 100);
  },
}; */

// Sample data
// employeeData is now imported from dataGridStore

const basicColumnDefs: ColDef[] = [
  { field: 'id', headerName: 'ID', width: 80 },
  { field: 'name', headerName: 'Name', width: 150 },
  { field: 'status', headerName: 'Status', width: 100 },
  { field: 'email', headerName: 'Email', width: 200 },
  { field: 'department', headerName: 'Department', width: 120 },
  { field: 'salary', headerName: 'Salary', width: 100, valueFormatter: (params) => `$${params.value.toLocaleString()}` },
];

const advancedColumnDefs: ColDef[] = [
  { 
    field: 'id', 
    headerName: 'ID', 
    width: 80, 
    pinned: 'left',
  },
  { field: 'name', headerName: 'Name', width: 150, sortable: true, filter: 'agTextColumnFilter' },
  { field: 'email', headerName: 'Email', width: 200, sortable: true, filter: 'agTextColumnFilter' },
  { field: 'department', headerName: 'Department', width: 120, sortable: true, filter: 'agTextColumnFilter' },
  { field: 'salary', headerName: 'Salary', width: 100, sortable: true, filter: 'agNumberColumnFilter', valueFormatter: (params) => `$${params.value.toLocaleString()}` },
];

const lazyLoadingColumnDefs: ColDef[] = [
  {
    headerName: 'ID',
    maxWidth: 100,
    valueGetter: 'node.id',
    cellRenderer: IdCellRenderer,
  },
  { field: 'name', headerName: 'Name' },
  { field: 'email', headerName: 'Email' },
  { field: 'department', headerName: 'Department' },
];

export const Default: Story = {
  args: {
    dataTestId: 'data-grid-default',
    columnDefs: lazyLoadingColumnDefs,
    enablePagination: false,
    enableSorting: false,
    enableFiltering: false,
    enableColumnResize: false,
    enableColumnMoving: false,  // Explicitly set to false for minimal defaults
    enableRowSelection: false,
    editable: false,
    loadableRows: 5,
    viewportBasedRows: true,
    viewportOffset: 100,
    rowData: (() => { const s = useDataGridStore.getState(); if (!s.rows.length) useDataGridStore.setState({ rows: Array.from({ length: 500 }, (_, i) => ({ id: i + 1, name: `Employee ${i + 1}`, email: `employee${i + 1}@exampleexampleexampleexample.com`, department: ['Engineering','Marketing','Sales','HR'][i % 4], salary: 45000 + (i % 60) * 1000 })) }); return useDataGridStore.getState().rows.slice(0,500); })(),
  },
  parameters: {
    docs: {
      description: {
        story: 'Basic DataGrid with default configuration. Use the controls panel to customize colors and other properties.',
      },
    },
  },
};

export const WithPagination: Story = {
  args: {
    dataTestId: 'data-grid-pagination',
    rowData: (() => { const s = useDataGridStore.getState(); if (!s.rows.length) useDataGridStore.setState({ rows: Array.from({ length: 500 }, (_, i) => ({ id: i + 1, name: `Employee ${i + 1}`, email: `employee${i + 1}@example.com`, department: ['Engineering','Marketing','Sales','HR'][i % 4], salary: 45000 + (i % 60) * 1000 })) }); return useDataGridStore.getState().rows.slice(0,500); })(),
    columnDefs: basicColumnDefs,
    viewportBasedRows: true,
    viewportOffset: 100,
    enablePagination: true,
    pageSize: 10,
    enableSorting: false,
    enableFiltering: false,
    enableColumnResize: false,
    enableColumnMoving: false,  // Explicitly set to false for minimal defaults
    enableRowSelection: false,
    editable: false,
    loadableRows: 5,
  },
  parameters: {
    docs: {
      description: {
        story: 'DataGrid with pagination enabled. Use controls to customize colors.',
      },
    },
  },
};

export const WithCustomColumnWidths: Story = {
  args: {
    dataTestId: 'custom-widths-grid',
    rowData: Array.from({ length: 20 }, (_, index) => ({
      id: index + 1,
      name: `Employee ${index + 1}`,
      email: `employee${index + 1}@example.com`,
      department: ['Engineering', 'Sales', 'Marketing', 'HR'][index % 4],
      status: ['Active', 'Inactive', 'Pending'][index % 3],
      location: ['New York', 'London', 'Tokyo', 'Sydney'][index % 4],
      joinDate: new Date(2020 + (index % 4), index % 12, (index % 28) + 1).toLocaleDateString(),
      salary: 50000 + (index * 1000),
    })),
    columnDefs: [
      { field: 'id', headerName: 'ID' },
      { field: 'name', headerName: 'Employee Name' },
      { field: 'email', headerName: 'Email Address' },
      { field: 'department', headerName: 'Department' },
      { field: 'status', headerName: 'Status' },
      { field: 'location', headerName: 'Location' },
      { field: 'joinDate', headerName: 'Join Date' },
      { field: 'salary', headerName: 'Annual Salary', valueFormatter: (params) => `$${params.value.toLocaleString()}` },
    ],
    viewportBasedRows: true,
    viewportOffset: 100,
    // Set custom widths: small columns for ID and status, larger for name and email
    columnWidths: {
      "id": 80,
      "department": 150,
      "email": 300,
      "name": 250,
      "location": 150,
      "joinDate": 150,
      "salary": 180,
      "status": 120,
    },
    enableSorting: true,
    enableFiltering: true,
    enableColumnResize: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'DataGrid with custom column widths. Use the columnWidths prop to specify exact pixel widths for individual columns. Columns with explicit widths will not use flex sizing or auto-sizing. In this example, ID and status are small (80-100px), while name and email are larger (250-300px).',
      },
    },
  },
};

export const WithAutoSizeColumns: Story = {
  args: {
    dataTestId: 'data-grid-auto-size',
    rowData: (() => { 
      const s = useDataGridStore.getState(); 
      if (!s.rows.length) {
        useDataGridStore.setState({ 
          rows: Array.from({ length: 100 }, (_, i) => ({ 
            id: i + 1, 
            name: `Employee ${i + 1}`, 
            email: `employee${i + 1}@example.com`, 
            department: ['Engineering','Marketing','Sales','HR'][i % 4], 
            salary: 45000 + (i % 60) * 1000,
            status: ['Active', 'Inactive', 'Pending'][i % 3],
            location: ['New York', 'Los Angeles', 'Chicago', 'Houston'][i % 4],
            joinDate: new Date(2018 + (i % 6), i % 12, (i % 28) + 1).toISOString().split('T')[0],
          })) 
        }); 
      }
      return useDataGridStore.getState().rows.slice(0, 100); 
    })(),
    columnDefs: [
      { field: 'id', headerName: 'ID' },
      { field: 'name', headerName: 'Employee Name' },
      { field: 'email', headerName: 'Email Address' },
      { field: 'department', headerName: 'Department' },
      { field: 'status', headerName: 'Status' },
      { field: 'location', headerName: 'Location' },
      { field: 'joinDate', headerName: 'Join Date' },
      { field: 'salary', headerName: 'Annual Salary', valueFormatter: (params) => `$${params.value.toLocaleString()}` },
    ],
    viewportBasedRows: true,
    viewportOffset: 100,
    autoSizeColumns: true,
    autoSizeSkipHeader: false, // Includes both header and body data (default)
    enablePagination: false,
    enableSorting: false,
    enableFiltering: false,
    enableColumnResize: false,
    enableColumnMoving: false,
    enableRowSelection: false,
    editable: false,
    loadableRows: 5,
  },
  parameters: {
    docs: {
      description: {
        story: 'DataGrid with auto-sized columns. All columns are automatically sized to fit their content, ensuring no data is truncated. Toggle autoSizeColumns and autoSizeSkipHeader in controls to see the difference. When autoSizeSkipHeader is false (default), columns are sized based on both header and body data. When true, only body data is used.',
      },
    },
  },
};

export const WithSearch: Story = {
  args: {
    dataTestId: 'data-grid-search',
    rowData: (() => useDataGridStore.getState().rows.length ? useDataGridStore.getState().rows.slice(0,500) : (useDataGridStore.setState({ rows: Array.from({ length: 500 }, (_, i) => ({ id: i + 1, name: `Employee ${i + 1}`, email: `employee${i + 1}@example.com`, department: ['Engineering','Marketing','Sales','HR'][i % 4], salary: 45000 + (i % 60) * 1000 })) }), useDataGridStore.getState().rows.slice(0,500)))(),
    columnDefs: basicColumnDefs,
    viewportBasedRows: true,
    viewportOffset: 100,
    enableSearch: true,
    searchPlaceholder: 'Search employees...',
    enableSorting: true,
    enableFiltering: false,
    enableColumnResize: false,
    enableColumnMoving: false,  // Explicitly set to false for minimal defaults
    enableRowSelection: false,
    pageSize: 20, 
    editable: false,
    loadableRows: 5,
  },
  parameters: {
    docs: {
      description: {
        story: 'DataGrid with search functionality. Use controls to customize colors.',
      },
    },
  },
};

// Multiple Filters with Working Demo Component
const MultipleFiltersDemo = () => {
  const [filters, setFilters] = useState<Record<string, string>>({
    status: 'all',
    department: 'all'
  });

  useEffect(() => { if (!useDataGridStore.getState().rows.length) useDataGridStore.setState({ rows: Array.from({ length: 500 }, (_, i) => ({ id: i + 1, name: `Employee ${i + 1}`, email: `employee${i + 1}@example.com`, department: ['Engineering','Marketing','Sales','HR'][i % 4], salary: 45000 + (i % 60) * 1000 })) }); }, []);
  const rows = useDataGridStore((s) => s.rows);
  const filteredData = useMemo(() => {
    return rows.filter(employee => {
      const statusMatch = filters.status === 'all' || employee.status === filters.status;
      const departmentMatch = filters.department === 'all' || employee.department === filters.department;
      return statusMatch && departmentMatch;
    });
  }, [filters, rows]);

  const handleFilterChange = (filterId: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [filterId]: value
    }));
  };

  return (
    <DataGrid
      dataTestId="data-grid-multiple-filters"
      rowData={filteredData}
      columnDefs={basicColumnDefs}
      viewportBasedRows
      viewportOffset={100}
      loadableRows={5}
      enableSearch={true}
      searchPlaceholder="Search employees..."
      enableSorting={false}
      enableFiltering={false}
      enableColumnResize={false}
      enableRowSelection={false}
      pageSize={20}
      customFilters={[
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
        },
        {
          id: 'department',
          label: 'Department',
          options: [
            { value: 'all', label: 'All Departments' },
            { value: 'Engineering', label: 'Engineering' },
            { value: 'Marketing', label: 'Marketing' },
            { value: 'Sales', label: 'Sales' },
            { value: 'HR', label: 'HR' }
          ],
          defaultValue: 'all'
        }
      ]}
      onFilterChange={handleFilterChange}
    />
  );
};

export const WithMultipleFilters: Story = {
  render: () => <MultipleFiltersDemo />,
  parameters: {
    docs: {
      description: {
        story: 'DataGrid with multiple working custom filters. Select different status and department filters to see the data change in real-time.',
      },
    },
  },
};

export const Advanced: Story = {
  args: {
    dataTestId: 'data-grid-advanced',
    rowData: (() => useDataGridStore.getState().rows.length ? useDataGridStore.getState().rows.slice(0,500) : (useDataGridStore.setState({ rows: Array.from({ length: 500 }, (_, i) => ({ id: i + 1, name: `Employee ${i + 1}`, email: `employee${i + 1}@example.com`, department: ['Engineering','Marketing','Sales','HR'][i % 4], salary: 45000 + (i % 60) * 1000 })) }), useDataGridStore.getState().rows.slice(0,500)))(),
    columnDefs: advancedColumnDefs,
    viewportBasedRows: true,
    viewportOffset: 100,
    enablePagination: true,
    pageSize: 10,
    enableSorting: true,
    enableFiltering: true,
    enableColumnResize: true,
    enableColumnMoving: false,  // Disable column moving for minimal defaults
    enableRowHover: true,
    loadableRows: 5,
  },
  parameters: {
    docs: {
      description: {
        story: 'Advanced DataGrid with pagination, sorting, filtering, and column resizing enabled. Column moving is disabled for minimal defaults.',
      },
    },
  },
};

// Column definitions for basic data (without status)
const basicEmployeeColumnDefs: ColDef[] = [
  { field: 'id', headerName: 'ID', width: 80 },
  { field: 'name', headerName: 'Name', width: 150 },
  { field: 'email', headerName: 'Email', width: 200 },
  { field: 'department', headerName: 'Department', width: 120 },
  { field: 'salary', headerName: 'Salary', width: 100, valueFormatter: (params) => `$${params.value.toLocaleString()}` },
];

// Badge configuration for status column using CSS variables
/* const statusBadgeConfig = {
  field: 'status',
  headerName: 'Status',
  width: 120,
  badgeVariants: {
    'Active': {
      className: 'badge-success',
      text: 'Active'
    },
    'Inactive': {
      className: 'badge-error',
      text: 'Inactive'
    },
    'Pending': {
      className: 'badge-warning',
      text: 'Pending'
    }
  },
  defaultVariant: {
    className: 'badge-neutral',
    text: 'Unknown'
  }
}; */

// Actions with Working Filter Demo Component
const WithActionsDemo = () => {
  const [filters, setFilters] = useState<Record<string, string>>({
    status: 'all',
    department: 'all'
  });

  const statusBadgeConfig = {
    field: 'status',
    headerName: 'Status',
    width: 120,
    badgeVariants: {
      'Active': {
        className: 'badge-success',
        text: 'Active'
      },
      'Inactive': {
        className: 'badge-error',
        text: 'Inactive'
      },
      'Pending': {
        className: 'badge-warning',
        text: 'Pending'
      }
    },
    defaultVariant: {
      className: 'badge-neutral',
      text: 'Unknown'
    }
  };

  useEffect(() => { if (!useDataGridStore.getState().rows.length) useDataGridStore.setState({ rows: Array.from({ length: 500 }, (_, i) => ({ id: i + 1, name: `Employee ${i + 1}`, email: `employee${i + 1}@example.com`, department: ['Engineering','Marketing','Sales','HR'][i % 4], salary: 45000 + (i % 60) * 1000 })) }); }, []);
  const rows = useDataGridStore((s) => s.rows);
  const filteredData = useMemo(() => {
    return rows.filter(employee => {
      const statusMatch = filters.status === 'all' || employee.status === filters.status;
      const departmentMatch = filters.department === 'all' || employee.department === filters.department;
      return statusMatch && departmentMatch;
    });
  }, [filters, rows]);

  const handleFilterChange = (filterId: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [filterId]: value
    }));
  };

  return (
    <DataGrid
      dataTestId="data-grid-badges"
      rowData={filteredData}
      columnDefs={basicEmployeeColumnDefs}
      badgeColumns={[statusBadgeConfig]}
      viewportBasedRows
      viewportOffset={100}
      loadableRows={5}
      enablePagination={true}
      pageSize={20}
      enableSorting={true}
      enableFiltering={true}
      enableColumnResize={true}
      enableColumnMoving={false}  // Disable column moving for minimal defaults
      enableRowHover={true}
      enableSearch={true}
      searchPlaceholder="Search employees by name, email, or department..."
      customFilters={[
        {
          id: 'status',
          label: 'Status',
          options: [
            { value: 'all-status', label: 'All Status' },
            { value: 'Active', label: 'Active' },
            { value: 'Inactive', label: 'Inactive' },
            { value: 'Pending', label: 'Pending' }
          ],
          defaultValue: 'all-status'
        }
      ]}
      onFilterChange={handleFilterChange}
    />
  );
};

export const WithActions: Story = {
  render: () => <WithActionsDemo />,
  parameters: {
    docs: {
      description: {
        story: 'DataGrid with clean actions menu showing Edit Product, View Sales, and Discontinue options with proper styling and separators. Filters work to show all status and all departments.',
      },
    },
  },
};

// Filters with Icons Demo Component
const FiltersWithIconsDemo = ({ showFilterIcon }: { showFilterIcon?: boolean }) => {
  const [filters, setFilters] = useState<Record<string, string>>({
    status: 'all',
    department: 'all'
  });

  useEffect(() => { if (!useDataGridStore.getState().rows.length) useDataGridStore.setState({ rows: Array.from({ length: 500 }, (_, i) => ({ id: i + 1, name: `Employee ${i + 1}`, email: `employee${i + 1}@example.com`, status: ['Active', 'Inactive', 'Pending'][i % 3], department: ['Engineering','Marketing','Sales','HR'][i % 4], salary: 45000 + (i % 60) * 1000 })) }); }, []);
  const rows = useDataGridStore((s) => s.rows);
  const filteredData = useMemo(() => {
    return rows.filter(employee => {
      const statusMatch = filters.status === 'all' || employee.status === filters.status;
      const departmentMatch = filters.department === 'all' || employee.department === filters.department;
      return statusMatch && departmentMatch;
    });
  }, [filters, rows]);

  const handleFilterChange = (filterId: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [filterId]: value
    }));
  };

  const showIcon = showFilterIcon ?? false;

  return (
    <DataGrid
      dataTestId="data-grid-filters-with-icons"
      rowData={filteredData}
      columnDefs={basicColumnDefs}
      viewportBasedRows
      viewportOffset={100}
      loadableRows={5}
      enableSearch={true}
      searchPlaceholder="Search employees..."
      enableSorting={false}
      enableFiltering={false}
      enableColumnResize={false}
      enableRowSelection={false}
      pageSize={20}
      customFilters={[
        {
          id: 'status',
          label: 'Status',
          showIcon: showIcon, // Controlled by Storybook args
          options: [
            { value: 'all', label: 'All Status' },
            { value: 'Active', label: 'Active' },
            { value: 'Inactive', label: 'Inactive' },
            { value: 'Pending', label: 'Pending' }
          ],
          defaultValue: 'all'
        },
        {
          id: 'department',
          label: 'Department',
          showIcon: showIcon, // Controlled by Storybook args
          options: [
            { value: 'all', label: 'All Departments' },
            { value: 'Engineering', label: 'Engineering' },
            { value: 'Marketing', label: 'Marketing' },
            { value: 'Sales', label: 'Sales' },
            { value: 'HR', label: 'HR' }
          ],
          defaultValue: 'all'
        }
      ]}
      onFilterChange={handleFilterChange}
    />
  );
};

export const WithFilterIcons: StoryObj<{ showFilterIcon?: boolean }> = {
  render: (args) => <FiltersWithIconsDemo showFilterIcon={args.showFilterIcon} />,
  args: {
    showFilterIcon: true, // Default to false (no icon)
  },
  argTypes: {
    showFilterIcon: {
      control: 'boolean',
      description: 'Show filter icon in dropdown options. Toggle to see the difference between showing and hiding icons.',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'DataGrid with custom filters that can display filter icons. Toggle the "Show Filter Icon" control to see how icons appear/disappear in the dropdown options. Use showIcon: true in the filter configuration to show icons programmatically.',
      },
    },
  },
};




export const WithDynamicRowHeight: Story = {
  args: {
    dataTestId: 'data-grid-dynamic-height',
    rowData: (() => useDataGridStore.getState().rows.length ? useDataGridStore.getState().rows.slice(0,500) : (useDataGridStore.setState({ rows: Array.from({ length: 500 }, (_, i) => ({ id: i + 1, name: `Employee ${i + 1}`, email: `employee${i + 1}@example.com`, department: ['Engineering','Marketing','Sales','HR'][i % 4], salary: 45000 + (i % 60) * 1000 })) }), useDataGridStore.getState().rows.slice(0,500)))(),
    columnDefs: basicColumnDefs,
    viewportBasedRows: true,
    viewportOffset: 100,
    enablePagination: true,
    pageSize: 25,
    enableSorting: true,
    enableFiltering: true,
    getRowHeight: (params: { data?: Record<string, unknown>; node?: { id?: string } }) => {
      // Dynamic row height based on data
      if (params.data?.department === 'Engineering') {
        return 60; // Taller rows for Engineering
      } else if (params.data?.department === 'Marketing') {
        return 40; // Shorter rows for Marketing
      }
      return 50; // Default height
    },
    loadableRows: 5,
  },
  parameters: {
    docs: {
      description: {
        story: 'DataGrid with dynamic row heights using AG Grid\'s built-in getRowHeight callback. Rows can have different heights based on data content.',
      },
    },
  },
};

export const LargeDataset: Story = {
  args: {
    dataTestId: 'data-grid-large',
    // rowData from zustand store (first 500 rows)
    rowData: (() => {
      const store = useDataGridStore.getState();
      if (store.rows.length === 0) {
        const rows = Array.from({ length: 500 }, (_, index) => ({
          id: index + 1,
          name: `Employee ${index + 1}`,
          email: `employee${index + 1}@example.com`,
          age: 22 + (index % 45),
          department: ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations', 'Legal', 'IT'][index % 8],
          salary: 45000 + (index % 60) * 1000,
          status: ['Active', 'Inactive', 'Pending', 'On Leave'][index % 4],
          location: ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Seattle', 'Boston', 'Miami', 'Denver'][index % 8],
          joinDate: new Date(2018 + (index % 6), index % 12, (index % 28) + 1).toISOString().split('T')[0],
          manager: `Manager ${Math.floor(index / 10) + 1}`,
          phone: `+1-555-${String(index).padStart(4, '0')}`,
          experience: Math.floor(index % 20) + 1,
          performance: ['Excellent', 'Good', 'Average', 'Needs Improvement'][index % 4],
          lastReview: new Date(2023 + (index % 2), index % 12, (index % 28) + 1).toISOString().split('T')[0],
          projects: Math.floor(index % 15) + 1,
          skills: ['JavaScript', 'Python', 'Java', 'React', 'Angular', 'Vue', 'Node.js', 'SQL'][index % 8],
          certifications: Math.floor(index % 8),
          team: ['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon'][index % 5],
          office: ['Main Office', 'Branch A', 'Branch B', 'Remote'][index % 4],
          clearance: ['Public', 'Internal', 'Confidential', 'Secret'][index % 4],
          workHours: 35 + (index % 10),
          overtime: Math.floor(index % 20),
          bonus: Math.floor((index % 30) * 1000),
          stockOptions: Math.floor(index % 1000),
          benefits: ['Health', 'Dental', 'Vision', '401k', 'PTO'][index % 5],
        }));
        useDataGridStore.setState({ rows });
        return rows;
      }
      return store.rows.slice(0, 500);
    })(),
    columnDefs: [
      { field: 'id', headerName: 'ID', width: 80, filter: 'agNumberColumnFilter' },
      { field: 'name', headerName: 'Name', width: 150, filter: 'agTextColumnFilter' },
      { field: 'email', headerName: 'Email', width: 200, filter: 'agTextColumnFilter' },
      { field: 'age', headerName: 'Age', width: 80, filter: 'agNumberColumnFilter' },
      { field: 'department', headerName: 'Department', width: 120, filter: 'agTextColumnFilter' },
      { field: 'salary', headerName: 'Salary', width: 120, filter: 'agNumberColumnFilter', valueFormatter: (params) => `$${params.value.toLocaleString()}` },
      { field: 'status', headerName: 'Status', width: 100, filter: 'agTextColumnFilter' },
      { field: 'location', headerName: 'Location', width: 120, filter: 'agTextColumnFilter' },
      { field: 'joinDate', headerName: 'Join Date', width: 120, filter: 'agDateColumnFilter' },
      { field: 'manager', headerName: 'Manager', width: 120, filter: 'agTextColumnFilter' },
      { field: 'phone', headerName: 'Phone', width: 140, filter: 'agTextColumnFilter' },
      { field: 'experience', headerName: 'Experience', width: 100, filter: 'agNumberColumnFilter' },
      { field: 'performance', headerName: 'Performance', width: 130, filter: 'agTextColumnFilter' },
      { field: 'lastReview', headerName: 'Last Review', width: 120, filter: 'agDateColumnFilter' },
      { field: 'projects', headerName: 'Projects', width: 100, filter: 'agNumberColumnFilter' },
      { field: 'skills', headerName: 'Skills', width: 120, filter: 'agTextColumnFilter' },
      { field: 'certifications', headerName: 'Certifications', width: 130, filter: 'agNumberColumnFilter' },
      { field: 'team', headerName: 'Team', width: 100, filter: 'agTextColumnFilter' },
      { field: 'office', headerName: 'Office', width: 120, filter: 'agTextColumnFilter' },
      { field: 'clearance', headerName: 'Clearance', width: 120, filter: 'agTextColumnFilter' },
      { field: 'workHours', headerName: 'Work Hours', width: 120, filter: 'agNumberColumnFilter' },
      { field: 'overtime', headerName: 'Overtime', width: 100, filter: 'agNumberColumnFilter' },
      { field: 'bonus', headerName: 'Bonus', width: 120, filter: 'agNumberColumnFilter', valueFormatter: (params) => `$${params.value.toLocaleString()}` },
      { field: 'stockOptions', headerName: 'Stock Options', width: 130, filter: 'agNumberColumnFilter' },
      { field: 'benefits', headerName: 'Benefits', width: 120, filter: 'agTextColumnFilter' },
    ],
    viewportBasedRows: true,
    viewportOffset: 100,
    enablePagination: true,
    pageSize: 50,
    enableSorting: true,
    enableFiltering: true,
    enableColumnResize: true,
    enableRowSelection: true,
    rowSelection: 'multiple',
    loadableRows: 5,
  },
  parameters: {
    docs: {
      description: {
        story: 'DataGrid with large dataset (5000 rows, 25 columns) to demonstrate performance and scrolling.',
      },
    },
  },
};

export const LoadingState: Story = {
  args: {
    dataTestId: 'data-grid-loading',
    loading: true,
    columnDefs: basicColumnDefs,
    rowData: [],
    noRowsMessage: '',
    viewportBasedRows: true,
    viewportOffset: 100,
    loadableRows: 5,
    enableSearch: false,
  },
};

export const NoData: Story = {
  args: {
    dataTestId: 'data-grid-no-data',
    rowData: [],
    columnDefs: basicColumnDefs,
    viewportBasedRows: true,
    viewportOffset: 100,
    noRowsMessage: 'No employees found',
    loadableRows: 5,
  },
  parameters: {
    docs: {
      description: {
        story: 'DataGrid with no data, showing custom message.',
      },
    },
  },
};

// Editable DataGrid Demo Component
const EditableDataGridDemo = () => {
  const [data, setData] = useState(() => {
    const s = useDataGridStore.getState();
    if (!s.rows.length) useDataGridStore.setState({ rows: Array.from({ length: 500 }, (_, i) => ({ id: i + 1, name: `Employee ${i + 1}`, email: `employee${i + 1}@example.com`, department: ['Engineering','Marketing','Sales','HR'][i % 4], salary: 45000 + (i % 60) * 1000 })) });
    return useDataGridStore.getState().rows.slice(0, 500);
  });

  const handleCellValueChanged = (event: { data: Record<string, unknown>; colDef: ColDef; newValue: unknown; oldValue: unknown }) => {
    
    // Update the data with the new value
    setData(prevData => 
      prevData.map(item => 
        item.id === event.data.id 
          ? { ...item, [event.colDef.field as string]: event.newValue }
          : item
      )
    );
    
    // Show a toast or notification
    alert(`Updated ${event.colDef.field} to: ${event.newValue}`);
  };

  return (
    <div>
      <div style={{ marginBottom: '16px', padding: '12px', backgroundColor: '#f0f9ff', border: '1px solid #0ea5e9', borderRadius: '6px' }}>
        <strong>📝 Editable DataGrid:</strong> Click any cell to edit. All edits are saved automatically.
      </div>
      <DataGrid
        dataTestId="data-grid-editable"
        rowData={data}
        columnDefs={basicColumnDefs}
        viewportBasedRows
        viewportOffset={100}
        loadableRows={5}
        enablePagination={false}      // Use minimal defaults
        enableSorting={false}        // Use minimal defaults
        enableFiltering={false}       // Use minimal defaults
        enableColumnResize={false}    // Use minimal defaults
        enableColumnMoving={false}    // Use minimal defaults
        enableRowHover={true}         // Keep hover for better UX
        enableSearch={false}          // Use minimal defaults
        editable={true}               // Keep editable functionality
        onCellValueChanged={handleCellValueChanged}
      />
    </div>
  );
};

export const Editable: Story = {
  args: {
    enablePagination: false,
    enableSorting: false,
    editable: true,
    searchPlaceholder: "",
    enableSearch: false,
    loadableRows: 5,
  },

  render: () => <EditableDataGridDemo />,

  parameters: {
    docs: {
      description: {
        story: 'DataGrid with editable cells. Click any cell to edit its value. All changes are automatically saved and you can see the updated data in real-time.',
      },
    },
  }
};


export const ColorCustomization: Story = {
  args: {
    dataTestId: 'data-grid-color-customization',
    rowData: (() => useDataGridStore.getState().rows.length ? useDataGridStore.getState().rows.slice(0,500) : (useDataGridStore.setState({ rows: Array.from({ length: 500 }, (_, i) => ({ id: i + 1, name: `Employee ${i + 1}`, email: `employee${i + 1}@example.com`, department: ['Engineering','Marketing','Sales','HR'][i % 4], salary: 45000 + (i % 60) * 1000 })) }), useDataGridStore.getState().rows.slice(0,500)))(),
    columnDefs: basicColumnDefs,
    viewportBasedRows: true,
    viewportOffset: 100,
    headerColor: "#b59b9b",      // Blue header
    hoverColor: "#e9e2e2",       // Light blue hover
    cellEditColor: "#c5b2b2",     // Green cell edit
    enablePagination: false,      // Use default minimal settings
    enableSorting: false,        // Use default minimal settings
    enableFiltering: false,       // Use default minimal settings
    enableColumnResize: false,    // Use default minimal settings
    enableColumnMoving: false,    // Use default minimal settings
    enableRowHover: true,         // Keep hover for color demo
    enableSearch: false,          // Use default minimal settings
    editable: true,               // Keep editable for color demo
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onCellValueChanged: (event) => {
    },
    loadableRows: 5,
  },
  parameters: {
    docs: {
      description: {
        story: 'Minimal DataGrid with color customization demo. Shows header, hover, and cell edit colors with default minimal settings (no search, filters, sorting, or pagination). Use the controls below to change colors in real-time!',
      },
    },
  },
};

export const WithColumnMoving: Story = {
  args: {
    dataTestId: 'data-grid-column-moving',
    rowData: (() => useDataGridStore.getState().rows.length ? useDataGridStore.getState().rows.slice(0,500) : (useDataGridStore.setState({ rows: Array.from({ length: 500 }, (_, i) => ({ id: i + 1, name: `Employee ${i + 1}`, email: `employee${i + 1}@example.com`, department: ['Engineering','Marketing','Sales','HR'][i % 4], salary: 45000 + (i % 60) * 1000 })) }), useDataGridStore.getState().rows.slice(0,500)))(),
    columnDefs: basicColumnDefs,
    viewportBasedRows: true,
    viewportOffset: 100,
    enableColumnMoving: true,  // Explicitly enable column moving
    enableRowHover: true,     // Keep hover for better UX
    enablePagination: false,  // Use minimal defaults for other features
    enableSorting: false,     // Use minimal defaults for other features
    enableFiltering: false,   // Use minimal defaults for other features
    enableSearch: false,      // Use minimal defaults for other features
    editable: false,
    loadableRows: 5,
  },
  parameters: {
    docs: {
      description: {
        story: 'DataGrid with column moving enabled. You can drag and reorder columns by their headers. All other features use minimal defaults (no search, filters, sorting, or pagination).',
      },
    },
  },
};

export const withCheckboxAndColumnColour: Story = {
  args: {
    dataTestId: 'data-grid-checkbox',

    // Only 5 rows to demonstrate small dataset
    rowData: (() => { const s = useDataGridStore.getState(); if (!s.rows.length) useDataGridStore.setState({ rows: Array.from({ length: 500 }, (_, i) => ({ id: i + 1, name: `Employee ${i + 1}`, email: `employee${i + 1}@example.com`, department: ['Engineering','Marketing','Sales','HR'][i % 4], salary: 45000 + (i % 60) * 1000 })) }); return useDataGridStore.getState().rows.slice(0,5); })(),

    columnDefs: basicColumnDefs,
    enableCheckbox: true,

    // Default black
    textColor: "",

    columnTextColors: {
      name: "#2563eb", // Blue for name column
      email: "#dc2626", // Red for email column
      department: "#059669", // Green for department column
    },

    columnAlignments: {
      id: 'center',
      name: 'left',
      email: 'left',
      department: 'right',
      salary: 'right',
    },

    // Enable dynamic height
    viewportBasedRows: true,
    viewportOffset: 100,

    enableRowHover: true,
    enablePagination: false,
    enableSorting: false,
    enableFiltering: false,

    // Enable search to test cutoff fix
    enableSearch: true,

    searchPlaceholder: 'Search employees...',
    enableColumnResize: true,
    enableColumnMoving: false,
    editable: false,
    visibleRows: 5,

    // Explicitly suppress cell focus to prevent borders on click
    gridOptions: {
      suppressCellFocus: true,
    },
    loadableRows: 5,
  },
  parameters: {
    docs: {
      description: {
        story: 'DataGrid with checkbox selection showing 5 rows. When search is enabled, the dynamic height adjusts to ensure the horizontal scrollbar is always visible below the content.',
      },
    },
  },
};

// Test story with more rows to show dynamic scaling
export const WithCheckboxLargeDataset: Story = {
  args: {
    dataTestId: 'data-grid-checkbox-large',
    // use zustand store rows (first 500)
    rowData: (() => {
      const store = useDataGridStore.getState();
      if (store.rows.length === 0) {
        const rows = Array.from({ length: 500 }, (_, index) => ({
          id: index + 1,
          name: `Employee ${index + 1}`,
          email: `employee${index + 1}@example.com`,
          department: ['Engineering', 'Marketing', 'Sales', 'HR'][index % 4],
          salary: 45000 + (index % 60) * 1000,
        }));
        useDataGridStore.setState({ rows });
        return rows;
      }
      return store.rows.slice(0, 500);
    })(),
    columnDefs: basicColumnDefs,
    enableCheckbox: true,
    textColor: "",
    columnTextColors: {
      name: "#2563eb",
      email: "#dc2626",
      department: "#059669",
    },
    columnAlignments: {
      id: 'center',
      name: 'left',
      email: 'left',
      department: 'right',
      salary: 'right',
    },
    dynamicHeight: false, // Enable dynamic height to show space with scrollbars
    enableRowHover: true,
    enablePagination: true,
    pageSize: 20, // Example of large dataset with pagination
    viewportBasedRows: true,
    viewportOffset: 100,

    // Explicitly suppress cell focus to prevent borders on click
    gridOptions: {
      suppressCellFocus: true,
    },
    loadableRows: 5,
  },
  parameters: {
    docs: {
      description: {
        story: 'DataGrid with checkbox selection showing full dataset (15 rows). Dynamic height with extra space after last row when search is enabled. All rows visible with scrollbars maintained.',
      },
    },
  },
};

// New story: Demonstrate per-column alignment via columnAlignments prop
export const WithColumnAlignment: Story = {
  args: {
    dataTestId: 'data-grid-column-alignment',
    rowData: (() => { 
      const r = useDataGridStore.getState().rows; 
      if (!r.length) {
        useDataGridStore.setState({ 
          rows: Array.from({ length: 20 }, (_, i) => ({ 
            id: i + 1, 
            name: `Employee ${i + 1}`, 
            email: `employee${i + 1}@example.com`, 
            department: ['Engineering','Marketing','Sales','HR'][i % 4], 
            salary: 45000 + (i % 60) * 1000 
          })) 
        }); 
      }
      return useDataGridStore.getState().rows.slice(0, 10); 
    })(),
    columnDefs: [
      { field: 'id', headerName: 'ID' },
      { field: 'name', headerName: 'Employee Name' },
      { field: 'email', headerName: 'Email Address' },
      { field: 'department', headerName: 'Department' },
      { field: 'salary', headerName: 'Salary', valueFormatter: (params) => `$${params.value.toLocaleString()}` },
    ],
    visibleRows: 5,
    enablePagination: false,
    enableSorting: false,
    enableFiltering: false,
    enableColumnResize: true,
    enableColumnMoving: false,
    textColor: "",
    columnTextColors: {},
    columnAlignments: {
      id: 'right',        // ID column: right-aligned (both header and cells)
      name: 'left',       // Name column: left-aligned (default, shown for clarity)
      email: 'center',    // Email column: center-aligned (both header and cells)
      department: 'left', // Department column: left-aligned
      salary: 'right',    // Salary column: right-aligned (both header and cells)
    },
    loadableRows: 5,
  },
  parameters: {
    docs: {
      description: {
        story: 'DataGrid demonstrating per-column alignment using the columnAlignments prop. Both headers and cell content are aligned according to the specified alignment. In this example: ID and Salary columns are right-aligned, Email is center-aligned, and Name/Department are left-aligned. Columns without explicit alignment default to left.',
      },
    },
  },
};

export const WithLazyLoading: Story = {
  args: {
    dataTestId: 'data-grid-lazy-loading',

    columnDefs: lazyLoadingColumnDefs,

    loadableRows: 5,
    viewportBasedRows: true,
    viewportOffset: 100,

    // Important: rowData must be undefined for datasource to work
    rowData: undefined,

    gridOptions: {
      datasource: {
        rowCount: undefined,
        getRows: (params: IGetRowsParams) => {
          const storeRows = useDataGridStore.getState().rows.length ? useDataGridStore.getState().rows : (() => { useDataGridStore.setState({ rows: Array.from({ length: 500 }, (_, i) => ({ id: i + 1, name: `Employee ${i + 1}`, email: `employee${i + 1}@example.com`, department: ['Engineering','Marketing','Sales','HR'][i % 4], salary: 45000 + (i % 60) * 1000 })) }); return useDataGridStore.getState().rows; })();
          setTimeout(() => {
            const rowsThisPage = storeRows.slice(params.startRow, params.endRow);
            const lastRow = params.endRow >= storeRows.length ? storeRows.length : -1;
            params.successCallback(rowsThisPage, lastRow);
          }, 100);
        },
      } as IDatasource,
    },

    enableCheckbox: true,
    columnTextColors: {},
    enableColumnResize: true,
    columnAlignments: {
      name: 'left',
      email: 'center',
      department: 'right',
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'DataGrid with lazy loading (infinite scroll). It loads visibleRows (5) on initial render, then fetches more rows in chunks per `loadableRows` as you scroll.',
      },
    },
  },
};

export const WithViewportBasedRows: Story = {
  args: {
    dataTestId: 'data-grid-viewport-based',
    rowData: (() => {
      const store = useDataGridStore.getState();
      if (store.rows.length === 0) {
        const rows = Array.from({ length: 500 }, (_, index) => ({
          id: index + 1,
          name: `Employee ${index + 1}`,
          email: `employee${index + 1}@example.com`,
          department: ['Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations'][index % 6],
          salary: 45000 + (index % 60) * 1000,
          status: ['Active', 'Inactive', 'Pending'][index % 3],
        }));
        useDataGridStore.setState({ rows });
        return rows;
      }
      return store.rows.slice(0, 500);
    })(),
    columnDefs: basicColumnDefs,
    viewportBasedRows: true,
    viewportOffset: 100, // Account for Storybook UI and padding
    minViewportRows: 5,
    maxViewportRows: 20,
    enableSearch: true,
    searchPlaceholder: 'Search employees...',
    enablePagination: false,
    enableSorting: true,
    enableFiltering: false,
    enableColumnResize: true,
    enableRowHover: true,
    loadableRows: 5,
  },
  parameters: {
    docs: {
      description: {
        story: 'DataGrid with viewport-based row calculation. The number of visible rows automatically adjusts based on the screen/viewport height. Resize your browser window to see the grid adapt. The viewportOffset accounts for headers, footers, and other UI elements. minViewportRows and maxViewportRows set constraints on the calculated row count.',
      },
    },
  },
};

// Sample data with missing mandatory fields
// employeeDataWithMissingFields is now imported from dataGridStore

export const WithMandatoryFields: Story = {
  args: {
    dataTestId: 'data-grid-mandatory-fields',
    rowData: employeeDataWithMissingFields,
    columnDefs: basicColumnDefs,
    mandatoryFields: ['name', 'email'],
    viewportBasedRows: true,
    viewportOffset: 100,
    minViewportRows: 5,
    maxViewportRows: 20,
  },
  parameters: {
    docs: {
      description: {
        story: 'Highlights rows with missing mandatory fields. In this example, `name` and `email` are required. Rows with empty, null, or undefined values in these fields are highlighted in red.',
      },
    },
  },
};


export const WithRowFocus: Story = {
  args: {
    dataTestId: 'data-grid-row-focus',
    rowData: employeeData.slice(0, 10),
    columnDefs: basicColumnDefs,
    enableRowFocus: true,
    viewportBasedRows: true,
    viewportOffset: 100,
    minViewportRows: 5,
  }};

// employeeDataWithHighlightColumn is now imported from dataGridStore

const highlightColumnDefs: ColDef[] = [
  { field: 'id', headerName: 'ID', width: 80 },
  { field: 'name', headerName: 'Name', width: 150 },
  { field: 'email', headerName: 'Email', width: 200 },
  { field: 'department', headerName: 'Department', width: 120 },
  { 
    field: 'isActive', 
    headerName: 'Is Active', 
    width: 100, 
    cellRenderer: null, // Prevent AG Grid from auto-rendering boolean as checkbox
    valueFormatter: (params) => params.value === true ? 'Yes' : params.value === false ? 'No' : 'N/A' 
  },
  { 
    field: 'isUrgent', 
    headerName: 'Is Urgent', 
    width: 100, 
    cellRenderer: null, // Prevent AG Grid from auto-rendering boolean as checkbox
    valueFormatter: (params) => params.value === true ? 'Yes' : params.value === false ? 'No' : 'N/A' 
  },
  { field: 'status', headerName: 'Status', width: 100 },
];

export const WithHighlightColumn: Story = {
  args: {
    dataTestId: 'data-grid-highlight-column',
    rowData: employeeDataWithHighlightColumn,
    columnDefs: highlightColumnDefs,
    highlightColumn: 'isActive',
    highlightColumnColor: '#FEF2F2',
    viewportBasedRows: true,
    viewportOffset: 100,
    minViewportRows: 5,
    maxViewportRows: 20,
  },
  parameters: {
    docs: {
      description: {
        story: 'Highlights rows where the specified column has a `true` value. A red warning icon (AlertTriangle) appears in the first scrollable column for rows with `true` values, matching the behavior of mandatory fields. Rows with `false`, `null`, `undefined`, or any other value are not highlighted. Use the controls to change the `highlightColumn` prop to test different columns (e.g., "isActive" or "isUrgent").',
      },
    },
  },
};
// progressData is now imported from dataGridStore

const progressColumnDefs: ColDef[] = [
  { field: 'uploadDate', headerName: 'Upload Date', width: 120 },
  { field: 'uploadedBy', headerName: 'Uploaded By', width: 150 },
  { field: 'stage', headerName: 'Stage', width: 120 },
  // Progress column will be inserted between stage and status
  { field: 'status', headerName: 'Status', width: 120 },
];

type ProgressStoryArgs = Story['args'] & {
  progressLabelSize?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl';
  barHeight?: number;
  barWidth?: string;
  progressBarColor?: string;
  progressBarErrorColor?: string;
  progressBarBackgroundColor?: string;
};

const defaultProgressArgs: ProgressStoryArgs = {
  dataTestId: 'data-grid-progress-bars',
  rowData: progressData,
  columnDefs: progressColumnDefs,
  // Default values for progress bar customization
  progressLabelSize: 'xs',
  barHeight: 5,
  barWidth: '100%',
  viewportBasedRows: true,
  viewportOffset: 100,
  minViewportRows: 5,
  maxViewportRows: 20,
  enablePagination: false,
  enableSorting: false,
  enableFiltering: false,
  enableColumnResize: true,
  enableColumnMoving: false,
  enableRowHover: true,
  enableSearch: false,
  actionsColumnPinned: false,
};

export const WithProgressBars: Story = {
  args: defaultProgressArgs as Story['args'],
  render: (rawArgs) => {
    const args = rawArgs as ProgressStoryArgs;
    // Define actions the same way as WithActions story
    const actions = [
      {
        label: 'View Details',
        icon: <Eye size={16} />,
        onClick: (rowData: Record<string, unknown>) => {
          alert(`Viewing details for upload by ${rowData.uploadedBy}`);
        }
      },
      {
        label: 'Retry',
        icon: <Edit size={16} />,
        onClick: (rowData: Record<string, unknown>) => {
          alert(`Retrying upload by ${rowData.uploadedBy}`);
        }
      },
      {
        label: 'Delete',
        icon: <Trash2 size={16} />,
        onClick: (rowData: Record<string, unknown>) => {
          if (confirm(`Are you sure you want to delete upload by ${rowData.uploadedBy}?`)) {
            alert(`Deleted upload by ${rowData.uploadedBy}`);
          }
        }
      }
    ];
    // Build progress column configuration dynamically from the control values
    const {
      progressLabelSize = 'xs',
      barHeight = 5,
      barWidth = '100%',
      progressBarColor = '#6b7280',
      progressBarErrorColor = '#ef4444',
      progressBarBackgroundColor = '#e5e7eb',
      ...dataGridProps
    } = args;
    const typedDataGridProps = dataGridProps as DataGridProps;

    // Build progress column configuration dynamically from the control values
    // This uses the actual DataGrid progressColumns prop instead of duplicating the logic
    const progressColumns: DataGridProps['progressColumns'] = [{
      field: 'status', // Field value will be used for variant lookup (like Badge)
      headerName: 'Progress',
      currentField: 'processed', // Field name for current value
      totalField: 'total', // Field name for total value
      resizeable: true,
      width: 100,
      insertAfterField: 'stage', // Insert progress column after 'stage', before 'status'
      formatLabel: (current: number, total: number) => `${current}/${total} records`,
      // Progress variants - maps field values to ProgressBar configurations (like badgeVariants)
      progressVariants: {
        'In Progress': {
          color: progressBarColor,
          labelColor: '#374151', // gray-700
          labelSize: progressLabelSize,
          barHeight: barHeight,
          barWidth: barWidth,
          barBackgroundColor: progressBarBackgroundColor,
        },
        'Waiting': {
          color: progressBarColor,
          labelColor: '#374151', // gray-700
          labelSize: progressLabelSize,
          barHeight: barHeight,
          barWidth: barWidth,
          barBackgroundColor: progressBarBackgroundColor,
        },
        'Error': {
          color: progressBarErrorColor,
          labelColor: '#374151', // gray-700
          labelSize: progressLabelSize,
          barHeight: barHeight,
          barWidth: barWidth,
          barBackgroundColor: progressBarBackgroundColor,
        },
      },
      // Default variant when field value doesn't match any variant
      defaultVariant: {
        color: progressBarColor,
        labelColor: '#374151', // gray-700
        labelSize: progressLabelSize,
        barHeight: barHeight,
        barWidth: barWidth,
        barBackgroundColor: progressBarBackgroundColor,
      },
    }];

    return (
      <DataGrid
        {...typedDataGridProps}
        progressColumns={progressColumns}
        actions={actions}
        actionsColumnPinned={false}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'This story demonstrates two features: row focus and progress bars. For row focus, click on a row to see it highlighted with a border; the color can be customized using the `rowFocusBorderColor` prop. For progress bars, the progress column displays the current/total records with a visual progress bar. Progress bars automatically change color to red when the status field contains "Error". Use the controls in the "Progress Bar Customization" section to customize the label color, label size, bar height, bar width, bar color, error color, and background color in real-time using color pickers and other interactive controls.',
      },
    },
  },
};