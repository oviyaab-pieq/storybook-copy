import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import LineChart, { LineChartProps } from '../../components/common/LineChart'; // Adjust path
import { useCostData } from '../../store/chartData'; // Your Zustand store hook

// Define CostData type here instead of importing from BarChart.stories
export type CostData = {
  period: string;
  foodCost: number;
  laborCost: number;
  otherCost: number;
};

// Define Meta for Storybook
const meta: Meta<typeof LineChart> = {
  title: 'Components/LineChart',
  component: LineChart,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered', // Center the component
  },
  argTypes: {
    lineType: {
      control: 'select',
      options: ['basis', 'linear', 'natural', 'monotone', 'step']
    },
    showGrid: { control: 'boolean' },
    showLegend: { control: 'boolean' },
    showTooltip: { control: 'boolean' },
    showDots: { control: 'boolean' },
    xAxisLabel: { control: 'text' },
    yAxisLabel: { control: 'text' },
    dataTestId: {
      description: 'Mandatory data-testid for testing purposes',
      control: 'text'
    }
  },
  decorators: [
    (Story) => (
      <div style={{ width: '600px', height: '400px' }}>
        <Story />
      </div>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof LineChart<CostData>>; // Specify the data type

const LineChartWithCostData = (props: Omit<LineChartProps<CostData>, 'data'>) => {
  const { data } = useCostData();
  return <LineChart {...props} data={data} />;
};

export const Default: Story = {
  render: (args) => (
    <LineChartWithCostData {...(args as Omit<LineChartProps<CostData>, 'data'>)} />
  ),
  args: {
    dataKey: 'period',
    lineDataKeys: [
      { key: 'foodCost', color: '#e65c00', name: 'Food Cost' },
      { key: 'laborCost', color: '#3082f6', name: 'Labor Cost' },
      { key: 'otherCost', color: '#969eb0', name: 'Other' },
    ],
    width: '100%',
    height: 500,
    showLegend: true,
    showTooltip: true,
    showGrid: true,
    showDots: true,
    lineType: "linear",
    dotSize: 6,
    xAxisLabel: 'Period',
    yAxisLabel: 'Cost (USD)',
    dataTestId: 'line-chart-default',
  },
};

export const NoDots: Story = {
  render: (args) => <LineChartWithCostData {...args} />,
  args: {
    ...Default.args, // Reuse args
    lineDataKeys: [ // Define lines without showDots
      { key: 'foodCost', color: '#e65c00', name: 'Food Cost' },
      { key: 'laborCost', color: '#3082f6', name: 'Labor Cost' },
    ],
    showDots: false, // <-- Control all dots globally here
    dataTestId: 'line-chart-no-dots',
  },
};