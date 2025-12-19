// TypeScript declarations for @pieq-insurance/storybook-components
import React, { ReactNode } from 'react';
import { ThemeProps } from './types/themeProps';

// Common component props interface
export interface BaseComponentProps {
  dataTestId?: string;
  className?: string;
  children?: ReactNode;
}

// Button component
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  dataTestId: string;
  children?: React.ReactNode;
  variant?: 'contained' | 'text' | 'cell' | 'outline';
  isLoading?: boolean;
  leftElement?: React.ReactNode;
  rightElement?: React.ReactNode;
}

// Input component
export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  // Core props
  dataTestId: string; // Required: accepts "email-input", "user-1", `field-${id}`, etc.
  label?: string;
  variant?: 'default' | 'password' | 'email' | 'search' | 'user' | 'phone' | 'calendar' | 'location' | 'card' | 'company' | 'file';
  size?: 'sm' | 'md' | 'lg';
  error?: boolean;
  success?: boolean;
  disabled?: boolean;
  mask?: 'none' | 'ssn' | 'us-phone' | 'npn';

  // Icon customization - accepts any React element for dynamic content
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;

  // Styling
  className?: string;
  containerClassName?: string;
  backgroundColor?: string; // Optional background color (defaults to transparent)
  borderWidth?: number; // Optional border width (defaults to 2px)
  borderColor?: string; // Optional border color (defaults to CSS variable)

  // Calendar styling (dynamic via CSS variables)
  calendarAccentColor?: string; // controls selected and hover color
  calendarSize?: 'sm' | 'md' | 'lg'; // calendar size

  // File upload props
  isFileUpload?: boolean;
  maxFileSizeKB?: number;
  imageMaxWidth?: number;
  imageMaxHeight?: number;
}

// Badge component
export interface BadgeProps extends BaseComponentProps {
  variant?: 'default' | 'secondary' | 'destructive' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

// Card component
export interface CardProps extends BaseComponentProps {
  variant?: 'default' | 'outline' | 'elevated';
  padding?: 'sm' | 'md' | 'lg' | 'none';
  title?: string;
  value?: string | number;
  subtitle?: string;
  subtitleColor?: string;
  subtitles?: Array<{ text: string; size?: 'xs' | 'sm' | 'base' | 'md' | 'lg' | 'xl'; color?: string; value?: string | number }>;
  titleSize?: 'xs' | 'sm' | 'base' | 'md' | 'lg' | 'xl';
  valueSize?: 'xs' | 'sm' | 'base' | 'md' | 'lg' | 'xl';
  subtitleSize?: 'xs' | 'sm' | 'base' | 'md' | 'lg' | 'xl';
  icon?: React.ReactNode;
  iconSize?: 'xs' | 'sm' | 'base' | 'md' | 'lg' | 'xl';
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  spacing?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  titleSubtitleSpacing?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  width?: string | number;
  height?: string | number;
  shadowOnHover?: boolean;
  leftBorder?: boolean;
  leftBorderColor?: string;
  dotColor?: string;
  showToggle?: boolean;
  showBadge?: boolean;
  showDot?: boolean;
  rightText?: string;
  rightTextSize?: 'xs' | 'sm' | 'base' | 'md' | 'lg' | 'xl';
  rightTextColor?: string;
  enableRightTextBorder?: boolean;
  rightTextBorderColor?: string;
  rightTextBorderThickness?: string;
  rightTextBorderRadius?: 'none' | 'sm' | 'md' | 'lg' | 'full';
  cardBackgroundColor?: string;
  cardBackgroundOpacity?: number;
  primaryColor?: string;
  primaryHoverColor?: string;
  primaryActiveColor?: string;
  textColor?: string;
  textSecondaryColor?: string;
  textPlaceholderColor?: string;
  textDisabledColor?: string;
  backgroundColor?: string;
  backgroundHoverColor?: string;
  borderColor?: string;
  borderFocusColor?: string;
  errorColor?: string;
  successColor?: string;
  warningColor?: string;
  infoColor?: string;
  shadowFocusColor?: string;
  shadowErrorColor?: string;
  shadowSuccessColor?: string;
  overlayLightColor?: string;
  overlayMediumColor?: string;
  overlayDarkColor?: string;
}

// Modal component
export interface ModalProps extends ThemeProps {
  isOpen: boolean;
  onClose: () => void;
  dataTestId: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
  position?: 'center' | 'left' | 'right';
  closeOnBackdropClick?: boolean;
  autoFocus?: boolean;
  children?: React.ReactNode;
  style?: React.CSSProperties;
  themeStyle?: React.CSSProperties;
  title?: string;
  message?: string;
  type?: 'alert' | 'confirmation' | 'form' | 'custom';
  alertType?: 'success' | 'error' | 'warning' | 'info';
  alertIcon?: React.ReactNode;
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  confirmIcon?: React.ReactNode;
  formFields?: Array<{
    name: string;
    label: string;
    type: 'text' | 'textarea';
    placeholder: string;
    required?: boolean;
  }>;
  submitText?: string;
  onSubmit?: (data: Record<string, unknown>) => Promise<void>;
  isLoading?: boolean;
  height?: string;
  width?: string;
  showBorder?: boolean;
}

// Dropdown component
export interface DropdownProps extends BaseComponentProps {
  options: Array<{ value: string; label: string; disabled?: boolean }>;
  value?: string;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  onChange?: (value: string) => void;
}

// Textarea component
export interface TextareaProps extends BaseComponentProps {
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  rows?: number;
  resize?: 'none' | 'vertical' | 'horizontal' | 'both';
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLTextAreaElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLTextAreaElement>) => void;
}

// Toast component
export interface ToastProps extends BaseComponentProps {
  type?: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  message?: string;
  duration?: number;
  onClose?: () => void;
}

// ErrorBoundary component
export interface ErrorBoundaryProps extends BaseComponentProps {
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}

// ProfileDropdown component
export interface User {
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

export interface ProfileDropdownProps extends BaseComponentProps {
  user: User;
  onProfileClick?: () => void;
  onSettingsClick?: () => void;
  onLogoutClick?: () => void;
  avatarSize?: 'sm' | 'md' | 'lg';
  dropdownWidth?: 'sm' | 'md' | 'lg';
  showOnlineIndicator?: boolean;
}

// TabNavigation component
export interface TabItem {
  id: string;
  label: string;
  disabled?: boolean;
  badge?: string | number;
}

export interface TabNavigationProps extends BaseComponentProps {
  tabs: TabItem[];
  activeTab?: string;
  onTabChange?: (tabId: string) => void;
  variant?: 'default' | 'pills' | 'underline';
  size?: 'sm' | 'md' | 'lg';
}

// DataTable component
export interface FilterOption {
  value: string;
  label: string;
}

export interface DataTableProps {
  // Core data props
  data?: Record<string, unknown>[] | null;
  columnDefs?: import('ag-grid-community').ColDef[];
  searchFields?: string[];
  filters?: {
    field: string;
    placeholder: string;
    options: FilterOption[];
  }[];
  searchPlaceholder?: string;
  className?: string;
  onRowClick?: (event: import('ag-grid-community').RowClickedEvent) => void;

  // Table sizing props
  rowHeight?: number;
  headerHeight?: number;
  minColumnWidth?: number;

  // Pagination props
  pageSize?: number;
  pageSizeOptions?: number[];

  // Styling props
  rowHoverColor?: string;
  enableColumnResize?: boolean;
  paginationButtonHoverColor?: string;
  paginationActiveColor?: string;
}

// ActionsCellRenderer component
export interface ActionItem {
  /** Text label for the action */
  text: string;
  /** Optional icon to display next to the text */
  icon?: React.ReactNode;
  /** Function to call when the action is clicked */
  onClick: () => void;
  /** Additional CSS classes for styling */
  className?: string;
}

export interface ActionsCellRendererProps {
  /** Array of actions to display in the dropdown */
  actions: ActionItem[];
  /** Optional icon for the trigger button (defaults to MoreVertical) */
  buttonIcon?: React.ReactNode;
  /** Icon orientation - 'horizontal' or 'vertical' (defaults to 'horizontal') */
  iconOrientation?: 'horizontal' | 'vertical';
  /** Color for the icon (e.g., '#000000', 'red', 'rgb(255, 0, 0)') */
  iconColor?: string;
  /** Additional CSS classes for the trigger button */
  buttonClassName?: string;
  /** Test ID for the trigger button */
  dataTestId?: string;
  /** Optional header title displayed at the top of the dropdown */
  headerTitle?: string;
  /** Optional header badge displayed on the right side of the header */
  headerBadge?: string | number;
  /** Optional header logo displayed on the right side of the header (takes priority over badge) */
  headerLogo?: React.ReactNode;
  /** Optional header padding class (defaults to 'px-3 py-2') */
  headerPadding?: string;
  /** Optional gap between header title and badge/logo (e.g., 'gap-4') */
  headerGap?: string;
  /** Optional max height for the dropdown list */
  maxHeight?: string | number;
  /** Optional width for the dropdown menu */
  dropdownWidth?: string | number;
  /** Menu alignment relative to the trigger button - 'left', 'center', or 'right' (defaults to 'right') */
  menuAlignment?: 'left' | 'center' | 'right';
  /** Controls border-radius of the hover background (defaults to 'none') */
  hoverBgRadius?: 'none' | 'rounded' | 'curved' | 'circular';
  /** Controls padding applied when the hover background appears */
  hoverBgPadding?: 'p-1' | 'p-2' | 'p-3';
  /** Controls the background color + opacity during hover */
  hoverBgColor?: string;
}

// Tree component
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

export interface TreeProps extends BaseComponentProps {
  // Core data props
  value?: TreeNodeData[];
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

  // Additional props
  metaKeySelection?: boolean;
  propagateSelectionUp?: boolean;
  propagateSelectionDown?: boolean;
}

// PerformanceBar component
export interface PerformanceBarProps {
  targetValue: number;
  thickness?: 'xs' | 'sm' | 'base' | 'md' | 'lg' | 'xl';
  targetLabelText?: string;
  targetLabelFontSize?: 'xs' | 'sm' | 'base' | 'md' | 'lg' | 'xl';
  targetLabelColor?: string;
  targetLabelPosition?: 'left' | 'center' | 'right';
  targetLabelFontFamily?: string;
  deltaLabelText?: string;
  deltaLabelFontSize?: 'xs' | 'sm' | 'base' | 'md' | 'lg' | 'xl';
  deltaLabelColor?: string;
  deltaLabelFontWeight?: string | number;
  arrowSize?: number;
  arrowColor?: string;
  showMidpointLine?: boolean;
  midpointLineColor?: string;
  midpointLineWidth?: number;
  midpointLineHeightMultiplier?: number;
}
// Loading component
export interface LoadingProps {
  /** Test ID for the loading component */
  dataTestId?: string;
  /** Loading text to display below the spinner */
  text?: string;
  /** Custom spinner color (overrides theme) */
  spinnerColor?: string;
  /** Custom text color */
  textColor?: string;
  /** Size of the spinner ('sm' | 'md' | 'lg' | 'xl') */
  size?: 'sm' | 'md' | 'lg' | 'xl';
  /** Custom spinner size in pixels */
  spinnerSize?: number;
  /** Whether to show full screen layout */
  fullScreen?: boolean;
  /** Custom background color */
  backgroundColor?: string;
  /** Additional CSS classes for the container */
  className?: string;
  /** Additional CSS classes for the spinner */
  spinnerClassName?: string;
  /** Additional CSS classes for the text */
  textClassName?: string;
  /** Spinner border width (default: 2) */
  borderWidth?: number;
  /** Whether to center the loading component */
  centered?: boolean;
  /** Position of the loading component ('top' | 'bottom' | 'left' | 'right' | 'center') */
  position?: 'top' | 'bottom' | 'left' | 'right' | 'center';
}

// Utility function - implementation is in utils/cn.ts
export interface ProgressBarProps {
  label: string;
  value: number;
  target?: number;
  status?: 'below par' | 'par' | 'above par';
  color?: string;
  showDot?: boolean;
  showValue?: boolean;
  className?: string;
  labelSize?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl';
  valueSize?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl';
  targetSize?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl';
  width?: number;
  badgeColor?: string;
  showLeftDot?: boolean;
  leftDotColor?: string;
  labelColor?: string;
  subtitle?: string;
  subtitleAlignment?: 'left' | 'center' | 'right';
  subtitleSize?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl';
  subtitleColor?: string;
  helperText?: string;
  helperTextSize?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl';
  helperTextColor?: string;
}
