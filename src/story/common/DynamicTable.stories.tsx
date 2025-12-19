/**
 * DynamicTable Stories
 * 
 * Storybook stories for the DynamicTable component showcasing:
 * - Custom field components inside cells (OutlineInput, OutlineDropdown, etc.)
 * - Any row data structure
 * - Lucid icons in cells
 * - Full customization from external projects
 * 
 * @module DynamicTable.stories
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import DynamicTable, { DynamicColumnDef, SummaryRow } from '../../components/common/DynamicTable';
import React, { useState } from 'react';
import { Trash2, Plus, Edit, Eye, TrendingDown } from 'lucide-react';
import Button from '../../components/common/Button';
import OutlineInput from '../../components/common/OutlineInput';
import OutlineDropdown from '../../components/common/OutlineDropdown';
import OutlineTextarea from '../../components/common/OutlineTextarea';
import Toggle from '../../components/common/Toggle';
import Badge from '../../components/common/Badge';

const meta: Meta<typeof DynamicTable> = {
  title: 'components/DynamicTable',
  component: DynamicTable,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A flexible, generic table component that accepts any custom components in cells, any row data structure, and any Lucid icons. Perfect for building custom tables from external projects.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: '100%', padding: '20px', maxWidth: '1400px' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    data: {
      control: 'object',
      description: 'Array of row data objects with any structure',
    },
    columns: {
      control: 'object',
      description: 'Column definitions with custom cell renderers',
    },
    rowHeight: {
      control: 'number',
      description: 'Row height in pixels',
    },
    headerHeight: {
      control: 'number',
      description: 'Header height in pixels',
    },
  },
};

export default meta;

type Story = StoryObj<typeof DynamicTable>;

// Sample data for commission split hierarchy (matching EditPolicy.tsx structure)
interface CommissionSplitRow {
  id: string;
  order: number;
  role: string;
  name: string;
  dollarAmount: number;
  percentRetained: number;
}

const initialCommissionSplitData: CommissionSplitRow[] = [
  { id: '1', order: 1, role: 'Agency', name: 'Main Line Business', dollarAmount: 5.64, percentRetained: 66.0 },
  { id: '2', order: 2, role: 'Sales Leader', name: '', dollarAmount: 1.70, percentRetained: 20.0 },
  { id: '3', order: 3, role: 'Agent', name: '', dollarAmount: 1.19, percentRetained: 14.0 },
];

// Role options for dropdown
const roleOptions = [
  { value: 'Agency', label: 'Agency' },
  { value: 'Sales Leader', label: 'Sales Leader' },
  { value: 'Agent', label: 'Agent' },
];

// Name options based on role
const getNameOptions = (role: string) => {
  if (role === 'Agency') {
    return [
      { value: 'Main Line Business', label: 'Main Line Business' },
    ];
  } else if (role === 'Sales Leader' || role === 'Agent') {
    return [
      { value: 'John Doe', label: 'John Doe' },
      { value: 'Jane Smith', label: 'Jane Smith' },
      { value: 'Bob Johnson', label: 'Bob Johnson' },
    ];
  }
  return [];
};

/**
 * Commission Split Hierarchy Demo
 * Demonstrates using DynamicTable with OutlineDropdown and OutlineInput components
 * matching the structure from EditPolicy.tsx
 */
const CommissionSplitHierarchyDemo = (args: React.ComponentProps<typeof DynamicTable>) => {
  const [data, setData] = useState<CommissionSplitRow[]>(initialCommissionSplitData);

  const handleCellValueChange = (rowId: string | number, field: string, value: unknown) => {
    setData(prev => prev.map(row => {
      if (row.id === String(rowId)) {
        return { ...row, [field]: value };
      }
      return row;
    }));
  };

  const handleDelete = (id: string) => {
    setData(prev => {
      const filtered = prev.filter(row => row.id !== id);
      // Reorder remaining splits
      return filtered.map((row, index) => ({ ...row, order: index + 1 }));
    });
  };

  const handleAdd = () => {
    const newOrder = data.length + 1;
    setData(prev => [...prev, {
      id: Date.now().toString(),
      order: newOrder,
      role: '',
      name: '',
      dollarAmount: 0,
      percentRetained: 0,
    }]);
  };

  const columns: DynamicColumnDef[] = [
    {
      field: 'order',
      headerName: 'Order',
      width: 80,
      alignment: 'left',
      cellRenderer: (value) => (
        <div className="text-sm font-medium text-gray-900">{value as number}</div>
      ),
    },
    {
      field: 'role',
      headerName: 'Role',
      width: 180,
      alignment: 'left',
      headerRenderer: () => (
        <div className="flex items-center gap-2">
          {/* <GitBranch className="w-4 h-4 text-gray-600" /> */}
          <span>Role</span>
        </div>
      ),
      cellRenderer: (value, rowData) => {
        const rowId = rowData.id as string | number;
        return (
          <OutlineDropdown
            dataTestId={`split-role-${rowId}`}
            options={roleOptions}
            value={value as string}
            onChange={(val) => {
              const newValue = Array.isArray(val) ? val[0] : val;
              handleCellValueChange(rowId, 'role', newValue);
              // Clear name when role changes
              if (newValue !== value) {
                handleCellValueChange(rowId, 'name', '');
              }
            }}
            placeholder="Select role"
            size="sm"
            className="w-full"
          />
        );
      },
    },
    {
      field: 'name',
      headerName: 'Name',
      width: 200,
      alignment: 'left',
      cellRenderer: (value, rowData) => {
        const role = rowData.role as string;
        const nameOptions = getNameOptions(role);
        const rowId = rowData.id as string;
        return (
          <OutlineDropdown
            dataTestId={`split-name-${rowId}`}
            options={nameOptions}
            value={value as string}
            onChange={(val) => {
              const newValue = Array.isArray(val) ? val[0] : val;
              handleCellValueChange(rowId, 'name', newValue);
            }}
            placeholder={role === 'Agency' ? 'Main Line Business' : 'Select agent...'}
            size="sm"
            className="w-full"
            disabled={role === 'Agency' && value === 'Main Line Business'}
          />
        );
      },
    },
    {
      field: 'dollarAmount',
      headerName: '$',
      width: 120,
      alignment: 'left',
      cellRenderer: (value, rowData) => {
        const rowId = rowData.id as string;
        return (
          <div className="flex justify-end">
            <OutlineInput
              dataTestId={`split-dollar-${rowId}`}
              type="number"
              step="0.01"
              value={(value as number).toString()}
              onChange={(e) => handleCellValueChange(rowId, 'dollarAmount', parseFloat(e.target.value) || 0)}
              size="sm"
              className="w-24 text-right"
            />
          </div>
        );
      },
    },
    {
      field: 'percentRetained',
      headerName: '% Retained',
      width: 130,
      alignment: 'left',
      cellRenderer: (value, rowData) => {
        const rowId = rowData.id as string;
        return (
          <div className="flex justify-end">
            <OutlineInput
              dataTestId={`split-percent-${rowId}`}
              type="number"
              step="0.1"
              value={(value as number).toString()}
              onChange={(e) => handleCellValueChange(rowId, 'percentRetained', parseFloat(e.target.value) || 0)}
              size="sm"
              className="w-24 text-right"
            />
          </div>
        );
      },
    },
    {
      field: 'Actions',
      headerName: '',
      width: 100,
      alignment: 'left',
      cellRenderer: (value, rowData) => (
        <div className="flex justify-start">
          <button
            data-testid={`delete-split-${rowData.id}`}
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(rowData.id as string);
            }}
            className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded transition-colors action-button"
            aria-label="Delete split"
            style={{ cursor: 'pointer' }}
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  // Calculate totals
  const totalDollarAmount = data.reduce((sum, split) => sum + split.dollarAmount, 0);
  // const totalPercentRetained = data.reduce((sum, split) => sum + split.percentRetained, 0);
  const targetDollarAmount = 8.50; // Example target value

  // Single summary row with Total and Target in specific columns
  // Total: $8.50 in dollarAmount column, Target: $8.50 in percentRetained column
  const summaryRows: SummaryRow[] = [
    {
      values: {
        dollarAmount: (
          <span className="font-semibold text-gray-700">
            Total: <span className="text-green-600">${totalDollarAmount.toFixed(2)}</span>
          </span>
        ),
        percentRetained: (
          <span className="font-normal text-gray-400">
            Target: <span className="text-gray-400">${targetDollarAmount.toFixed(2)}</span>
          </span>
        ),
      },
    },
  ];

  return (
    <div className="space-y-4">
      <DynamicTable
        {...args}
        data={data as unknown as Record<string, unknown>[]}
        columns={columns}
        onCellValueChange={handleCellValueChange}
        getRowId={(params) => params.data.id as string}
        summaryRows={summaryRows}
        headerBackgroundColor={args.headerBackgroundColor ?? '#ffffff'}
        headerIcon={<TrendingDown className="w-6 h-7 text-gray-900" />}
        headerTitle="Commission Split Hierarchy"
        headerSubtitle="Define how commission flows through the sales hierarchy."
        headerAction={
          <Button
            dataTestId="add-split-button"
            variant="outline"
            onClick={handleAdd}
            leftElement={<Plus className="w-4 h-4 " />}
            primaryColor="#e06500"
            primaryHoverColor="#d65a00"
            backgroundColor="#ffffff"
            className="h-8 w-27 px-0.5 flex items-center justify-center"
          >
            Add Split
          </Button>
        }
        headerBorderColor={args.headerBorderColor ?? '#e5e7eb'}
        rowBorderColor={args.rowBorderColor ?? '#f3f4f6'}
        hoverBackgroundColor={args.hoverBackgroundColor ?? '#f9fafb'}
        rowHeight={args.rowHeight ?? 80}
        headerHeight={args.headerHeight ?? 48}
      />
    </div>
  );
};

export const CommissionSplitHierarchy: Story = {
  render: (args) => <CommissionSplitHierarchyDemo {...args} />,
  args: {
    rowHeight: 80,
    headerHeight: 48,
    headerBackgroundColor: '#ffffff',
    headerBorderColor: '#e5e7eb',
    rowBorderColor: '#f3f4f6',
    hoverBackgroundColor: '#f9fafb',
    summaryFontSize: '14px',
  },
  parameters: {
    docs: {
      description: {
        story: 'Commission split hierarchy table using DynamicTable with OutlineDropdown and OutlineInput components. This matches the structure from EditPolicy.tsx and demonstrates how external projects can use any field components inside table cells.',
      },
    },
  },
};

// Example with icons in cells
interface IconRow {
  id: string;
  name: string;
  status: string;
  actions: string;
}

const iconData: IconRow[] = [
  { id: '1', name: 'Item 1', status: 'active', actions: 'edit' },
  { id: '2', name: 'Item 2', status: 'inactive', actions: 'view' },
  { id: '3', name: 'Item 3', status: 'active', actions: 'delete' },
];

const IconTableDemo = (args: React.ComponentProps<typeof DynamicTable>) => {
  const data = iconData;

  const columns: DynamicColumnDef[] = [
    {
      field: 'name',
      headerName: 'Name',
      width: 200,
      cellRenderer: (value) => (
        <div className="flex items-center gap-2">
          <span>{value as string}</span>
        </div>
      ),
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 150,
      cellRenderer: (value) => {
        const isActive = value === 'active';
        return (
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-green-500' : 'bg-gray-400'}`} />
            <span className="text-sm capitalize">{value as string}</span>
          </div>
        );
      },
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      cellRenderer: (value) => {
        const action = value as string;
        const iconMap: Record<string, React.ReactNode> = {
          edit: <Edit className="w-4 h-4 text-blue-600" />,
          view: <Eye className="w-4 h-4 text-green-600" />,
          delete: <Trash2 className="w-4 h-4 text-red-600" />,
        };
        return (
          <div className="flex items-center justify-center gap-2">
            {iconMap[action] || <span>{action}</span>}
          </div>
        );
      },
      cellStyle: { textAlign: 'center' },
    },
  ];

  return (
    <DynamicTable
      {...args}
      data={data as unknown as Record<string, unknown>[]}
      columns={columns}
      getRowId={(params) => params.data.id as string}
    />
  );
};

export const WithIcons: Story = {
  render: (args) => <IconTableDemo {...args} />,
  args: {
    rowHeight: 60,
    headerHeight: 48,
  },
  parameters: {
    docs: {
      description: {
        story: 'DynamicTable with Lucid icons in cells. Demonstrates how any icon can be used in table cells.',
      },
    },
  },
};

// Example with mixed components
interface MixedRow {
  id: string;
  text: string;
  number: number;
  boolean: boolean;
  date: string;
}

const mixedData: MixedRow[] = [
  { id: '1', text: 'Sample Text', number: 42, boolean: true, date: '2024-01-01' },
  { id: '2', text: 'Another Text', number: 100, boolean: false, date: '2024-02-15' },
];

const MixedComponentsDemo = (args: React.ComponentProps<typeof DynamicTable>) => {
  const [data, setData] = useState<MixedRow[]>(mixedData);

  const handleCellValueChange = (rowId: string | number, field: string, value: unknown) => {
    setData(prev => prev.map(row => {
      if (row.id === String(rowId)) {
        return { ...row, [field]: value };
      }
      return row;
    }));
  };

  const columns: DynamicColumnDef[] = [
    {
      field: 'text',
      headerName: 'Text Input',
      width: 200,
      cellRenderer: (value, rowData) => {
        const rowId = rowData.id as string;
        return (
          <OutlineInput
            value={value as string}
            onChange={(e) => handleCellValueChange(rowId, 'text', e.target.value)}
            size="sm"
            className="w-full"
          />
        );
      },
    },
    {
      field: 'number',
      headerName: 'Number',
      width: 150,
      cellRenderer: (value) => (
        <div className="text-center font-semibold">{value as number}</div>
      ),
      cellStyle: { textAlign: 'center' },
    },
    {
      field: 'boolean',
      headerName: 'Boolean',
      width: 120,
      cellRenderer: (value) => (
        <div className="flex items-center justify-center">
          <input
            type="checkbox"
            checked={value as boolean}
            readOnly
            className="w-4 h-4"
          />
        </div>
      ),
      cellStyle: { textAlign: 'center' },
    },
    {
      field: 'date',
      headerName: 'Date',
      width: 150,
      cellRenderer: (value) => (
        <div className="text-sm">{value as string}</div>
      ),
    },
  ];

  return (
    <DynamicTable
      {...args}
      data={data as unknown as Record<string, unknown>[]}
      columns={columns}
      onCellValueChange={handleCellValueChange}
      getRowId={(params) => params.data.id as string}
    />
  );
};

export const MixedComponents: Story = {
  render: (args) => <MixedComponentsDemo {...args} />,
  args: {
    rowHeight: 60,
    headerHeight: 48,
  },
  parameters: {
    docs: {
      description: {
        story: 'DynamicTable with mixed component types in cells. Shows how different field components can be used together.',
      },
    },
  },
};

// Date Picker Example
interface DateRow {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  status: string;
}

const dateData: DateRow[] = [
  { id: '1', name: 'Project Alpha', startDate: '01/15/2024', endDate: '03/30/2024', status: 'active' },
  { id: '2', name: 'Project Beta', startDate: '02/01/2024', endDate: '04/15/2024', status: 'pending' },
  { id: '3', name: 'Project Gamma', startDate: '03/01/2024', endDate: '05/20/2024', status: 'completed' },
];

const DatePickerDemo = (args: React.ComponentProps<typeof DynamicTable>) => {
  const [data, setData] = useState<DateRow[]>(dateData);

  const handleCellValueChange = (rowId: string | number, field: string, value: unknown) => {
    setData(prev => prev.map(row => 
      row.id === String(rowId) ? { ...row, [field]: value } : row
    ));
  };

  const columns: DynamicColumnDef[] = [
    {
      field: 'name',
      headerName: 'Project Name',
      width: 200,
      cellRenderer: (value) => <span className="font-medium">{value as string}</span>
    },
    {
      field: 'startDate',
      headerName: 'Start Date',
      width: 180,
      cellRenderer: (value, rowData) => {
        const rowId = rowData.id as string;
        return (
          <OutlineInput
            dataTestId={`start-date-${rowId}`}
            type="date"
            value={value as string}
            onChange={(e) => handleCellValueChange(rowId, 'startDate', e.target.value)}
            size="sm"
            className="w-full"
            placeholder="MM/DD/YYYY"
          />
        );
      }
    },
    {
      field: 'endDate',
      headerName: 'End Date',
      width: 180,
      cellRenderer: (value, rowData) => {
        const rowId = rowData.id as string;
        return (
          <OutlineInput
            dataTestId={`end-date-${rowId}`}
            type="date"
            value={value as string}
            onChange={(e) => handleCellValueChange(rowId, 'endDate', e.target.value)}
            size="sm"
            className="w-full"
            placeholder="MM/DD/YYYY"
            calendarAccentColor="#ff6b35"
            calendarSize="md"
          />
        );
      }
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      cellRenderer: (value) => {
        const status = value as string;
        const statusColors: Record<string, string> = {
          active: 'bg-green-100 text-green-800 border-green-200',
          pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
          completed: 'bg-blue-100 text-blue-800 border-blue-200',
        };
        return (
          <Badge
            text={status}
            className={statusColors[status] || 'bg-gray-100 text-gray-800 border-gray-200'}
          />
        );
      }
    }
  ];

  return (
    <DynamicTable
      {...args}
      data={data as unknown as Record<string, unknown>[]}
      columns={columns}
      onCellValueChange={handleCellValueChange}
      getRowId={(params) => params.data.id as string}
    />
  );
};

export const WithDatePickers: Story = {
  render: (args) => <DatePickerDemo {...args} />,
  args: {
    rowHeight: 70,
    headerHeight: 48,
  },
  parameters: {
    docs: {
      description: {
        story: 'DynamicTable with date picker fields using OutlineInput type="date". Demonstrates calendar functionality with custom accent colors and sizes.',
      },
    },
  },
};

// Textarea Example
interface TextareaRow {
  id: string;
  title: string;
  description: string;
  notes: string;
  priority: string;
}

const textareaData: TextareaRow[] = [
  { id: '1', title: 'Task 1', description: 'Initial setup', notes: 'Need to review requirements', priority: 'high' },
  { id: '2', title: 'Task 2', description: 'Implementation', notes: 'In progress', priority: 'medium' },
  { id: '3', title: 'Task 3', description: 'Testing phase', notes: 'Waiting for feedback', priority: 'low' },
];

const TextareaDemo = (args: React.ComponentProps<typeof DynamicTable>) => {
  const [data, setData] = useState<TextareaRow[]>(textareaData);

  const handleCellValueChange = (rowId: string | number, field: string, value: unknown) => {
    setData(prev => prev.map(row => 
      row.id === String(rowId) ? { ...row, [field]: value } : row
    ));
  };

  const columns: DynamicColumnDef[] = [
    {
      field: 'title',
      headerName: 'Title',
      width: 150,
      cellRenderer: (value) => <span className="font-semibold">{value as string}</span>
    },
    {
      field: 'description',
      headerName: 'Description',
      width: 200,
      cellRenderer: (value) => <span>{value as string}</span>
    },
    {
      field: 'notes',
      headerName: 'Notes',
      width: 300,
      cellRenderer: (value, rowData) => {
        const rowId = rowData.id as string;
        return (
          <OutlineTextarea
            dataTestId={`notes-${rowId}`}
            value={value as string}
            onChange={(e) => handleCellValueChange(rowId, 'notes', e.target.value)}
            size="sm"
            className="w-full"
            placeholder="Add notes..."
            autoResize={true}
            height={60}
          />
        );
      }
    },
    {
      field: 'priority',
      headerName: 'Priority',
      width: 120,
      cellRenderer: (value) => {
        const priority = value as string;
        const priorityColors: Record<string, string> = {
          high: 'bg-red-100 text-red-800 border-red-200',
          medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
          low: 'bg-green-100 text-green-800 border-green-200',
        };
        return (
          <Badge
            text={priority}
            className={priorityColors[priority] || 'bg-gray-100 text-gray-800 border-gray-200'}
          />
        );
      }
    }
  ];

  return (
    <DynamicTable
      {...args}
      data={data as unknown as Record<string, unknown>[]}
      columns={columns}
      onCellValueChange={handleCellValueChange}
      getRowId={(params) => params.data.id as string}
      rowHeight={80}
    />
  );
};

export const WithTextareas: Story = {
  render: (args) => <TextareaDemo {...args} />,
  args: {
    rowHeight: 80,
    headerHeight: 48,
  },
  parameters: {
    docs: {
      description: {
        story: 'DynamicTable with textarea fields using OutlineTextarea. Shows auto-resize functionality and custom heights.',
      },
    },
  },
};

// Toggle Example
interface ToggleRow {
  id: string;
  feature: string;
  enabled: boolean;
  description: string;
}

const toggleData: ToggleRow[] = [
  { id: '1', feature: 'Email Notifications', enabled: true, description: 'Receive email alerts' },
  { id: '2', feature: 'SMS Notifications', enabled: false, description: 'Receive SMS alerts' },
  { id: '3', feature: 'Push Notifications', enabled: true, description: 'Receive push alerts' },
];

const ToggleDemo = (args: React.ComponentProps<typeof DynamicTable>) => {
  const [data, setData] = useState<ToggleRow[]>(toggleData);

  const handleCellValueChange = (rowId: string | number, field: string, value: unknown) => {
    setData(prev => prev.map(row => 
      row.id === String(rowId) ? { ...row, [field]: value } : row
    ));
  };

  const columns: DynamicColumnDef[] = [
    {
      field: 'feature',
      headerName: 'Feature',
      width: 200,
      cellRenderer: (value) => <span className="font-medium">{value as string}</span>
    },
    {
      field: 'description',
      headerName: 'Description',
      width: 250,
      cellRenderer: (value) => <span className="text-sm text-gray-600">{value as string}</span>
    },
    {
      field: 'enabled',
      headerName: 'Enabled',
      width: 120,
      cellRenderer: (value, rowData) => {
        const rowId = rowData.id as string;
        return (
          <div className="flex justify-center">
            <Toggle
              dataTestId={`toggle-${rowId}`}
              checked={value as boolean}
              onChange={(checked) => handleCellValueChange(rowId, 'enabled', checked)}
              size="sm"
            />
          </div>
        );
      },
      cellStyle: { textAlign: 'center' }
    }
  ];

  return (
    <DynamicTable
      {...args}
      data={data as unknown as Record<string, unknown>[]}
      columns={columns}
      onCellValueChange={handleCellValueChange}
      getRowId={(params) => params.data.id as string}
    />
  );
};

export const WithToggles: Story = {
  render: (args) => <ToggleDemo {...args} />,
  args: {
    rowHeight: 60,
    headerHeight: 48,
  },
  parameters: {
    docs: {
      description: {
        story: 'DynamicTable with toggle switches using Toggle component. Demonstrates boolean field handling with interactive switches.',
      },
    },
  },
};

// Comprehensive Example with All Field Components
interface ComprehensiveRow {
  id: string;
  name: string;
  email: string;
  date: string;
  status: string;
  enabled: boolean;
  notes: string;
  priority: string;
}

const comprehensiveData: ComprehensiveRow[] = [
  { 
    id: '1', 
    name: 'John Doe', 
    email: 'john@example.com', 
    date: '01/15/2024',
    status: 'active',
    enabled: true,
    notes: 'Primary contact',
    priority: 'high'
  },
  { 
    id: '2', 
    name: 'Jane Smith', 
    email: 'jane@example.com', 
    date: '02/20/2024',
    status: 'pending',
    enabled: false,
    notes: 'Follow up required',
    priority: 'medium'
  },
];

const ComprehensiveDemo = (args: React.ComponentProps<typeof DynamicTable>) => {
  const [data, setData] = useState<ComprehensiveRow[]>(comprehensiveData);

  const handleCellValueChange = (rowId: string | number, field: string, value: unknown) => {
    setData(prev => prev.map(row => 
      row.id === String(rowId) ? { ...row, [field]: value } : row
    ));
  };

  const statusOptions = [
    { value: 'active', label: 'Active' },
    { value: 'pending', label: 'Pending' },
    { value: 'inactive', label: 'Inactive' },
  ];

  const columns: DynamicColumnDef[] = [
    {
      field: 'name',
      headerName: 'Name',
      width: 150,
      cellRenderer: (value) => <span className="font-medium">{value as string}</span>
    },
    {
      field: 'email',
      headerName: 'Email',
      width: 200,
      cellRenderer: (value, rowData) => {
        const rowId = rowData.id as string;
        return (
          <OutlineInput
            dataTestId={`email-${rowId}`}
            type="email"
            value={value as string}
            onChange={(e) => handleCellValueChange(rowId, 'email', e.target.value)}
            size="sm"
            className="w-full"
            placeholder="Enter email"
          />
        );
      }
    },
    {
      field: 'date',
      headerName: 'Date',
      width: 150,
      cellRenderer: (value, rowData) => {
        const rowId = rowData.id as string;
        return (
          <OutlineInput
            dataTestId={`date-${rowId}`}
            type="date"
            value={value as string}
            onChange={(e) => handleCellValueChange(rowId, 'date', e.target.value)}
            size="sm"
            className="w-full"
            calendarAccentColor="#ff6b35"
          />
        );
      }
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 150,
      cellRenderer: (value, rowData) => {
        const rowId = rowData.id as string;
        return (
          <OutlineDropdown
            dataTestId={`status-${rowId}`}
            options={statusOptions}
            value={value as string}
            onChange={(val) => {
              const newValue = Array.isArray(val) ? val[0] : val;
              handleCellValueChange(rowId, 'status', newValue);
            }}
            size="sm"
            className="w-full"
          />
        );
      }
    },
    {
      field: 'enabled',
      headerName: 'Enabled',
      width: 100,
      cellRenderer: (value, rowData) => {
        const rowId = rowData.id as string;
        return (
          <div className="flex justify-center">
            <Toggle
              dataTestId={`toggle-${rowId}`}
              checked={value as boolean}
              onChange={(checked) => handleCellValueChange(rowId, 'enabled', checked)}
              size="sm"
            />
          </div>
        );
      },
      cellStyle: { textAlign: 'center' }
    },
    {
      field: 'notes',
      headerName: 'Notes',
      width: 200,
      cellRenderer: (value, rowData) => {
        const rowId = rowData.id as string;
        return (
          <OutlineTextarea
            dataTestId={`notes-${rowId}`}
            value={value as string}
            onChange={(e) => handleCellValueChange(rowId, 'notes', e.target.value)}
            size="sm"
            className="w-full"
            autoResize={true}
            height={50}
          />
        );
      }
    },
    {
      field: 'priority',
      headerName: 'Priority',
      width: 120,
      cellRenderer: (value) => {
        const priority = value as string;
        const priorityColors: Record<string, string> = {
          high: 'bg-red-100 text-red-800 border-red-200',
          medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
          low: 'bg-green-100 text-green-800 border-green-200',
        };
        return (
          <Badge
            text={priority}
            className={priorityColors[priority] || 'bg-gray-100 text-gray-800 border-gray-200'}
          />
        );
      }
    }
  ];

  return (
    <DynamicTable
      {...args}
      data={data as unknown as Record<string, unknown>[]}
      columns={columns}
      onCellValueChange={handleCellValueChange}
      getRowId={(params) => params.data.id as string}
      rowHeight={70}
    />
  );
};

export const ComprehensiveExample: Story = {
  render: (args) => <ComprehensiveDemo {...args} />,
  args: {
    rowHeight: 70,
    headerHeight: 48,
  },
  parameters: {
    docs: {
      description: {
        story: 'Comprehensive example showing DynamicTable with multiple field component types: OutlineInput (text, email, date), OutlineDropdown, Toggle, OutlineTextarea, and Badge. Demonstrates the full flexibility of the component.',
      },
    },
  },
};

