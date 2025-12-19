import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { PerformanceBar, PerformanceBarProps } from '../../components/common/PerformanceBar';

const meta: Meta<typeof PerformanceBar> = {
  title: 'Components/PerformanceBar',
  component: PerformanceBar,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    dataTestId: {
      control: 'text',
      description: 'Required test identifier',
    },
    // Boolean Toggle
    showMidpointLine: {
      control: 'boolean', 
    },
    // Standard Controls
    thickness: {
      control: 'select',
      options: ['xs', 'sm', 'base', 'md', 'lg', 'xl'],
    },
    targetValue: {
      control: { type: 'range', min: 0, max: 100 },
    },
    // Colors
    midpointLineColor: { control: 'color' },
    arrowColor: { control: 'color' },
    
    // Numeric adjustments (Controls allow user to override defaults)
    midpointLineWidth: { control: { type: 'number', min: 1, max: 10 } },
    midpointLineHeightMultiplier: { control: { type: 'number', min: 0.5, max: 3, step: 0.1 } },
  },
};

export default meta;
type Story = StoryObj<typeof PerformanceBar>;

const PerformanceBarWrapper = (args: PerformanceBarProps) => {
  const isPositive = (args.targetValue || 0) > 50;
  
  const dynamicDeltaColor = args.deltaLabelColor || (isPositive ? '#00C48C' : '#E02020');
  const dynamicDeltaText = args.deltaLabelText || (isPositive ? `+${((args.targetValue || 0) / 100).toFixed(1)}%` : `-${((args.targetValue || 0) / 100).toFixed(1)}%`);
  const dynamicTargetText = args.targetLabelText || `Target: ${args.targetValue}%`;

  return (
    <div style={{ width: '600px', margin: '0 auto', padding: '20px' }}>
      <PerformanceBar
        {...args}
        deltaLabelColor={dynamicDeltaColor}
        deltaLabelText={dynamicDeltaText}
        targetLabelText={dynamicTargetText}
      />
    </div>
  );
};

// --- Default Args ---
// Note: We don't need to specify midpointLineWidth or Height here if we want to use the component defaults (2 and 1).
// However, setting them here allows the Storybook controls to show the values immediately.
const defaultArgs: PerformanceBarProps = {
  dataTestId: 'performance-bar',
  targetValue: 65,
  thickness: 'sm',
  
  targetLabelText: 'Target: 65%',
  targetLabelFontSize: 'base',
  targetLabelColor: '#2e0b54',
  targetLabelPosition: 'center',

  deltaLabelText: '+0.8%',
  deltaLabelFontSize: 'sm',
  deltaLabelColor: '#00C48C',

  arrowSize: 14,
  arrowColor: '#000',

  showMidpointLine: true,
  midpointLineColor: '#000000', 
  
  // Override Defaults explicitly in story (optional, but good for visibility)
  midpointLineWidth: 2,
  midpointLineHeightMultiplier: 3, 
};

export const Default: Story = {
  render: (args) => <PerformanceBarWrapper {...args} />,
  args: defaultArgs,
};