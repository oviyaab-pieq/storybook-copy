import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom';
import Toggle from '../components/common/Toggle';

describe('Toggle Component (PrimeReact InputSwitch)', () => {
  it('renders the toggle with a simple string label', () => {
    render(<Toggle dataTestId="test-toggle" label="Test Label" />);
    expect(screen.getByLabelText('Test Label')).toBeInTheDocument();
  });

  it('renders the toggle with label config object', () => {
    render(<Toggle dataTestId="test-toggle" label={{ text: 'Config Label', position: 'top' }} />);
    expect(screen.getByLabelText('Config Label')).toBeInTheDocument();
  });

  it('handles uncontrolled state changes via role switch', () => {
    render(<Toggle dataTestId="test-toggle" defaultChecked={false} />);
    const el = screen.getByRole('switch');
    expect(el).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(el);
    expect(el).toHaveAttribute('aria-checked', 'true');
  });

  it('handles controlled state changes and calls onChange with boolean', () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <Toggle dataTestId="test-toggle" checked={false} onChange={onChange} />
    );
    const el = screen.getByRole('switch');
    expect(el).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(el);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith(true);
    expect(el).toHaveAttribute('aria-checked', 'false');

    rerender(<Toggle dataTestId="test-toggle" checked={true} onChange={onChange} />);
    expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'true');
  });

  it('is disabled when the disabled prop is true', () => {
    render(<Toggle dataTestId="test-toggle" disabled />);
    const el = screen.getByRole('switch');
    expect(el).toBeDisabled();
  });

  it('injects theme stylesheet based on themeName', () => {
    render(<Toggle dataTestId="test-toggle" themeName="orange" />);
    const link = document.getElementById('pieq-toggle-theme-css') as HTMLLinkElement | null;
    expect(link).not.toBeNull();
    expect(link?.href).toMatch(/https:\/\/cdn\.pieq\.ai\/preprod\/prime-react-themes\/custom-orange\/theme\.[a-f0-9]+\.css/);
  });

  it('applies size scaling on wrapper: sm, md, lg', () => {
    const { rerender } = render(<Toggle dataTestId="test-toggle" size="sm" />);
    const wrapperSm = screen.getByTestId('test-toggle').parentElement as HTMLElement;
    expect(wrapperSm.style.transform).toContain('scale(0.7)');

    rerender(<Toggle dataTestId="test-toggle" size="md" />);
    const wrapperMd = screen.getByTestId('test-toggle').parentElement as HTMLElement;
    expect(wrapperMd.style.transform).toContain('scale(0.9)');

    rerender(<Toggle dataTestId="test-toggle" size="lg" />);
    const wrapperLg = screen.getByTestId('test-toggle').parentElement as HTMLElement;
    expect(wrapperLg.style.transform).toContain('scale(1.1)');
  });

  it('applies dynamic label size based on toggle size', () => {
    const { rerender } = render(<Toggle dataTestId="test-toggle" size="sm" label="Small" />);
    expect(screen.getByText('Small')).toHaveStyle({ fontSize: '0.75rem' });

    rerender(<Toggle dataTestId="test-toggle" size="md" label="Medium" />);
    expect(screen.getByText('Medium')).toHaveStyle({ fontSize: '0.875rem' });

    rerender(<Toggle dataTestId="test-toggle" size="lg" label="Large" />);
    expect(screen.getByText('Large')).toHaveStyle({ fontSize: '1.125rem' });
  });

  it('allows custom label size via config object', () => {
    render(<Toggle dataTestId="test-toggle" size="sm" label={{ text: 'Custom', size: '20px' }} />);
    expect(screen.getByText('Custom')).toHaveStyle({ fontSize: '20px' });
  });

  it('renders helper text with simple string', () => {
    render(<Toggle dataTestId="test-toggle" label="Label" helperText="Helper text here" />);
    expect(screen.getByText('Helper text here')).toBeInTheDocument();
  });

  it('renders helper text with config object in all positions', () => {
    const { rerender } = render(
      <Toggle dataTestId="test-toggle" label="Label" helperText={{ text: 'Top helper', position: 'top' }} />
    );
    expect(screen.getByText('Top helper')).toBeInTheDocument();

    rerender(<Toggle dataTestId="test-toggle" label="Label" helperText={{ text: 'Bottom helper', position: 'bottom' }} />);
    expect(screen.getByText('Bottom helper')).toBeInTheDocument();

    rerender(<Toggle dataTestId="test-toggle" label="Label" helperText={{ text: 'Left helper', position: 'left' }} />);
    expect(screen.getByText('Left helper')).toBeInTheDocument();

    rerender(<Toggle dataTestId="test-toggle" label="Label" helperText={{ text: 'Right helper', position: 'right' }} />);
    expect(screen.getByText('Right helper')).toBeInTheDocument();
  });

  it('allows custom helperText size via config object', () => {
    render(<Toggle dataTestId="test-toggle" label="Label" helperText={{ text: 'Custom size', size: '18px' }} />);
    expect(screen.getByText('Custom size')).toHaveStyle({ fontSize: '18px' });
  });
});

