import React, { useMemo } from 'react';
import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Label,
} from 'recharts';
import type { Formatter } from 'recharts/types/component/DefaultTooltipContent';
import { useTheme } from '../../contexts/useTheme';

export type LineChartData = Record<string, string | number>;

export type LineKey<T extends LineChartData> = {
  key: keyof T;
  color?: string;
  name?: string;
};

export interface LineChartProps<T extends LineChartData = LineChartData> {
  data: T[];
  dataKey: keyof T;
  lineDataKeys: LineKey<T>[];
  height?: number | `${number}%`;
  width?: number | `${number}%`;
  showLegend?: boolean;
  showTooltip?: boolean;
  showGrid?: boolean;
  showDots?: boolean;
  style?: React.CSSProperties;
  lineType?: 'basis' | 'basisClosed' | 'basisOpen' | 'linear' | 'linearClosed' | 'natural' | 'monotoneX' | 'monotoneY' | 'monotone' | 'step' | 'stepBefore' | 'stepAfter';
  dotSize?: number;
  xAxisLabel?: string;
  yAxisLabel?: string;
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
export const lineChartTooltipFormatter = (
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
> = (value, name) => lineChartTooltipFormatter(value ?? null, name ?? null);

const LineChart = <T extends LineChartData = LineChartData>({
  data,
  dataKey,
  lineDataKeys,
  width = '100%',
  height = 500,
  showLegend = true,
  showTooltip = true,
  showGrid = true,
  showDots = true,
  lineType = 'monotone',
  dotSize = 8,
  style,
  xAxisLabel,
  yAxisLabel,
  ariaLabel,
  ariaDescribedBy,
  dataTestId,
}: LineChartProps<T>) => {
  const { currentTheme } = useTheme();

  // Generate descriptive aria-label if not provided
  const chartAriaLabel = useMemo(() => {
    if (ariaLabel) return ariaLabel;

    const lineNames = lineDataKeys
      .map(({ name, key }) => name || String(key))
      .join(', ');
    const dataPoints = data.length;
    const xLabel = xAxisLabel || String(dataKey);
    const yLabel = yAxisLabel || 'value';

    return `Line chart showing ${lineNames} over ${dataPoints} ${xLabel} points. Y-axis represents ${yLabel}.`;
  }, [ariaLabel, lineDataKeys, data.length, dataKey, xAxisLabel, yAxisLabel]);

  // Memoize line elements for performance
  const lineElements = useMemo(() => {
    return lineDataKeys.map(({ key, color, name }) => (
      <Line
        key={String(key)}
        type={lineType}
        dataKey={key as string}
        stroke={color || currentTheme?.colors?.primary || 'var(--chart-line-fallback, #8884d8)'}
        name={name}
        dot={showDots ? { r: dotSize / 2 } : false}
        activeDot={{ r: dotSize }}
        strokeWidth={2}
      />
    ));
  }, [lineDataKeys, lineType, showDots, dotSize, currentTheme]);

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
        <RechartsLineChart
          data={data}
          margin={{ top: 5, right: 30, left: 20, bottom: 30 }}
        >
          {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid-stroke, #dddddd)" />}
          <XAxis
            dataKey={dataKey as string}
            stroke={currentTheme?.colors?.textSecondary || 'var(--chart-text-secondary, #666)'}
          >
            {xAxisLabel && (
              <Label value={xAxisLabel} offset={-5} position="insideBottom" />
            )}
          </XAxis>
          <YAxis
            stroke={currentTheme?.colors?.textSecondary || 'var(--chart-text-secondary, #666)'}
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
            width={80}
          />
          {showTooltip && (
            <Tooltip formatter={rechartsSafeTooltipFormatter} />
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
          {lineElements}
        </RechartsLineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LineChart;