import React from 'react';
import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { PieLabelRenderProps } from 'recharts';
import type { NameType } from 'recharts/types/component/DefaultTooltipContent';
// Removed unused useTheme import if not needed for fallback colors etc.
// import { useTheme } from '../../contexts/useTheme';

export interface PieChartData {
  name: string;
  value: number;
  color: string;
  [key: string]: unknown; // Add index signature for recharts compatibility
}

export interface PieChartProps {
  data: PieChartData[];
  dataTestId: string;
  variant?: 'pie' | 'donut';
  outerRadius?: number | string;
  showLegend?: boolean;
  showTooltip?: boolean;
  labelPosition?: 'outside' | 'none';
  width?: string | number; // Accept both string and number
  height?: string | number; // Accept both string and number
  style?: React.CSSProperties;
  customTooltip?: (data: { name: string; value: number; additionalInfo?: Record<string, unknown> }) => React.ReactNode;
  customLabel?: (props: PieLabelRenderProps) => React.ReactNode;
  customLegend?: (props: { payload?: Array<{ value?: unknown; name?: string; color?: string; [key: string]: unknown }>; [key: string]: unknown }) => React.ReactNode;
}

const RADIAN = Math.PI / 180;

// Define and Export CustomizedLabelProps
// Extend PieLabelRenderProps but override cx/cy to allow strings (like "50%")
// that recharts can pass, while maintaining compatibility with the base type
export interface CustomizedLabelProps extends Omit<PieLabelRenderProps, 'cx' | 'cy'> {
  labelPosition: 'outside' | 'none';

  fill: string; // Color is passed as fill by recharts <Cell>
  // These can be strings (like "50%") or numbers from recharts
  cx?: number | string;
  cy?: number | string;
  // Include other PieLabelRenderProps properties that might be passed
  [key: string]: unknown;
}
// eslint-disable-next-line react-refresh/only-export-components
export const renderCustomizedLabel = (props: CustomizedLabelProps) => {
  const { cx, cy, midAngle, outerRadius, percent, name, labelPosition, fill } = props;

  // Added more robust checks for potentially undefined props from recharts
  if (
    labelPosition === 'none' ||
    percent == null || percent === 0 || // Also check for 0 percent
    cx == null ||
    cy == null ||
    midAngle == null ||
    outerRadius == null ||
    name == null // Added check for name
  ) {
    return null;
  }

  // Convert potential string coordinates/radius to numbers for calculation
  const numCx = Number(cx);
  const numCy = Number(cy);
  const numOuterRadius = Number(outerRadius);

  const radius = numOuterRadius + 20; // Position label outside
  const x = numCx + radius * Math.cos(-midAngle * RADIAN);
  const y = numCy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill={fill} // Use the cell's fill color
      textAnchor={x > numCx ? 'start' : 'end'} // Type-safe comparison
      dominantBaseline="central"
      fontSize="14px"
    >
      {/* Ensure percent is treated as a number */}
      {`${name} (${(Number(percent) * 100).toFixed(0)}%)`}
    </text>
  );
};
// eslint-disable-next-line react-refresh/only-export-components
export const tooltipFormatter = (
  value: string | number | readonly (string | number)[] | undefined,
  name: NameType | undefined
): [string, NameType] => {
  if (typeof value === 'number') {
    return [`$${value.toLocaleString()}`, name ?? ''];
  }
  // Ensure value is converted to string, handle null/undefined explicitly
  return [value != null ? String(value) : '', name ?? ''];
};

const PieChart: React.FC<PieChartProps> = ({
  data,
  dataTestId,
  variant = 'pie',
  outerRadius = '80%',
  showLegend = true,
  showTooltip = true,
  labelPosition = 'outside',
  width = '100%', // Default width as string
  height = 400,   // Default height as number
  style,
  customTooltip,
  customLabel,
  customLegend,
}) => {
  const innerRadius = variant === 'donut' ? '60%' : 0;
  // Set paddingAngle to 0 to remove gaps, unless you specifically want them
  const paddingAngle = 0; // Changed from 2 to 0

  return (
    // ResponsiveContainer handles string percentages for width/height correctly
    <ResponsiveContainer width={width as number} height={height as number} style={style}>
      <RechartsPieChart style={{ outline: 'none' }} data-testid={dataTestId}>
        {showTooltip && (
          <Tooltip
            content={
              customTooltip
                ? ({ payload }) => {
                    if (!payload || !payload[0]) {
                      return null;
                    }
                    const payloadItem = payload[0];
                    const data = payloadItem.payload || payloadItem;
                    // Pass all additional fields (like rules) through additionalInfo
                    const additionalInfo = { ...data };
                    delete additionalInfo.name;
                    delete additionalInfo.value;
                    delete additionalInfo.color;
                    return customTooltip({
                      name: data.name ?? payloadItem.name ?? '',
                      value: data.value ?? payloadItem.value ?? 0,
                      additionalInfo: Object.keys(additionalInfo).length > 0 ? additionalInfo : undefined,
                    });
                  }
                : undefined
            }
            formatter={customTooltip ? undefined : tooltipFormatter}
          />
        )}
        {showLegend && (
          <Legend
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            content={customLegend ? (customLegend as any) : undefined}
            align={customLegend ? undefined : 'center'}
            verticalAlign={customLegend ? undefined : 'bottom'}
            wrapperStyle={customLegend ? undefined : { paddingTop: '20px' }}
          />
        )}
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          paddingAngle={paddingAngle}
          labelLine={false}
          label={
            customLabel
              ? customLabel
              : (props: PieLabelRenderProps) =>
                  renderCustomizedLabel({
                    ...props,
                    labelPosition,
                    fill: props.fill || '#000000',
                  })
          }
        >
          {data.map((entry: PieChartData, index: number) => (
            // Cell inherently gets the color from the data entry if data structure matches
            // Or use explicit fill if needed
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
      </RechartsPieChart>
    </ResponsiveContainer>
  );
};

export default PieChart;