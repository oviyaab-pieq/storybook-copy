import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ProgressBar from '../components/common/ProgressBar';

describe('ProgressBar', () => {
  it('renders the label', () => {
    render(<ProgressBar label="Test Progress" value={50} dataTestId="progress-bar-test" />);
    expect(screen.getByText('Test Progress')).toBeInTheDocument();
    expect(screen.getByTestId('progress-bar-test')).toBeInTheDocument();
  });

  it('displays the value and target when showValue is true', () => {
    render(<ProgressBar label="Test" value={25} target={50} showValue={true} dataTestId="progress-bar-test" />);
    expect(screen.getByText('25.0%')).toBeInTheDocument();
    expect(screen.getByText('Target: 50.0%')).toBeInTheDocument();
  });

  it('hides the value and target when showValue is false', () => {
    render(<ProgressBar label="Test" value={25} target={50} showValue={false} dataTestId="progress-bar-test" />);
    expect(screen.queryByText('25.0%')).not.toBeInTheDocument();
    expect(screen.queryByText('Target: 50.0%')).not.toBeInTheDocument();
  });

  it('renders status badge with correct text and color', () => {
    render(<ProgressBar label="Test" value={50} status="par" dataTestId="progress-bar-test" />);
    const badge = screen.getByText('Par');
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveStyle({ backgroundColor: 'var(--progress-bar-status-par, #f59e0b)' });
  });

  it('overrides badge color with badgeColor prop', () => {
    render(<ProgressBar label="Test" value={50} status="par" badgeColor="rgb(128, 0, 128)" dataTestId="progress-bar-test" />);
    const badge = screen.getByText('Par');
    expect(badge).toHaveStyle('background-color: rgb(128, 0, 128)');
  });

  it('uses custom color for the progress bar', () => {
    const { container } = render(<ProgressBar label="Test" value={50} color="green" dataTestId="progress-bar-test" />);
    const bar = container.querySelector('div[style*="background-color: green"]');
    expect(bar).toBeInTheDocument();
  });

  it('renders the dot when showDot is true', () => {
    const { container } = render(<ProgressBar label="Test" value={50} showDot dataTestId="progress-bar-test" />);
    const dot = container.querySelector('div[style*="transform: translate(-50%, -50%)"]');
    expect(dot).toBeInTheDocument();
  });

  it('applies correct text sizes', () => {
    render(<ProgressBar label="Test Label" value={50} target={100} labelSize="lg" valueSize="xl" targetSize="sm" dataTestId="progress-bar-test" />);
    expect(screen.getByText('Test Label')).toHaveClass('text-lg');
    expect(screen.getByText('50.0%')).toHaveClass('text-4xl');
    expect(screen.getByText('Target: 100.0%')).toHaveClass('text-sm');
  });

  it('applies width style correctly', () => {
    const { getByTestId } = render(<ProgressBar label="Test" value={50} width={80} dataTestId="progress-bar-test" />);
    expect(getByTestId('progress-bar-test')).toHaveStyle('width: 80%');
  });

  it('applies custom className', () => {
    const { getByTestId } = render(<ProgressBar label="Test" value={50} className="custom-class" dataTestId="progress-bar-test" />);
    expect(getByTestId('progress-bar-test')).toHaveClass('custom-class');
  });

  it('caps value at 100 for display', () => {
    render(<ProgressBar label="Test" value={120} dataTestId="progress-bar-test" />);
    expect(screen.getByText('100.0%')).toBeInTheDocument();
  });

  it('caps value at 0 for display', () => {
    render(<ProgressBar label="Test" value={-10} dataTestId="progress-bar-test" />);
    expect(screen.getByText('0.0%')).toBeInTheDocument();
  });

  it('calculates percentage width based on target', () => {
    const { container } = render(<ProgressBar label="Test" value={25} target={50} dataTestId="progress-bar-test" />);
    const barFill = container.querySelector('div[style*="width: 50%"]');
    expect(barFill).toBeInTheDocument();
  });

  it('calculates percentage width without target', () => {
    const { container } = render(<ProgressBar label="Test" value={75} dataTestId="progress-bar-test" />);
    const barFill = container.querySelector('div[style*="width: 75%"]');
    expect(barFill).toBeInTheDocument();
  });
});
