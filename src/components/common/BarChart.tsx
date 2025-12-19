import React, { useMemo } from 'react';
import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid,
  Label,
} from 'recharts';
import type { Formatter } from 'recharts/types/component/DefaultTooltipContent';
import { useTheme } from '../../contexts/useTheme';

export type BarChartData = Record<string, string | number>;

export interface BarChartProps<T extends BarChartData = BarChartData> {
  data: T[];
  dataKey: keyof T;
  barDataKeys: { key: keyof T; color?: string; name?: string }[];
  height?: number | `${number}%`;
  width?: number | `${number}%`;
  barSize?: number;
  showLegend?: boolean;
  showTooltip?: boolean;
  showGrid?: boolean;
  style?: React.CSSProperties;
  xAxisLabel?: string;
  yAxisLabel?: string;
  enableHorizontalChart?: boolean;
  /**
   * Color of the tooltip text (label and items).
   * @default '#000000'
   */
  tooltipTextColor?: string;
  /**
   * Accessible label for the chart. If not provided, a descriptive label will be generated.
   */
  ariaLabel?: string;
  /**
   * ID of an element that describes the chart.
   */
  ariaDescribedBy?: string;
  /**
   * Mandatory data-testid for testing purposes
   */
  dataTestId: string;
}

// eslint-disable-next-line react-refresh/only-export-components
export const barChartTooltipFormatter = (
  value: string | number | null,
  name: string | number | null
): [string | number | null, string | number | null] => {
  if (typeof value === 'number') {
    return [`$${value.toLocaleString('en-US')}`, name];
  }
  return [value ?? '', name ?? ''];
};

// eslint-disable-next-line react-refresh/only-export-components
export const rechartsSafeTooltipFormatter: Formatter<
  string | number,
  string | number
> = (value, name) => barChartTooltipFormatter(value ?? null, name ?? null);

const BarChart = <T extends BarChartData = BarChartData>({
  data,
  dataKey,
  barDataKeys,
  width = '100%',
  height = 300,
  barSize = 20,
  showLegend = false,
  showTooltip = true,
  showGrid = true,
  style,
  xAxisLabel,
  yAxisLabel,
  enableHorizontalChart = false,
  // [CHANGED] Default set to Black (#000000). 
  // If user passes a color, this value is overwritten. If not, it stays Black.
  tooltipTextColor = '#000000',
  ariaLabel,
  ariaDescribedBy,
  dataTestId,
}: BarChartProps<T>) => {
  const { currentTheme } = useTheme();
  const layout = enableHorizontalChart ? 'vertical' : 'horizontal';

  // Generate descriptive aria-label if not provided
  const chartAriaLabel = useMemo(() => {
    if (ariaLabel) return ariaLabel;

    const barNames = barDataKeys
      .map(({ name, key }) => name || String(key))
      .join(', ');
    const dataPoints = data.length;
    const xLabel = xAxisLabel || String(dataKey);
    const yLabel = yAxisLabel || 'value';
    const chartType = enableHorizontalChart ? 'horizontal bar chart' : 'bar chart';

    return `${chartType} showing ${barNames} for ${dataPoints} ${xLabel} categories. Y-axis represents ${yLabel}.`;
  }, [ariaLabel, barDataKeys, data.length, dataKey, xAxisLabel, yAxisLabel, enableHorizontalChart]);

  return (
    <div
      data-testid={dataTestId}
      role="img"
      aria-label={chartAriaLabel}
      aria-describedby={ariaDescribedBy}
      tabIndex={0}
      style={{ outline: 'none' }}
      onKeyDown={(e) => {
        // Allow keyboard navigation for chart interaction
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          // Focus management for interactive chart elements
          const chartElement = e.currentTarget.querySelector('.recharts-wrapper');
          if (chartElement instanceof HTMLElement) {
            chartElement.focus();
          }
        }
      }}
    >
      <ResponsiveContainer width={width} height={height} style={style}>
        <RechartsBarChart
          data={data}
          barSize={barSize}
          layout={layout}
        >
          {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#dddddd" />}

          <XAxis
            type={enableHorizontalChart ? 'number' : 'category'}
            dataKey={enableHorizontalChart ? undefined : (dataKey as string)}
            stroke={currentTheme?.colors?.textSecondary || '#6B7280'}
            interval={0}
          >
            {xAxisLabel && (
              <Label value={xAxisLabel} offset={-5} position="insideBottom" />
            )}
          </XAxis>

          <YAxis
            type={enableHorizontalChart ? 'category' : 'number'}
            dataKey={enableHorizontalChart ? (dataKey as string) : undefined}
            stroke={currentTheme?.colors?.textSecondary || '#6B7280'}
            width={enableHorizontalChart ? 120 : 80}
            label={
              yAxisLabel
                ? {
                  value: yAxisLabel,
                  angle: -90,
                  position: 'insideLeft',
                  dy: 30,
                  style: { textAnchor: 'middle' },
                }
                : undefined
            }
          />

          {showTooltip && (
            <Tooltip
              formatter={rechartsSafeTooltipFormatter}
              cursor={{ fill: '#cfcfd1ff' }}
              // [CHANGED] Directly apply the color variable. 
              // It will be black by default, or the user's color if provided.
              itemStyle={{ color: tooltipTextColor }}
              labelStyle={{ color: tooltipTextColor }}
            />
          )}

          {showLegend && (
            <Legend
              align="center"
              wrapperStyle={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                paddingTop: '10px',
              }}
            />
          )}

          {barDataKeys.map(({ key, color, name }) => (
            <Bar
              key={String(key)}
              dataKey={key as string}
              fill={color || currentTheme?.colors?.primary || '#BFDBFE'}
              radius={enableHorizontalChart ? [0, 3, 3, 0] : [3, 3, 0, 0]}
              name={name}
            />
          ))}
        </RechartsBarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BarChart;