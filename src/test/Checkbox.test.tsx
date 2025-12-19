import React from 'react';
import { render, fireEvent, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import '@testing-library/jest-dom';
import Checkbox from '../components/common/Checkbox';

describe('Checkbox Component', () => {
    // Clean up document head after tests to ensure theme link tests are isolated
    afterEach(() => {
        const link = document.getElementById('pieq-checkbox-theme-css');
        if (link) {
            link.remove();
        }
        document.documentElement.removeAttribute('data-theme');
    });

    it('renders the checkbox with a label and associates it with input', () => {
        render(<Checkbox dataTestId="test-checkbox" label="Test Label" />);
        const input = screen.getByRole('checkbox');
        expect(input).toBeInTheDocument();
        expect(screen.getByLabelText('Test Label')).toBeInTheDocument();
        expect(input).not.toBeChecked();
    });

    it('handles uncontrolled state changes', () => {
        render(<Checkbox dataTestId="test-checkbox" />);
        const input = screen.getByRole('checkbox');
        expect(input).not.toBeChecked();

        fireEvent.click(input);
        expect(input).toBeChecked();

        fireEvent.click(input);
        expect(input).not.toBeChecked();
    });

    it('handles controlled state changes', () => {
        const onChange = vi.fn();
        const { rerender } = render(
            <Checkbox dataTestId="test-checkbox" checked={false} onChange={onChange} />
        );
        const input = screen.getByRole('checkbox');
        expect(input).not.toBeChecked();

        fireEvent.click(input);
        expect(onChange).toHaveBeenCalledTimes(1);
        expect(onChange).toHaveBeenCalledWith(true);
        // Should remain unchecked because prop didn't change
        expect(input).not.toBeChecked();

        rerender(<Checkbox dataTestId="test-checkbox" checked={true} onChange={onChange} />);
        expect(input).toBeChecked();

        fireEvent.click(input);
        expect(onChange).toHaveBeenCalledTimes(2);
        expect(onChange).toHaveBeenCalledWith(false);
    });

    it('is disabled when the disabled prop is true', () => {
        const onChange = vi.fn();
        render(<Checkbox dataTestId="test-checkbox" disabled onChange={onChange} />);
        const input = screen.getByRole('checkbox');
        expect(input).toBeDisabled();

        fireEvent.click(input);
        expect(onChange).not.toHaveBeenCalled();
        expect(input).not.toBeChecked();
    });

    it('renders indeterminate state correctly', () => {
        render(<Checkbox dataTestId="test-checkbox" indeterminate />);
        const input = screen.getByRole('checkbox') as HTMLInputElement;
        expect(input.indeterminate).toBe(true);
    });

    it('renders label on the left', () => {
        render(<Checkbox dataTestId="test-checkbox" label="Left Label" labelPosition="left" />);
        const label = screen.getByText('Left Label');
        expect(label).toHaveClass('mr-2');
    });

    it('renders label on the right (default)', () => {
        render(<Checkbox dataTestId="test-checkbox" label="Right Label" />);
        const label = screen.getByText('Right Label');
        expect(label).toHaveClass('ml-2');
    });

    it('applies custom styles and props', () => {
        render(
            <Checkbox
                dataTestId="test-checkbox"
                tickColor="red"
                borderType="dashed"
                borderSize={3}
                borderColor="blue"
                size={30}
                shape="circle"
                checkedBgColor="pink"
                uncheckedBgColor="gray"
                checked={true}
            />
        );

        const input = screen.getByRole('checkbox');
        const container = input.parentElement;
        const visualDiv = container?.lastElementChild as HTMLElement;

        // Check styles directly to avoid toHaveStyle color conversion issues
        expect(visualDiv.style.width).toBe('30px');
        expect(visualDiv.style.height).toBe('30px');
        expect(visualDiv.style.borderRadius).toBe('9999px');
        expect(visualDiv.style.borderStyle).toBe('dashed');
        expect(visualDiv.style.borderWidth).toBe('3px');
        expect(visualDiv.style.borderColor).toBe('blue');
        expect(visualDiv.style.backgroundColor).toBe('pink');
    });

    it('handles size presets', () => {
        const { rerender } = render(<Checkbox dataTestId="test-checkbox" size="small" />);
        let input = screen.getByRole('checkbox');
        let container = input.parentElement;
        let visualDiv = container?.lastElementChild as HTMLElement;
        expect(visualDiv.style.width).toBe('1rem');
        expect(visualDiv.style.height).toBe('1rem');

        rerender(<Checkbox dataTestId="test-checkbox" size="large" />);
        input = screen.getByRole('checkbox');
        container = input.parentElement;
        visualDiv = container?.lastElementChild as HTMLElement;
        expect(visualDiv.style.width).toBe('1.5rem');
        expect(visualDiv.style.height).toBe('1.5rem');

        rerender(<Checkbox dataTestId="test-checkbox" size="medium" />);
        input = screen.getByRole('checkbox');
        container = input.parentElement;
        visualDiv = container?.lastElementChild as HTMLElement;
        expect(visualDiv.style.width).toBe('1.25rem');
        expect(visualDiv.style.height).toBe('1.25rem');
    });

    it('handles shape presets', () => {
        const { rerender } = render(<Checkbox dataTestId="test-checkbox" shape="square" />);
        let input = screen.getByRole('checkbox');
        let container = input.parentElement;
        let visualDiv = container?.lastElementChild as HTMLElement;
        expect(visualDiv.style.borderRadius).toBe('0px');

        rerender(<Checkbox dataTestId="test-checkbox" shape="rounded" />);
        input = screen.getByRole('checkbox');
        container = input.parentElement;
        visualDiv = container?.lastElementChild as HTMLElement;
        expect(visualDiv.style.borderRadius).toBe('0.25rem');
    });

    it('loads theme CSS based on data-theme attribute', async () => {
        document.documentElement.setAttribute('data-theme', 'black');
        render(<Checkbox dataTestId="test-checkbox" />);

        await waitFor(() => {
            const link = document.getElementById('pieq-checkbox-theme-css') as HTMLLinkElement;
            expect(link).toBeInTheDocument();
            expect(link.href).toContain('custom-black/theme.css');
        });
    });

    it('updates theme CSS when data-theme changes', async () => {
        document.documentElement.setAttribute('data-theme', 'orange');
        render(<Checkbox dataTestId="test-checkbox" />);

        await waitFor(() => {
            const link = document.getElementById('pieq-checkbox-theme-css') as HTMLLinkElement;
            // Orange theme uses hashed filename (e.g., theme.a164f31b.css)
            expect(link.href).toMatch(/custom-orange\/theme\.[a-f0-9]+\.css/);
        });

        document.documentElement.setAttribute('data-theme', 'black');

        await waitFor(() => {
            const link = document.getElementById('pieq-checkbox-theme-css') as HTMLLinkElement;
            expect(link.href).toContain('custom-black/theme.css');
        });
    });

    it('defaults to orange theme if data-theme is missing', async () => {
        document.documentElement.removeAttribute('data-theme');
        render(<Checkbox dataTestId="test-checkbox" />);

        await waitFor(() => {
            const link = document.getElementById('pieq-checkbox-theme-css') as HTMLLinkElement;
            expect(link).toBeInTheDocument();
            // Orange theme uses hashed filename (e.g., theme.a164f31b.css)
            expect(link.href).toMatch(/custom-orange\/theme\.[a-f0-9]+\.css/);
        });
    });

    it('does not duplicate link tag if it exists', () => {
        const link = document.createElement('link');
        link.id = 'pieq-checkbox-theme-css';
        // Use hashed filename for orange theme
        link.href = 'https://cdn.pieq.ai/preprod/prime-react-themes/custom-orange/theme.a164f31b.css';
        document.head.appendChild(link);

        render(<Checkbox dataTestId="test-checkbox" />);

        const links = document.querySelectorAll('#pieq-checkbox-theme-css');
        expect(links.length).toBe(1);
    });
});
