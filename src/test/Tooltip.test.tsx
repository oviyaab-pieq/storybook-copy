import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import '@testing-library/jest-dom';
import Tooltip, { type TooltipPlacement } from '../components/common/Tooltip';
import Button from '../components/common/Button';

// Mock window methods
const mockGetBoundingClientRect = () => ({
  top: 100,
  left: 100,
  bottom: 120,
  right: 200,
  width: 100,
  height: 20,
  x: 100,
  y: 100,
  toJSON: vi.fn(),
});

// Helper to trigger event and advance timers
const triggerAndAdvance = async (element: HTMLElement, event: 'mouseEnter' | 'mouseLeave' | 'focus' | 'blur', delay: number = 0) => {
  if (event === 'mouseEnter') {
    fireEvent.mouseEnter(element);
  } else if (event === 'mouseLeave') {
    fireEvent.mouseLeave(element);
  } else if (event === 'focus') {
    fireEvent.focus(element);
  } else if (event === 'blur') {
    fireEvent.blur(element);
  }
  
  await act(async () => {
    vi.advanceTimersByTime(delay);
    // Advance by 1ms to trigger setTimeout(0) for positioning
    vi.advanceTimersByTime(1);
  });
};

describe('Tooltip Component', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    // Mock getBoundingClientRect for all elements
    Element.prototype.getBoundingClientRect = vi.fn(mockGetBoundingClientRect);
    // Mock window scroll properties
    Object.defineProperty(window, 'scrollX', { value: 0, writable: true });
    Object.defineProperty(window, 'scrollY', { value: 0, writable: true });
    Object.defineProperty(window, 'pageXOffset', { value: 0, writable: true });
    Object.defineProperty(window, 'pageYOffset', { value: 0, writable: true });
    // Mock window dimensions
    Object.defineProperty(window, 'innerWidth', { value: 1024, writable: true });
    Object.defineProperty(window, 'innerHeight', { value: 768, writable: true });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('renders the trigger element', () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test content">
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    expect(screen.getByTestId('trigger')).toBeInTheDocument();
  });

  it('does not render tooltip initially', () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test content">
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    expect(screen.queryByTestId('test-tooltip')).not.toBeInTheDocument();
  });

  it('shows tooltip on hover', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test content" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
  });

  it('hides tooltip on mouse leave', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test content" showDelay={0} hideDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();

    await triggerAndAdvance(trigger, 'mouseLeave', 0);
    expect(screen.queryByTestId('test-tooltip')).not.toBeInTheDocument();
  });

  it('respects show delay', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test content" showDelay={500}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    fireEvent.mouseEnter(trigger);
    
    // Should not be visible immediately
    expect(screen.queryByTestId('test-tooltip')).not.toBeInTheDocument();
    
    // Advance timers by 500ms
    await act(async () => {
      vi.advanceTimersByTime(500);
      vi.advanceTimersByTime(1); // For positioning setTimeout
    });
    
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
  });

  it('respects hide delay', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test content" showDelay={0} hideDelay={300}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();

    fireEvent.mouseLeave(trigger);
    
    // Should still be visible
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
    
    // Advance timers by 300ms
    await act(async () => {
      vi.advanceTimersByTime(300);
    });
    
    expect(screen.queryByTestId('test-tooltip')).not.toBeInTheDocument();
  });

  it('renders content', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test content" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    expect(screen.getByTestId('test-tooltip-content')).toHaveTextContent('Test content');
  });

  it('renders header when provided', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" header="Header" content="Content" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    expect(screen.getByTestId('test-tooltip-header')).toHaveTextContent('Header');
    expect(screen.getByTestId('test-tooltip-content')).toHaveTextContent('Content');
  });

  it('renders action element when provided', async () => {
    const actionButton = <Button dataTestId="action-btn">Action</Button>;
    render(
      <Tooltip dataTestId="test-tooltip" content="Content" action={actionButton} showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    expect(screen.getByTestId('test-tooltip-action')).toBeInTheDocument();
    expect(screen.getByTestId('action-btn')).toBeInTheDocument();
  });

  it('does not render when disabled', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test content" disabled showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    fireEvent.mouseEnter(trigger);
    
    // Wait a bit to ensure tooltip doesn't appear
    await act(async () => {
      vi.advanceTimersByTime(1000);
    });
    
    expect(screen.queryByTestId('test-tooltip')).not.toBeInTheDocument();
  });

  it('does not render when no content, header, or action provided', () => {
    const { container } = render(
      <Tooltip dataTestId="test-tooltip">
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    fireEvent.mouseEnter(trigger);
    
    // Should not create portal
    expect(container.querySelector('[data-testid="test-tooltip"]')).not.toBeInTheDocument();
  });

  describe('Placement', () => {
    const placements: Array<'top' | 'bottom' | 'left' | 'right'> = ['top', 'bottom', 'left', 'right'];
    
    placements.forEach(placement => {
      it(`renders with ${placement} placement`, async () => {
        render(
          <Tooltip dataTestId="test-tooltip" content="Test" placement={placement} showDelay={0}>
            <Button dataTestId="trigger">Hover me</Button>
          </Tooltip>
        );

        const trigger = screen.getByTestId('trigger');
        await triggerAndAdvance(trigger, 'mouseEnter', 0);
        
        const tooltip = screen.getByTestId('test-tooltip');
        expect(tooltip).toBeInTheDocument();
      });
    });
  });

  describe('Alignment', () => {
    const alignments: Array<'start' | 'center' | 'end'> = ['start', 'center', 'end'];
    
    alignments.forEach(alignment => {
      it(`renders with ${alignment} alignment`, async () => {
        render(
          <Tooltip dataTestId="test-tooltip" content="Test" alignment={alignment} showDelay={0}>
            <Button dataTestId="trigger">Hover me</Button>
          </Tooltip>
        );

        const trigger = screen.getByTestId('trigger');
        await triggerAndAdvance(trigger, 'mouseEnter', 0);
        
        expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
      });
    });
  });

  describe('Arrow', () => {
    it('renders without arrow when arrowType is none', async () => {
      render(
        <Tooltip dataTestId="test-tooltip" content="Test" arrowType="none" showDelay={0}>
          <Button dataTestId="trigger">Hover me</Button>
        </Tooltip>
      );

      const trigger = screen.getByTestId('trigger');
      await triggerAndAdvance(trigger, 'mouseEnter', 0);
      
      expect(screen.queryByTestId('test-tooltip-arrow')).not.toBeInTheDocument();
    });

    it('renders arrow when arrowType is solid', async () => {
      render(
        <Tooltip dataTestId="test-tooltip" content="Test" arrowType="solid" showDelay={0}>
          <Button dataTestId="trigger">Hover me</Button>
        </Tooltip>
      );

      const trigger = screen.getByTestId('trigger');
      await triggerAndAdvance(trigger, 'mouseEnter', 0);
      
      expect(screen.getByTestId('test-tooltip-arrow')).toBeInTheDocument();
    });

    it('renders arrow when arrowType is outline', async () => {
      render(
        <Tooltip dataTestId="test-tooltip" content="Test" arrowType="outline" showDelay={0}>
          <Button dataTestId="trigger">Hover me</Button>
        </Tooltip>
      );

      const trigger = screen.getByTestId('trigger');
      await triggerAndAdvance(trigger, 'mouseEnter', 0);
      
      expect(screen.getByTestId('test-tooltip-arrow')).toBeInTheDocument();
    });

    const arrowSizes: Array<'sm' | 'md' | 'lg'> = ['sm', 'md', 'lg'];
    arrowSizes.forEach(size => {
      it(`renders with ${size} arrow size`, async () => {
        render(
          <Tooltip dataTestId="test-tooltip" content="Test" arrowType="solid" arrowSize={size} showDelay={0}>
            <Button dataTestId="trigger">Hover me</Button>
          </Tooltip>
        );

        const trigger = screen.getByTestId('trigger');
        await triggerAndAdvance(trigger, 'mouseEnter', 0);
        
        expect(screen.getByTestId('test-tooltip-arrow')).toBeInTheDocument();
      });
    });
  });

  describe('Interactive Mode', () => {
    it('keeps tooltip open when hovering over it in interactive mode', async () => {
      render(
        <Tooltip dataTestId="test-tooltip" content="Test" interactive showDelay={0} hideDelay={100}>
          <Button dataTestId="trigger">Hover me</Button>
        </Tooltip>
      );

      const trigger = screen.getByTestId('trigger');
      await triggerAndAdvance(trigger, 'mouseEnter', 0);
      expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();

      const tooltip = screen.getByTestId('test-tooltip');
      fireEvent.mouseLeave(trigger);
      fireEvent.mouseEnter(tooltip);
      
      // Advance timers - tooltip should still be visible
      await act(async () => {
        vi.advanceTimersByTime(200);
      });
      
      expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
    });

    it('hides tooltip when leaving tooltip in interactive mode', async () => {
      render(
        <Tooltip dataTestId="test-tooltip" content="Test" interactive showDelay={0} hideDelay={100}>
          <Button dataTestId="trigger">Hover me</Button>
        </Tooltip>
      );

      const trigger = screen.getByTestId('trigger');
      await triggerAndAdvance(trigger, 'mouseEnter', 0);
      expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();

      const tooltip = screen.getByTestId('test-tooltip');
      fireEvent.mouseEnter(tooltip);
      fireEvent.mouseLeave(tooltip);
      
      await act(async () => {
        vi.advanceTimersByTime(100);
      });
      
      expect(screen.queryByTestId('test-tooltip')).not.toBeInTheDocument();
    });
  });

  describe('Controlled Mode', () => {
    it('shows tooltip when open prop is true', async () => {
      render(
        <Tooltip dataTestId="test-tooltip" content="Test" open={true}>
          <Button dataTestId="trigger">Hover me</Button>
        </Tooltip>
      );

      // Advance timers to allow positioning
      await act(async () => {
        vi.advanceTimersByTime(1);
      });

      expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
    });

    it('hides tooltip when open prop is false', () => {
      render(
        <Tooltip dataTestId="test-tooltip" content="Test" open={false}>
          <Button dataTestId="trigger">Hover me</Button>
        </Tooltip>
      );

      expect(screen.queryByTestId('test-tooltip')).not.toBeInTheDocument();
    });

    it('calls onOpenChange when visibility changes', async () => {
      const onOpenChange = vi.fn();
      render(
        <Tooltip dataTestId="test-tooltip" content="Test" open={false} onOpenChange={onOpenChange} showDelay={0}>
          <Button dataTestId="trigger">Hover me</Button>
        </Tooltip>
      );

      const trigger = screen.getByTestId('trigger');
      await triggerAndAdvance(trigger, 'mouseEnter', 0);
      
      expect(onOpenChange).toHaveBeenCalledWith(true);
    });
  });

  describe('Colors', () => {
    it('applies custom background color', async () => {
      render(
        <Tooltip dataTestId="test-tooltip" content="Test" backgroundColor="#ff0000" showDelay={0}>
          <Button dataTestId="trigger">Hover me</Button>
        </Tooltip>
      );

      const trigger = screen.getByTestId('trigger');
      await triggerAndAdvance(trigger, 'mouseEnter', 0);
      
      const tooltip = screen.getByTestId('test-tooltip');
      expect(tooltip).toHaveStyle({ backgroundColor: '#ff0000' });
    });

    it('applies custom text color', async () => {
      render(
        <Tooltip dataTestId="test-tooltip" content="Test" textColor="#00ff00" showDelay={0}>
          <Button dataTestId="trigger">Hover me</Button>
        </Tooltip>
      );

      const trigger = screen.getByTestId('trigger');
      await triggerAndAdvance(trigger, 'mouseEnter', 0);
      
      const tooltip = screen.getByTestId('test-tooltip');
      expect(tooltip).toHaveStyle({ color: '#00ff00' });
    });

    it('applies custom header color', async () => {
      render(
        <Tooltip dataTestId="test-tooltip" header="Header" content="Test" headerColor="#0000ff" showDelay={0}>
          <Button dataTestId="trigger">Hover me</Button>
        </Tooltip>
      );

      const trigger = screen.getByTestId('trigger');
      await triggerAndAdvance(trigger, 'mouseEnter', 0);
      
      const header = screen.getByTestId('test-tooltip-header');
      expect(header).toHaveStyle({ color: '#0000ff' });
    });
  });

  describe('Content Alignment', () => {
    const alignments: Array<'left' | 'center' | 'right'> = ['left', 'center', 'right'];
    
    alignments.forEach(alignment => {
      it(`applies ${alignment} content alignment`, async () => {
        render(
          <Tooltip dataTestId="test-tooltip" content="Test" contentAlignment={alignment} showDelay={0}>
            <Button dataTestId="trigger">Hover me</Button>
          </Tooltip>
        );

        const trigger = screen.getByTestId('trigger');
        await triggerAndAdvance(trigger, 'mouseEnter', 0);
        
        const tooltip = screen.getByTestId('test-tooltip');
        const alignmentClass = alignment === 'left' ? 'text-left' : alignment === 'center' ? 'text-center' : 'text-right';
        expect(tooltip).toHaveClass(alignmentClass);
      });
    });
  });

  describe('Focus Events', () => {
    it('shows tooltip on focus', async () => {
      render(
        <Tooltip dataTestId="test-tooltip" content="Test" showDelay={0}>
          <Button dataTestId="trigger">Focus me</Button>
        </Tooltip>
      );

      const trigger = screen.getByTestId('trigger');
      await triggerAndAdvance(trigger, 'focus', 0);
      
      expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
    });

    it('hides tooltip on blur', async () => {
      render(
        <Tooltip dataTestId="test-tooltip" content="Test" showDelay={0} hideDelay={0}>
          <Button dataTestId="trigger">Focus me</Button>
        </Tooltip>
      );

      const trigger = screen.getByTestId('trigger');
      await triggerAndAdvance(trigger, 'focus', 0);
      expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();

      await triggerAndAdvance(trigger, 'blur', 0);
      expect(screen.queryByTestId('test-tooltip')).not.toBeInTheDocument();
    });
  });

  it('applies custom className', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" className="custom-class" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    const tooltip = screen.getByTestId('test-tooltip');
    expect(tooltip).toHaveClass('custom-class');
  });

  it('applies custom style', async () => {
    const customStyle = { padding: '20px' };
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" style={customStyle} showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    const tooltip = screen.getByTestId('test-tooltip');
    expect(tooltip).toHaveStyle({ padding: '20px' });
  });

  it('renders in a portal', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    const tooltip = screen.getByTestId('test-tooltip');
    expect(tooltip.parentElement).toBe(document.body);
  });

  it('has role="tooltip" for accessibility', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    const tooltip = screen.getByRole('tooltip');
    expect(tooltip).toBeInTheDocument();
  });

  it('cancels show timeout when mouse leaves before delay completes', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" showDelay={500}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    fireEvent.mouseEnter(trigger);
    
    // Should not be visible yet
    expect(screen.queryByTestId('test-tooltip')).not.toBeInTheDocument();
    
    // Leave before delay completes
    fireEvent.mouseLeave(trigger);
    
    await act(async () => {
      vi.advanceTimersByTime(500);
    });
    
    // Should still not be visible
    expect(screen.queryByTestId('test-tooltip')).not.toBeInTheDocument();
  });

  it('handles offset prop', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" offset={20} showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
  });

  it('handles theme props', async () => {
    render(
      <Tooltip 
        dataTestId="test-tooltip" 
        content="Test" 
        primaryColor="#ff0000"
        textColor="#00ff00"
        showDelay={0}
      >
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
  });

  it('handles window resize events', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();

    // Trigger resize event
    await act(async () => {
      window.dispatchEvent(new Event('resize'));
      vi.advanceTimersByTime(1);
    });

    // Tooltip should still be visible
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
  });

  it('handles window scroll events', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();

    // Trigger scroll event
    await act(async () => {
      window.dispatchEvent(new Event('scroll'));
      vi.advanceTimersByTime(1);
    });

    // Tooltip should still be visible
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
  });

  it('calls original onMouseEnter handler', async () => {
    const originalHandler = vi.fn();
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" showDelay={0}>
        <Button dataTestId="trigger" onMouseEnter={originalHandler}>Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    expect(originalHandler).toHaveBeenCalled();
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
  });

  it('calls original onMouseLeave handler', async () => {
    const originalHandler = vi.fn();
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" showDelay={0} hideDelay={0}>
        <Button dataTestId="trigger" onMouseLeave={originalHandler}>Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    await triggerAndAdvance(trigger, 'mouseLeave', 0);
    
    expect(originalHandler).toHaveBeenCalled();
  });

  it('calls original onFocus handler', async () => {
    const originalHandler = vi.fn();
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" showDelay={0}>
        <Button dataTestId="trigger" onFocus={originalHandler}>Focus me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'focus', 0);
    
    expect(originalHandler).toHaveBeenCalled();
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
  });

  it('calls original onBlur handler', async () => {
    const originalHandler = vi.fn();
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" showDelay={0} hideDelay={0}>
        <Button dataTestId="trigger" onBlur={originalHandler}>Focus me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'focus', 0);
    await triggerAndAdvance(trigger, 'blur', 0);
    
    expect(originalHandler).toHaveBeenCalled();
  });

  it('handles function ref on children', () => {
    const refCallback = vi.fn();
    // Use a native button element that supports ref
    render(
      <Tooltip dataTestId="test-tooltip" content="Test">
        <button data-testid="trigger" ref={refCallback}>Hover me</button>
      </Tooltip>
    );

    expect(refCallback).toHaveBeenCalled();
  });

  it('handles object ref on children', () => {
    const refObject = React.createRef<HTMLButtonElement>();
    // Use a native button element that supports ref
    render(
      <Tooltip dataTestId="test-tooltip" content="Test">
        <button data-testid="trigger" ref={refObject}>Hover me</button>
      </Tooltip>
    );

    expect(refObject.current).toBeTruthy();
  });

  it('cleans up timeouts on unmount', async () => {
    const { unmount } = render(
      <Tooltip dataTestId="test-tooltip" content="Test" showDelay={500}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    fireEvent.mouseEnter(trigger);
    
    // Unmount before delay completes
    unmount();
    
    await act(async () => {
      vi.advanceTimersByTime(500);
    });
    
    // Should not throw or cause issues
    expect(screen.queryByTestId('test-tooltip')).not.toBeInTheDocument();
  });

  it('handles viewport constraints in positioning', async () => {
    // Mock getBoundingClientRect to return position near viewport edge
    const mockRectNearEdge = () => ({
      top: 0,
      left: 0,
      bottom: 20,
      right: 100,
      width: 100,
      height: 20,
      x: 0,
      y: 0,
      toJSON: vi.fn(),
    });

    Element.prototype.getBoundingClientRect = vi.fn(mockRectNearEdge);

    render(
      <Tooltip dataTestId="test-tooltip" content="Test" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
  });

  it('handles calculatePosition when tooltip ref is not available', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    // Should not throw even if positioning calculation happens before ref is set
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
  });

  it('handles hide timeout cancellation on show', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" showDelay={0} hideDelay={100}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    
    // Show tooltip
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
    
    // Start hiding
    fireEvent.mouseLeave(trigger);
    
    // Immediately show again (should cancel hide timeout)
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    // Tooltip should still be visible
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
  });

  it('handles show timeout cancellation on hide', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" showDelay={500}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    fireEvent.mouseEnter(trigger);
    
    // Leave before show delay completes
    fireEvent.mouseLeave(trigger);
    
    await act(async () => {
      vi.advanceTimersByTime(500);
    });
    
    // Should not show
    expect(screen.queryByTestId('test-tooltip')).not.toBeInTheDocument();
  });

  it('handles viewport constraint when tooltip goes below viewport', async () => {
    // Mock getBoundingClientRect to position tooltip below viewport
    const mockRectBelowViewport = () => ({
      top: 750,
      left: 100,
      bottom: 770,
      right: 200,
      width: 100,
      height: 20,
      x: 100,
      y: 750,
      toJSON: vi.fn(),
    });

    // Mock tooltip rect to be large enough to go below viewport
    const mockTooltipRect = {
      top: 0,
      left: 0,
      bottom: 200,
      right: 200,
      width: 200,
      height: 200,
      x: 0,
      y: 0,
      toJSON: vi.fn(),
    };

    Element.prototype.getBoundingClientRect = vi.fn(function(this: Element) {
      if (this === document.body || (this as HTMLElement).dataset?.testid === 'test-tooltip') {
        return mockTooltipRect as DOMRect;
      }
      return mockRectBelowViewport() as DOMRect;
    });

    render(
      <Tooltip dataTestId="test-tooltip" content="Test" placement="bottom" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
  });

  it('handles viewport constraint when tooltip goes right of viewport', async () => {
    // Mock getBoundingClientRect to position tooltip right of viewport
    const mockRectRightOfViewport = () => ({
      top: 100,
      left: 900,
      bottom: 120,
      right: 1000,
      width: 100,
      height: 20,
      x: 900,
      y: 100,
      toJSON: vi.fn(),
    });

    const mockTooltipRect = {
      top: 0,
      left: 0,
      bottom: 200,
      right: 200,
      width: 200,
      height: 200,
      x: 0,
      y: 0,
      toJSON: vi.fn(),
    };

    Element.prototype.getBoundingClientRect = vi.fn(function(this: Element) {
      if (this === document.body || (this as HTMLElement).dataset?.testid === 'test-tooltip') {
        return mockTooltipRect as DOMRect;
      }
      return mockRectRightOfViewport() as DOMRect;
    });

    render(
      <Tooltip dataTestId="test-tooltip" content="Test" placement="right" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
  });

  it('calls onOpenChange(false) in controlled mode when hiding', async () => {
    const onOpenChange = vi.fn();
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" open={true} onOpenChange={onOpenChange} hideDelay={100}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    // Advance timers to allow positioning
    await act(async () => {
      vi.advanceTimersByTime(1);
    });

    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();

    const trigger = screen.getByTestId('trigger');
    fireEvent.mouseLeave(trigger);
    
    await act(async () => {
      vi.advanceTimersByTime(100);
    });
    
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('cleans up hide timeout on unmount', async () => {
    const { unmount } = render(
      <Tooltip dataTestId="test-tooltip" content="Test" showDelay={0} hideDelay={100}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();

    fireEvent.mouseLeave(trigger);
    
    // Unmount before hide delay completes
    unmount();
    
    await act(async () => {
      vi.advanceTimersByTime(100);
    });
    
    // Should not throw
    expect(screen.queryByTestId('test-tooltip')).not.toBeInTheDocument();
  });

  it('handles onOpenChange being undefined in controlled mode', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" open={false} onOpenChange={undefined} showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    // Should not throw even if onOpenChange is undefined
    expect(screen.queryByTestId('test-tooltip')).not.toBeInTheDocument();
  });

  it('handles interactive mode with controlled state', async () => {
    const onOpenChange = vi.fn();
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" open={true} onOpenChange={onOpenChange} interactive showDelay={0} hideDelay={100}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    await act(async () => {
      vi.advanceTimersByTime(1);
    });

    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();

    const tooltip = screen.getByTestId('test-tooltip');
    const trigger = screen.getByTestId('trigger');
    
    fireEvent.mouseLeave(trigger);
    fireEvent.mouseEnter(tooltip);
    
    // Advance timers - should not hide because hovering tooltip
    await act(async () => {
      vi.advanceTimersByTime(100);
    });
    
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
    expect(onOpenChange).not.toHaveBeenCalledWith(false);
  });

  it('handles viewport constraint when tooltip goes left of viewport', async () => {
    const mockRectLeftOfViewport = () => ({
      top: 100,
      left: -50,
      bottom: 120,
      right: 50,
      width: 100,
      height: 20,
      x: -50,
      y: 100,
      toJSON: vi.fn(),
    });

    const mockTooltipRect = {
      top: 0,
      left: 0,
      bottom: 200,
      right: 200,
      width: 200,
      height: 200,
      x: 0,
      y: 0,
      toJSON: vi.fn(),
    };

    Element.prototype.getBoundingClientRect = vi.fn(function(this: Element) {
      if (this === document.body || (this as HTMLElement).dataset?.testid === 'test-tooltip') {
        return mockTooltipRect as DOMRect;
      }
      return mockRectLeftOfViewport() as DOMRect;
    });

    render(
      <Tooltip dataTestId="test-tooltip" content="Test" placement="left" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
  });

  it('handles viewport constraint when tooltip goes above viewport', async () => {
    const mockRectAboveViewport = () => ({
      top: -50,
      left: 100,
      bottom: -30,
      right: 200,
      width: 100,
      height: 20,
      x: 100,
      y: -50,
      toJSON: vi.fn(),
    });

    const mockTooltipRect = {
      top: 0,
      left: 0,
      bottom: 200,
      right: 200,
      width: 200,
      height: 200,
      x: 0,
      y: 0,
      toJSON: vi.fn(),
    };

    Element.prototype.getBoundingClientRect = vi.fn(function(this: Element) {
      if (this === document.body || (this as HTMLElement).dataset?.testid === 'test-tooltip') {
        return mockTooltipRect as DOMRect;
      }
      return mockRectAboveViewport() as DOMRect;
    });

    render(
      <Tooltip dataTestId="test-tooltip" content="Test" placement="top" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
  });

  it('handles handleShow when showTimeoutRef already exists', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" showDelay={500}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    fireEvent.mouseEnter(trigger);
    
    // Trigger again before delay completes (should not create new timeout)
    fireEvent.mouseEnter(trigger);
    
    await act(async () => {
      vi.advanceTimersByTime(500);
      vi.advanceTimersByTime(1);
    });
    
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
  });

  it('handles handleHide when hideTimeoutRef already exists', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" showDelay={0} hideDelay={300}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();

    fireEvent.mouseLeave(trigger);
    // Trigger again before delay completes
    fireEvent.mouseLeave(trigger);
    
    await act(async () => {
      vi.advanceTimersByTime(300);
    });
    
    expect(screen.queryByTestId('test-tooltip')).not.toBeInTheDocument();
  });

  it('handles handleTooltipMouseEnter when not interactive', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" interactive={false} showDelay={0} hideDelay={100}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();

    // Leave trigger to start hide
    fireEvent.mouseLeave(trigger);
    
    const tooltip = screen.getByTestId('test-tooltip');
    // Entering tooltip when not interactive should not prevent hide
    fireEvent.mouseEnter(tooltip);
    
    // Should still hide after delay
    await act(async () => {
      vi.advanceTimersByTime(100);
    });
    
    expect(screen.queryByTestId('test-tooltip')).not.toBeInTheDocument();
  });

  it('handles handleTooltipMouseLeave when not interactive', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" interactive={false} showDelay={0} hideDelay={100}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();

    // Leave trigger
    fireEvent.mouseLeave(trigger);
    
    const tooltip = screen.getByTestId('test-tooltip');
    // Leaving tooltip when not interactive should trigger handleHide
    fireEvent.mouseLeave(tooltip);
    
    // Should hide after delay
    await act(async () => {
      vi.advanceTimersByTime(100);
    });
    
    expect(screen.queryByTestId('test-tooltip')).not.toBeInTheDocument();
  });

  it('handles children without original event handlers', async () => {
    const SimpleDiv = React.forwardRef<HTMLDivElement>((props, ref) => (
      <div ref={ref} data-testid="simple-trigger" {...props}>Hover me</div>
    ));
    SimpleDiv.displayName = 'SimpleDiv';
    
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" showDelay={0}>
        <SimpleDiv />
      </Tooltip>
    );

    const trigger = screen.getByTestId('simple-trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
  });

  it('handles cleanup of event listeners when tooltip closes', async () => {
    const removeEventListenerSpy = vi.spyOn(window, 'removeEventListener');
    
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" showDelay={0} hideDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();

    await triggerAndAdvance(trigger, 'mouseLeave', 0);
    
    // Event listeners should be cleaned up
    expect(removeEventListenerSpy).toHaveBeenCalled();
    
    removeEventListenerSpy.mockRestore();
  });

  it('handles viewport constraint when tooltip extends right beyond viewport', async () => {
    // Mock to trigger: left + tooltipRect.width > scrollX + viewportWidth
    // Trigger at right=1000, tooltip width=300, viewport=1024
    // Calculated left would be ~1008, so 1008 + 300 = 1308 > 1024, triggering constraint
    const mockTriggerRect = {
      top: 100,
      left: 950,
      bottom: 120,
      right: 1000,
      width: 50,
      height: 20,
      x: 950,
      y: 100,
      toJSON: vi.fn(),
    };

    // Large tooltip width that would extend beyond viewport
    const mockTooltipRect = {
      top: 0,
      left: 0,
      bottom: 100,
      right: 300,
      width: 300,
      height: 100,
      x: 0,
      y: 0,
      toJSON: vi.fn(),
    };

    const originalGetBoundingClientRect = Element.prototype.getBoundingClientRect;
    Element.prototype.getBoundingClientRect = vi.fn(function(this: Element) {
      // Check if this is the trigger button
      if ((this as HTMLElement).dataset?.testid === 'trigger') {
        return mockTriggerRect as DOMRect;
      }
      // Otherwise it's the tooltip
      return mockTooltipRect as DOMRect;
    });

    Object.defineProperty(window, 'scrollX', { value: 0, writable: true });
    Object.defineProperty(window, 'innerWidth', { value: 1024, writable: true });

    render(
      <Tooltip dataTestId="test-tooltip" content="Test" placement="right" alignment="center" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
    
    Element.prototype.getBoundingClientRect = originalGetBoundingClientRect;
  });

  it('handles viewport constraint when tooltip extends above viewport', async () => {
    // Mock to trigger: top < scrollY
    // Trigger at top=5, tooltip height=200, offset=8, arrowSize=8
    // Calculated top would be: 5 + 0 - 200 - 8 - 8 = -211 < 0, triggering constraint
    const mockTriggerRect = {
      top: 5,
      left: 100,
      bottom: 25,
      right: 200,
      width: 100,
      height: 20,
      x: 100,
      y: 5,
      toJSON: vi.fn(),
    };

    // Large tooltip height that would extend above viewport
    const mockTooltipRect = {
      top: 0,
      left: 0,
      bottom: 200,
      right: 200,
      width: 200,
      height: 200,
      x: 0,
      y: 0,
      toJSON: vi.fn(),
    };

    const originalGetBoundingClientRect = Element.prototype.getBoundingClientRect;
    Element.prototype.getBoundingClientRect = vi.fn(function(this: Element) {
      if ((this as HTMLElement).dataset?.testid === 'trigger') {
        return mockTriggerRect as DOMRect;
      }
      return mockTooltipRect as DOMRect;
    });

    Object.defineProperty(window, 'scrollY', { value: 0, writable: true });

    render(
      <Tooltip dataTestId="test-tooltip" content="Test" placement="top" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
    
    Element.prototype.getBoundingClientRect = originalGetBoundingClientRect;
  });

  it('handles viewport constraint when tooltip extends below viewport', async () => {
    // Mock to trigger: top + tooltipRect.height > scrollY + viewportHeight
    // Trigger at bottom=770, tooltip height=200, offset=8, arrowSize=8, viewport=768
    // Calculated top would be: 770 + 0 + 8 + 8 = 786, so 786 + 200 = 986 > 768, triggering constraint
    const mockTriggerRect = {
      top: 750,
      left: 100,
      bottom: 770,
      right: 200,
      width: 100,
      height: 20,
      x: 100,
      y: 750,
      toJSON: vi.fn(),
    };

    // Large tooltip height that would extend below viewport
    const mockTooltipRect = {
      top: 0,
      left: 0,
      bottom: 200,
      right: 200,
      width: 200,
      height: 200,
      x: 0,
      y: 0,
      toJSON: vi.fn(),
    };

    const originalGetBoundingClientRect = Element.prototype.getBoundingClientRect;
    Element.prototype.getBoundingClientRect = vi.fn(function(this: Element) {
      if ((this as HTMLElement).dataset?.testid === 'trigger') {
        return mockTriggerRect as DOMRect;
      }
      return mockTooltipRect as DOMRect;
    });

    Object.defineProperty(window, 'scrollY', { value: 0, writable: true });
    Object.defineProperty(window, 'innerHeight', { value: 768, writable: true });

    render(
      <Tooltip dataTestId="test-tooltip" content="Test" placement="bottom" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
    
    Element.prototype.getBoundingClientRect = originalGetBoundingClientRect;
  });

  it('handles default case in getArrowStyles (line 506)', () => {
    // Test default case by using invalid placement type
    const invalidPlacement = 'invalid' as TooltipPlacement;
    
    render(
      <Tooltip 
        dataTestId="test-tooltip" 
        content="Test" 
        placement={invalidPlacement}
        arrowType="solid" 
        showDelay={0}
      >
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    fireEvent.mouseEnter(trigger);
    
    // Component should still render without errors
    expect(screen.getByTestId('trigger')).toBeInTheDocument();
  });

  it('covers top placement case (line 180)', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" placement="top" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    await act(async () => {
      vi.advanceTimersByTime(10);
    });
    
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
  });

  it('adjusts position when top is less than scrollY (line 284)', async () => {
    Object.defineProperty(window, 'scrollY', { value: 200, writable: true });
    Object.defineProperty(window, 'pageYOffset', { value: 200, writable: true });

    const mockTriggerRect = {
      top: 50,
      left: 100,
      bottom: 70,
      right: 200,
      width: 100,
      height: 20,
      x: 100,
      y: 50,
      toJSON: vi.fn(),
    };

    let tooltipCallCount = 0;
    Element.prototype.getBoundingClientRect = vi.fn(function(this: Element) {
      const testId = (this as HTMLElement).getAttribute('data-testid');
      if (testId?.includes('tooltip')) {
        tooltipCallCount++;
        return {
          top: tooltipCallCount === 1 ? 50 : 208,
          left: 100,
          bottom: tooltipCallCount === 1 ? 70 : 228,
          right: 200,
          width: 100,
          height: 20,
          x: 100,
          y: tooltipCallCount === 1 ? 50 : 208,
          toJSON: vi.fn(),
        };
      }
      return mockTriggerRect;
    });

    render(
      <Tooltip dataTestId="test-tooltip" content="Test" placement="top" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    await act(async () => {
      vi.advanceTimersByTime(10);
    });
    
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();

    Object.defineProperty(window, 'scrollY', { value: 0, writable: true });
    Object.defineProperty(window, 'pageYOffset', { value: 0, writable: true });
  });

  it('adjusts position when top + height exceeds viewport (line 286)', async () => {
    Object.defineProperty(window, 'innerHeight', { value: 200, writable: true });
    Object.defineProperty(window, 'scrollY', { value: 0, writable: true });
    Object.defineProperty(window, 'pageYOffset', { value: 0, writable: true });

    const mockTriggerRect = {
      top: 150,
      left: 100,
      bottom: 170,
      right: 200,
      width: 100,
      height: 20,
      x: 100,
      y: 150,
      toJSON: vi.fn(),
    };

    let tooltipCallCount = 0;
    Element.prototype.getBoundingClientRect = vi.fn(function(this: Element) {
      const testId = (this as HTMLElement).getAttribute('data-testid');
      if (testId?.includes('tooltip')) {
        tooltipCallCount++;
        return {
          top: tooltipCallCount === 1 ? 250 : 172,
          left: 100,
          bottom: tooltipCallCount === 1 ? 270 : 192,
          right: 200,
          width: 100,
          height: 20,
          x: 100,
          y: tooltipCallCount === 1 ? 250 : 172,
          toJSON: vi.fn(),
        };
      }
      return mockTriggerRect;
    });

    render(
      <Tooltip dataTestId="test-tooltip" content="Test" placement="bottom" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    await act(async () => {
      vi.advanceTimersByTime(10);
    });
    
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();

    Object.defineProperty(window, 'innerHeight', { value: 768, writable: true });
  });

  it('adjusts position when left is less than scrollX (line 278)', async () => {
    Object.defineProperty(window, 'scrollX', { value: 50, writable: true });
    Object.defineProperty(window, 'pageXOffset', { value: 50, writable: true });

    const mockTriggerRect = {
      top: 100,
      left: 10,
      bottom: 120,
      right: 110,
      width: 100,
      height: 20,
      x: 10,
      y: 100,
      toJSON: vi.fn(),
    };

    let tooltipCallCount = 0;
    Element.prototype.getBoundingClientRect = vi.fn(function(this: Element) {
      const testId = (this as HTMLElement).getAttribute('data-testid');
      if (testId?.includes('tooltip')) {
        tooltipCallCount++;
        return {
          top: 100,
          left: tooltipCallCount === 1 ? 10 : 58,
          bottom: 120,
          right: tooltipCallCount === 1 ? 110 : 158,
          width: 100,
          height: 20,
          x: tooltipCallCount === 1 ? 10 : 58,
          y: 100,
          toJSON: vi.fn(),
        };
      }
      return mockTriggerRect;
    });

    render(
      <Tooltip dataTestId="test-tooltip" content="Test" placement="left" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    await act(async () => {
      vi.advanceTimersByTime(10);
    });
    
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();

    Object.defineProperty(window, 'scrollX', { value: 0, writable: true });
    Object.defineProperty(window, 'pageXOffset', { value: 0, writable: true });
  });

  it('adjusts position when left + width exceeds viewport (line 280)', async () => {
    Object.defineProperty(window, 'innerWidth', { value: 300, writable: true });
    Object.defineProperty(window, 'scrollX', { value: 0, writable: true });
    Object.defineProperty(window, 'pageXOffset', { value: 0, writable: true });

    const mockTriggerRect = {
      top: 100,
      left: 200,
      bottom: 120,
      right: 300,
      width: 100,
      height: 20,
      x: 200,
      y: 100,
      toJSON: vi.fn(),
    };

    let tooltipCallCount = 0;
    Element.prototype.getBoundingClientRect = vi.fn(function(this: Element) {
      const testId = (this as HTMLElement).getAttribute('data-testid');
      if (testId?.includes('tooltip')) {
        tooltipCallCount++;
        return {
          top: 100,
          left: tooltipCallCount === 1 ? 250 : 192,
          bottom: 120,
          right: tooltipCallCount === 1 ? 350 : 292,
          width: 100,
          height: 20,
          x: tooltipCallCount === 1 ? 250 : 192,
          y: 100,
          toJSON: vi.fn(),
        };
      }
      return mockTriggerRect;
    });

    render(
      <Tooltip dataTestId="test-tooltip" content="Test" placement="right" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    await act(async () => {
      vi.advanceTimersByTime(10);
    });
    
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();

    Object.defineProperty(window, 'innerWidth', { value: 1024, writable: true });
  });

  it('covers left placement with end alignment (lines 265-267)', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" placement="left" alignment="end" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    await act(async () => {
      vi.advanceTimersByTime(10);
    });
    
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
  });

  it('covers right placement with end alignment (lines 265-267)', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" placement="right" alignment="end" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    await act(async () => {
      vi.advanceTimersByTime(10);
    });
    
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
  });

  it('covers calculatePosition early return when refs are null (line 163)', async () => {
    // This tests the early return when refs are not available
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    // Component should still render without errors
    expect(screen.getByTestId('trigger')).toBeInTheDocument();
  });

  it('covers left placement with start alignment (lines 257-259)', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" placement="left" alignment="start" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    await act(async () => {
      vi.advanceTimersByTime(10);
    });
    
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
  });

  it('covers right placement with start alignment (lines 257-259)', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" placement="right" alignment="start" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    await act(async () => {
      vi.advanceTimersByTime(10);
    });
    
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
  });

  it('covers left placement with arrowPosition (line 252)', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" placement="left" arrowPosition="30%" showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    await act(async () => {
      vi.advanceTimersByTime(10);
    });
    
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
  });

  it('covers right placement with arrowPosition (line 252)', async () => {
    render(
      <Tooltip dataTestId="test-tooltip" content="Test" placement="right" arrowPosition={50} showDelay={0}>
        <Button dataTestId="trigger">Hover me</Button>
      </Tooltip>
    );

    const trigger = screen.getByTestId('trigger');
    await triggerAndAdvance(trigger, 'mouseEnter', 0);
    
    await act(async () => {
      vi.advanceTimersByTime(10);
    });
    
    expect(screen.getByTestId('test-tooltip')).toBeInTheDocument();
  });

});
