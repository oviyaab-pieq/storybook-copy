import React, { useMemo, useState } from 'react';
import 'primereact/resources/primereact.min.css';
import { InputSwitch } from 'primereact/inputswitch';
import { ThemeProps } from '../../types/themeProps';
import { useThemeProps } from '../../hooks/useThemeProps';
import { getThemeCssUrl } from '../../utils/themeLoader';

type ToggleSize = 'sm' | 'md' | 'lg';
type LabelPosition = 'left' | 'right' | 'top' | 'bottom';

export interface ToggleLabelConfig {
  readonly text: string;
  readonly position?: LabelPosition;
  readonly size?: string;
}

export interface ToggleProps extends ThemeProps {
  readonly dataTestId: string;
  readonly checked?: boolean;
  readonly defaultChecked?: boolean;
  readonly onChange?: (checked: boolean) => void;
  readonly disabled?: boolean;
  readonly size?: ToggleSize;
  /** Label config object or simple string for backward compatibility */
  readonly label?: string | ToggleLabelConfig;
  /** Helper text config object or simple string */
  readonly helperText?: string | ToggleLabelConfig;
  readonly className?: string;
  readonly style?: React.CSSProperties;
  // Theme control like Tree
  readonly themeName?: 'orange' | 'black';
}

const Toggle: React.FC<ToggleProps> = ({
  dataTestId,
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  size = 'md',
  label,
  helperText,
  className = '',
  themeName,
  ...themeProps
}) => {
  // Normalize label prop
  const labelConfig = typeof label === 'string' ? { text: label } : label;
  const labelText = labelConfig?.text;
  const labelPosition = labelConfig?.position ?? 'left';
  const labelSize = labelConfig?.size;

  // Normalize helperText prop
  const helperConfig = typeof helperText === 'string' ? { text: helperText } : helperText;
  const helperTextValue = helperConfig?.text;
  const helperTextPosition = helperConfig?.position ?? 'bottom';
  const helperTextSize = helperConfig?.size;
  // Attach theme CSS dynamically based on themeName or document data-theme
  React.useEffect(() => {
    const resolvedTheme = themeName || (document.documentElement.getAttribute('data-theme') as 'orange' | 'black' | null) || 'orange';
    const id = 'pieq-toggle-theme-css';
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

    if (!themeName) {
      const observer = new MutationObserver(() => {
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
      return () => observer.disconnect();
    }
  }, [themeName]);

  const themeStyle = useThemeProps(themeProps);

  const [uncontrolledChecked, setUncontrolledChecked] = useState<boolean>(defaultChecked);
  const isControlled = typeof checked === 'boolean';
  const currentChecked = isControlled ? !!checked : uncontrolledChecked;

  // removed legacy size map; using PrimeReact size classes instead

  // PrimeReact InputSwitch scales via CSS classes; compute container size classes
  const sizeClass = useMemo(() => {
    switch (size) {
      case 'sm':
        return 'p-inputswitch-sm';
      case 'lg':
        return 'p-inputswitch-lg';
      case 'md':
      default:
        return '';
    }
  }, [size]);

  // Apply a scale transform to ensure visual size change regardless of theme CSS
  const scale = useMemo(() => {
    switch (size) {
      case 'sm':
        return 0.7;
      case 'lg':
        return 1.1;
      case 'md':
        return 0.9;
      default:
        return 1;
    }
  }, [size]);

  const switchId = `toggle-${dataTestId}`;

  // Dynamic label font size based on toggle size (unless custom labelSize provided)
  const defaultLabelSize = useMemo(() => {
    switch (size) {
      case 'sm':
        return '0.75rem';
      case 'lg':
        return '1.125rem';
      case 'md':
      default:
        return '0.875rem';
    }
  }, [size]);

  // Base switch dimensions (approx PrimeReact default: 40px x 20px)
  const baseWidth = 40;
  const baseHeight = 20;
  const scaledWidth = baseWidth * scale;
  const scaledHeight = baseHeight * scale;

  const switchEl = (
    <div
      style={{
        width: scaledWidth,
        height: scaledHeight,
        display: 'inline-flex',
        alignItems: 'center',
        marginRight: 4,
        marginTop: 2,
      }}
      className={className}
    >
      <div
        style={{
          transform: scale !== 1 ? `scale(${scale})` : undefined,
          transformOrigin: 'left center',
        }}
      >
        <InputSwitch
          inputId={switchId}
          data-testid={dataTestId}
          className={sizeClass || undefined}
          checked={currentChecked}
          onChange={(e) => {
            const next = !!e.value;
            if (!isControlled) setUncontrolledChecked(next);
            onChange?.(next);
          }}
          disabled={disabled}
        />
      </div>
    </div>
  );

  if (!labelText && !helperTextValue) {
    return switchEl;
  }

  const disabledTextClass = disabled ? 'text-[var(--text-disabled)]' : '';

  const labelNode = labelText ? (
    <label htmlFor={switchId} className={disabledTextClass} style={{ fontSize: labelSize || defaultLabelSize }}>
      {labelText}
    </label>
  ) : null;

  const helperNode = helperTextValue ? (
    <span className={disabledTextClass} style={{ fontSize: helperTextSize || labelSize || defaultLabelSize }}>
      {helperTextValue}
    </span>
  ) : null;

  // Build the toggle row with helper text inline (left/right of toggle)
  const toggleWithHelper = (
    <div className="flex items-center gap-2">
      {helperTextPosition === 'left' && helperNode}
      {switchEl}
      {helperTextPosition === 'right' && helperNode}
    </div>
  );

  // For top/bottom helper, wrap the toggle row
  const toggleRow = ['top', 'bottom'].includes(helperTextPosition) ? (
    <div className="flex flex-col items-start gap-1">
      {helperTextPosition === 'top' && helperNode}
      {switchEl}
      {helperTextPosition === 'bottom' && helperNode}
    </div>
  ) : toggleWithHelper;

  // If no label, just return toggle with helper
  if (!labelText) {
    return <div style={themeStyle}>{toggleRow}</div>;
  }

  // Now wrap with label position
  const containerClasses = {
    top: 'flex flex-col items-start gap-1',
    bottom: 'flex flex-col items-start gap-1',
    right: 'flex items-center gap-2',
    left: 'flex items-center gap-2',
  };

  return (
    <div className={containerClasses[labelPosition]} style={themeStyle}>
      {['top', 'left'].includes(labelPosition) && labelNode}
      {toggleRow}
      {['bottom', 'right'].includes(labelPosition) && labelNode}
    </div>
  );
};

export default Toggle;


