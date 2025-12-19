import React, { useMemo } from 'react';
// PrimeReact styles are imported here so Tree brings in its own styling when used
// Theme CSS is loaded dynamically based on themeName prop or global data-theme
import 'primereact/resources/primereact.min.css';
import { Tree as PrimeTree } from 'primereact/tree';
import type { TreeEventNodeEvent } from 'primereact/tree';
import { cn } from '../../utils/cn';
import { ThemeProps } from '../../types/themeProps';
import { useThemeProps } from '../../hooks/useThemeProps';
import { getThemeCssUrl } from '../../utils/themeLoader';

// TreeNode interface for type safety
export interface TreeNodeData {
  key: string;
  label: string;
  data?: Record<string, unknown>;
  icon?: string;
  iconPos?: 'left' | 'right';
  children?: TreeNodeData[];
  leaf?: boolean;
  selectable?: boolean;
  droppable?: boolean;
  draggable?: boolean;
  style?: React.CSSProperties;
  className?: string;
  expanded?: boolean;
  partialSelected?: boolean;
}

// Selection keys can be a single key or an object with keys
export type SelectionKeys = string | { [key: string]: boolean } | null | undefined;

// Event type definitions for Tree component
export interface TreeSelectionEvent {
  value: SelectionKeys;
  originalEvent?: React.SyntheticEvent;
}

export interface TreeToggleEvent {
  value: { [key: string]: boolean };
  originalEvent?: React.SyntheticEvent;
}

export interface TreeNodeEvent {
  node: TreeNodeData;
  originalEvent?: React.SyntheticEvent;
}

export interface TreeDragDropEvent {
  value: TreeNodeData[];
  originalEvent?: React.DragEvent;
}

export interface TreeContextMenuEvent {
  originalEvent: React.MouseEvent;
  node: TreeNodeData;
}

// Tree component props interface
export interface TreeProps extends ThemeProps {
  // Core data props
  value?: TreeNodeData[];
  dataTestId?: string;
  className?: string;
  style?: React.CSSProperties;
  
  // Selection props
  selectionMode?: 'single' | 'multiple' | 'checkbox' | null;
  selectionKeys?: SelectionKeys;
  onSelectionChange?: (e: TreeSelectionEvent) => void;
  
  // Expansion props
  expandedKeys?: { [key: string]: boolean };
  onToggle?: (e: TreeToggleEvent) => void;
  
  // Loading and filtering
  loading?: boolean;
  filter?: boolean;
  filterMode?: 'lenient' | 'strict';
  filterPlaceholder?: string;
  filterValue?: string;
  onFilterValueChange?: (value: string) => void;
  
  // Node customization
  nodeTemplate?: (node: TreeNodeData) => React.ReactNode;
  contentStyle?: React.CSSProperties;
  contentClassName?: string;
  
  // Inline node actions are expected via nodeTemplate; no built-in action buttons.
  
  // Event handlers
  onExpand?: (e: TreeNodeEvent) => void;
  onCollapse?: (e: TreeNodeEvent) => void;
  onSelect?: (e: TreeNodeEvent) => void;
  onUnselect?: (e: TreeNodeEvent) => void;
  
  // Drag and drop
  dragdropScope?: string;
  onDragDrop?: (e: TreeDragDropEvent) => void;
  
  // Context menu
  onContextMenu?: (e: TreeContextMenuEvent) => void;
  contextMenuSelectionKey?: string;
  onContextMenuSelectionChange?: (e: TreeSelectionEvent) => void;
  
  // Accessibility
  ariaLabel?: string;
  ariaLabelledBy?: string;
  
  // Styling variants
  variant?: 'default' | 'bordered' | 'striped' | 'compact';
  size?: 'sm' | 'md' | 'lg';
  // Icon control
  showIcons?: boolean;
  
  // Additional props
  metaKeySelection?: boolean;
  propagateSelectionUp?: boolean;
  propagateSelectionDown?: boolean;

  // Dynamic theme loading for Tree only
  themeName?: 'orange' | 'black';
}

const Tree: React.FC<TreeProps> = ({
  value = [],
  dataTestId = 'tree',
  className,
  
  // Selection
  selectionMode = null,
  selectionKeys,
  onSelectionChange,
  
  // Expansion
  expandedKeys,
  onToggle,
  
  // Loading and filtering
  loading = false,
  filter = false,
  filterMode = 'lenient',
  filterPlaceholder = 'Search',
  filterValue,
  onFilterValueChange,
  
  // Node customization
  nodeTemplate,
  contentStyle,
  contentClassName,
  
  // Inline node actions removed (use nodeTemplate instead)
  
  // Event handlers
  onExpand,
  onCollapse,
  onSelect,
  onUnselect,
  
  // Drag and drop
  dragdropScope,
  onDragDrop,
  
  // Context menu
  onContextMenu,
  contextMenuSelectionKey,
  onContextMenuSelectionChange,
  
  // Accessibility
  ariaLabel,
  ariaLabelledBy,
  
  // Styling variants
  variant = 'default',
  size = 'md',
  showIcons = false,
  
  // Additional props
  metaKeySelection = true,
  propagateSelectionUp = true,
  propagateSelectionDown = true,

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
  style,
  ...props
}) => {
  // Dynamically attach the tree theme CSS based on provided themeName or document data-theme
  React.useEffect(() => {
    const resolvedTheme = themeName || (document.documentElement.getAttribute('data-theme') as 'orange' | 'black' | null) || 'orange';
    const id = 'pieq-tree-theme-css';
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
  // Generate theme styles from props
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

  // Memoize classes for the actual PrimeReact Tree element
  const treeClassName = useMemo(() => {
    const variants = {
      default: '',
      bordered: 'p-tree-bordered',
      striped: 'p-tree-striped',
      compact: 'p-tree-compact',
    };
    const sizes = {
      sm: 'p-tree-sm',
      md: 'p-tree-md',
      lg: 'p-tree-lg',
    };
    // Include className in treeClassName for classes that need to be on the PrimeTree element
    const scrollableClass = className?.split(/\s+/).includes('p-tree-scrollable') ? 'p-tree-scrollable' : '';
    return cn('p-tree', variants[variant], sizes[size], scrollableClass);
  }, [variant, size, className]);

  // Optionally strip icons from nodes to remove the extra icon box
  const sanitizedValue = useMemo(() => {
    if (showIcons) return value;
    const stripIcons = (nodes: TreeNodeData[] | undefined): TreeNodeData[] => {
      if (!nodes) return [];
      return nodes.map((n) => ({
        ...n,
        icon: undefined,
        iconPos: undefined,
        children: n.children ? stripIcons(n.children) : undefined,
      }));
    };
    return stripIcons(value);
  }, [value, showIcons]);

  // Apply a visual scale to mirror size behavior used in other components
  const scale = useMemo(() => {
    switch (size) {
      case 'sm':
        return 0.9;
      case 'lg':
        return 1.1;
      case 'md':
      default:
        return 1;
    }
  }, [size]);

  // Wrapper mirrors variant/size classes so tests can assert on data-testid element
  const wrapperClassName = useMemo(() => {
    const variants = {
      default: '',
      bordered: 'p-tree-bordered',
      striped: 'p-tree-striped',
      compact: 'p-tree-compact',
    };
    const sizes = {
      sm: 'p-tree-sm',
      md: 'p-tree-md',
      lg: 'p-tree-lg',
    };
    return cn(className, variants[variant], sizes[size]);
  }, [className, variant, size]);

  // Memoize content className
  const memoizedContentClassName = useMemo(() => 
    cn('p-tree-content', contentClassName), 
    [contentClassName]
  );

  // Adapter functions to bridge type differences between our API and PrimeReact
  const adaptedOnFilterValueChange = onFilterValueChange 
    ? (e: { value: string }) => onFilterValueChange(e.value)
    : undefined;

  const composedNodeTemplate = (node: unknown) => {
    const n = node as TreeNodeData;
    const left = nodeTemplate
      ? nodeTemplate(n)
      : (
        <div className="flex items-center gap-2">
          <span>{n.label}</span>
        </div>
      );
    return left;
  };

  return (
    <div
      data-testid={dataTestId}
      className={wrapperClassName}
      style={{
        ...style,
        ...themeStyle,
        ...(scale !== 1 ? { transform: `scale(${scale})`, transformOrigin: 'top left' } : {}),
        // Remove outer border/padding to avoid double-border look; keep only when variant is 'bordered'
        ...(variant !== 'bordered' ? { border: '0 none', padding: 0 } : {}),
      }}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
    >
        <PrimeTree
          className={treeClassName}
          style={variant !== 'bordered' ? { border: '0 none', padding: 0 } : undefined}
          value={sanitizedValue}
          selectionMode={selectionMode || undefined}
          selectionKeys={selectionKeys}
          onSelectionChange={onSelectionChange as unknown as (e: { value: unknown }) => void}
          expandedKeys={expandedKeys}
          onToggle={onToggle as unknown as (e: { value: { [key: string]: boolean } }) => void}
          loading={loading}
          filter={filter}
          filterMode={filterMode}
          filterPlaceholder={filterPlaceholder}
          filterValue={filterValue}
          onFilterValueChange={adaptedOnFilterValueChange}
          nodeTemplate={composedNodeTemplate}
          contentStyle={contentStyle}
          contentClassName={memoizedContentClassName}
          onExpand={onExpand as unknown as (e: { node: unknown }) => void}
          onCollapse={onCollapse as unknown as (e: { node: unknown }) => void}
          onSelect={onSelect as unknown as (e: { node: unknown }) => void}
          onUnselect={onUnselect as unknown as (e: { node: unknown }) => void}
          dragdropScope={dragdropScope}
          onDragDrop={onDragDrop as unknown as (e: { value: unknown }) => void}
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          onContextMenu={onContextMenu as any as ((e: TreeEventNodeEvent) => void) | undefined}
          contextMenuSelectionKey={contextMenuSelectionKey}
          onContextMenuSelectionChange={onContextMenuSelectionChange as unknown as (e: { value: unknown }) => void}
          metaKeySelection={metaKeySelection}
          propagateSelectionUp={propagateSelectionUp}
          propagateSelectionDown={propagateSelectionDown}
          {...props}
        />
    </div>
  );
};

export default Tree;
