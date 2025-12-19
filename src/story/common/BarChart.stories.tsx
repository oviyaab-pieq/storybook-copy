import React from 'react';
import BarChart, { BarChartProps } from '../../components/common/BarChart';
import { Meta, StoryObj } from '@storybook/react';
import { useCostData } from '../../store/chartData';

export type CostData = {
  period: string;
  foodCost: number;
  laborCost: number;
  otherCost: number;
};

const meta: Meta<typeof BarChart> = {
  title: 'Components/BarChart',
  component: BarChart,
  tags: ['autodocs'],
  argTypes: {
    width: { control: 'text' },
    height: { control: 'number' },
    barSize: { control: 'number' },
    barDataKeys: { control: 'object' },
    showLegend: { control: 'boolean' },
    showTooltip: { control: 'boolean' },
    showGrid: { control: 'boolean' },
    style: { control: 'object' },
    xAxisLabel: { control: 'text' },
    yAxisLabel: { control: 'text' },
    enableHorizontalChart: { control: 'boolean' },
    // [NOTE] This adds the color picker to the Storybook UI
    tooltipTextColor: { control: 'color' },
    dataTestId: {
      description: 'Mandatory data-testid for testing purposes',
      control: 'text'
    }
  },
};
export default meta;
type Story = StoryObj<typeof BarChart>;

const BarChartWithCostData = (props: Omit<BarChartProps<CostData>, 'data'>) => {
  const { data } = useCostData();
  return <BarChart {...props} data={data} />;
};

export const Regular: Story = {
  render: (args) => (
    <BarChartWithCostData
      {...(args as Omit<BarChartProps<CostData>, 'data'>)}
    />
  ),
  args: {
    dataKey: 'period',
    barDataKeys: [
      { key: 'foodCost', color: '#e65c00', name: 'Food Cost' },
      { key: 'laborCost', color: '#3082f6', name: 'Labor Cost' },
      { key: 'otherCost', color: '#969eb0', name: 'Other' }
    ],
    width: '100%',
    height: 380,
    barSize: 24,
    showLegend: true,
    showTooltip: true,
    showGrid: true,
    xAxisLabel: "",
    yAxisLabel: "",
    // We don't need to pass tooltipTextColor here; 
    // it will automatically be black due to the default value in the component.
    dataTestId: 'bar-chart-regular',
  },
};

export const Horizontal: Story = {
  render: (args) => (
    <BarChartWithCostData
      {...(args as Omit<BarChartProps<CostData>, 'data'>)}
    />
  ),
  args: {
    ...Regular.args,
    enableHorizontalChart: true,
    height: 400,
    dataTestId: 'bar-chart-horizontal',
  },
};