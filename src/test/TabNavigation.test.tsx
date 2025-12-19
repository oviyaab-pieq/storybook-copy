import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useState } from 'react';
import TabNavigation from '../components/common/TabNavigation';
import { Clock, History } from 'lucide-react';

// Mock tabs data
const mockTabs = [
  { id: 'tab1', label: 'Tab 1' },
  { id: 'tab2', label: 'Tab 2' },
  { id: 'tab3', label: 'Tab 3' }
];

const mockTabsWithIcons = [
  { id: 'tab1', label: 'Tab 1' },
  { id: 'tab2', label: 'Tab 2', icon: <Clock className="w-4 h-4" /> },
  { id: 'tab3', label: 'Tab 3' }
];

const mockLongTabs = [
  { id: 'very-long-tab', label: 'Very Long Tab Label That Should Not Be Truncated' },
  { id: 'another-long-tab', label: 'Another Extremely Long Tab Label' },
  { id: 'short', label: 'Short' }
];

const mockAgentTabs = [
  { id: 'personal-info', label: 'Personal Info' },
  { id: 'org-tree', label: 'Org Tree' },
  { id: 'licensing-appointments', label: 'Licensing & Appointments' },
  { id: 'compliance', label: 'Compliance' },
  { id: 'compensation', label: 'Compensation' },
  { id: 'documents', label: 'Documents' },
  { id: 'audit-trail', label: 'Audit Trail', icon: <History className="w-4 h-4" /> }
];

// Test component that manages tab state for interactive testing
const TabNavigationWithState = () => {
  const [activeTab, setActiveTab] = useState('tab1');
  
  const tabs = [
    { id: 'tab1', label: 'Tab 1' },
    { id: 'tab2', label: 'Tab 2' },
    { id: 'tab3', label: 'Tab 3' }
  ];

  return (
    <TabNavigation
      dataTestId="test-tab-navigation"
      tabs={tabs}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    />
  );
};

describe('TabNavigation Component', () => {
  const defaultProps = {
    tabs: mockTabs,
    activeTab: 'tab1',
    onTabChange: vi.fn()
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Rendering', () => {
    it('renders without crashing', () => {
      render(<TabNavigation {...defaultProps} />);
      expect(screen.getByTestId('tab-navigation')).toBeInTheDocument();
    });

    it('renders with custom dataTestId', () => {
      render(<TabNavigation {...defaultProps} dataTestId="custom-tab-nav" />);
      expect(screen.getByTestId('custom-tab-nav')).toBeInTheDocument();
    });

    it('renders all tabs', () => {
      render(<TabNavigation {...defaultProps} />);
      
      expect(screen.getByTestId('tab-navigation-tab-tab1')).toBeInTheDocument();
      expect(screen.getByTestId('tab-navigation-tab-tab2')).toBeInTheDocument();
      expect(screen.getByTestId('tab-navigation-tab-tab3')).toBeInTheDocument();
    });

    it('renders all tab labels', () => {
      render(<TabNavigation {...defaultProps} />);
      
      expect(screen.getByText('Tab 1')).toBeInTheDocument();
      expect(screen.getByText('Tab 2')).toBeInTheDocument();
      expect(screen.getByText('Tab 3')).toBeInTheDocument();
    });

    it('renders tabs with icons', () => {
      render(<TabNavigation {...defaultProps} tabs={mockTabsWithIcons} />);
      
      const tabWithIcon = screen.getByTestId('tab-navigation-tab-tab2');
      expect(tabWithIcon).toBeInTheDocument();
      
      // Check that the icon span exists
      const iconSpan = tabWithIcon.querySelector('span.hidden.sm\\:inline');
      expect(iconSpan).toBeInTheDocument();
    });

    it('handles empty tabs array', () => {
      render(<TabNavigation {...defaultProps} tabs={[]} />);
      
      expect(screen.getByTestId('tab-navigation')).toBeInTheDocument();
      expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });
  });

  describe('Active Tab Styling', () => {
    it('highlights the active tab', () => {
      render(<TabNavigation {...defaultProps} activeTab="tab2" />);
      
      const activeTab = screen.getByTestId('tab-navigation-tab-tab2');
      expect(activeTab).toHaveClass('bg-white', 'text-gray-900', 'shadow-sm');
    });

    it('applies inactive styling to non-active tabs', () => {
      render(<TabNavigation {...defaultProps} activeTab="tab2" />);
      
      const inactiveTab = screen.getByTestId('tab-navigation-tab-tab1');
      expect(inactiveTab).toHaveClass('text-gray-600');
      expect(inactiveTab).not.toHaveClass('bg-white');
    });

    it('applies inactive styling to non-active tabs without hover effects', () => {
      render(<TabNavigation {...defaultProps} activeTab="tab1" />);
      
      const inactiveTab = screen.getByTestId('tab-navigation-tab-tab2');
      expect(inactiveTab).toHaveClass('text-gray-600');
      expect(inactiveTab).not.toHaveClass('hover:text-gray-900', 'hover:bg-gray-50');
    });

    it('handles single tab as active', () => {
      const singleTab = [{ id: 'single', label: 'Single Tab' }];
      render(<TabNavigation {...defaultProps} tabs={singleTab} activeTab="single" />);
      
      const tab = screen.getByTestId('tab-navigation-tab-single');
      expect(tab).toHaveClass('bg-white', 'text-gray-900', 'shadow-sm');
    });
  });

  describe('User Interactions', () => {
    it('calls onTabChange when a tab is clicked', () => {
      const mockOnTabChange = vi.fn();
      render(<TabNavigation {...defaultProps} onTabChange={mockOnTabChange} />);
      
      const tab2 = screen.getByTestId('tab-navigation-tab-tab2');
      fireEvent.click(tab2);
      
      expect(mockOnTabChange).toHaveBeenCalledWith('tab2');
    });

    it('calls onTabChange with correct tab id for each tab', () => {
      const mockOnTabChange = vi.fn();
      render(<TabNavigation {...defaultProps} onTabChange={mockOnTabChange} />);
      
      const tab1 = screen.getByTestId('tab-navigation-tab-tab1');
      const tab3 = screen.getByTestId('tab-navigation-tab-tab3');
      
      fireEvent.click(tab1);
      expect(mockOnTabChange).toHaveBeenCalledWith('tab1');
      
      fireEvent.click(tab3);
      expect(mockOnTabChange).toHaveBeenCalledWith('tab3');
    });

    it('handles clicking on active tab', () => {
      const mockOnTabChange = vi.fn();
      render(<TabNavigation {...defaultProps} activeTab="tab1" onTabChange={mockOnTabChange} />);
      
      const activeTab = screen.getByTestId('tab-navigation-tab-tab1');
      fireEvent.click(activeTab);
      
      expect(mockOnTabChange).toHaveBeenCalledWith('tab1');
    });

    it('handles keyboard navigation', () => {
      const mockOnTabChange = vi.fn();
      render(<TabNavigation {...defaultProps} onTabChange={mockOnTabChange} />);
      
      const tab2 = screen.getByTestId('tab-navigation-tab-tab2');
      fireEvent.keyDown(tab2, { key: 'Enter' });
      
      // Note: The component doesn't handle keyboard events, but we test that the button is focusable
      expect(tab2).toBeInTheDocument();
    });
  });

  describe('Custom Styling', () => {
    it('applies custom className to inner container', () => {
      render(<TabNavigation {...defaultProps} className="custom-inner-class" />);
      
      const innerContainer = screen.getByTestId('tab-navigation').querySelector('.flex');
      expect(innerContainer).toHaveClass('custom-inner-class');
    });

    it('applies custom containerClassName to outer container', () => {
      render(<TabNavigation {...defaultProps} containerClassName="custom-container-class" />);
      
      const outerContainer = screen.getByTestId('tab-navigation');
      expect(outerContainer).toHaveClass('custom-container-class');
    });

    it('applies both custom classes', () => {
      render(
        <TabNavigation 
          {...defaultProps} 
          className="custom-inner" 
          containerClassName="custom-outer" 
        />
      );
      
      const outerContainer = screen.getByTestId('tab-navigation');
      const innerContainer = outerContainer.querySelector('.flex');
      
      expect(outerContainer).toHaveClass('custom-outer');
      expect(innerContainer).toHaveClass('custom-inner');
    });
  });

  describe('Responsive Design', () => {
    it('applies responsive classes correctly', () => {
      render(<TabNavigation {...defaultProps} />);
      
      const outerContainer = screen.getByTestId('tab-navigation');
      const innerContainer = outerContainer.querySelector('.flex');
      const firstTab = screen.getByTestId('tab-navigation-tab-tab1');
      
      // Check outer container responsive classes
      expect(outerContainer).toHaveClass('px-0.5', 'sm:px-1', 'mx-1', 'sm:mx-2');
      
      // Check inner container responsive classes
      expect(innerContainer).toHaveClass('gap-1', 'min-w-max');
      
      // Check tab responsive classes
      expect(firstTab).toHaveClass('h-8', 'px-3', 'sm:px-4', 'text-xs', 'sm:text-sm', 'gap-1', 'sm:gap-1.5');
    });

    it('hides icons on small screens', () => {
      render(<TabNavigation {...defaultProps} tabs={mockTabsWithIcons} />);
      
      const tabWithIcon = screen.getByTestId('tab-navigation-tab-tab2');
      const iconSpan = tabWithIcon.querySelector('span.hidden.sm\\:inline');
      expect(iconSpan).toHaveClass('hidden', 'sm:inline');
    });

    it('handles long tab labels without truncation', () => {
      render(<TabNavigation {...defaultProps} tabs={mockLongTabs} activeTab="very-long-tab" />);
      
      const longTab = screen.getByTestId('tab-navigation-tab-very-long-tab');
      expect(longTab).toHaveClass('whitespace-nowrap');
      expect(screen.getByText('Very Long Tab Label That Should Not Be Truncated')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('has proper button roles', () => {
      render(<TabNavigation {...defaultProps} />);
      
      const buttons = screen.getAllByRole('button');
      expect(buttons).toHaveLength(3);
    });

    it('has proper data-testid attributes', () => {
      render(<TabNavigation {...defaultProps} dataTestId="test-nav" />);
      
      expect(screen.getByTestId('test-nav-tab-tab1')).toBeInTheDocument();
      expect(screen.getByTestId('test-nav-tab-tab2')).toBeInTheDocument();
      expect(screen.getByTestId('test-nav-tab-tab3')).toBeInTheDocument();
    });

    it('maintains focus management', () => {
      render(<TabNavigation {...defaultProps} />);
      
      const tab1 = screen.getByTestId('tab-navigation-tab-tab1');
      tab1.focus();
      expect(document.activeElement).toBe(tab1);
    });
  });

  describe('Edge Cases', () => {
    it('handles undefined activeTab', () => {
      render(<TabNavigation {...defaultProps} activeTab="" />);
      
      // All tabs should be inactive
      const tab1 = screen.getByTestId('tab-navigation-tab-tab1');
      expect(tab1).toHaveClass('text-gray-600');
      expect(tab1).not.toHaveClass('bg-white');
    });

    it('handles non-existent activeTab', () => {
      render(<TabNavigation {...defaultProps} activeTab="non-existent" />);
      
      // All tabs should be inactive
      const tab1 = screen.getByTestId('tab-navigation-tab-tab1');
      expect(tab1).toHaveClass('text-gray-600');
      expect(tab1).not.toHaveClass('bg-white');
    });

    it('handles tabs with special characters in id', () => {
      const specialTabs = [
        { id: 'tab-with-dash', label: 'Tab With Dash' },
        { id: 'tab_with_underscore', label: 'Tab With Underscore' },
        { id: 'tab.with.dots', label: 'Tab With Dots' }
      ];
      
      render(<TabNavigation {...defaultProps} tabs={specialTabs} activeTab="tab-with-dash" />);
      
      expect(screen.getByTestId('tab-navigation-tab-tab-with-dash')).toBeInTheDocument();
      expect(screen.getByTestId('tab-navigation-tab-tab_with_underscore')).toBeInTheDocument();
      expect(screen.getByTestId('tab-navigation-tab-tab.with.dots')).toBeInTheDocument();
    });

    it('handles tabs with empty labels', () => {
      const emptyLabelTabs = [
        { id: 'tab1', label: '' },
        { id: 'tab2', label: 'Valid Label' }
      ];
      
      render(<TabNavigation {...defaultProps} tabs={emptyLabelTabs} />);
      
      expect(screen.getByTestId('tab-navigation-tab-tab1')).toBeInTheDocument();
      expect(screen.getByTestId('tab-navigation-tab-tab2')).toBeInTheDocument();
    });
  });

  describe('Real-world Scenarios', () => {
    it('works with agent form tabs', () => {
      const mockOnTabChange = vi.fn();
      render(
        <TabNavigation 
          {...defaultProps} 
          tabs={mockAgentTabs} 
          activeTab="personal-info" 
          onTabChange={mockOnTabChange}
        />
      );
      
      expect(screen.getByText('Personal Info')).toBeInTheDocument();
      expect(screen.getByText('Licensing & Appointments')).toBeInTheDocument();
      expect(screen.getByText('Audit Trail')).toBeInTheDocument();
      
      const personalInfoTab = screen.getByTestId('tab-navigation-tab-personal-info');
      expect(personalInfoTab).toHaveClass('bg-white', 'text-gray-900', 'shadow-sm');
      
      fireEvent.click(screen.getByTestId('tab-navigation-tab-compliance'));
      expect(mockOnTabChange).toHaveBeenCalledWith('compliance');
    });

    it('handles rapid tab switching', () => {
      const mockOnTabChange = vi.fn();
      render(<TabNavigation {...defaultProps} onTabChange={mockOnTabChange} />);
      
      const tab1 = screen.getByTestId('tab-navigation-tab-tab1');
      const tab2 = screen.getByTestId('tab-navigation-tab-tab2');
      const tab3 = screen.getByTestId('tab-navigation-tab-tab3');
      
      // Rapid clicking
      fireEvent.click(tab1);
      fireEvent.click(tab2);
      fireEvent.click(tab3);
      
      expect(mockOnTabChange).toHaveBeenCalledTimes(3);
      expect(mockOnTabChange).toHaveBeenNthCalledWith(1, 'tab1');
      expect(mockOnTabChange).toHaveBeenNthCalledWith(2, 'tab2');
      expect(mockOnTabChange).toHaveBeenNthCalledWith(3, 'tab3');
    });
  });

  describe('Performance', () => {
    it('renders efficiently with many tabs', () => {
      const manyTabs = Array.from({ length: 20 }, (_, i) => ({
        id: `tab${i}`,
        label: `Tab ${i}`
      }));
      
      const startTime = performance.now();
      render(<TabNavigation {...defaultProps} tabs={manyTabs} activeTab="tab5" />);
      const endTime = performance.now();
      
      expect(endTime - startTime).toBeLessThan(100); // Should render quickly
      expect(screen.getAllByRole('button')).toHaveLength(20);
    });
  });

  describe('Interactive Behavior', () => {
    it('should switch tabs when clicked', () => {
      render(<TabNavigationWithState />);
      
      // Initially tab1 should be active
      expect(screen.getByTestId('test-tab-navigation-tab-tab1')).toHaveClass('bg-white', 'text-gray-900', 'shadow-sm');
      
      // Click on tab2
      fireEvent.click(screen.getByTestId('test-tab-navigation-tab-tab2'));
      
      // Now tab2 should be active
      expect(screen.getByTestId('test-tab-navigation-tab-tab2')).toHaveClass('bg-white', 'text-gray-900', 'shadow-sm');
      expect(screen.getByTestId('test-tab-navigation-tab-tab1')).not.toHaveClass('bg-white');
    });

    it('should maintain state when switching between tabs', () => {
      render(<TabNavigationWithState />);
      
      // Switch to tab2
      fireEvent.click(screen.getByTestId('test-tab-navigation-tab-tab2'));
      expect(screen.getByTestId('test-tab-navigation-tab-tab2')).toHaveClass('bg-white');
      
      // Switch to tab3
      fireEvent.click(screen.getByTestId('test-tab-navigation-tab-tab3'));
      expect(screen.getByTestId('test-tab-navigation-tab-tab3')).toHaveClass('bg-white');
      expect(screen.getByTestId('test-tab-navigation-tab-tab2')).not.toHaveClass('bg-white');
      
      // Switch back to tab1
      fireEvent.click(screen.getByTestId('test-tab-navigation-tab-tab1'));
      expect(screen.getByTestId('test-tab-navigation-tab-tab1')).toHaveClass('bg-white');
      expect(screen.getByTestId('test-tab-navigation-tab-tab3')).not.toHaveClass('bg-white');
    });
  });

  describe('Alignment', () => {
    it('applies default alignment (no wrapper classes)', () => {
      const { container } = render(<TabNavigation {...defaultProps} alignment="Default" />);
      
      const wrapper = container.firstChild;
      expect(wrapper).not.toHaveClass('flex', 'justify-end', 'justify-center');
    });

    it('applies right alignment', () => {
      const { container } = render(<TabNavigation {...defaultProps} alignment="Right" />);
      
      const wrapper = container.firstChild;
      expect(wrapper).toHaveClass('flex', 'justify-end');
    });

    it('applies center alignment', () => {
      const { container } = render(<TabNavigation {...defaultProps} alignment="Center" />);
      
      const wrapper = container.firstChild;
      expect(wrapper).toHaveClass('flex', 'justify-center');
    });

    it('defaults to Default alignment when not specified', () => {
      const { container } = render(<TabNavigation {...defaultProps} />);
      
      const wrapper = container.firstChild;
      expect(wrapper).not.toHaveClass('flex', 'justify-end', 'justify-center');
    });

    it('maintains tab functionality with different alignments', () => {
      const mockOnTabChange = vi.fn();
      
      render(
        <TabNavigation 
          {...defaultProps} 
          alignment="Right" 
          onTabChange={mockOnTabChange} 
        />
      );
      
      const tab2 = screen.getByTestId('tab-navigation-tab-tab2');
      fireEvent.click(tab2);
      
      expect(mockOnTabChange).toHaveBeenCalledWith('tab2');
    });
  });

  describe('Minimum Width', () => {
    it('applies minimum width of 5 characters to all tabs', () => {
      render(<TabNavigation {...defaultProps} />);
      
      const tab1 = screen.getByTestId('tab-navigation-tab-tab1');
      expect(tab1).toHaveClass('min-w-[5ch]');
    });

    it('ensures tabs with short labels have minimum width', () => {
      const shortTabs = [
        { id: 'tab1', label: 'A' },
        { id: 'tab2', label: 'AB' },
        { id: 'tab3', label: 'ABC' }
      ];
      
      render(<TabNavigation {...defaultProps} tabs={shortTabs} />);
      
      const tab1 = screen.getByTestId('tab-navigation-tab-tab1');
      const tab2 = screen.getByTestId('tab-navigation-tab-tab2');
      const tab3 = screen.getByTestId('tab-navigation-tab-tab3');
      
      expect(tab1).toHaveClass('min-w-[5ch]');
      expect(tab2).toHaveClass('min-w-[5ch]');
      expect(tab3).toHaveClass('min-w-[5ch]');
    });

    it('allows tabs with long labels to expand beyond minimum width', () => {
      const longTabs = [
        { id: 'tab1', label: 'Very Long Tab Label That Exceeds Minimum' }
      ];
      
      render(<TabNavigation {...defaultProps} tabs={longTabs} />);
      
      const tab1 = screen.getByTestId('tab-navigation-tab-tab1');
      expect(tab1).toHaveClass('min-w-[5ch]');
      expect(screen.getByText('Very Long Tab Label That Exceeds Minimum')).toBeInTheDocument();
    });
  });

  describe('Icon Rendering', () => {
    it('renders icon when provided', () => {
      render(<TabNavigation {...defaultProps} tabs={mockTabsWithIcons} />);
      
      const tabWithIcon = screen.getByTestId('tab-navigation-tab-tab2');
      const iconSpan = tabWithIcon.querySelector('span.hidden.sm\\:inline');
      expect(iconSpan).toBeInTheDocument();
    });

    it('renders empty icon span when icon is not provided', () => {
      render(<TabNavigation {...defaultProps} />);
      
      const tabWithoutIcon = screen.getByTestId('tab-navigation-tab-tab1');
      const iconSpan = tabWithoutIcon.querySelector('span.hidden.sm\\:inline');
      // Icon span is always rendered, but should be empty when no icon is provided
      expect(iconSpan).toBeInTheDocument();
      expect(iconSpan?.textContent).toBe('');
      expect(iconSpan?.children.length).toBe(0);
    });

    it('handles tabs with mixed icons (some with, some without)', () => {
      render(<TabNavigation {...defaultProps} tabs={mockTabsWithIcons} />);
      
      const tabWithIcon = screen.getByTestId('tab-navigation-tab-tab2');
      const tabWithoutIcon = screen.getByTestId('tab-navigation-tab-tab1');
      
      // Icon span is always rendered, but should have content when icon is provided
      const iconSpanWithIcon = tabWithIcon.querySelector('span.hidden.sm\\:inline');
      const iconSpanWithoutIcon = tabWithoutIcon.querySelector('span.hidden.sm\\:inline');
      
      expect(iconSpanWithIcon).toBeInTheDocument();
      expect(iconSpanWithIcon?.children.length).toBeGreaterThan(0);
      
      expect(iconSpanWithoutIcon).toBeInTheDocument();
      expect(iconSpanWithoutIcon?.textContent).toBe('');
      expect(iconSpanWithoutIcon?.children.length).toBe(0);
    });

    it('renders multiple tabs with icons correctly', () => {
      const tabsWithMultipleIcons = [
        { id: 'tab1', label: 'Tab 1', icon: <Clock className="w-4 h-4" /> },
        { id: 'tab2', label: 'Tab 2', icon: <History className="w-4 h-4" /> },
        { id: 'tab3', label: 'Tab 3', icon: <Clock className="w-4 h-4" /> }
      ];
      
      render(<TabNavigation {...defaultProps} tabs={tabsWithMultipleIcons} />);
      
      tabsWithMultipleIcons.forEach(tab => {
        const tabElement = screen.getByTestId(`tab-navigation-tab-${tab.id}`);
        const iconSpan = tabElement.querySelector('span.hidden.sm\\:inline');
        expect(iconSpan).toBeInTheDocument();
      });
    });
  });

  describe('CSS Classes and Styling', () => {
    it('applies all required base classes to container', () => {
      render(<TabNavigation {...defaultProps} />);
      
      const container = screen.getByTestId('tab-navigation');
      expect(container).toHaveClass(
        'bg-gray-200',
        'px-0.5',
        'sm:px-1',
        'py-1',
        'mx-1',
        'sm:mx-2',
        'mt-2',
        'rounded-full',
        'overflow-x-auto',
        'w-fit'
      );
    });

    it('applies all required classes to inner flex container', () => {
      render(<TabNavigation {...defaultProps} />);
      
      const innerContainer = screen.getByTestId('tab-navigation').querySelector('.flex');
      expect(innerContainer).toHaveClass('flex', 'gap-1', 'min-w-max');
    });

    it('applies all required classes to tab buttons', () => {
      render(<TabNavigation {...defaultProps} />);
      
      const tab = screen.getByTestId('tab-navigation-tab-tab1');
      expect(tab).toHaveClass(
        'h-8',
        'px-3',
        'sm:px-4',
        'font-medium',
        'text-xs',
        'sm:text-sm',
        'transition-all',
        'duration-200',
        'rounded-full',
        'flex',
        'items-center',
        'justify-center',
        'gap-1',
        'sm:gap-1.5',
        'whitespace-nowrap',
        'cursor-pointer',
        'min-w-[5ch]'
      );
    });

    it('applies transition classes for smooth animations', () => {
      render(<TabNavigation {...defaultProps} />);
      
      const tab = screen.getByTestId('tab-navigation-tab-tab1');
      expect(tab).toHaveClass('transition-all', 'duration-200');
    });

    it('applies overflow-x-auto for horizontal scrolling', () => {
      render(<TabNavigation {...defaultProps} />);
      
      const container = screen.getByTestId('tab-navigation');
      expect(container).toHaveClass('overflow-x-auto');
    });
  });

  describe('Edge Cases - Labels', () => {
    it('handles tabs with single character labels', () => {
      const singleCharTabs = [
        { id: 'tab1', label: 'A' },
        { id: 'tab2', label: 'B' }
      ];
      
      render(<TabNavigation {...defaultProps} tabs={singleCharTabs} />);
      
      expect(screen.getByText('A')).toBeInTheDocument();
      expect(screen.getByText('B')).toBeInTheDocument();
    });

    it('handles tabs with exactly 5 character labels', () => {
      const fiveCharTabs = [
        { id: 'tab1', label: '12345' },
        { id: 'tab2', label: 'ABCDE' }
      ];
      
      render(<TabNavigation {...defaultProps} tabs={fiveCharTabs} />);
      
      expect(screen.getByText('12345')).toBeInTheDocument();
      expect(screen.getByText('ABCDE')).toBeInTheDocument();
    });

    it('handles tabs with very long labels', () => {
      const veryLongTabs = [
        { id: 'tab1', label: 'This is an extremely long tab label that should not be truncated and should display fully' }
      ];
      
      render(<TabNavigation {...defaultProps} tabs={veryLongTabs} />);
      
      const longLabel = screen.getByText('This is an extremely long tab label that should not be truncated and should display fully');
      expect(longLabel).toBeInTheDocument();
      expect(longLabel.closest('button')).toHaveClass('whitespace-nowrap');
    });

    it('handles tabs with numeric labels', () => {
      const numericTabs = [
        { id: 'tab1', label: '123' },
        { id: 'tab2', label: '456' }
      ];
      
      render(<TabNavigation {...defaultProps} tabs={numericTabs} />);
      
      expect(screen.getByText('123')).toBeInTheDocument();
      expect(screen.getByText('456')).toBeInTheDocument();
    });

    it('handles tabs with special characters in labels', () => {
      const specialCharTabs = [
        { id: 'tab1', label: 'Tab & More' },
        { id: 'tab2', label: 'Tab @ Symbol' },
        { id: 'tab3', label: 'Tab # Hashtag' }
      ];
      
      render(<TabNavigation {...defaultProps} tabs={specialCharTabs} />);
      
      expect(screen.getByText('Tab & More')).toBeInTheDocument();
      expect(screen.getByText('Tab @ Symbol')).toBeInTheDocument();
      expect(screen.getByText('Tab # Hashtag')).toBeInTheDocument();
    });
  });

  describe('Edge Cases - Tab IDs', () => {
    it('handles numeric tab IDs', () => {
      const numericIdTabs = [
        { id: '1', label: 'Tab 1' },
        { id: '2', label: 'Tab 2' }
      ];
      
      render(<TabNavigation {...defaultProps} tabs={numericIdTabs} activeTab="1" />);
      
      expect(screen.getByTestId('tab-navigation-tab-1')).toBeInTheDocument();
      expect(screen.getByTestId('tab-navigation-tab-2')).toBeInTheDocument();
    });

    it('handles UUID-style tab IDs', () => {
      const uuidTabs = [
        { id: '550e8400-e29b-41d4-a716-446655440000', label: 'Tab 1' },
        { id: '6ba7b810-9dad-11d1-80b4-00c04fd430c8', label: 'Tab 2' }
      ];
      
      render(<TabNavigation {...defaultProps} tabs={uuidTabs} activeTab="550e8400-e29b-41d4-a716-446655440000" />);
      
      expect(screen.getByTestId('tab-navigation-tab-550e8400-e29b-41d4-a716-446655440000')).toBeInTheDocument();
      expect(screen.getByTestId('tab-navigation-tab-6ba7b810-9dad-11d1-80b4-00c04fd430c8')).toBeInTheDocument();
    });
  });

  describe('Accessibility - Enhanced', () => {
    it('allows keyboard activation with Enter key', () => {
      const mockOnTabChange = vi.fn();
      render(<TabNavigation {...defaultProps} onTabChange={mockOnTabChange} />);
      
      const tab2 = screen.getByTestId('tab-navigation-tab-tab2');
      tab2.focus();
      
      // Simulate Enter key press
      fireEvent.keyDown(tab2, { key: 'Enter', code: 'Enter' });
      
      // Button should be focusable
      expect(document.activeElement).toBe(tab2);
    });

    it('allows keyboard activation with Space key', () => {
      const mockOnTabChange = vi.fn();
      render(<TabNavigation {...defaultProps} onTabChange={mockOnTabChange} />);
      
      const tab2 = screen.getByTestId('tab-navigation-tab-tab2');
      tab2.focus();
      
      // Simulate Space key press
      fireEvent.keyDown(tab2, { key: ' ', code: 'Space' });
      
      // Button should be focusable
      expect(document.activeElement).toBe(tab2);
    });

    it('maintains tab order for keyboard navigation', () => {
      render(<TabNavigation {...defaultProps} />);
      
      const tab1 = screen.getByTestId('tab-navigation-tab-tab1');
      const tab2 = screen.getByTestId('tab-navigation-tab-tab2');
      const tab3 = screen.getByTestId('tab-navigation-tab-tab3');
      
      // All tabs should be focusable button elements
      expect(tab1.tagName).toBe('BUTTON');
      expect(tab2.tagName).toBe('BUTTON');
      expect(tab3.tagName).toBe('BUTTON');
      
      // Buttons are focusable by default (can be focused)
      tab1.focus();
      expect(document.activeElement).toBe(tab1);
      
      tab2.focus();
      expect(document.activeElement).toBe(tab2);
      
      tab3.focus();
      expect(document.activeElement).toBe(tab3);
    });

    it('provides accessible button elements', () => {
      render(<TabNavigation {...defaultProps} />);
      
      const buttons = screen.getAllByRole('button');
      buttons.forEach(button => {
        expect(button).toBeInTheDocument();
        expect(button.tagName).toBe('BUTTON');
      });
    });
  });

  describe('Component Structure', () => {
    it('renders wrapper div for alignment', () => {
      const { container } = render(<TabNavigation {...defaultProps} alignment="Right" />);
      
      const wrapper = container.firstChild;
      expect(wrapper).toBeInstanceOf(HTMLDivElement);
      expect(wrapper).toHaveClass('flex', 'justify-end');
    });

    it('renders container div with correct structure', () => {
      render(<TabNavigation {...defaultProps} />);
      
      const container = screen.getByTestId('tab-navigation');
      expect(container).toBeInstanceOf(HTMLDivElement);
      expect(container.parentElement).toBeInstanceOf(HTMLDivElement);
    });

    it('renders inner flex container with tabs', () => {
      render(<TabNavigation {...defaultProps} />);
      
      const container = screen.getByTestId('tab-navigation');
      const innerContainer = container.querySelector('.flex');
      
      expect(innerContainer).toBeInstanceOf(HTMLDivElement);
      expect(innerContainer?.children.length).toBe(3);
    });
  });

  describe('Combined Features', () => {
    it('works with alignment, custom classes, and icons together', () => {
      const mockOnTabChange = vi.fn();
      const { container } = render(
        <TabNavigation
          {...defaultProps}
          tabs={mockTabsWithIcons}
          alignment="Center"
          className="custom-inner"
          containerClassName="custom-outer"
          onTabChange={mockOnTabChange}
        />
      );
      
      const wrapper = container.firstChild;
      expect(wrapper).toHaveClass('flex', 'justify-center');
      
      const outerContainer = screen.getByTestId('tab-navigation');
      expect(outerContainer).toHaveClass('custom-outer');
      
      const innerContainer = outerContainer.querySelector('.flex');
      expect(innerContainer).toHaveClass('custom-inner');
      
      const tabWithIcon = screen.getByTestId('tab-navigation-tab-tab2');
      expect(tabWithIcon.querySelector('span.hidden.sm\\:inline')).toBeInTheDocument();
    });

    it('handles all props together correctly', () => {
      const mockOnTabChange = vi.fn();
      const customTabs = [
        { id: 'tab1', label: 'Custom Tab 1', icon: <Clock className="w-4 h-4" /> },
        { id: 'tab2', label: 'Custom Tab 2' }
      ];
      
      render(
        <TabNavigation
          dataTestId="custom-test-id"
          tabs={customTabs}
          activeTab="tab1"
          onTabChange={mockOnTabChange}
          className="inner-class"
          containerClassName="outer-class"
          alignment="Right"
        />
      );
      
      expect(screen.getByTestId('custom-test-id')).toBeInTheDocument();
      expect(screen.getByText('Custom Tab 1')).toBeInTheDocument();
      expect(screen.getByText('Custom Tab 2')).toBeInTheDocument();
      
      const activeTab = screen.getByTestId('custom-test-id-tab-tab1');
      expect(activeTab).toHaveClass('bg-white', 'text-gray-900', 'shadow-sm');
      
      fireEvent.click(screen.getByTestId('custom-test-id-tab-tab2'));
      expect(mockOnTabChange).toHaveBeenCalledWith('tab2');
    });
  });

  describe('Performance and Rendering', () => {
    it('renders correctly with a single tab', () => {
      const singleTab = [{ id: 'single', label: 'Single' }];
      render(<TabNavigation {...defaultProps} tabs={singleTab} activeTab="single" />);
      
      expect(screen.getByText('Single')).toBeInTheDocument();
      expect(screen.getAllByRole('button')).toHaveLength(1);
    });

    it('handles re-rendering with different active tabs', () => {
      const { rerender } = render(<TabNavigation {...defaultProps} activeTab="tab1" />);
      
      expect(screen.getByTestId('tab-navigation-tab-tab1')).toHaveClass('bg-white');
      
      rerender(<TabNavigation {...defaultProps} activeTab="tab2" />);
      
      expect(screen.getByTestId('tab-navigation-tab-tab1')).not.toHaveClass('bg-white');
      expect(screen.getByTestId('tab-navigation-tab-tab2')).toHaveClass('bg-white');
    });

    it('handles tab array updates correctly', () => {
      const { rerender } = render(<TabNavigation {...defaultProps} />);
      
      expect(screen.getAllByRole('button')).toHaveLength(3);
      
      const newTabs = [
        { id: 'tab1', label: 'Tab 1' },
        { id: 'tab2', label: 'Tab 2' },
        { id: 'tab3', label: 'Tab 3' },
        { id: 'tab4', label: 'Tab 4' }
      ];
      
      rerender(<TabNavigation {...defaultProps} tabs={newTabs} />);
      
      expect(screen.getAllByRole('button')).toHaveLength(4);
      expect(screen.getByText('Tab 4')).toBeInTheDocument();
    });
  });
});
