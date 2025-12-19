import { create } from 'zustand';
import type React from 'react';
import { ColDef, GridOptions, RowClickedEvent, SelectionChangedEvent, RowHeightParams } from 'ag-grid-community';
import { Edit, Eye, Trash2, MoreHorizontal } from 'lucide-react';

export type DataGridRow = Record<string, unknown>;

// Sample data for DataGrid stories
export const employeeData: DataGridRow[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', age: 30, department: 'Engineering', salary: 75000, status: 'Active', location: 'New York', joinDate: '2022-01-15' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 28, department: 'Marketing', salary: 65000, status: 'Active', location: 'Los Angeles', joinDate: '2021-06-20' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', age: 35, department: 'Sales', salary: 70000, status: 'Inactive', location: 'Chicago', joinDate: '2020-03-10' },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com', age: 32, department: 'HR', salary: 60000, status: 'Active', location: 'Houston', joinDate: '2022-09-05' },
  { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', age: 29, department: 'Engineering', salary: 80000, status: 'Active', location: 'Seattle', joinDate: '2021-11-12' },
  { id: 6, name: 'Diana Davis', email: 'diana@example.com', age: 27, department: 'Marketing', salary: 58000, status: 'Pending', location: 'Miami', joinDate: '2023-01-08' },
  { id: 7, name: 'Eve Miller', email: 'eve@example.com', age: 31, department: 'Sales', salary: 72000, status: 'Active', location: 'Denver', joinDate: '2021-04-22' },
  { id: 8, name: 'Frank Garcia', email: 'frank@example.com', age: 33, department: 'Engineering', salary: 85000, status: 'Active', location: 'Austin', joinDate: '2020-08-14' },
  { id: 9, name: 'Grace Lee', email: 'grace@example.com', age: 26, department: 'HR', salary: 55000, status: 'Inactive', location: 'Phoenix', joinDate: '2022-12-03' },
  { id: 10, name: 'Henry Taylor', email: 'henry@example.com', age: 34, department: 'Sales', salary: 78000, status: 'Active', location: 'Boston', joinDate: '2021-02-18' },
  { id: 11, name: 'Ivy Chen', email: 'ivy@example.com', age: 28, department: 'Marketing', salary: 62000, status: 'Active', location: 'San Francisco', joinDate: '2022-07-25' },
  { id: 12, name: 'Jack Anderson', email: 'jack@example.com', age: 30, department: 'Engineering', salary: 76000, status: 'Active', location: 'Portland', joinDate: '2021-09-30' },
  { id: 13, name: 'Kate Martinez', email: 'kate@example.com', age: 25, department: 'Marketing', salary: 55000, status: 'Pending', location: 'Orlando', joinDate: '2023-02-10' },
  { id: 14, name: 'Leo Thompson', email: 'leo@example.com', age: 36, department: 'Sales', salary: 76000, status: 'Active', location: 'Detroit', joinDate: '2021-07-15' },
  { id: 15, name: 'Mia Garcia', email: 'mia@example.com', age: 30, department: 'HR', salary: 62000, status: 'Active', location: 'Minneapolis', joinDate: '2022-05-30' },
];

export const employeeDataWithMissingFields: DataGridRow[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', age: 30, department: 'Engineering', salary: 75000, status: 'Active', location: 'New York', joinDate: '2022-01-15' },
  { id: 2, name: '', email: 'jane@example.com', age: 28, department: 'Marketing', salary: 65000, status: 'Active', location: 'Los Angeles', joinDate: '2021-06-20' }, // Missing name
  { id: 3, name: 'Bob Johnson', email: null, age: 35, department: 'Sales', salary: 70000, status: 'Inactive', location: 'Chicago', joinDate: '2020-03-10' }, // Missing email
  { id: 4, name: 'Alice Brown', email: 'alice@example.com', age: 32, department: 'HR', salary: 60000, status: 'Active', location: 'Houston', joinDate: '2022-09-05' },
  { id: 5, name: undefined, email: undefined, age: 29, department: 'Engineering', salary: 80000, status: 'Active', location: 'Seattle', joinDate: '2021-11-12' }, // Missing name and email
  { id: 6, name: 'Diana Davis', email: 'diana@example.com', age: 27, department: 'Marketing', salary: 58000, status: 'Pending', location: 'Miami', joinDate: '2023-01-08' },
];

export const employeeDataWithHighlightColumn: DataGridRow[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', age: 30, department: 'Engineering', salary: 75000, status: 'Active', location: 'New York', joinDate: '2022-01-15', isActive: true, isUrgent: false },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 28, department: 'Marketing', salary: 65000, status: 'Active', location: 'Los Angeles', joinDate: '2021-06-20', isActive: false, isUrgent: true },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', age: 35, department: 'Sales', salary: 70000, status: 'Inactive', location: 'Chicago', joinDate: '2020-03-10', isActive: true, isUrgent: true },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com', age: 32, department: 'HR', salary: 60000, status: 'Active', location: 'Houston', joinDate: '2022-09-05', isActive: false, isUrgent: false },
  { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', age: 29, department: 'Engineering', salary: 80000, status: 'Active', location: 'Seattle', joinDate: '2021-11-12', isActive: true, isUrgent: false },
  { id: 6, name: 'Diana Davis', email: 'diana@example.com', age: 27, department: 'Marketing', salary: 58000, status: 'Pending', location: 'Miami', joinDate: '2023-01-08', isActive: null, isUrgent: true },
  { id: 7, name: 'Eve Miller', email: 'eve@example.com', age: 31, department: 'Sales', salary: 72000, status: 'Active', location: 'Denver', joinDate: '2021-04-22', isActive: true, isUrgent: true },
  { id: 8, name: 'Frank Garcia', email: 'frank@example.com', age: 33, department: 'Engineering', salary: 85000, status: 'Active', location: 'Austin', joinDate: '2020-08-14', isActive: false, isUrgent: false },
  { id: 9, name: 'Grace Lee', email: 'grace@example.com', age: 26, department: 'HR', salary: 55000, status: 'Inactive', location: 'Phoenix', joinDate: '2022-12-03', isActive: undefined, isUrgent: true },
  { id: 10, name: 'Henry Taylor', email: 'henry@example.com', age: 34, department: 'Sales', salary: 78000, status: 'Active', location: 'Boston', joinDate: '2021-02-18', isActive: true, isUrgent: false },
  { id: 11, name: 'Ivy Chen', email: 'ivy@example.com', age: 28, department: 'Marketing', salary: 62000, status: 'Active', location: 'San Francisco', joinDate: '2022-07-25', isActive: false, isUrgent: true },
  { id: 12, name: 'Jack Anderson', email: 'jack@example.com', age: 30, department: 'Engineering', salary: 76000, status: 'Active', location: 'Portland', joinDate: '2021-09-30', isActive: true, isUrgent: true },
];

export const progressData: DataGridRow[] = [
  { 
    id: 1, 
    uploadDate: '01/07/2025', 
    uploadedBy: 'Sarah Johnson', 
    stage: 'Uploaded', 
    status: 'In Progress', 
    processed: 0, 
    total: 0
  },
  { 
    id: 2, 
    uploadDate: '01/07/2025', 
    uploadedBy: 'Michael Chen', 
    stage: 'Uploaded', 
    status: 'Waiting', 
    processed: 0, 
    total: 156 
  },
  { 
    id: 3, 
    uploadDate: '01/06/2025', 
    uploadedBy: 'Emily Rodriguez', 
    stage: 'Uploaded', 
    status: 'Error', 
    processed: 0, 
    total: 89 
  },
  { 
    id: 4, 
    uploadDate: '01/06/2025', 
    uploadedBy: 'David Thompson', 
    stage: 'Processing', 
    status: 'Waiting', 
    processed: 67, 
    total: 145 
  },
  { 
    id: 5, 
    uploadDate: '01/06/2025', 
    uploadedBy: 'Sarah Johnson', 
    stage: 'Processing', 
    status: 'In Progress', 
    processed: 156, 
    total: 189 
  },
  { 
    id: 6, 
    uploadDate: '01/05/2025', 
    uploadedBy: 'Jennifer Lee', 
    stage: 'Processing', 
    status: 'Error', 
    processed: 89, 
    total: 112 
  },
  { 
    id: 7, 
    uploadDate: '01/05/2025', 
    uploadedBy: 'Michael Chen', 
    stage: 'Reconciliation', 
    status: 'Waiting', 
    processed: 201, 
    total: 201 
  },
];

export interface ActionOption {
  readonly label: string;
  readonly onClick: (rowData: Record<string, unknown>) => void;
  readonly icon?: React.ReactNode;
  readonly disabled?: boolean;
}

export interface FilterOption {
  readonly value: string;
  readonly label: string;
}

export interface FilterConfig {
  readonly id: string;
  readonly label: string;
  readonly options: Array<{ readonly value: string; readonly label: string }>;
  readonly defaultValue?: string;
  readonly onChange?: (value: string) => void;
  readonly showIcon?: boolean; // Optional: show filter icon in dropdown options
}

export interface BadgeColumnConfig {
  readonly field: string;
  readonly headerName: string;
  readonly width?: number;
  /** 
   * Optional: Field name to insert the badge column after.
   * If specified, the badge column will be inserted immediately after the column with this field name.
   * If not specified, badge columns are added before the actions column (default behavior).
   * 
   * @example
   * // Insert badge column after 'status' column
   * insertAfterField: 'status'
   */
  readonly insertAfterField?: string;
  readonly badgeVariants?: {
    readonly [key: string]: {
      readonly className: string;
      readonly text?: string;
    };
  };
  readonly defaultVariant?: {
    readonly className: string;
    readonly text?: string;
  };
}

export interface ProgressColumnConfig {
  readonly field: string;
  readonly headerName: string;
  readonly width?: number;
  readonly resizeable?: boolean;
  /** Field name in row data for the current/processed value (e.g., 'processed', 'current') */
  readonly currentField: string;
  /** Field name in row data for the total/target value (e.g., 'total', 'target') */
  readonly totalField: string;
  /** 
   * Optional: Field name to insert the progress column after.
   * If specified, the progress column will be inserted immediately after the column with this field name.
   * If not specified, progress columns are added before the actions column (default behavior).
   * 
   * @example
   * // Insert progress column after 'status' column
   * insertAfterField: 'status'
   */
  readonly insertAfterField?: string;
  /** Progress bar variants - maps field values to ProgressBar configurations (similar to badgeVariants) */
  readonly progressVariants?: {
    readonly [key: string]: {
      /** Progress bar fill color */
      readonly color?: string;
      /** Progress bar status ('below par' | 'par' | 'above par') */
      readonly status?: 'below par' | 'par' | 'above par';
      /** Label text color. Can be Tailwind class (e.g., 'text-gray-700') or custom color string */
      readonly labelColor?: string;
      /** Label text size */
      readonly labelSize?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl';
      /** Bar height in pixels */
      readonly barHeight?: number;
      /** Bar width (percentage or pixels) */
      readonly barWidth?: string;
      /** Bar background color */
      readonly barBackgroundColor?: string;
    };
  };
  /** Default variant when no matching variant is found */
  readonly defaultVariant?: {
    /** Progress bar fill color */
    readonly color?: string;
    /** Progress bar status ('below par' | 'par' | 'above par') */
    readonly status?: 'below par' | 'par' | 'above par';
    /** Label text color. Can be Tailwind class (e.g., 'text-gray-700') or custom color string */
    readonly labelColor?: string;
    /** Label text size */
    readonly labelSize?: 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl';
    /** Bar height in pixels */
    readonly barHeight?: number;
    /** Bar width (percentage or pixels) */
    readonly barWidth?: string;
    /** Bar background color */
    readonly barBackgroundColor?: string;
  };
  /** Optional label format function. Default: "{current}/{total} records" */
  readonly formatLabel?: (current: number, total: number) => string;
}

export interface DataGridProps {
  readonly dataTestId?: string;
  readonly rowData: Record<string, unknown>[];
  readonly columnDefs: ColDef[];
  readonly gridOptions?: GridOptions;
  readonly visibleRows?: number;
  readonly className?: string;
  readonly enablePagination?: boolean;
  readonly pageSize?: number;
  readonly enableSorting?: boolean;
  readonly enableFiltering?: boolean; // Enable column filtering
  readonly enableColumnResize?: boolean;
  readonly enableColumnMoving?: boolean;
  readonly enableRowSelection?: boolean;
  readonly rowSelection?: 'single' | 'multiple';
  readonly onRowClicked?: (event: RowClickedEvent) => void;
  readonly onSelectionChanged?: (event: SelectionChangedEvent) => void;
  readonly loading?: boolean;
  readonly noRowsMessage?: string;
  readonly enableSearch?: boolean;
  readonly searchPlaceholder?: string;
  readonly onSearchChange?: (searchTerm: string) => void;
  readonly customFilters?: FilterConfig[];
  readonly onFilterChange?: (filterId: string, value: string) => void;
  readonly getRowHeight?: (params: RowHeightParams) => number | null | undefined;
  readonly actions?: ActionOption[];
  readonly enableRowHover?: boolean;
  readonly actionsColumnPinned?: 'left' | 'right' | false;
  readonly badgeColumns?: BadgeColumnConfig[];
  readonly progressColumns?: ProgressColumnConfig[];
  readonly editable?: boolean;
  readonly onCellValueChanged?: (event: { data: Record<string, unknown>; colDef: ColDef; newValue: unknown; oldValue: unknown }) => void;
  readonly headerColor?: string;
  readonly hoverColor?: string;
  readonly cellEditColor?: string;
  readonly enableCheckbox?: boolean;
  readonly textColor?: string;
  readonly columnTextColors?: Record<string, string>; // field -> color mapping
  readonly columnAlignments?: Record<string, 'left' | 'center' | 'right'>; // field -> alignment mapping
  readonly dynamicHeight?: boolean; // Enable dynamic height based on row count
  readonly loadableRows?: number;
  readonly showBorder?: boolean; // Show/hide the outer border of the grid
  readonly autoSizeColumns?: boolean;
  readonly autoSizeSkipHeader?: boolean; // When autoSizeColumns is true, skip header in size calculation (default: false = includes both header and body)
  readonly columnWidths?: Record<string, number>; // Column-specific widths in pixels (field -> width mapping). Columns with explicit widths will not use flex or auto-sizing.
  readonly viewportBasedRows?: boolean; // Calculate visible rows based on viewport/screen height
  readonly viewportOffset?: number; // Offset in pixels to subtract from viewport height (for headers, footers, etc.)
  readonly minViewportRows?: number; // Minimum number of rows to show when using viewport-based calculation
  readonly maxViewportRows?: number; // Maximum number of rows to show when using viewport-based calculation
  readonly mandatoryFields?: string[]; // Array of field names that are required
  readonly mandatoryFieldHighlightColor?: string; // Color for highlighting rows with missing mandatory fields (default: '#FEF2F2' light red)
  readonly highlightColumn?: string; // Field name to check for true values to highlight entire row
  readonly highlightColumnColor?: string; // Color for highlighting rows with true values in highlight column (default: '#FEF2F2' light red)
  readonly enableRowFocus?: boolean; // Enable row focus on click
  readonly rowFocusBorderColor?: string; // Border color for the focused row
}

// Icon mapping for actions to prevent code duplication
export const ACTION_ICON_MAP = {
  edit: Edit,
  view: Eye,
  eye: Eye,
  delete: Trash2,
  discontinue: Trash2,
  trash: Trash2,
  default: MoreHorizontal
} as const;

type ActionsMenuState = {
  readonly isOpen: boolean;
  readonly actions: ActionOption[];
  readonly rowData: Record<string, unknown>;
  readonly position: { readonly top: number; readonly left: number };
} | null;

type DataGridState = {
  // Row data
  readonly rows: DataGridRow[];
  readonly setRows: (rows: DataGridRow[]) => void;
  readonly clearRows: () => void;
  
  // Search state
  readonly searchTerm: string;
  readonly setSearchTerm: (term: string) => void;
  
  // Filter state
  readonly customFilterValues: Record<string, string>;
  readonly setFilterValue: (filterId: string, value: string) => void;
  readonly resetAllFilters: () => void;
  
  // Actions menu state
  readonly actionsMenu: ActionsMenuState;
  readonly openActionsMenu: (actions: ActionOption[], rowData: Record<string, unknown>, position: { top: number; left: number }) => void;
  readonly closeActionsMenu: () => void;
  readonly toggleActionsMenu: (actions: ActionOption[], rowData: Record<string, unknown>, position: { top: number; left: number }) => void;
  
  // Selection state
  readonly selectedRows: Set<string>;
  readonly isAllSelected: boolean;
  readonly toggleRowSelection: (rowId: string) => void;
  readonly toggleAllSelection: () => void;
  readonly clearSelection: () => void;
};

export const useDataGridStore = create<DataGridState>((set) => ({
  // Row data
  rows: [],
  setRows: (rows) => set({ rows }),
  clearRows: () => set({ rows: [] }),
  
  // Search state
  searchTerm: '',
  setSearchTerm: (term) => set({ searchTerm: term }),
  
  // Filter state
  customFilterValues: {},
  setFilterValue: (filterId, value) => set((state) => ({
    customFilterValues: {
      ...state.customFilterValues,
      [filterId]: value
    }
  })),
  resetAllFilters: () => set({ customFilterValues: {} }),
  
  // Actions menu state
  actionsMenu: null,
  openActionsMenu: (actions, rowData, position) => set({
    actionsMenu: {
      isOpen: true,
      actions,
      rowData,
      position
    }
  }),
  closeActionsMenu: () => set({ actionsMenu: null }),
  toggleActionsMenu: (actions, rowData, position) => set((state) => {
    if (state.actionsMenu?.isOpen && state.actionsMenu?.rowData === rowData) {
      return { actionsMenu: null };
    }
    return {
      actionsMenu: {
        isOpen: true,
        actions,
        rowData,
        position,
      },
    };
  }),
  
  // Selection state  
  selectedRows: new Set<string>(),
  isAllSelected: false,
  toggleRowSelection: (rowId) => set((state) => {
    // If currently all selected, toggle this row off (others remain on)
    if (state.isAllSelected) {
      // Only this row should be unchecked, all others remain checked
      // Return empty set + isAllSelected=false means NO row is explicitly selected
      // But we need others to still appear checked. We'll handle this in the UI logic.
      return {
        selectedRows: new Set(), 
        isAllSelected: false
      };
    }
    
    // Normal toggle logic
    const newSelectedRows = new Set(state.selectedRows);
    if (newSelectedRows.has(rowId)) {
      newSelectedRows.delete(rowId);
    } else {
      newSelectedRows.add(rowId);
    }
    return {
      selectedRows: newSelectedRows,
      isAllSelected: false
    };
  }),
  toggleAllSelection: () => set((state) => ({
    isAllSelected: !state.isAllSelected,
    selectedRows: new Set()
  })),
  clearSelection: () => set({
    selectedRows: new Set(),
    isAllSelected: false
  })
}));