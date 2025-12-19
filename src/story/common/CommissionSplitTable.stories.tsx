/**
 * CommissionSplitTable Stories
 * 
 * Storybook stories for the CommissionSplitTable component showcasing:
 * - Default configuration with editable inputs
 * - Custom input box sizes (sm, md, lg)
 * - Different total field color configurations
 * - Dynamic rows and columns
 * - Read-only mode
 * 
 * @module CommissionSplitTable.stories
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import CommissionSplitTable, { CommissionSplitRow, CommissionSplitValue, CommissionSplitTableProps } from '../../components/common/CommissionSplitTable';
import React, { useState, useEffect, useMemo } from 'react';
import { CircleDollarSign, TrendingUp, Gift } from 'lucide-react';

/**
 * Sample commission split data matching production scenarios
 * Contains Agent, Sales Leader, and Agency roles with commission distributions
 * across multiple levels (level1-level5) and streetAgent field
 */

const sampleCommissionData: CommissionSplitRow[] = [

  {

    role: 'Agent',

    level1: { value: 22, percentage: 22.0 },

    level2: { value: 0.96, percentage: 0.96 },

    level3: { value: 99, percentage: 99.0 },

    level4: { value: 1, percentage: 1.0 },

    level5: { value: 0, percentage: 0.0 },

    streetAgent: { value: 0.5, percentage: 0.5 },

  },

  {

    role: 'Sales Leader',

    level1: { value: 0, percentage: 0.0 },

    level2: { value: 0, percentage: 0.0 },

    level3: { value: 0.04, percentage: 0.04 },

    level4: { value: 0, percentage: 0.0 },

    level5: { value: 0, percentage: 0.0 },

    streetAgent: { value: 0, percentage: 0.0 },

  },

  {

    role: 'Agency',

    level1: { value: 78, percentage: 78.0 },

    level2: { value: 100, percentage: 100.0 },

    level3: { value: 0.96, percentage: 0.96 },

    level4: { value: 99, percentage: 99.0 },

    level5: { value: 100, percentage: 100.0 },

    streetAgent: { value: 99.5, percentage: 99.5 },

  },

];

const meta: Meta<typeof CommissionSplitTable> = {

  title: 'components/CommissionSplits',

  component: CommissionSplitTable,

  parameters: {

    layout: 'padded',

    docs: {

      description: {

        component: 'Commission splits table showing distribution across agent levels with validation color coding for totals.',

      },

    },

  },

  decorators: [

    (Story) => (

      <div style={{ width: '100%', padding: '20px', maxWidth: '1200px' }}>

        <Story />

      </div>

    ),

  ],

  argTypes: {

    data: {

      control: 'object',

      description: 'Commission split data array',

    },

    inputBoxSize: {

      control: 'select',

      options: ['sm', 'md', 'lg'],

      description: 'Size of the input boxes',

    },

    edit: {

      control: 'boolean',

      description: 'Enable/disable input field editing',

    },

    inputBorderColor: {

      control: 'color',

      description: 'Color for input field focus border',

    },

    showPercentages: {

      control: 'boolean',

      description: 'Show/hide percentage values below inputs',

    },

    totalFieldColors: {

      control: 'object',

      description: 'Object mapping field names to colors for total values',

    },

    showBorder: {

      control: 'boolean',

      description: 'Show/hide the outer border of the grid',

    },

  },

};

export default meta;

type Story = StoryObj<typeof CommissionSplitTable>;

// Demo component with state management
const CommissionSplitDemo = (args: CommissionSplitTableProps & { data?: CommissionSplitRow[] }) => {
  const [data, setData] = useState<CommissionSplitRow[]>(args.data || sampleCommissionData);

  // Update data when args.data changes
  useEffect(() => {
    setData(args.data || sampleCommissionData);
  }, [args.data]);

  const handleCellValueChange = (rowId: string, level: string, value: number) => {
    setData(prevData => {
      const updatedData = prevData.map(row => 
        row.role === rowId 
          ? { ...row, [level]: { ...(row[level] as CommissionSplitValue), value } }
          : row
    );
      return updatedData;
    });
  };

  return (
    <CommissionSplitTable
      {...args}
      data={data}
      onCellValueChange={handleCellValueChange}
    />
  );
};

export const Default: Story = {

  render: (args) => <CommissionSplitDemo {...args} />,

  args: {
    data: sampleCommissionData,
    inputBoxSize: 'md',
    edit: true,
    totalFieldColors: {},
    inputBorderColor: "#ff6b35",
    expectedTotal: 100
  },

  parameters: {

    docs: {

      description: {

        story: 'Commission splits table showing how commissions are distributed among Agent, Sales Leader, and Agency roles across different agent levels. The total row is color-coded to indicate validation status. Click on any value box to edit it.',

      },

    },

  },

};

export const WithCustomInputBoxSize: Story = {
  argTypes: {
    inputBoxSize: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the input boxes',
    },
  },
  render: (args) => <CommissionSplitDemo {...args} />,
  args: {
    data: sampleCommissionData,
    inputBoxSize: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Commission split table with customizable input box size. Use the control to switch between small (sm), medium (md), and large (lg) input boxes.',
      },
    },
  },
};




// Helper function to generate dynamic data based on rows and columns
const generateCustomData = (numRows: number, numColumns: number, includeStreetAgent: boolean = true): CommissionSplitRow[] => {
  const defaultRoles = ['Agent', 'Sales Leader', 'Agency', 'Broker', 'Manager', 'Director', 'Executive', 'Partner'];
  const data: CommissionSplitRow[] = [];

  for (let i = 0; i < numRows; i++) {
    const row: CommissionSplitRow = {
      role: defaultRoles[i] || `Role ${i + 1}`,
    } as CommissionSplitRow;

    // Add level columns with deterministic values based on row and column index
    for (let j = 1; j <= numColumns; j++) {
      const levelKey = `level${j}` as keyof CommissionSplitRow;
      // Generate values that vary but are predictable (not random)
      const value = (i * 10 + j * 7 + (i * j * 3)) % 100;
      (row as CommissionSplitRow)[levelKey] = {
        value: value,
        percentage: value,
      };
    }

    // Add streetAgent if enabled
    if (includeStreetAgent) {
      const streetAgentValue = (i * 15 + 25) % 100;
      row.streetAgent = {
        value: streetAgentValue,
        percentage: streetAgentValue,
      };
    }

    data.push(row);
  }

  return data;
};

// Custom demo component for dynamic rows/columns
const CustomRowsColumnsDemo = (args: CommissionSplitTableProps & { numRows?: number; numColumns?: number; includeStreetAgent?: boolean }) => {
  const { numRows = 3, numColumns = 6, includeStreetAgent = true, ...restArgs } = args;
  
  const [data, setData] = useState<CommissionSplitRow[]>(() => 
    generateCustomData(numRows, numColumns, includeStreetAgent)
  );

  // Regenerate data when dimensions change
  useEffect(() => {
    setData(generateCustomData(numRows, numColumns, includeStreetAgent));
  }, [numRows, numColumns, includeStreetAgent]);

  const handleCellValueChange = (rowId: string, level: string, value: number) => {
    setData(prevData => {
      const updatedData = prevData.map(row => 
        row.role === rowId 
          ? { ...row, [level]: { ...(row[level] as CommissionSplitValue), value } }
          : row
      );
      return updatedData;
    });
  };

  return (
    <CommissionSplitTable
      {...restArgs}
      data={data}
      levels={numColumns}
      onCellValueChange={handleCellValueChange}
    />
  );
};

export const WithCustomRowsColumns: StoryObj<CommissionSplitTableProps & { numRows?: number; numColumns?: number; includeStreetAgent?: boolean }> = {
  argTypes: {
    numRows: {
      control: { type: 'number', min: 1, max: 10, step: 1 },
      description: 'Number of rows (roles) in the table',
    },
    numColumns: {
      control: { type: 'number', min: 1, max: 10, step: 1 },
      description: 'Number of level columns in the table',
    },
    includeStreetAgent: {
      control: 'boolean',
      description: 'Include streetAgent column',
    },
    inputBoxSize: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the input boxes',
    },
    edit: {
      control: 'boolean',
      description: 'Enable/disable input field editing',
    },
    expectedTotal: {
      control: 'number',
      description: 'Expected total value for color-coding validation. Green: ±0.01, Amber: ±0.50, Red: >0.50 difference.',
    },
  },
  render: (args: CommissionSplitTableProps & { numRows?: number; numColumns?: number; includeStreetAgent?: boolean }) => <CustomRowsColumnsDemo {...args} />,
  args: {
    numRows: 3,
    numColumns: 6,
    includeStreetAgent: true,
    inputBoxSize: 'md',
    edit: true,
    expectedTotal: 100,
  },
  parameters: {
    docs: {
      description: {
        story: 'Commission split table with customizable rows and columns. Use the controls to adjust the number of rows (roles) and columns (levels).',
      },
    },
  },
};

export const WithDifferentTotalColors: Story = {

  render: (args) => <CommissionSplitDemo {...args} />,

  args: {
    data: sampleCommissionData,
    inputBoxSize: 'md',
    edit: false,
    totalFieldColors: {
      level1: '#10b981', // Green
      level2: '#f59e0b', // Amber
      level3: '#ef4444', // Red
      level4: '#8b5cf6', // Purple
      level5: '#06b6d4', // Cyan
      streetAgent: '#84cc16' // Lime
    }
  },

  parameters: {

    docs: {

      description: {

        story: 'Commission splits table demonstrating different colors for each total field value. Each level and street agent total can have its own unique color.',

      },

    },

  },

};

/**
 * Data structure for Commission Split Summary view
 * Commission types as rows with terminal nodes and average percentages per role
 */
interface CommissionTypeData {
  commissionType: string;
  icon?: React.ReactNode;
  terminalNodes: number;
  agentAvg: number;
  salesLeaderAvg: number;
  agencyAvg: number;
  totalAvg: number;
}

/**
 * Sample data matching the image structure
 */
const commissionSplitSummaryData: CommissionTypeData[] = [
  {
    commissionType: 'Commission',
    icon: <CircleDollarSign size={16} />,
    terminalNodes: 2,
    agentAvg: 6.2,
    salesLeaderAvg: 10.0,
    agencyAvg: 15.0,
    totalAvg: 31.2,
  },
  {
    commissionType: 'Override',
    icon: <TrendingUp size={16} />,
    terminalNodes: 4,
    agentAvg: 1.6,
    salesLeaderAvg: 5.0,
    agencyAvg: 10.0,
    totalAvg: 16.6,
  },
  {
    commissionType: 'Bonus',
    icon: <Gift size={16} />,
    terminalNodes: 4,
    agentAvg: 0.7,
    salesLeaderAvg: 3.0,
    agencyAvg: 7.0,
    totalAvg: 10.7,
  },
];

/**
 * Transform CommissionTypeData to CommissionSplitRow format
 * This transforms commission types (rows) with roles (columns) into
 * the format expected by CommissionSplitTable
 * Note: Field names are chosen to format correctly with the component's formatHeaderName function
 */
const transformCommissionSplitSummary = (data: CommissionTypeData[]): CommissionSplitRow[] => {
  return data.map(item => ({
    role: (
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {item.icon}
        <span>{item.commissionType}</span>
      </div>
    ),
    terminalNodes: { value: item.terminalNodes, percentage: 0 },
    agentAvg: { value: item.agentAvg, percentage: 0 },
    salesLeaderAvg: { value: item.salesLeaderAvg, percentage: 0 },
    agencyAvg: { value: item.agencyAvg, percentage: 0 },
    totalAvg: { value: item.totalAvg, percentage: 0 },
  }));
};

/**
 * Calculate Overall Average row
 * Terminal nodes are summed, all other columns are averaged
 */
const calculateOverallAverage = (data: CommissionTypeData[]): CommissionTypeData => {
  const count = data.length;
  const sumTerminalNodes = data.reduce((sum, item) => sum + item.terminalNodes, 0);
  const avgAgent = data.reduce((sum, item) => sum + item.agentAvg, 0) / count;
  const avgSalesLeader = data.reduce((sum, item) => sum + item.salesLeaderAvg, 0) / count;
  const avgAgency = data.reduce((sum, item) => sum + item.agencyAvg, 0) / count;
  const avgTotal = data.reduce((sum, item) => sum + item.totalAvg, 0) / count;

  return {
    commissionType: 'Overall Average',
    terminalNodes: sumTerminalNodes,
    agentAvg: Math.round(avgAgent * 10) / 10,
    salesLeaderAvg: Math.round(avgSalesLeader * 10) / 10,
    agencyAvg: Math.round(avgAgency * 10) / 10,
    totalAvg: Math.round(avgTotal * 10) / 10,
  };
};

/**
 * Demo component for Commission Split Summary view
 * Shows commission types as rows with terminal nodes and average percentages
 * The component automatically adds a "Total" row that sums all values.
 * We include "Overall Average" row with custom logic: sum for terminal nodes, average for percentages.
 * Note: The component's "Total" row will include "Overall Average" in its sum, which may not be desired.
 * For a production implementation, you may want to customize the component to exclude "Overall Average" from totals.
 */
const CommissionSplitSummaryDemo = (args: CommissionSplitTableProps & { 
  summaryData?: CommissionTypeData[];
}) => {
  const { summaryData = commissionSplitSummaryData, ...restArgs } = args;
  
  // Transform data: include commission types and Overall Average row
  const transformedData = React.useMemo(() => {
    const rows = transformCommissionSplitSummary(summaryData);
    const overallAvg = calculateOverallAverage(summaryData);
    const overallRow = transformCommissionSplitSummary([overallAvg])[0];
    return [...rows, overallRow];
  }, [summaryData]);

  return (
    <CommissionSplitTable
      {...restArgs}
      data={transformedData}
      edit={false}
      showPercentages={false}
      showTotalRow={false}
      plainText={true}
      roleColumnHeader="Commission type"
    />
  );
};

export const CommissionSplitSummary: StoryObj<CommissionSplitTableProps & { 
  summaryData?: CommissionTypeData[];
}> = {
  argTypes: {
    summaryData: {
      control: 'object',
      description: 'Commission split summary data with commission types, terminal nodes, and average percentages',
    },
    inputBoxSize: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of the input boxes (not used in read-only mode)',
    },
    showBorder: {
      control: 'boolean',
      description: 'Show/hide the outer border of the grid',
    },
    showTotalRow: {
      control: 'boolean',
      description: 'Show/hide the total row',
    },
    plainText: {
      control: 'boolean',
      description: 'Show/hide plain text for values',
    },
    showTerminalNodesBadge: {
      control: 'boolean',
      description: 'Show/hide the badge for terminal nodes',
    },
  },
  render: (args: CommissionSplitTableProps & { summaryData?: CommissionTypeData[] }) => (
    <CommissionSplitSummaryDemo {...args} />
  ),
  args: {
    summaryData: commissionSplitSummaryData,
    inputBoxSize: 'md',
    edit: false,
    showPercentages: false,
    showBorder: false,
    showTotalRow: false,
    plainText: true,
    showTerminalNodesBadge: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Commission split summary table showing commission types as rows with terminal nodes and average percentages per role. The last row "Overall Average" sums terminal nodes and averages all percentage columns. Data is displayed in read-only mode (no input boxes).',
      },
    },
  },
};

const generateDynamicSummaryData = (numRows: number, numCols: number): CommissionTypeData[] => {
  const data: CommissionTypeData[] = [];
  const commissionTypes = ['Commission', 'Override', 'Bonus', 'Stipend', 'Marketing', 'Technology Fee'];
  const icons = [<CircleDollarSign size={16} />, <TrendingUp size={16} />, <Gift size={16} />, <CircleDollarSign size={16} />, <CircleDollarSign size={16} />, <CircleDollarSign size={16} />];

  for (let i = 0; i < numRows; i++) {
    const row: Partial<CommissionTypeData> & { [key: string]: number | string | React.ReactNode } = {
      commissionType: commissionTypes[i] || `Type ${i + 1}`,
      icon: icons[i] || <CircleDollarSign size={16} />,
      terminalNodes: Math.floor(Math.random() * 10) + 1,
    };

    let totalAvg = 0;
    for (let j = 0; j < numCols; j++) {
      const value = Math.random() * 15;
      row[`col${j}`] = value;
      totalAvg += value;
    }
    row.totalAvg = totalAvg;
    data.push(row as CommissionTypeData);
  }
  return data;
};

const DynamicCommissionSplitSummaryDemo = (args: CommissionSplitTableProps & { numRows?: number, numCols?: number }) => {
  const { numRows = 3, numCols = 3, ...restArgs } = args;

  const [data, setData] = useState<CommissionTypeData[]>(() => generateDynamicSummaryData(numRows, numCols));

  useEffect(() => {
    setData(generateDynamicSummaryData(numRows, numCols));
  }, [numRows, numCols]);

  const transformedData = useMemo(() => {
    const rows = data.map(item => {
      const row: CommissionSplitRow = {
        role: (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {item.icon}
            <span>{item.commissionType}</span>
          </div>
        ),
        terminalNodes: { value: item.terminalNodes, percentage: 0 },
      };
      for (let j = 0; j < numCols; j++) {
        row[`col${j}`] = { value: (item as unknown as { [key: string]: number })[`col${j}`], percentage: 0 };
      }
      row.totalAvg = { value: item.totalAvg, percentage: 0 };
      return row;
    });

    const overallAvg: CommissionSplitRow = {
      role: 'Overall Average',
      terminalNodes: { value: data.reduce((sum, item) => sum + item.terminalNodes, 0), percentage: 0 },
    };
    for (let j = 0; j < numCols; j++) {
      (overallAvg as Record<string, unknown>)[`col${j}`] = { value: data.reduce((sum, item) => sum + (item as unknown as { [key: string]: number })[`col${j}`], 0) / data.length, percentage: 0 };
    }
    overallAvg.totalAvg = { value: data.reduce((sum, item) => sum + item.totalAvg, 0) / data.length, percentage: 0 };

    return [...rows, overallAvg];
  }, [data, numCols]);

  return (
    <CommissionSplitTable
      {...restArgs}
      data={transformedData}
      edit={false}
      showPercentages={false}
      showTotalRow={false}
      plainText={true}
      roleColumnHeader="Commission type"
    />
  );
};

export const WithDynamicCommissionSplitSummary: StoryObj<CommissionSplitTableProps & { numRows?: number, numCols?: number }> = {
  argTypes: {
    numRows: {
      control: { type: 'number', min: 1, max: 10, step: 1 },
      description: 'Number of commission type rows',
    },
    numCols: {
      control: { type: 'number', min: 1, max: 5, step: 1 },
      description: 'Number of dynamic columns',
    },
  },
  render: (args) => <DynamicCommissionSplitSummaryDemo {...args} />,
  args: {
    numRows: 5,
    numCols: 4,
    showBorder: false,
    showTerminalNodesBadge: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'A commission split summary table with dynamically adjustable rows and columns.',
      },
    },
  },
};