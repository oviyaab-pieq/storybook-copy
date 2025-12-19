import React, { useState, useEffect } from 'react';
import { Check, Minus } from 'lucide-react';
import { ThemeProps } from '../../types/themeProps';
import { useThemeProps } from '../../hooks/useThemeProps';
import { getThemeCssUrl } from '../../utils/themeLoader';

export interface CheckboxProps extends ThemeProps {
    readonly dataTestId: string;
    readonly checked?: boolean;
    readonly onChange?: (checked: boolean) => void;
    readonly disabled?: boolean;
    readonly label?: string;
    readonly labelPosition?: 'left' | 'right';
    readonly className?: string;
    readonly style?: React.CSSProperties;
    readonly tickColor?: string;

    // New props
    readonly borderType?: 'solid' | 'dashed' | 'dotted' | 'none';
    readonly borderSize?: number;
    readonly borderColor?: string;
    readonly size?: 'small' | 'medium' | 'large' | number;
    readonly tickThickness?: number | string;
    readonly shape?: 'square' | 'rounded' | 'circle';
    readonly checkedBgColor?: string;
    readonly uncheckedBgColor?: string;
    readonly indeterminate?: boolean;
}

const Checkbox: React.FC<CheckboxProps> = ({
    dataTestId,
    checked,
    onChange,
    disabled = false,
    label,
    labelPosition = 'right',
    className = '',
    tickColor = 'white',
    style,

    borderType = 'solid',
    borderSize = 1,
    borderColor,
    size = 'medium',
    tickThickness = 2,
    shape = 'rounded',
    checkedBgColor,
    uncheckedBgColor,
    indeterminate = false,

    ...themeProps
}) => {
    // Attach theme CSS dynamically based on document data-theme
    useEffect(() => {
        const getTheme = () => (document.documentElement.getAttribute('data-theme') as 'orange' | 'black' | null) || 'orange';

        const loadThemeCss = () => {
            const current = getTheme();
            const id = 'pieq-checkbox-theme-css';
            let link = document.getElementById(id) as HTMLLinkElement | null;
            const href = getThemeCssUrl(current);

            if (!link) {
                link = document.createElement('link');
                link.id = id;
                link.rel = 'stylesheet';
                document.head.appendChild(link);
            }

            if (link.href !== href && link.href !== location.origin + href) {
                link.href = href;
            }
        };

        // Initial load
        loadThemeCss();

        // Observe changes
        const observer = new MutationObserver(() => {
            loadThemeCss();
        });

        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
        return () => observer.disconnect();
    }, []);

    const themeStyle = useThemeProps(themeProps);

    const [uncontrolledChecked, setUncontrolledChecked] = useState<boolean>(false);
    const isControlled = typeof checked === 'boolean';
    // If indeterminate is true, we visually treat it as checked (or partially checked), 
    // but logically it might be separate. Usually indeterminate overrides checked visual.
    const currentChecked = isControlled ? !!checked : uncontrolledChecked;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (disabled) return;
        const next = e.target.checked;
        if (!isControlled) setUncontrolledChecked(next);
        onChange?.(next);
    };

    const checkboxId = `checkbox-${dataTestId}`;

    // Calculate dimensions
    let width = '1.25rem'; // 20px default (medium)
    let height = '1.25rem';
    let iconSize = 14;

    if (typeof size === 'number') {
        width = `${size}px`;
        height = `${size}px`;
        iconSize = size * 0.7;
    } else {
        switch (size) {
            case 'small':
                width = '1rem'; // 16px
                height = '1rem';
                iconSize = 10;
                break;
            case 'large':
                width = '1.5rem'; // 24px
                height = '1.5rem';
                iconSize = 18;
                break;
            case 'medium':
            default:
                width = '1.25rem'; // 20px
                height = '1.25rem';
                iconSize = 14;
                break;
        }
    }

    // Calculate border radius
    let borderRadius = '0.25rem'; // default rounded
    switch (shape) {
        case 'square':
            borderRadius = '0px';
            break;
        case 'circle':
            borderRadius = '9999px';
            break;
        case 'rounded':
        default:
            borderRadius = '0.25rem';
            break;
    }

    // Determine background and border colors
    // Default checked bg is primary color, unchecked is transparent
    const activeBg = checkedBgColor || 'var(--primary)';
    const inactiveBg = uncheckedBgColor || 'transparent';

    // Default border color: if provided use it, else if checked use primary (or checkedBg), else input-border
    // When checked, standard behavior is border matches background.
    const activeBorder = borderColor || activeBg;
    const inactiveBorder = borderColor || '#d1d5db'; // gray-300

    const isCheckedOrIndeterminate = currentChecked || indeterminate;

    const currentBg = isCheckedOrIndeterminate ? activeBg : inactiveBg;
    const currentBorderColor = isCheckedOrIndeterminate ? activeBorder : inactiveBorder;

    return (
        <label
            htmlFor={checkboxId}
            className={`inline-flex items-center ${disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'} ${className}`}
            style={{ ...themeStyle, ...style }}
            data-testid={dataTestId}
        >
            {label && labelPosition === 'left' && (
                <span className="mr-2 text-sm text-[var(--text-primary)] select-none">{label}</span>
            )}

            <div className="relative flex items-center justify-center">
                <input
                    type="checkbox"
                    id={checkboxId}
                    className="sr-only"
                    checked={currentChecked}
                    ref={input => {
                        if (input) {
                            input.indeterminate = indeterminate;
                        }
                    }}
                    onChange={handleChange}
                    disabled={disabled}
                />
                <div
                    className={`
            transition-all duration-200 ease-in-out flex items-center justify-center
          `}
                    style={{
                        width,
                        height,
                        borderRadius,
                        borderStyle: borderType,
                        borderWidth: `${borderSize}px`,
                        borderColor: currentBorderColor,
                        backgroundColor: currentBg,
                    }}
                >
                    {indeterminate ? (
                        <Minus
                            size={iconSize}
                            color={tickColor}
                            strokeWidth={Number(tickThickness)}
                            className={`transition-transform duration-200 scale-100`}
                        />
                    ) : (
                        <Check
                            size={iconSize}
                            color={tickColor}
                            strokeWidth={Number(tickThickness)}
                            className={`transition-transform duration-200 ${currentChecked ? 'scale-100' : 'scale-0'}`}
                        />
                    )}
                </div>
            </div>

            {label && labelPosition === 'right' && (
                <span className="ml-2 text-sm text-[var(--text-primary)] select-none">{label}</span>
            )}
        </label>
    );
};

export default Checkbox;
