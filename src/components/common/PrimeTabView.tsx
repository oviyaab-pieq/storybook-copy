import React from 'react';
// PrimeReact styles are imported here so PrimeTabView brings in its own styling when used
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import { TabView, TabPanel } from 'primereact/tabview';
import type { TabViewTabChangeEvent, TabViewTabCloseEvent } from 'primereact/tabview';
import { cn } from '../../utils/cn';
import { ThemeProps } from '../../types/themeProps';
import { useThemeProps } from '../../hooks/useThemeProps';
import { getThemeCssUrl } from '../../utils/themeLoader';

// Tab panel interface for type safety
export interface PrimeTabPanel {
  id?: string | number;
  header: string;
  headerTemplate?: React.ReactNode;
  content: React.ReactNode;
  disabled?: boolean;
  closable?: boolean;
  className?: string;
  contentClassName?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

// PrimeTabView component props interface
export interface PrimeTabViewProps extends ThemeProps {
  // Core data props
  panels: PrimeTabPanel[];
  dataTestId?: string;
  className?: string;
  style?: React.CSSProperties;
  
  // Active tab control
  activeIndex?: number;
  onTabChange?: (e: TabViewTabChangeEvent) => void;
  onTabClose?: (e: TabViewTabCloseEvent) => void;
  
  // Tab panel customization
  panelContainerClassName?: string;
  panelContainerStyle?: React.CSSProperties;
  
  // Tab header customization
  scrollable?: boolean;
  
  // Accessibility
  ariaLabel?: string;
  ariaLabelledBy?: string;
  
  // Styling variants
  variant?: 'default' | 'bordered' | 'pills' | 'minimal';
  size?: 'sm' | 'md' | 'lg';

  // Dynamic theme loading for PrimeTabView only
  themeName?: 'orange' | 'black';
}

const PrimeTabView: React.FC<PrimeTabViewProps> = ({
  panels = [],
  dataTestId = 'prime-tab-view',
  className,
  style,
  
  // Active tab control
  activeIndex = 0,
  onTabChange,
  onTabClose,
  
  // Tab panel customization
  panelContainerClassName,
  panelContainerStyle,
  
  // Tab header customization
  scrollable = false,
  
  // Accessibility
  ariaLabel,
  ariaLabelledBy,
  
  // Styling variants
  variant = 'default',
  size = 'md',

  // Theme control
  themeName,
  
  // Theme props
  primaryColor,
  primaryHoverColor,
  primaryActiveColor,
  textColor,
  textSecondaryColor,
  textPlaceholderColor,
  textDisabledColor,
  backgroundColor,
  backgroundHoverColor,
  borderColor,
  borderFocusColor,
  errorColor,
  successColor,
  warningColor,
  infoColor,
  shadowFocusColor,
  shadowErrorColor,
  shadowSuccessColor,
  overlayLightColor,
  overlayMediumColor,
  overlayDarkColor,
}) => {
  // Dynamically attach the PrimeTabView theme CSS based on provided themeName or document data-theme
  React.useEffect(() => {
    const resolvedTheme = themeName || (document.documentElement.getAttribute('data-theme') as 'orange' | 'black' | null) || 'orange';
    const id = 'pieq-primetabview-theme-css';
    let link = document.getElementById(id) as HTMLLinkElement | null;
    const href = getThemeCssUrl(resolvedTheme);
    if (!link) {
      link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    }
    if (link.href !== href && link.href !== location.origin + href) {
      link.href = href;
    }

    // Also observe changes to data-theme if no explicit prop provided
    let observer: MutationObserver | null = null;
    if (!themeName) {
      observer = new MutationObserver(() => {
        const current = document.documentElement.getAttribute('data-theme') as 'orange' | 'black' | null;
        if (current) {
          const newHref = getThemeCssUrl(current);
          if (!link) return;
          if (link.href !== newHref && link.href !== location.origin + newHref) {
            link.href = newHref;
          }
        }
      });
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    }
    return () => {
      observer?.disconnect();
    };
  }, [themeName]);

  // Get theme styles from hook
  const themeStyle = useThemeProps({
    primaryColor,
    primaryHoverColor,
    primaryActiveColor,
    textColor,
    textSecondaryColor,
    textPlaceholderColor,
    textDisabledColor,
    backgroundColor,
    backgroundHoverColor,
    borderColor,
    borderFocusColor,
    errorColor,
    successColor,
    warningColor,
    infoColor,
    shadowFocusColor,
    shadowErrorColor,
    shadowSuccessColor,
    overlayLightColor,
    overlayMediumColor,
    overlayDarkColor,
  });

  // Combine styles
  const combinedStyle = React.useMemo(() => {
    return {
      ...themeStyle,
      ...style,
    };
  }, [themeStyle, style]);

  // Build variant classes
  const variantClasses = React.useMemo(() => {
    const base = 'prime-tab-view';
    const variants = {
      default: '',
      bordered: 'prime-tab-view-bordered',
      pills: 'prime-tab-view-pills',
      minimal: 'prime-tab-view-minimal',
    };
    const sizes = {
      sm: 'prime-tab-view-sm',
      md: 'prime-tab-view-md',
      lg: 'prime-tab-view-lg',
    };
    return cn(base, variants[variant], sizes[size]);
  }, [variant, size]);

  // Validate and clamp activeIndex to valid range
  const safeActiveIndex = React.useMemo(() => {
    if (panels.length === 0) return 0;
    return Math.max(0, Math.min(activeIndex, panels.length - 1));
  }, [activeIndex, panels.length]);

  // Render icon - supports both React components (Lucide) and string class names (PrimeIcons)
  const renderIcon = React.useCallback((icon?: React.ReactNode): React.ReactNode => {
    if (!icon) return undefined;
    // If it's already a React element (like Lucide icons), return it as is
    if (React.isValidElement(icon)) return icon;
    // If it's a string (PrimeIcons class names), convert to JSX icon element
    if (typeof icon === 'string') return <i className={icon} />;
    return icon;
  }, []);

  return (
    <div
      data-testid={dataTestId}
      className={cn(variantClasses, className)}
      style={combinedStyle}
    >
      <TabView
        activeIndex={safeActiveIndex}
        onTabChange={onTabChange}
        onTabClose={onTabClose}
        scrollable={scrollable}
        className={panelContainerClassName}
        style={panelContainerStyle}
        {...(ariaLabel && { 'aria-label': ariaLabel })}
        {...(ariaLabelledBy && { 'aria-labelledby': ariaLabelledBy })}
      >
        {panels.map((panel, index) => (
          <TabPanel
            key={panel.id ?? index}
            header={panel.header}
            headerTemplate={panel.headerTemplate}
            disabled={panel.disabled}
            leftIcon={renderIcon(panel.leftIcon)}
            rightIcon={renderIcon(panel.rightIcon)}
            closable={panel.closable}
            className={panel.className}
            contentClassName={panel.contentClassName}
          >
            {panel.content}
          </TabPanel>
        ))}
      </TabView>
    </div>
  );
};

export default PrimeTabView;

