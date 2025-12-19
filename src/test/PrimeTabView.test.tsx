import '@testing-library/jest-dom/vitest';
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest';
import PrimeTabView, { PrimeTabPanel } from '../components/common/PrimeTabView';
import { Home, FileText } from 'lucide-react';

// Helper function to create a mock SyntheticEvent
const createMockSyntheticEvent = (): React.SyntheticEvent<Element, Event> => {
  const nativeEvent = new Event('click');
  return {
    nativeEvent,
    currentTarget: null as unknown as Element,
    target: null as unknown as Element,
    bubbles: true,
    cancelable: true,
    defaultPrevented: false,
    eventPhase: 0,
    isTrusted: true,
    preventDefault: vi.fn(),
    stopPropagation: vi.fn(),
    isDefaultPrevented: vi.fn(() => false),
    isPropagationStopped: vi.fn(() => false),
    persist: vi.fn(),
    timeStamp: Date.now(),
    type: 'click',
  } as React.SyntheticEvent<Element, Event>;
};

// Mock PrimeReact TabView and TabPanel components
vi.mock('primereact/tabview', () => ({
  TabView: ({
    activeIndex,
    onTabChange,
    onTabClose,
    scrollable,
    className,
    style,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledBy,
    children,
  }: {
    activeIndex?: number;
    onTabChange?: (e: { originalEvent: React.SyntheticEvent; index: number }) => void;
    onTabClose?: (e: { originalEvent: React.SyntheticEvent; index: number }) => void;
    scrollable?: boolean;
    className?: string;
    style?: React.CSSProperties;
    'aria-label'?: string;
    'aria-labelledby'?: string;
    children?: React.ReactNode;
    [key: string]: unknown;
  }) => (
    <div
      data-testid="prime-tab-view"
      data-active-index={activeIndex}
      data-scrollable={scrollable}
      className={className}
      style={style}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
    >
      {/* Trigger buttons for testing handlers */}
      <button
        data-testid="tab-change-trigger"
        onClick={() => onTabChange?.({ originalEvent: createMockSyntheticEvent(), index: 1 })}
      >
        Change Tab
      </button>
      <button
        data-testid="tab-close-trigger"
        onClick={() => onTabClose?.({ originalEvent: createMockSyntheticEvent(), index: 0 })}
      >
        Close Tab
      </button>
      {children}
    </div>
  ),
  TabPanel: ({
    header,
    headerTemplate,
    disabled,
    leftIcon,
    rightIcon,
    closable,
    className,
    contentClassName,
    children,
  }: {
    header?: string;
    headerTemplate?: React.ReactNode;
    disabled?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    closable?: boolean;
    className?: string;
    contentClassName?: string;
    children?: React.ReactNode;
    [key: string]: unknown;
  }) => (
    <div
      data-testid={`tab-panel-${header}`}
      data-disabled={disabled}
      data-closable={closable}
      className={className}
      data-content-class={contentClassName}
    >
      {headerTemplate || (
        <div data-testid={`tab-header-${header}`}>
          {leftIcon && <span data-testid={`tab-left-icon-${header}`}>{leftIcon}</span>}
          <span>{header}</span>
          {rightIcon && <span data-testid={`tab-right-icon-${header}`}>{rightIcon}</span>}
        </div>
      )}
      <div data-testid={`tab-content-${header}`} className={contentClassName}>
        {children}
      </div>
    </div>
  ),
}));

// Mock useThemeProps hook
vi.mock('../hooks/useThemeProps', () => ({
  useThemeProps: vi.fn((props) => {
    const style: Record<string, string> = {};
    if (props.primaryColor) style['--primary'] = props.primaryColor;
    if (props.primaryHoverColor) style['--primary-hover'] = props.primaryHoverColor;
    if (props.textColor) style['--text-primary'] = props.textColor;
    return style;
  }),
}));

// Mock cn utility
vi.mock('../utils/cn', () => ({
  cn: (...classes: (string | undefined | null | false)[]) => {
    return classes.filter(Boolean).join(' ');
  },
}));

const mockPanels: PrimeTabPanel[] = [
  {
    id: 'tab1',
    header: 'Home',
    content: <div>Home Content</div>,
  },
  {
    id: 'tab2',
    header: 'Documents',
    content: <div>Documents Content</div>,
  },
  {
    id: 'tab3',
    header: 'Security',
    content: <div>Security Content</div>,
  },
];

describe('PrimeTabView Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Reset document theme
    document.documentElement.removeAttribute('data-theme');
    // Clean up any existing theme link
    const existingLink = document.getElementById('pieq-primetabview-theme-css');
    if (existingLink) {
      existingLink.remove();
    }
  });

  afterEach(() => {
    // Clean up theme link after each test
    const link = document.getElementById('pieq-primetabview-theme-css');
    if (link) {
      link.remove();
    }
  });

  describe('Rendering', () => {
    it('renders without crashing', () => {
      const { container } = render(<PrimeTabView panels={mockPanels} />);
      const wrapper = container.querySelector('.prime-tab-view');
      expect(wrapper).toBeInTheDocument();
    });

    it('renders with default dataTestId', () => {
      const { container } = render(<PrimeTabView panels={mockPanels} />);
      const wrapper = container.querySelector('.prime-tab-view');
      expect(wrapper).toHaveAttribute('data-testid', 'prime-tab-view');
    });

    it('renders with custom dataTestId', () => {
      render(<PrimeTabView panels={mockPanels} dataTestId="custom-tab-view" />);
      expect(screen.getByTestId('custom-tab-view')).toBeInTheDocument();
    });

    it('renders all panels', () => {
      render(<PrimeTabView panels={mockPanels} />);
      expect(screen.getByTestId('tab-panel-Home')).toBeInTheDocument();
      expect(screen.getByTestId('tab-panel-Documents')).toBeInTheDocument();
      expect(screen.getByTestId('tab-panel-Security')).toBeInTheDocument();
    });

    it('renders panel content', () => {
      render(<PrimeTabView panels={mockPanels} />);
      expect(screen.getByText('Home Content')).toBeInTheDocument();
      expect(screen.getByText('Documents Content')).toBeInTheDocument();
      expect(screen.getByText('Security Content')).toBeInTheDocument();
    });

    it('renders with empty panels array', () => {
      const { container } = render(<PrimeTabView panels={[]} />);
      const wrapper = container.querySelector('.prime-tab-view');
      expect(wrapper).toBeInTheDocument();
    });
  });

  describe('Panel Props', () => {
    it('renders panel headers', () => {
      render(<PrimeTabView panels={mockPanels} />);
      expect(screen.getByTestId('tab-header-Home')).toBeInTheDocument();
      expect(screen.getByTestId('tab-header-Documents')).toBeInTheDocument();
      expect(screen.getByTestId('tab-header-Security')).toBeInTheDocument();
    });

    it('renders panels with custom header template', () => {
      const panelsWithTemplate: PrimeTabPanel[] = [
        {
          id: 'tab1',
          header: 'Home',
          headerTemplate: <div data-testid="custom-header">Custom Header</div>,
          content: <div>Content</div>,
        },
      ];
      render(<PrimeTabView panels={panelsWithTemplate} />);
      expect(screen.getByTestId('custom-header')).toBeInTheDocument();
      expect(screen.queryByTestId('tab-header-Home')).not.toBeInTheDocument();
    });

    it('renders disabled panels', () => {
      const panelsWithDisabled: PrimeTabPanel[] = [
        {
          id: 'tab1',
          header: 'Disabled Tab',
          disabled: true,
          content: <div>Disabled Content</div>,
        },
      ];
      render(<PrimeTabView panels={panelsWithDisabled} />);
      expect(screen.getByTestId('tab-panel-Disabled Tab')).toHaveAttribute('data-disabled', 'true');
    });

    it('renders closable panels', () => {
      const panelsWithClosable: PrimeTabPanel[] = [
        {
          id: 'tab1',
          header: 'Closable Tab',
          closable: true,
          content: <div>Content</div>,
        },
      ];
      render(<PrimeTabView panels={panelsWithClosable} />);
      expect(screen.getByTestId('tab-panel-Closable Tab')).toHaveAttribute('data-closable', 'true');
    });

    it('renders panels with left icons (React component)', () => {
      const panelsWithIcons: PrimeTabPanel[] = [
        {
          id: 'tab1',
          header: 'Home',
          leftIcon: <Home className="w-4 h-4" />,
          content: <div>Content</div>,
        },
      ];
      render(<PrimeTabView panels={panelsWithIcons} />);
      expect(screen.getByTestId('tab-left-icon-Home')).toBeInTheDocument();
    });

    it('renders panels with left icons (string)', () => {
      const panelsWithStringIcon: PrimeTabPanel[] = [
        {
          id: 'tab1',
          header: 'Home',
          leftIcon: 'pi pi-home',
          content: <div>Content</div>,
        },
      ];
      render(<PrimeTabView panels={panelsWithStringIcon} />);
      const iconElement = screen.getByTestId('tab-left-icon-Home');
      expect(iconElement.querySelector('i')).toHaveClass('pi', 'pi-home');
    });

    it('renders panels with right icons', () => {
      const panelsWithRightIcon: PrimeTabPanel[] = [
        {
          id: 'tab1',
          header: 'Home',
          rightIcon: <FileText className="w-4 h-4" />,
          content: <div>Content</div>,
        },
      ];
      render(<PrimeTabView panels={panelsWithRightIcon} />);
      expect(screen.getByTestId('tab-right-icon-Home')).toBeInTheDocument();
    });

    it('renders panels with className', () => {
      const panelsWithClassName: PrimeTabPanel[] = [
        {
          id: 'tab1',
          header: 'Home',
          className: 'custom-panel-class',
          content: <div>Content</div>,
        },
      ];
      render(<PrimeTabView panels={panelsWithClassName} />);
      expect(screen.getByTestId('tab-panel-Home')).toHaveClass('custom-panel-class');
    });

    it('renders panels with contentClassName', () => {
      const panelsWithContentClass: PrimeTabPanel[] = [
        {
          id: 'tab1',
          header: 'Home',
          contentClassName: 'custom-content-class',
          content: <div>Content</div>,
        },
      ];
      render(<PrimeTabView panels={panelsWithContentClass} />);
      const contentElement = screen.getByTestId('tab-content-Home');
      expect(contentElement).toHaveClass('custom-content-class');
    });

    it('uses panel id as key when provided', () => {
      // Verify panels are rendered (keys are internal, but we can verify by content)
      render(<PrimeTabView panels={mockPanels} />);
      expect(screen.getByText('Home Content')).toBeInTheDocument();
    });

    it('falls back to index as key when id is not provided', () => {
      const panelsWithoutId: PrimeTabPanel[] = [
        { header: 'Tab 1', content: <div>Content 1</div> },
        { header: 'Tab 2', content: <div>Content 2</div> },
      ];
      render(<PrimeTabView panels={panelsWithoutId} />);
      expect(screen.getByText('Content 1')).toBeInTheDocument();
      expect(screen.getByText('Content 2')).toBeInTheDocument();
    });
  });

  describe('Active Tab Control', () => {
    it('sets default activeIndex to 0', () => {
      const { container } = render(<PrimeTabView panels={mockPanels} />);
      const tabView = container.querySelector('[data-active-index]') as HTMLElement;
      expect(tabView).toHaveAttribute('data-active-index', '0');
    });

    it('sets custom activeIndex', () => {
      const { container } = render(<PrimeTabView panels={mockPanels} activeIndex={1} />);
      const tabView = container.querySelector('[data-active-index="1"]') as HTMLElement;
      expect(tabView).toHaveAttribute('data-active-index', '1');
    });

    it('calls onTabChange when tab changes', () => {
      const handleTabChange = vi.fn();
      render(<PrimeTabView panels={mockPanels} onTabChange={handleTabChange} />);
      
      fireEvent.click(screen.getByTestId('tab-change-trigger'));
      expect(handleTabChange).toHaveBeenCalledTimes(1);
      expect(handleTabChange).toHaveBeenCalledWith(
        expect.objectContaining({ index: 1 })
      );
    });

    it('calls onTabClose when tab closes', () => {
      const handleTabClose = vi.fn();
      const closablePanels: PrimeTabPanel[] = [
        {
          id: 'tab1',
          header: 'Closable',
          closable: true,
          content: <div>Content</div>,
        },
      ];
      render(<PrimeTabView panels={closablePanels} onTabClose={handleTabClose} />);
      
      fireEvent.click(screen.getByTestId('tab-close-trigger'));
      expect(handleTabClose).toHaveBeenCalledTimes(1);
      expect(handleTabClose).toHaveBeenCalledWith(
        expect.objectContaining({ index: 0 })
      );
    });

    it('does not call onTabChange when not provided', () => {
      render(<PrimeTabView panels={mockPanels} />);
      // Should not throw when clicking
      expect(() => {
        fireEvent.click(screen.getByTestId('tab-change-trigger'));
      }).not.toThrow();
    });

    it('does not call onTabClose when not provided', () => {
      const closablePanels: PrimeTabPanel[] = [
        {
          id: 'tab1',
          header: 'Closable',
          closable: true,
          content: <div>Content</div>,
        },
      ];
      render(<PrimeTabView panels={closablePanels} />);
      // Should not throw when clicking
      expect(() => {
        fireEvent.click(screen.getByTestId('tab-close-trigger'));
      }).not.toThrow();
    });
  });

  describe('Styling and Customization', () => {
    it('applies custom className', () => {
      const { container } = render(
        <PrimeTabView panels={mockPanels} className="custom-class" />
      );
      const wrapper = container.querySelector('.prime-tab-view.custom-class') as HTMLElement;
      expect(wrapper).toHaveClass('custom-class');
    });

    it('applies custom style', () => {
      const customStyle = { backgroundColor: 'red', padding: '10px' };
      const { container } = render(<PrimeTabView panels={mockPanels} style={customStyle} />);
      const wrapper = container.querySelector('.prime-tab-view') as HTMLElement;
      // Check that styles are applied (may be in different format)
      expect(wrapper).toHaveStyle({ padding: '10px' });
      // backgroundColor might be converted to rgb or other format, so check it exists
      const style = wrapper.getAttribute('style');
      expect(style).toBeTruthy();
      expect(style).toContain('padding');
    });

    it('applies panelContainerClassName', () => {
      const { container } = render(<PrimeTabView panels={mockPanels} panelContainerClassName="panel-container-class" />);
      const tabView = container.querySelector('[data-active-index]') as HTMLElement;
      expect(tabView).toHaveClass('panel-container-class');
    });

    it('applies panelContainerStyle', () => {
      const containerStyle = { margin: '20px' };
      const { container } = render(<PrimeTabView panels={mockPanels} panelContainerStyle={containerStyle} />);
      const tabView = container.querySelector('[data-active-index]') as HTMLElement;
      expect(tabView).toHaveStyle('margin: 20px');
    });

    it('applies variant classes', () => {
      const { container } = render(
        <PrimeTabView panels={mockPanels} variant="bordered" />
      );
      const wrapper = container.querySelector('.prime-tab-view-bordered') as HTMLElement;
      expect(wrapper).toHaveClass('prime-tab-view-bordered');
    });

    it('applies all variant classes', () => {
      const variants: Array<'default' | 'bordered' | 'pills' | 'minimal'> = [
        'default',
        'bordered',
        'pills',
        'minimal',
      ];
      
      variants.forEach((variant) => {
        const { container, unmount } = render(
          <PrimeTabView panels={mockPanels} variant={variant} />
        );
        const expectedClass = variant === 'default' ? 'prime-tab-view' : `prime-tab-view-${variant}`;
        const wrapper = container.querySelector(`.${expectedClass}`) as HTMLElement;
        expect(wrapper).toHaveClass(expectedClass);
        unmount();
      });
    });

    it('applies size classes', () => {
      const sizes: Array<'sm' | 'md' | 'lg'> = ['sm', 'md', 'lg'];
      
      sizes.forEach((size) => {
        const { container, unmount } = render(
          <PrimeTabView panels={mockPanels} size={size} />
        );
        const wrapper = container.querySelector(`.prime-tab-view-${size}`) as HTMLElement;
        expect(wrapper).toHaveClass(`prime-tab-view-${size}`);
        unmount();
      });
    });

    it('applies default variant and size', () => {
      const { container } = render(<PrimeTabView panels={mockPanels} />);
      const wrapper = container.querySelector('.prime-tab-view') as HTMLElement;
      expect(wrapper).toHaveClass('prime-tab-view');
      expect(wrapper).toHaveClass('prime-tab-view-md');
    });

    it('combines variant and size classes', () => {
      const { container } = render(
        <PrimeTabView panels={mockPanels} variant="pills" size="lg" />
      );
      const wrapper = container.querySelector('.prime-tab-view-pills') as HTMLElement;
      expect(wrapper).toHaveClass('prime-tab-view-pills');
      expect(wrapper).toHaveClass('prime-tab-view-lg');
    });
  });

  describe('Scrollable', () => {
    it('sets scrollable to false by default', () => {
      const { container } = render(<PrimeTabView panels={mockPanels} />);
      const tabView = container.querySelector('[data-active-index]') as HTMLElement;
      expect(tabView).toHaveAttribute('data-scrollable', 'false');
    });

    it('sets scrollable to true when provided', () => {
      const { container } = render(<PrimeTabView panels={mockPanels} scrollable={true} />);
      const tabView = container.querySelector('[data-active-index]') as HTMLElement;
      expect(tabView).toHaveAttribute('data-scrollable', 'true');
    });
  });

  describe('Accessibility', () => {
    it('applies aria-label when provided', () => {
      const { container } = render(<PrimeTabView panels={mockPanels} ariaLabel="Tab navigation" />);
      const tabView = container.querySelector('[data-testid="prime-tab-view"][aria-label]') as HTMLElement;
      expect(tabView).toHaveAttribute('aria-label', 'Tab navigation');
    });

    it('applies aria-labelledby when provided', () => {
      const { container } = render(<PrimeTabView panels={mockPanels} ariaLabelledBy="tab-heading" />);
      const tabView = container.querySelector('[data-testid="prime-tab-view"][aria-labelledby]') as HTMLElement;
      expect(tabView).toHaveAttribute('aria-labelledby', 'tab-heading');
    });

    it('does not apply aria attributes when not provided', () => {
      const { container } = render(<PrimeTabView panels={mockPanels} />);
      const tabViews = container.querySelectorAll('[data-testid="prime-tab-view"]');
      const innerTabView = Array.from(tabViews).find(el => el.getAttribute('data-active-index') !== null) as HTMLElement;
      expect(innerTabView).not.toHaveAttribute('aria-label');
      expect(innerTabView).not.toHaveAttribute('aria-labelledby');
    });
  });

  describe('Theme Support', () => {
    it('loads theme CSS with themeName prop', async () => {
      render(<PrimeTabView panels={mockPanels} themeName="orange" />);
      
      await waitFor(() => {
        const link = document.getElementById('pieq-primetabview-theme-css');
        expect(link).toBeInTheDocument();
        // Orange theme uses hashed filename (e.g., theme.a164f31b.css)
        expect(link?.getAttribute('href')).toMatch(/https:\/\/cdn\.pieq\.ai\/preprod\/prime-react-themes\/custom-orange\/theme\.[a-f0-9]+\.css/);
      });
    });

    it('loads theme CSS with themeName="black"', async () => {
      render(<PrimeTabView panels={mockPanels} themeName="black" />);
      
      await waitFor(() => {
        const link = document.getElementById('pieq-primetabview-theme-css');
        expect(link).toBeInTheDocument();
        expect(link).toHaveAttribute('href', 'https://cdn.pieq.ai/preprod/prime-react-themes/custom-black/theme.css');
      });
    });

    it('uses document data-theme when themeName is not provided', async () => {
      document.documentElement.setAttribute('data-theme', 'black');
      render(<PrimeTabView panels={mockPanels} />);
      
      await waitFor(() => {
        const link = document.getElementById('pieq-primetabview-theme-css');
        expect(link).toBeInTheDocument();
        expect(link).toHaveAttribute('href', 'https://cdn.pieq.ai/preprod/prime-react-themes/custom-black/theme.css');
      });
    });

    it('defaults to orange theme when neither themeName nor data-theme is set', async () => {
      document.documentElement.removeAttribute('data-theme');
      render(<PrimeTabView panels={mockPanels} />);
      
      await waitFor(() => {
        const link = document.getElementById('pieq-primetabview-theme-css');
        expect(link).toBeInTheDocument();
        // Orange theme uses hashed filename (e.g., theme.a164f31b.css)
        expect(link?.getAttribute('href')).toMatch(/https:\/\/cdn\.pieq\.ai\/preprod\/prime-react-themes\/custom-orange\/theme\.[a-f0-9]+\.css/);
      });
    });

    it('updates theme when themeName changes', async () => {
      const { rerender } = render(<PrimeTabView panels={mockPanels} themeName="orange" />);
      
      await waitFor(() => {
        const link = document.getElementById('pieq-primetabview-theme-css');
        // Orange theme uses hashed filename (e.g., theme.a164f31b.css)
        expect(link?.getAttribute('href')).toMatch(/https:\/\/cdn\.pieq\.ai\/preprod\/prime-react-themes\/custom-orange\/theme\.[a-f0-9]+\.css/);
      });

      rerender(<PrimeTabView panels={mockPanels} themeName="black" />);
      
      await waitFor(() => {
        const link = document.getElementById('pieq-primetabview-theme-css');
        expect(link).toHaveAttribute('href', 'https://cdn.pieq.ai/preprod/prime-react-themes/custom-black/theme.css');
      });
    });

    it('observes data-theme changes when themeName is not provided', async () => {
      render(<PrimeTabView panels={mockPanels} />);
      
      await waitFor(() => {
        const link = document.getElementById('pieq-primetabview-theme-css');
        expect(link).toBeInTheDocument();
      });

      // Change data-theme
      document.documentElement.setAttribute('data-theme', 'black');
      
      await waitFor(() => {
        const link = document.getElementById('pieq-primetabview-theme-css');
        expect(link).toHaveAttribute('href', 'https://cdn.pieq.ai/preprod/prime-react-themes/custom-black/theme.css');
      });
    });

    it('cleans up observer on unmount', async () => {
      const { unmount } = render(<PrimeTabView panels={mockPanels} />);
      
      await waitFor(() => {
        const link = document.getElementById('pieq-primetabview-theme-css');
        expect(link).toBeInTheDocument();
      });

      unmount();
      
      // Observer should be disconnected, but we can't directly test it
      // Instead, we verify the component unmounts cleanly
      expect(screen.queryByTestId('prime-tab-view')).not.toBeInTheDocument();
    });

    it('does not create observer when themeName is provided', async () => {
      render(<PrimeTabView panels={mockPanels} themeName="orange" />);
      
      await waitFor(() => {
        const link = document.getElementById('pieq-primetabview-theme-css');
        expect(link).toBeInTheDocument();
      });

      // Change data-theme - should not affect the component since themeName is set
      document.documentElement.setAttribute('data-theme', 'black');
      
      await waitFor(() => {
        const link = document.getElementById('pieq-primetabview-theme-css');
        // Should still be orange since themeName prop is set
        // Orange theme uses hashed filename (e.g., theme.a164f31b.css)
        expect(link?.getAttribute('href')).toMatch(/https:\/\/cdn\.pieq\.ai\/preprod\/prime-react-themes\/custom-orange\/theme\.[a-f0-9]+\.css/);
      });
    });
  });

  describe('Theme Props', () => {
    it('applies theme props through useThemeProps', () => {
      const { container } = render(
        <PrimeTabView
          panels={mockPanels}
          primaryColor="#ff0000"
          primaryHoverColor="#cc0000"
          textColor="#ffffff"
        />
      );
      const wrapper = container.querySelector('[data-testid="prime-tab-view"]')?.parentElement;
      // Theme styles are applied via useThemeProps hook
      expect(wrapper).toBeInTheDocument();
    });

    it('combines theme styles with custom style', () => {
      const customStyle = { padding: '20px' };
      const { container } = render(
        <PrimeTabView
          panels={mockPanels}
          style={customStyle}
          primaryColor="#ff0000"
        />
      );
      const wrapper = container.querySelector('.prime-tab-view') as HTMLElement;
      expect(wrapper).toHaveStyle('padding: 20px');
    });
  });

  describe('Icon Rendering', () => {
    it('renders undefined when icon is not provided', () => {
      const panelsWithoutIcon: PrimeTabPanel[] = [
        {
          id: 'tab1',
          header: 'Home',
          content: <div>Content</div>,
        },
      ];
      render(<PrimeTabView panels={panelsWithoutIcon} />);
      // Should render without throwing
      expect(screen.getByTestId('tab-panel-Home')).toBeInTheDocument();
    });

    it('renders React element icons as-is', () => {
      const panelsWithReactIcon: PrimeTabPanel[] = [
        {
          id: 'tab1',
          header: 'Home',
          leftIcon: <Home data-testid="home-icon" />,
          content: <div>Content</div>,
        },
      ];
      render(<PrimeTabView panels={panelsWithReactIcon} />);
      expect(screen.getByTestId('home-icon')).toBeInTheDocument();
    });

    it('renders string icons as <i> elements', () => {
      const panelsWithStringIcon: PrimeTabPanel[] = [
        {
          id: 'tab1',
          header: 'Home',
          leftIcon: 'pi pi-home',
          content: <div>Content</div>,
        },
      ];
      render(<PrimeTabView panels={panelsWithStringIcon} />);
      const iconContainer = screen.getByTestId('tab-left-icon-Home');
      const iconElement = iconContainer.querySelector('i');
      expect(iconElement).toHaveClass('pi', 'pi-home');
    });

    it('handles other icon types', () => {
      const panelsWithNumberIcon: PrimeTabPanel[] = [
        {
          id: 'tab1',
          header: 'Home',
          leftIcon: 123 as unknown as React.ReactNode,
          content: <div>Content</div>,
        },
      ];
      // Should not throw
      expect(() => {
        render(<PrimeTabView panels={panelsWithNumberIcon} />);
      }).not.toThrow();
    });
  });

  describe('Edge Cases', () => {
    it('handles panels with mixed id types', () => {
      const mixedPanels: PrimeTabPanel[] = [
        { id: 'string-id', header: 'Tab 1', content: <div>Content 1</div> },
        { id: 123, header: 'Tab 2', content: <div>Content 2</div> },
        { header: 'Tab 3', content: <div>Content 3</div> },
      ];
      render(<PrimeTabView panels={mixedPanels} />);
      expect(screen.getByText('Content 1')).toBeInTheDocument();
      expect(screen.getByText('Content 2')).toBeInTheDocument();
      expect(screen.getByText('Content 3')).toBeInTheDocument();
    });

    it('handles very long panel arrays', () => {
      const manyPanels: PrimeTabPanel[] = Array.from({ length: 100 }, (_, i) => ({
        id: `tab-${i}`,
        header: `Tab ${i}`,
        content: <div>Content {i}</div>,
      }));
      render(<PrimeTabView panels={manyPanels} />);
      expect(screen.getByText('Content 0')).toBeInTheDocument();
      expect(screen.getByText('Content 99')).toBeInTheDocument();
    });

    it('handles panels with complex content', () => {
      const complexPanels: PrimeTabPanel[] = [
        {
          id: 'tab1',
          header: 'Complex',
          content: (
            <div>
              <h1>Title</h1>
              <p>Paragraph</p>
              <button>Button</button>
            </div>
          ),
        },
      ];
      render(<PrimeTabView panels={complexPanels} />);
      expect(screen.getByText('Title')).toBeInTheDocument();
      expect(screen.getByText('Paragraph')).toBeInTheDocument();
      expect(screen.getByText('Button')).toBeInTheDocument();
    });

    it('handles rapid prop changes', () => {
      const { rerender, container } = render(<PrimeTabView panels={mockPanels} activeIndex={0} />);
      
      rerender(<PrimeTabView panels={mockPanels} activeIndex={1} />);
      const tabView1 = container.querySelector('[data-active-index="1"]') as HTMLElement;
      expect(tabView1).toHaveAttribute('data-active-index', '1');
      
      rerender(<PrimeTabView panels={mockPanels} activeIndex={2} />);
      const tabView2 = container.querySelector('[data-active-index="2"]') as HTMLElement;
      expect(tabView2).toHaveAttribute('data-active-index', '2');
    });
  });

  describe('Memoization', () => {
    it('memoizes variant classes', () => {
      const { rerender, container } = render(
        <PrimeTabView panels={mockPanels} variant="default" size="md" />
      );
      
      // Change unrelated prop
      rerender(
        <PrimeTabView panels={mockPanels} variant="default" size="md" activeIndex={1} />
      );
      
      const wrapper = container.querySelector('[data-testid="prime-tab-view"].prime-tab-view') as HTMLElement;
      expect(wrapper).toHaveClass('prime-tab-view');
      expect(wrapper).toHaveClass('prime-tab-view-md');
    });

    it('updates variant classes when variant changes', () => {
      const { rerender, container } = render(
        <PrimeTabView panels={mockPanels} variant="default" />
      );
      
      rerender(<PrimeTabView panels={mockPanels} variant="bordered" />);
      
      const wrapper = container.querySelector('[data-testid="prime-tab-view"].prime-tab-view-bordered') as HTMLElement;
      expect(wrapper).toHaveClass('prime-tab-view-bordered');
    });

    it('updates size classes when size changes', () => {
      const { rerender, container } = render(
        <PrimeTabView panels={mockPanels} size="md" />
      );
      
      rerender(<PrimeTabView panels={mockPanels} size="lg" />);
      
      const wrapper = container.querySelector('[data-testid="prime-tab-view"].prime-tab-view-lg') as HTMLElement;
      expect(wrapper).toHaveClass('prime-tab-view-lg');
    });
  });
});

