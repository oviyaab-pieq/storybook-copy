/// <reference types="@testing-library/jest-dom" />
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import BarChart, {
  BarChartProps,
  barChartTooltipFormatter,
  rechartsSafeTooltipFormatter,
} from '../components/common/BarChart';
import { ThemeProvider } from '../contexts/ThemeContext';
import type { Formatter } from 'recharts/types/component/DefaultTooltipContent';

// Mock Recharts components
vi.mock('recharts', async () => {
  const original = await vi.importActual('recharts');
  return {
    ...original,
    ResponsiveContainer: ({ children, style, width, height }: {
      children: React.ReactNode;
      style?: React.CSSProperties;
      width?: number | string;
      height?: number | string;
    }) => (
      <div
        className="recharts-responsive-container"
        style={{ width, height, ...style }}
        data-testid="responsive-container"
      >
        {children}
      </div>
    ),
    BarChart: ({ children, barSize, layout }: {
      children: React.ReactNode;
      barSize?: number;
      layout?: 'horizontal' | 'vertical';
    }) => (
      <div
        data-testid="bar-chart"
        data-bar-size={barSize}
        data-layout={layout}
      >
        {children}
      </div>
    ),
    Bar: ({ dataKey, fill, name, radius }: {
      dataKey?: string;
      fill?: string;
      name?: string;
      radius?: number[];
    }) => (
      <div
        data-testid="bar"
        data-key={dataKey}
        data-fill={fill}
        data-name={name}
        data-radius={JSON.stringify(radius)}
      />
    ),
    XAxis: ({ children, type, dataKey, stroke }: {
      children?: React.ReactNode;
      type?: 'number' | 'category';
      dataKey?: string;
      stroke?: string;
    }) => (
      <div
        data-testid="x-axis"
        data-type={type}
        data-key={dataKey}
        data-stroke={stroke}
      >
        {children}
      </div>
    ),
    YAxis: ({ children, type, dataKey, stroke, width, label }: {
      children?: React.ReactNode;
      type?: 'number' | 'category';
      dataKey?: string;
      stroke?: string;
      width?: number;
      label?: { value: string; angle: number; position: string; dy: number; style: { textAnchor: string } };
    }) => (
      <div
        data-testid="y-axis"
        data-type={type}
        data-key={dataKey}
        data-stroke={stroke}
        data-width={width}
        data-label={label ? label.value : undefined}
      >
        {children}
      </div>
    ),
    CartesianGrid: ({ strokeDasharray, stroke }: {
      strokeDasharray?: string;
      stroke?: string;
    }) => (
      <div
        data-testid="cartesian-grid"
        data-stroke-dasharray={strokeDasharray}
        data-stroke={stroke}
      />
    ),
    Tooltip: ({ formatter, cursor, itemStyle, labelStyle }: {
      formatter?: Formatter<string | number, string | number>;
      cursor?: { fill: string };
      itemStyle?: { color: string };
      labelStyle?: { color: string };
    }) => {
      // Test formatter if provided
      if (formatter) {
        const mockItem = { value: 1234, name: 'Test' };
        const mockPayload = [mockItem];
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const result = formatter(1234, 'Test', mockItem as any, 0, mockPayload as any);
        return (
          <div
            data-testid="tooltip"
            data-formatter-result={JSON.stringify(result)}
            data-cursor-fill={cursor?.fill}
            data-item-color={itemStyle?.color}
            data-label-color={labelStyle?.color}
          />
        );
      }
      return <div data-testid="tooltip" />;
    },
    Legend: ({ align, wrapperStyle }: {
      align?: string;
      wrapperStyle?: React.CSSProperties;
    }) => (
      <div
        data-testid="legend"
        data-align={align}
        style={wrapperStyle}
      />
    ),
    Label: ({ value, offset, position }: {
      value?: string;
      offset?: number;
      position?: string;
    }) => (
      <div
        data-testid="axis-label"
        data-value={value}
        data-offset={offset}
        data-position={position}
      />
    ),
  };
});

const mockData = [
  { month: 'Jan', sales: 4000, revenue: 3000 },
  { month: 'Feb', sales: 3000, revenue: 2000 },
  { month: 'Mar', sales: 5000, revenue: 4000 },
];

describe('BarChart', () => {
  const defaultProps: BarChartProps = {
    data: mockData,
    dataKey: 'month',
    barDataKeys: [
      { key: 'sales', color: '#0088FE', name: 'Sales' },
      { key: 'revenue', color: '#00C49F', name: 'Revenue' },
    ],
    dataTestId: 'test-bar-chart',
  };

  const renderWithTheme = (component: React.ReactElement) => {
    return render(
      <ThemeProvider defaultThemeName="orange">
        {component}
      </ThemeProvider>
    );
  };

  it('renders without crashing', () => {
    renderWithTheme(<BarChart {...defaultProps} />);
    expect(screen.getByTestId('bar-chart')).toBeInTheDocument();
  });

  it('renders with data-testid', () => {
    renderWithTheme(<BarChart {...defaultProps} />);
    expect(screen.getByTestId('test-bar-chart')).toBeInTheDocument();
  });

  it('renders correct number of bars', () => {
    renderWithTheme(<BarChart {...defaultProps} />);
    // Should render 2 bars (sales and revenue)
    expect(screen.getAllByTestId('bar')).toHaveLength(2);
  });

  it('renders XAxis and YAxis', () => {
    renderWithTheme(<BarChart {...defaultProps} />);
    expect(screen.getByTestId('x-axis')).toBeInTheDocument();
    expect(screen.getByTestId('y-axis')).toBeInTheDocument();
  });

  it('shows grid when showGrid is true', () => {
    renderWithTheme(<BarChart {...defaultProps} showGrid />);
    expect(screen.getByTestId('cartesian-grid')).toBeInTheDocument();
  });

  it('hides grid when showGrid is false', () => {
    renderWithTheme(<BarChart {...defaultProps} showGrid={false} />);
    expect(screen.queryByTestId('cartesian-grid')).not.toBeInTheDocument();
  });

  it('shows tooltip when showTooltip is true', () => {
    renderWithTheme(<BarChart {...defaultProps} showTooltip />);
    expect(screen.getByTestId('tooltip')).toBeInTheDocument();
  });

  it('hides tooltip when showTooltip is false', () => {
    renderWithTheme(<BarChart {...defaultProps} showTooltip={false} />);
    expect(screen.queryByTestId('tooltip')).not.toBeInTheDocument();
  });

  it('shows legend when showLegend is true', () => {
    renderWithTheme(<BarChart {...defaultProps} showLegend />);
    expect(screen.getByTestId('legend')).toBeInTheDocument();
  });

  it('hides legend when showLegend is false', () => {
    renderWithTheme(<BarChart {...defaultProps} showLegend={false} />);
    expect(screen.queryByTestId('legend')).not.toBeInTheDocument();
  });

  it('applies custom style to the container', () => {
    const { container } = renderWithTheme(
      <BarChart {...defaultProps} style={{ border: '1px solid red' }} />
    );
    const responsiveContainer = container.querySelector('[data-testid="responsive-container"]');
    expect(responsiveContainer).toHaveStyle('border: 1px solid red');
  });

  it('applies custom width and height', () => {
    renderWithTheme(<BarChart {...defaultProps} width={500} height={400} />);
    const container = screen.getByTestId('responsive-container');
    expect(container).toHaveStyle({ width: '500px', height: '400px' });
  });

  it('applies percentage width and height', () => {
    renderWithTheme(<BarChart {...defaultProps} width="80%" height="60%" />);
    const container = screen.getByTestId('responsive-container');
    expect(container).toHaveStyle({ width: '80%', height: '60%' });
  });

  it('applies custom barSize', () => {
    renderWithTheme(<BarChart {...defaultProps} barSize={30} />);
    const chart = screen.getByTestId('bar-chart');
    expect(chart).toHaveAttribute('data-bar-size', '30');
  });

  it('renders horizontal chart when enableHorizontalChart is true', () => {
    renderWithTheme(<BarChart {...defaultProps} enableHorizontalChart />);
    const chart = screen.getByTestId('bar-chart');
    expect(chart).toHaveAttribute('data-layout', 'vertical');

    const xAxis = screen.getByTestId('x-axis');
    expect(xAxis).toHaveAttribute('data-type', 'number');

    const yAxis = screen.getByTestId('y-axis');
    expect(yAxis).toHaveAttribute('data-type', 'category');
    expect(yAxis).toHaveAttribute('data-key', 'month');
    expect(yAxis).toHaveAttribute('data-width', '120');
  });

  it('renders vertical chart by default', () => {
    renderWithTheme(<BarChart {...defaultProps} />);
    const chart = screen.getByTestId('bar-chart');
    expect(chart).toHaveAttribute('data-layout', 'horizontal');

    const xAxis = screen.getByTestId('x-axis');
    expect(xAxis).toHaveAttribute('data-type', 'category');
    expect(xAxis).toHaveAttribute('data-key', 'month');

    const yAxis = screen.getByTestId('y-axis');
    expect(yAxis).toHaveAttribute('data-type', 'number');
    expect(yAxis).toHaveAttribute('data-width', '80');
  });

  it('applies correct bar radius for horizontal chart', () => {
    renderWithTheme(<BarChart {...defaultProps} enableHorizontalChart />);
    const bars = screen.getAllByTestId('bar');
    bars.forEach(bar => {
      const radius = bar.getAttribute('data-radius');
      expect(radius).toBe(JSON.stringify([0, 3, 3, 0]));
    });
  });

  it('applies correct bar radius for vertical chart', () => {
    renderWithTheme(<BarChart {...defaultProps} />);
    const bars = screen.getAllByTestId('bar');
    bars.forEach(bar => {
      const radius = bar.getAttribute('data-radius');
      expect(radius).toBe(JSON.stringify([3, 3, 0, 0]));
    });
  });

  it('renders xAxisLabel when provided', () => {
    renderWithTheme(<BarChart {...defaultProps} xAxisLabel="Month" />);
    const label = screen.getByTestId('axis-label');
    expect(label).toHaveAttribute('data-value', 'Month');
    expect(label).toHaveAttribute('data-position', 'insideBottom');
  });

  it('renders yAxisLabel when provided', () => {
    renderWithTheme(<BarChart {...defaultProps} yAxisLabel="Amount" />);
    const yAxis = screen.getByTestId('y-axis');
    expect(yAxis).toHaveAttribute('data-label', 'Amount');
  });

  it('uses custom colors from barDataKeys', () => {
    renderWithTheme(<BarChart {...defaultProps} />);
    const bars = screen.getAllByTestId('bar');
    expect(bars[0]).toHaveAttribute('data-fill', '#0088FE');
    expect(bars[1]).toHaveAttribute('data-fill', '#00C49F');
  });

  it('uses theme color when color is not provided in barDataKeys', () => {
    const propsWithoutColor: BarChartProps = {
      data: mockData,
      dataKey: 'month',
      barDataKeys: [
        { key: 'sales', name: 'Sales' },
      ],
      dataTestId: 'bar-chart-no-color',
    };
    renderWithTheme(<BarChart {...propsWithoutColor} />);
    const bar = screen.getByTestId('bar');
    // Should use theme primary color or fallback
    expect(bar).toHaveAttribute('data-fill');
  });

  it('uses custom names from barDataKeys', () => {
    renderWithTheme(<BarChart {...defaultProps} />);
    const bars = screen.getAllByTestId('bar');
    expect(bars[0]).toHaveAttribute('data-name', 'Sales');
    expect(bars[1]).toHaveAttribute('data-name', 'Revenue');
  });

  it('applies custom tooltipTextColor', () => {
    renderWithTheme(<BarChart {...defaultProps} tooltipTextColor="#FF0000" />);
    const tooltip = screen.getByTestId('tooltip');
    expect(tooltip).toHaveAttribute('data-item-color', '#FF0000');
    expect(tooltip).toHaveAttribute('data-label-color', '#FF0000');
  });

  it('uses default tooltipTextColor when not provided', () => {
    renderWithTheme(<BarChart {...defaultProps} />);
    const tooltip = screen.getByTestId('tooltip');
    expect(tooltip).toHaveAttribute('data-item-color', '#000000');
    expect(tooltip).toHaveAttribute('data-label-color', '#000000');
  });

  it('generates descriptive aria-label when not provided', () => {
    renderWithTheme(<BarChart {...defaultProps} />);
    const chartContainer = screen.getByRole('img');
    const ariaLabel = chartContainer.getAttribute('aria-label');
    expect(ariaLabel).toContain('bar chart');
    expect(ariaLabel).toContain('Sales');
    expect(ariaLabel).toContain('Revenue');
  });

  it('uses custom ariaLabel when provided', () => {
    renderWithTheme(<BarChart {...defaultProps} ariaLabel="Custom Chart Label" />);
    const chartContainer = screen.getByRole('img');
    expect(chartContainer).toHaveAttribute('aria-label', 'Custom Chart Label');
  });

  it('applies ariaDescribedBy when provided', () => {
    renderWithTheme(<BarChart {...defaultProps} ariaDescribedBy="chart-description" />);
    const chartContainer = screen.getByRole('img');
    expect(chartContainer).toHaveAttribute('aria-describedby', 'chart-description');
  });

  it('generates horizontal chart aria-label when enableHorizontalChart is true', () => {
    renderWithTheme(<BarChart {...defaultProps} enableHorizontalChart />);
    const chartContainer = screen.getByRole('img');
    const ariaLabel = chartContainer.getAttribute('aria-label');
    expect(ariaLabel).toContain('horizontal bar chart');
  });

  it('has tabIndex for keyboard navigation', () => {
    renderWithTheme(<BarChart {...defaultProps} />);
    const chartContainer = screen.getByRole('img');
    expect(chartContainer).toHaveAttribute('tabIndex', '0');
  });

  it('handles keyboard navigation with Enter key', () => {
    renderWithTheme(<BarChart {...defaultProps} />);
    const chartContainer = screen.getByRole('img');

    // Mock querySelector to return a focusable element
    const mockElement = document.createElement('div');
    mockElement.className = 'recharts-wrapper';
    vi.spyOn(chartContainer, 'querySelector').mockReturnValue(mockElement);
    const focusSpy = vi.spyOn(mockElement, 'focus');

    fireEvent.keyDown(chartContainer, { key: 'Enter' });
    expect(focusSpy).toHaveBeenCalled();
  });

  it('handles keyboard navigation with Space key', () => {
    renderWithTheme(<BarChart {...defaultProps} />);
    const chartContainer = screen.getByRole('img');

    const mockElement = document.createElement('div');
    mockElement.className = 'recharts-wrapper';
    vi.spyOn(chartContainer, 'querySelector').mockReturnValue(mockElement);
    const focusSpy = vi.spyOn(mockElement, 'focus');

    fireEvent.keyDown(chartContainer, { key: ' ' });
    expect(focusSpy).toHaveBeenCalled();
  });

  it('does not focus on other keys', () => {
    renderWithTheme(<BarChart {...defaultProps} />);
    const chartContainer = screen.getByRole('img');

    const mockElement = document.createElement('div');
    mockElement.className = 'recharts-wrapper';
    vi.spyOn(chartContainer, 'querySelector').mockReturnValue(mockElement);
    const focusSpy = vi.spyOn(mockElement, 'focus');

    fireEvent.keyDown(chartContainer, { key: 'Tab' });
    expect(focusSpy).not.toHaveBeenCalled();
  });

  it('has outline: none style', () => {
    renderWithTheme(<BarChart {...defaultProps} />);
    const chartContainer = screen.getByRole('img');
    expect(chartContainer).toHaveStyle('outline: none');
  });
});

describe('BarChart Helpers', () => {
  describe('barChartTooltipFormatter', () => {
    it('formats number value with dollar sign and locale string', () => {
      const [formattedValue] = barChartTooltipFormatter(1234, 'Sales');
      expect(formattedValue).toBe('$1,234');
    });

    it('returns string value as is', () => {
      const [formattedValue] = barChartTooltipFormatter('abc', 'Name');
      expect(formattedValue).toBe('abc');
    });

    it('returns empty string for null value', () => {
      const [formattedValue] = barChartTooltipFormatter(null, 'Name');
      expect(formattedValue).toBe('');
    });

    it('returns null for null name when value is number', () => {
      const [, formattedName] = barChartTooltipFormatter(1234, null);
      expect(formattedName).toBeNull();
    });

    it('returns empty string for null name when value is not number', () => {
      const [, formattedName] = barChartTooltipFormatter('test', null);
      expect(formattedName).toBe('');
    });

    it('handles large numbers correctly', () => {
      const [formattedValue] = barChartTooltipFormatter(1234567, 'Revenue');
      expect(formattedValue).toBe('$1,234,567');
    });

    it('handles zero value', () => {
      const [formattedValue] = barChartTooltipFormatter(0, 'Sales');
      expect(formattedValue).toBe('$0');
    });
  });

  describe('rechartsSafeTooltipFormatter', () => {
    it('calls barChartTooltipFormatter correctly', () => {
      const mockItem = { value: 1234, name: 'Test' };
      const mockPayload = [mockItem];
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const result = rechartsSafeTooltipFormatter(1234, 'Test', mockItem as any, 0, mockPayload as any);
      expect(result).toEqual(['$1,234', 'Test']);
    });

    it('handles string values', () => {
      const mockItem = { value: 'test', name: 'Name' };
      const mockPayload = [mockItem];
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const result = rechartsSafeTooltipFormatter('test', 'Name', mockItem as any, 0, mockPayload as any);
      expect(result).toEqual(['test', 'Name']);
    });
  });
});

