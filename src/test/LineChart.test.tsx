/// <reference types="@testing-library/jest-dom" />
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import LineChart, {
  LineChartProps,
  lineChartTooltipFormatter,
  rechartsSafeTooltipFormatter,
} from '../components/common/LineChart';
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
    LineChart: ({ children, margin }: {
      children: React.ReactNode;
      margin?: { top: number; right: number; left: number; bottom: number };
    }) => (
      <div
        data-testid="line-chart"
        data-margin={JSON.stringify(margin)}
      >
        {children}
      </div>
    ),
    Line: ({ dataKey, stroke, name, type, dot, activeDot, strokeWidth }: {
      dataKey?: string;
      stroke?: string;
      name?: string;
      type?: string;
      dot?: { r: number } | false;
      activeDot?: { r: number };
      strokeWidth?: number;
    }) => (
      <div
        data-testid="line"
        data-key={dataKey}
        data-stroke={stroke}
        data-name={name}
        data-type={type}
        data-dot={dot ? JSON.stringify(dot) : 'false'}
        data-active-dot={activeDot ? JSON.stringify(activeDot) : 'false'}
        data-stroke-width={strokeWidth}
      />
    ),
    XAxis: ({ children, dataKey, stroke }: {
      children?: React.ReactNode;
      dataKey?: string;
      stroke?: string;
    }) => (
      <div
        data-testid="x-axis"
        data-key={dataKey}
        data-stroke={stroke}
      >
        {children}
      </div>
    ),
    YAxis: ({ children, stroke, width, label }: {
      children?: React.ReactNode;
      stroke?: string;
      width?: number;
      label?: { value: string; angle: number; position: string; dy: number; style: { textAnchor: string } };
    }) => (
      <div
        data-testid="y-axis"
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
    Tooltip: ({ formatter }: {
      formatter?: Formatter<string | number, string | number>;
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

describe('LineChart', () => {
  const defaultProps: LineChartProps = {
    data: mockData,
    dataKey: 'month',
    lineDataKeys: [
      { key: 'sales', color: '#0088FE', name: 'Sales' },
      { key: 'revenue', color: '#00C49F', name: 'Revenue' },
    ],
    dataTestId: 'test-line-chart',
  };

  const renderWithTheme = (component: React.ReactElement) => {
    return render(
      <ThemeProvider defaultThemeName="orange">
        {component}
      </ThemeProvider>
    );
  };

  it('renders without crashing', () => {
    renderWithTheme(<LineChart {...defaultProps} />);
    expect(screen.getByTestId('line-chart')).toBeInTheDocument();
  });

  it('renders correct number of lines', () => {
    renderWithTheme(<LineChart {...defaultProps} />);
    // Should render 2 lines (sales and revenue)
    expect(screen.getAllByTestId('line')).toHaveLength(2);
  });

  it('renders XAxis and YAxis', () => {
    renderWithTheme(<LineChart {...defaultProps} />);
    expect(screen.getByTestId('x-axis')).toBeInTheDocument();
    expect(screen.getByTestId('y-axis')).toBeInTheDocument();
  });

  it('shows grid when showGrid is true', () => {
    renderWithTheme(<LineChart {...defaultProps} showGrid />);
    expect(screen.getByTestId('cartesian-grid')).toBeInTheDocument();
  });

  it('hides grid when showGrid is false', () => {
    renderWithTheme(<LineChart {...defaultProps} showGrid={false} />);
    expect(screen.queryByTestId('cartesian-grid')).not.toBeInTheDocument();
  });

  it('shows tooltip when showTooltip is true', () => {
    renderWithTheme(<LineChart {...defaultProps} showTooltip />);
    expect(screen.getByTestId('tooltip')).toBeInTheDocument();
  });

  it('hides tooltip when showTooltip is false', () => {
    renderWithTheme(<LineChart {...defaultProps} showTooltip={false} />);
    expect(screen.queryByTestId('tooltip')).not.toBeInTheDocument();
  });

  it('shows legend when showLegend is true', () => {
    renderWithTheme(<LineChart {...defaultProps} showLegend />);
    expect(screen.getByTestId('legend')).toBeInTheDocument();
  });

  it('hides legend when showLegend is false', () => {
    renderWithTheme(<LineChart {...defaultProps} showLegend={false} />);
    expect(screen.queryByTestId('legend')).not.toBeInTheDocument();
  });

  it('shows dots when showDots is true', () => {
    renderWithTheme(<LineChart {...defaultProps} showDots />);
    const lines = screen.getAllByTestId('line');
    lines.forEach(line => {
      const dot = line.getAttribute('data-dot');
      expect(dot).not.toBe('false');
    });
  });

  it('hides dots when showDots is false', () => {
    renderWithTheme(<LineChart {...defaultProps} showDots={false} />);
    const lines = screen.getAllByTestId('line');
    lines.forEach(line => {
      const dot = line.getAttribute('data-dot');
      expect(dot).toBe('false');
    });
  });

  it('applies custom dotSize', () => {
    renderWithTheme(<LineChart {...defaultProps} dotSize={10} />);
    const lines = screen.getAllByTestId('line');
    lines.forEach(line => {
      const dot = JSON.parse(line.getAttribute('data-dot') || '{}');
      expect(dot.r).toBe(5); // dotSize / 2
    });
  });

  it('applies custom lineType', () => {
    renderWithTheme(<LineChart {...defaultProps} lineType="linear" />);
    const lines = screen.getAllByTestId('line');
    lines.forEach(line => {
      expect(line).toHaveAttribute('data-type', 'linear');
    });
  });

  it('applies default lineType monotone', () => {
    renderWithTheme(<LineChart {...defaultProps} />);
    const lines = screen.getAllByTestId('line');
    lines.forEach(line => {
      expect(line).toHaveAttribute('data-type', 'monotone');
    });
  });

  it('applies custom style to the container', () => {
    const { container } = renderWithTheme(
      <LineChart {...defaultProps} style={{ border: '1px solid red' }} />
    );
    const responsiveContainer = container.querySelector('[data-testid="responsive-container"]');
    expect(responsiveContainer).toHaveStyle('border: 1px solid red');
  });

  it('applies custom width and height', () => {
    renderWithTheme(<LineChart {...defaultProps} width={500} height={400} />);
    const container = screen.getByTestId('responsive-container');
    expect(container).toHaveStyle({ width: '500px', height: '400px' });
  });

  it('applies percentage width and height', () => {
    renderWithTheme(<LineChart {...defaultProps} width="80%" height="60%" />);
    const container = screen.getByTestId('responsive-container');
    expect(container).toHaveStyle({ width: '80%', height: '60%' });
  });

  it('applies default margin to LineChart', () => {
    renderWithTheme(<LineChart {...defaultProps} />);
    const chart = screen.getByTestId('line-chart');
    const margin = JSON.parse(chart.getAttribute('data-margin') || '{}');
    expect(margin).toEqual({ top: 5, right: 30, left: 20, bottom: 30 });
  });

  it('renders xAxisLabel when provided', () => {
    renderWithTheme(<LineChart {...defaultProps} xAxisLabel="Month" />);
    const label = screen.getByTestId('axis-label');
    expect(label).toHaveAttribute('data-value', 'Month');
    expect(label).toHaveAttribute('data-position', 'insideBottom');
  });

  it('renders yAxisLabel when provided', () => {
    renderWithTheme(<LineChart {...defaultProps} yAxisLabel="Amount" />);
    const yAxis = screen.getByTestId('y-axis');
    expect(yAxis).toHaveAttribute('data-label', 'Amount');
  });

  it('uses custom colors from lineDataKeys', () => {
    renderWithTheme(<LineChart {...defaultProps} />);
    const lines = screen.getAllByTestId('line');
    expect(lines[0]).toHaveAttribute('data-stroke', '#0088FE');
    expect(lines[1]).toHaveAttribute('data-stroke', '#00C49F');
  });

  it('uses theme color when color is not provided in lineDataKeys', () => {
    const propsWithoutColor: LineChartProps = {
      data: mockData,
      dataKey: 'month',
      lineDataKeys: [
        { key: 'sales', name: 'Sales' },
      ],
      dataTestId: 'line-chart-no-color',
    };
    renderWithTheme(<LineChart {...propsWithoutColor} />);
    const line = screen.getByTestId('line');
    // Should use theme primary color or fallback
    expect(line).toHaveAttribute('data-stroke');
  });

  it('uses custom names from lineDataKeys', () => {
    renderWithTheme(<LineChart {...defaultProps} />);
    const lines = screen.getAllByTestId('line');
    expect(lines[0]).toHaveAttribute('data-name', 'Sales');
    expect(lines[1]).toHaveAttribute('data-name', 'Revenue');
  });

  it('applies strokeWidth of 2', () => {
    renderWithTheme(<LineChart {...defaultProps} />);
    const lines = screen.getAllByTestId('line');
    lines.forEach(line => {
      expect(line).toHaveAttribute('data-stroke-width', '2');
    });
  });

  it('applies activeDot with correct size', () => {
    renderWithTheme(<LineChart {...defaultProps} dotSize={8} />);
    const lines = screen.getAllByTestId('line');
    lines.forEach(line => {
      const activeDot = JSON.parse(line.getAttribute('data-active-dot') || '{}');
      expect(activeDot.r).toBe(8);
    });
  });

  it('generates descriptive aria-label when not provided', () => {
    renderWithTheme(<LineChart {...defaultProps} />);
    const chartContainer = screen.getByRole('img');
    const ariaLabel = chartContainer.getAttribute('aria-label');
    expect(ariaLabel).toContain('Line chart');
    expect(ariaLabel).toContain('Sales');
    expect(ariaLabel).toContain('Revenue');
  });

  it('uses custom ariaLabel when provided', () => {
    renderWithTheme(<LineChart {...defaultProps} ariaLabel="Custom Chart Label" />);
    const chartContainer = screen.getByRole('img');
    expect(chartContainer).toHaveAttribute('aria-label', 'Custom Chart Label');
  });

  it('applies ariaDescribedBy when provided', () => {
    renderWithTheme(<LineChart {...defaultProps} ariaDescribedBy="chart-description" />);
    const chartContainer = screen.getByRole('img');
    expect(chartContainer).toHaveAttribute('aria-describedby', 'chart-description');
  });

  it('has tabIndex for keyboard navigation', () => {
    renderWithTheme(<LineChart {...defaultProps} />);
    const chartContainer = screen.getByRole('img');
    expect(chartContainer).toHaveAttribute('tabIndex', '0');
  });

  it('handles keyboard navigation with Enter key', () => {
    renderWithTheme(<LineChart {...defaultProps} />);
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
    renderWithTheme(<LineChart {...defaultProps} />);
    const chartContainer = screen.getByRole('img');

    const mockElement = document.createElement('div');
    mockElement.className = 'recharts-wrapper';
    vi.spyOn(chartContainer, 'querySelector').mockReturnValue(mockElement);
    const focusSpy = vi.spyOn(mockElement, 'focus');

    fireEvent.keyDown(chartContainer, { key: ' ' });
    expect(focusSpy).toHaveBeenCalled();
  });

  it('does not focus on other keys', () => {
    renderWithTheme(<LineChart {...defaultProps} />);
    const chartContainer = screen.getByRole('img');

    const mockElement = document.createElement('div');
    mockElement.className = 'recharts-wrapper';
    vi.spyOn(chartContainer, 'querySelector').mockReturnValue(mockElement);
    const focusSpy = vi.spyOn(mockElement, 'focus');

    fireEvent.keyDown(chartContainer, { key: 'Tab' });
    expect(focusSpy).not.toHaveBeenCalled();
  });

  it('has outline: none style', () => {
    renderWithTheme(<LineChart {...defaultProps} />);
    const chartContainer = screen.getByRole('img');
    expect(chartContainer).toHaveStyle('outline: none');
  });

  it('uses default height of 500', () => {
    renderWithTheme(<LineChart {...defaultProps} />);
    const container = screen.getByTestId('responsive-container');
    expect(container).toHaveStyle({ height: '500px' });
  });

  it('uses default showLegend of true', () => {
    renderWithTheme(<LineChart {...defaultProps} />);
    expect(screen.getByTestId('legend')).toBeInTheDocument();
  });

  it('supports all lineType options', () => {
    const lineTypes = ['basis', 'basisClosed', 'basisOpen', 'linear', 'linearClosed', 'natural', 'monotoneX', 'monotoneY', 'monotone', 'step', 'stepBefore', 'stepAfter'] as const;

    lineTypes.forEach(lineType => {
      const { unmount } = renderWithTheme(<LineChart {...defaultProps} lineType={lineType} />);
      const lines = screen.getAllByTestId('line');
      lines.forEach(line => {
        expect(line).toHaveAttribute('data-type', lineType);
      });
      unmount();
    });
  });
});

describe('LineChart Helpers', () => {
  describe('lineChartTooltipFormatter', () => {
    it('formats number value with dollar sign and locale string', () => {
      const [formattedValue] = lineChartTooltipFormatter(1234, 'Sales');
      expect(formattedValue).toBe('$1,234');
    });

    it('returns string value as is', () => {
      const [formattedValue] = lineChartTooltipFormatter('abc', 'Name');
      expect(formattedValue).toBe('abc');
    });

    it('returns empty string for null value', () => {
      const [formattedValue] = lineChartTooltipFormatter(null, 'Name');
      expect(formattedValue).toBe('');
    });

    it('returns null for null name when value is number', () => {
      const [, formattedName] = lineChartTooltipFormatter(1234, null);
      expect(formattedName).toBeNull();
    });

    it('returns empty string for null name when value is not number', () => {
      const [, formattedName] = lineChartTooltipFormatter('test', null);
      expect(formattedName).toBe('');
    });

    it('handles large numbers correctly', () => {
      const [formattedValue] = lineChartTooltipFormatter(1234567, 'Revenue');
      expect(formattedValue).toBe('$1,234,567');
    });

    it('handles zero value', () => {
      const [formattedValue] = lineChartTooltipFormatter(0, 'Sales');
      expect(formattedValue).toBe('$0');
    });
  });

  describe('rechartsSafeTooltipFormatter', () => {
    it('calls lineChartTooltipFormatter correctly', () => {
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

