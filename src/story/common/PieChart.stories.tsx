import { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import PieChart, { PieChartProps } from '../../components/common/PieChart';
import type { PieLabelRenderProps } from 'recharts';

const meta: Meta<typeof PieChart> = {
  title: 'Components/PieChart',
  component: PieChart,
  tags: ['autodocs'],
  argTypes: {
    data: { control: 'object' },
    variant: {
      control: 'select',
      options: ['pie', 'donut'],
    },
    outerRadius: { control: { type: 'text' } },
    showLegend: { control: 'boolean' },
    showTooltip: { control: 'boolean' },
    labelPosition: {
      control: 'select',
      options: ['outside', 'none'],
    },
  },
};

export default meta;

type Story = StoryObj<typeof PieChart>;

export const Default: Story = {
  args: {
    data: [
      { name: 'Agent', value: 5.2, color: '#FF6b35', rules: 3 },
      { name: 'Sales Leader', value: 4.8, color: '#6c757d', rules: 4 },
      { name: 'Agency', value: 10.5, color: '#adb5bd', rules: 8 },
    ],
    dataTestId: 'pie-chart-story',
    variant: 'pie',
    outerRadius: '80%',
    showLegend: true,
    showTooltip: true,
    customLabel: (props: PieLabelRenderProps) => {
      const { cx, cy, midAngle, outerRadius, value } = props;
      
      if (!cx || !cy || midAngle == null || !outerRadius || value == null) {
        return null;
      }

      const RADIAN = Math.PI / 180;
      const numCx = Number(cx);
      const numCy = Number(cy);
      const numOuterRadius = Number(outerRadius);
      const numMidAngle = Number(midAngle);
      
      // Position label outside the slice
      const radius = numOuterRadius + 20;
      const x = numCx + radius * Math.cos(-numMidAngle * RADIAN);
      const y = numCy + radius * Math.sin(-numMidAngle * RADIAN);

      // Display the value directly as percentage
      const displayValue = typeof value === 'number' 
        ? value.toFixed(1) 
        : String(value || '');

      return (
        <text
          x={x}
          y={y}
          fill="#333"
          textAnchor={x > numCx ? 'start' : 'end'}
          dominantBaseline="central"
          fontSize="14px"
          fontWeight="500"
        >
          {displayValue}%
        </text>
      );
    },
    customTooltip: ({ name, value, additionalInfo }) => {
      // Handle cases where value might be undefined or null
      if (value == null || name == null) {
        return null;
      }

      // Get rules from additionalInfo (passed from payload)
      const rules = typeof additionalInfo?.rules === 'number' ? additionalInfo.rules : 0;
      const percentage = typeof value === 'number' 
        ? value.toFixed(1) 
        : String(value || '');

      return (
        <div
          style={{
            backgroundColor: 'white',
            color: '#333',
            padding: '12px 16px',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
            border: '1px solid #e0e0e0',
            minWidth: '150px',
          }}
        >
          <div style={{ fontWeight: 'bold', marginBottom: '8px', fontSize: '16px', color: '#000' }}>
            {name}
          </div>
          <div style={{ fontSize: '14px', color: '#666' }}>
            {percentage}% ({rules} {rules === 1 ? 'rule' : 'rules'})
          </div>
        </div>
      );
    },
    customLegend: ({ payload }) => {
      if (!payload || payload.length === 0) {
        return null;
      }

      return (
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '16px',
            marginTop: '20px',
            flexWrap: 'wrap',
          }}
        >
          {payload.map((entry, index) => {
            // Recharts Legend payload structure: entry may have data directly or in entry.payload
            // Access properties safely with proper type checking
            const entryObj = entry as Record<string, unknown>;
            const payloadData = entryObj.payload as Record<string, unknown> | undefined;
            
            // Try to get data from payload first, then fall back to entry directly
            const dataSource = payloadData || entryObj;
            
            const name = typeof dataSource.name === 'string' ? dataSource.name : '';
            const value = typeof dataSource.value === 'number' ? dataSource.value : 0;
            const color = typeof dataSource.color === 'string' ? dataSource.color : '#000';
            
            return (
              <div
                key={`legend-item-${index}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <div
                  style={{
                    width: '12px',
                    height: '12px',
                    backgroundColor: color,
                    borderRadius: '2px',
                    flexShrink: 0,
                  }}
                />
                <span style={{ fontSize: '14px', fontWeight: '400', color: '#333' }}>
                  {name} ({value.toFixed(1)}%)
                </span>
              </div>
            );
          })}
        </div>
      );
    },
  } as PieChartProps,
};