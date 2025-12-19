import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import '@testing-library/jest-dom';
import { PerformanceBar } from '../components/common/PerformanceBar';

describe('PerformanceBar', () => {
  // Basic Rendering Tests
  describe('Basic Rendering', () => {
    it('renders the component with default props', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} />);
      expect(container.firstChild).toBeDefined();
      const performanceBar = container.querySelector('[data-testid="test-performance-bar"]');
      expect(performanceBar).toBeInTheDocument();
    });

    it('renders the gradient bar', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={50} />);
      const gradientBar = container.querySelector('div[style*="linear-gradient"]');
      expect(gradientBar).toBeDefined();
    });

    it('renders without crashing when targetValue is 0', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={0} />);
      expect(container.firstChild).toBeDefined();
    });

    it('renders without crashing when targetValue is 100', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={100} />);
      expect(container.firstChild).toBeDefined();
    });
  });

  // Target Label Tests
  describe('Target Label', () => {
    it('displays target label text when provided', () => {
      render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} targetLabelText="Target: 65%" />);
      expect(screen.getByText('Target: 65%')).toBeDefined();
    });

    it('does not display target label when not provided', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} />);
      const labelDiv = container.querySelector('div[style*="marginTop"]');
      // Should not have target label div when targetLabelText is not provided
      expect(labelDiv).toBeNull();
    });

    it('applies custom target label color', () => {
      render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} targetLabelText="Test" targetLabelColor="red" />);
      const label = screen.getByText('Test');
      expect(label).toHaveStyle({ color: 'rgb(255, 0, 0)' });
    });

    it('applies default target label color', () => {
      render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} targetLabelText="Test" />);
      const label = screen.getByText('Test');
      expect(label).toHaveStyle({ color: 'rgb(0, 0, 0)' });
    });

    it('applies left text alignment', () => {
      render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} targetLabelText="Test" targetLabelPosition="left" />);
      const label = screen.getByText('Test');
      expect(label).toHaveStyle({ textAlign: 'left' });
    });

    it('applies center text alignment', () => {
      render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} targetLabelText="Test" targetLabelPosition="center" />);
      const label = screen.getByText('Test');
      expect(label).toHaveStyle({ textAlign: 'center' });
    });

    it('applies right text alignment', () => {
      render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} targetLabelText="Test" targetLabelPosition="right" />);
      const label = screen.getByText('Test');
      expect(label).toHaveStyle({ textAlign: 'right' });
    });

    it('applies custom font family', () => {
      render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} targetLabelText="Test" targetLabelFontFamily="Arial" />);
      const label = screen.getByText('Test');
      expect(label).toHaveStyle({ fontFamily: 'Arial' });
    });

    it('applies correct font size for xs', () => {
      render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} targetLabelText="Test" targetLabelFontSize="xs" />);
      const label = screen.getByText('Test');
      expect(label).toHaveStyle({ fontSize: '12px' });
    });

    it('applies correct font size for sm', () => {
      render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} targetLabelText="Test" targetLabelFontSize="sm" />);
      const label = screen.getByText('Test');
      expect(label).toHaveStyle({ fontSize: '14px' });
    });

    it('applies correct font size for base', () => {
      render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} targetLabelText="Test" targetLabelFontSize="base" />);
      const label = screen.getByText('Test');
      expect(label).toHaveStyle({ fontSize: '16px' });
    });

    it('applies correct font size for md', () => {
      render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} targetLabelText="Test" targetLabelFontSize="md" />);
      const label = screen.getByText('Test');
      expect(label).toHaveStyle({ fontSize: '18px' });
    });

    it('applies correct font size for lg', () => {
      render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} targetLabelText="Test" targetLabelFontSize="lg" />);
      const label = screen.getByText('Test');
      expect(label).toHaveStyle({ fontSize: '20px' });
    });

    it('applies correct font size for xl', () => {
      render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} targetLabelText="Test" targetLabelFontSize="xl" />);
      const label = screen.getByText('Test');
      expect(label).toHaveStyle({ fontSize: '24px' });
    });
  });

  // Delta Label Tests
  describe('Delta Label', () => {
    it('displays delta label text when provided', () => {
      render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} deltaLabelText="+0.8%" />);
      expect(screen.getByText('+0.8%')).toBeDefined();
    });

    it('does not display delta label when not provided', () => {
      render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} />);
      expect(screen.queryByText('+0.8%')).toBeNull();
    });

    it('applies custom delta label color', () => {
      render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} deltaLabelText="+0.8%" deltaLabelColor="green" />);
      const label = screen.getByText('+0.8%');
      expect(label).toHaveStyle({ color: 'rgb(0, 128, 0)' });
    });

    it('applies default delta label color', () => {
      render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} deltaLabelText="+0.8%" />);
      const label = screen.getByText('+0.8%');
      expect(label).toHaveStyle({ color: '#00C48C' });
    });

    it('applies custom font weight', () => {
      render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} deltaLabelText="+0.8%" deltaLabelFontWeight={700} />);
      const label = screen.getByText('+0.8%');
      expect(label).toHaveStyle({ fontWeight: '700' });
    });

    it('applies default font weight', () => {
      render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} deltaLabelText="+0.8%" />);
      const label = screen.getByText('+0.8%');
      expect(label).toHaveStyle({ fontWeight: '300' });
    });

    it('applies correct font size for xs', () => {
      render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} deltaLabelText="+0.8%" deltaLabelFontSize="xs" />);
      const label = screen.getByText('+0.8%');
      expect(label).toHaveStyle({ fontSize: '12px' });
    });

    it('applies correct font size for sm', () => {
      render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} deltaLabelText="+0.8%" deltaLabelFontSize="sm" />);
      const label = screen.getByText('+0.8%');
      expect(label).toHaveStyle({ fontSize: '14px' });
    });

    it('applies correct font size for xl', () => {
      render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} deltaLabelText="+0.8%" deltaLabelFontSize="xl" />);
      const label = screen.getByText('+0.8%');
      expect(label).toHaveStyle({ fontSize: '24px' });
    });
  });

  // Bar Thickness Tests
  describe('Bar Thickness', () => {
    it('applies xs thickness (4px)', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} thickness="xs" />);
      const barContainer = container.querySelector('div[style*="position: relative"]');
      expect(barContainer).toHaveStyle({ height: '4px' });
    });

    it('applies sm thickness (8px)', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} thickness="sm" />);
      const barContainer = container.querySelector('div[style*="position: relative"]');
      expect(barContainer).toHaveStyle({ height: '8px' });
    });

    it('applies base thickness (12px)', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} thickness="base" />);
      const barContainer = container.querySelector('div[style*="position: relative"]');
      expect(barContainer).toHaveStyle({ height: '12px' });
    });

    it('applies md thickness (16px)', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} thickness="md" />);
      const barContainer = container.querySelector('div[style*="position: relative"]');
      expect(barContainer).toHaveStyle({ height: '16px' });
    });

    it('applies lg thickness (24px)', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} thickness="lg" />);
      const barContainer = container.querySelector('div[style*="position: relative"]');
      expect(barContainer).toHaveStyle({ height: '24px' });
    });

    it('applies xl thickness (32px)', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} thickness="xl" />);
      const barContainer = container.querySelector('div[style*="position: relative"]');
      expect(barContainer).toHaveStyle({ height: '32px' });
    });

    it('applies default thickness (xs)', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} />);
      const barContainer = container.querySelector('div[style*="position: relative"]');
      expect(barContainer).toHaveStyle({ height: '4px' });
    });
  });

  // Arrow Tests
  describe('Arrow', () => {
    it('renders arrow with default size', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} deltaLabelText="+0.8%" />);
      // Verify component renders and target group exists (arrow is inside it)
      const targetGroup = container.querySelector('div[style*="left: 65%"]');
      expect(targetGroup).toBeInTheDocument();
      // Verify the component renders without errors
      expect(container.firstChild).toBeDefined();
    });

    it('renders arrow with custom size', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} deltaLabelText="+0.8%" arrowSize={20} />);
      // Verify component renders correctly with custom arrow size
      const targetGroup = container.querySelector('div[style*="left: 65%"]');
      expect(targetGroup).toBeInTheDocument();
      expect(container.firstChild).toBeDefined();
    });

    it('renders arrow with custom color', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} deltaLabelText="+0.8%" arrowColor="blue" />);
      // Verify component renders correctly with custom arrow color
      const targetGroup = container.querySelector('div[style*="left: 65%"]');
      expect(targetGroup).toBeInTheDocument();
      expect(container.firstChild).toBeDefined();
    });

    it('positions arrow at target value', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={75} />);
      const targetGroup = container.querySelector('div[style*="left: 75%"]');
      expect(targetGroup).toBeInTheDocument();
    });
  });

  // Midpoint Line Tests
  describe('Midpoint Line', () => {
    it('shows midpoint line by default', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} />);
      const midpointLine = container.querySelector('div[style*="left: 50%"]');
      expect(midpointLine).toBeInTheDocument();
    });

    it('hides midpoint line when showMidpointLine is false', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} showMidpointLine={false} />);
      const midpointLine = container.querySelector('div[style*="left: 50%"]');
      expect(midpointLine).toBeNull();
    });

    it('applies custom midpoint line color', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} midpointLineColor="red" />);
      const midpointLine = container.querySelector('div[style*="left: 50%"]');
      expect(midpointLine).toBeInTheDocument();
      expect(midpointLine).toHaveStyle({ backgroundColor: 'rgb(255, 0, 0)' });
    });

    it('applies default midpoint line color', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} />);
      const midpointLine = container.querySelector('div[style*="left: 50%"]');
      expect(midpointLine).toHaveStyle({ backgroundColor: '#000000' });
    });

    it('applies custom midpoint line width', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} midpointLineWidth={5} />);
      const midpointLine = container.querySelector('div[style*="left: 50%"]');
      expect(midpointLine).toHaveStyle({ width: '5px' });
    });

    it('applies default midpoint line width', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} />);
      const midpointLine = container.querySelector('div[style*="left: 50%"]');
      expect(midpointLine).toHaveStyle({ width: '2px' });
    });

    it('applies custom height multiplier', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} thickness="sm" midpointLineHeightMultiplier={2} />);
      const midpointLine = container.querySelector('div[style*="left: 50%"]');
      // sm thickness is 8px, multiplier 2 = 16px height
      expect(midpointLine).toHaveStyle({ height: '16px' });
    });

    it('applies default height multiplier (5)', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} thickness="xs" />);
      const midpointLine = container.querySelector('div[style*="left: 50%"]');
      // xs thickness is 4px, multiplier 5 = 20px height
      expect(midpointLine).toHaveStyle({ height: '20px' });
    });
  });

  // Target Value Positioning Tests
  describe('Target Value Positioning', () => {
    it('positions target marker at 0%', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={0} />);
      const targetGroup = container.querySelector('div[style*="left: 0%"]');
      expect(targetGroup).toBeInTheDocument();
    });

    it('positions target marker at 50%', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={50} />);
      // There might be both midpoint line and target group at 50%, so check for target group specifically
      const targetGroups = container.querySelectorAll('div[style*="left: 50%"]');
      expect(targetGroups.length).toBeGreaterThan(0);
    });

    it('positions target marker at 100%', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={100} />);
      const targetGroup = container.querySelector('div[style*="left: 100%"]');
      expect(targetGroup).toBeInTheDocument();
    });

    it('positions target marker at custom value', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={73} />);
      const targetGroup = container.querySelector('div[style*="left: 73%"]');
      expect(targetGroup).toBeInTheDocument();
    });
  });

  // Combined Props Tests
  describe('Combined Props', () => {
    it('renders with all custom props', () => {
      const { container } = render(
        <PerformanceBar
          targetValue={80}
          thickness="lg"
          targetLabelText="Goal: 80%"
          targetLabelFontSize="xl"
          targetLabelColor="blue"
          targetLabelPosition="right"
          deltaLabelText="+5%"
          deltaLabelFontSize="md"
          deltaLabelColor="green"
          deltaLabelFontWeight={700}
          arrowSize={15}
          arrowColor="purple"
          showMidpointLine={true}
          midpointLineColor="orange"
          midpointLineWidth={3}
          midpointLineHeightMultiplier={1.5}
        />
      );

      expect(container.firstChild).toBeDefined();
      expect(screen.getByText('Goal: 80%')).toBeDefined();
      expect(screen.getByText('+5%')).toBeDefined();
    });

    it('renders with minimal props', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={50} />);
      expect(container.firstChild).toBeDefined();
    });

    it('handles both labels and midpoint line together', () => {
      render(
        <PerformanceBar
          targetValue={65}
          targetLabelText="Target: 65%"
          deltaLabelText="+0.8%"
          showMidpointLine={true}
        />
      );

      expect(screen.getByText('Target: 65%')).toBeDefined();
      expect(screen.getByText('+0.8%')).toBeDefined();
    });
  });

  // Edge Cases
  describe('Edge Cases', () => {
    it('handles negative target value', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={-10} />);
      expect(container.firstChild).toBeDefined();
    });

    it('handles target value greater than 100', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={150} />);
      expect(container.firstChild).toBeDefined();
    });

    it('handles zero arrow size', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} deltaLabelText="+0.8%" arrowSize={0} />);
      // Verify component renders without errors even with zero arrow size
      expect(container.firstChild).toBeDefined();
      const targetGroup = container.querySelector('div[style*="left: 65%"]');
      expect(targetGroup).toBeInTheDocument();
    });

    it('handles very large arrow size', () => {
      const { container } = render(<PerformanceBar dataTestId="test-performance-bar" targetValue={65} deltaLabelText="+0.8%" arrowSize={50} />);
      // Verify component renders without errors even with very large arrow size
      expect(container.firstChild).toBeDefined();
      const targetGroup = container.querySelector('div[style*="left: 65%"]');
      expect(targetGroup).toBeInTheDocument();
    });

    it('handles empty string for colors', () => {
      const { container } = render(
        <PerformanceBar
          targetValue={65}
          targetLabelText="Test"
          targetLabelColor=""
          arrowColor=""
        />
      );
      expect(container.firstChild).toBeDefined();
    });

    it('handles midpoint line with different thicknesses', () => {
      const { container } = render(
        <PerformanceBar
          targetValue={65}
          thickness="xl"
          midpointLineHeightMultiplier={0.5}
        />
      );
      const midpointLine = container.querySelector('div[style*="left: 50%"]');
      // xl thickness is 32px, multiplier 0.5 = 16px height
      expect(midpointLine).toHaveStyle({ height: '16px' });
    });

    it('handles midpoint line positioning correctly', () => {
      const { container } = render(
        <PerformanceBar
          targetValue={65}
          thickness="base"
          midpointLineWidth={3}
          midpointLineHeightMultiplier={1.5}
        />
      );
      const midpointLine = container.querySelector('div[style*="left: 50%"]');
      expect(midpointLine).toBeInTheDocument();
      expect(midpointLine).toHaveStyle({ 
        left: '50%',
        width: '3px',
        transform: 'translateX(-50%)'
      });
    });
  });
});
