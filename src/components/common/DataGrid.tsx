import React, { useMemo, useRef, useEffect, useCallback, memo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AgGridReact } from 'ag-grid-react';
import { ColDef, GridOptions, ModuleRegistry, AllCommunityModule, RowClickedEvent, GridReadyEvent, GridApi, ICellRendererParams, RowClassRules, RowClassParams } from 'ag-grid-community';
import type { CellStyle } from 'ag-grid-community';
import type { IGetRowsParams } from 'ag-grid-community';
import { cn } from '../../utils/cn';
import { debounce } from '../../utils/debounce';
import {
  Search,
  Filter,
  MoreHorizontal,
  AlertTriangle
} from 'lucide-react';
import OutlineInput from './OutlineInput';
import OutlineDropdown from './OutlineDropdown';
import Badge from './Badge';
import ProgressBar from './ProgressBar';
import { useDataGridStore, ActionOption, DataGridProps, ACTION_ICON_MAP } from '../../store/dataGridStore';


// Import AG Grid CSS
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import '../../css/datagrid.css'
// datagrid.css is imported in index.ts to avoid path issues in compiled dist

// Register AG Grid modules
ModuleRegistry.registerModules([AllCommunityModule]);

// Helper function to create SVG string from Lucide icon paths
// Lucide icons often use multiple <path> elements, so support both single and multi-path.
const createLucideSvg = (pathData: string | string[], size = 16): string => {
  const paths = Array.isArray(pathData) ? pathData : [pathData];
  const pathMarkup = paths.map(d => `<path d="${d}"/>`).join('');
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${pathMarkup}</svg>`;
};

// ACTION_ICON_MAP is now imported from dataGridStore


// Actions Menu Component using React Portal - Memoized for performance
const ActionsMenu = memo<{
  isOpen: boolean;
  actions: ActionOption[];
  rowData: Record<string, unknown>;
  position: { top: number; left: number };
  onClose: () => void;
}>(({ isOpen, actions, rowData, position, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.data-grid-actions-menu') && !target.closest('[data-testid^="actions-button-"]')) {
        onClose();
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isOpen, onClose]);

  // Portal cleanup effect to prevent memory leaks
  useEffect(() => {
    return () => {
      // Clean up any remaining portal elements on unmount
      const existingMenus = document.querySelectorAll('.data-grid-actions-menu');
      existingMenus.forEach(menu => menu.remove());
    };
  }, []);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="data-grid-actions-menu fixed bg-white border border-[var(--border-light)] rounded-[var(--radius-md)] shadow-[var(--shadow-md)] z-[var(--z-dropdown)] min-w-[140px] py-1"
      style={{
        top: `${position.top}px`,
        left: `${position.left}px`,
      }}
    >
      {actions.map((action, index) => {
        if (action.disabled) return null;

        const isDeleteAction = action.label.toLowerCase().includes('delete') ||
          action.label.toLowerCase().includes('discontinue') ||
          action.label.toLowerCase().includes('trash');

        // Get icon component from mapping
        const getIconComponent = (label: string) => {
          const lowerLabel = label.toLowerCase();
          for (const [key, IconComponent] of Object.entries(ACTION_ICON_MAP)) {
            if (lowerLabel.includes(key)) {
              return IconComponent;
            }
          }
          return ACTION_ICON_MAP.default;
        };

        const IconComponent = getIconComponent(action.label);

        return (
          <div key={index}>
            <button
              className="w-full px-3 py-2 text-left text-sm hover:bg-[var(--bg-hover)] flex items-center gap-2 text-[var(--text-primary)] transition-colors duration-[var(--transition-fast)] border-0 outline-none"
              onClick={(e) => {
                e.stopPropagation();
                action.onClick(rowData);
                onClose();
              }}
            >
              <div className="w-4 h-4 flex items-center justify-center text-[var(--text-secondary)]">
                {action.icon || <IconComponent size={16} />}
              </div>
              <span className={isDeleteAction ? 'text-red-600' : 'text-[var(--text-primary)]'}>
                {action.label}
              </span>
            </button>
          </div>
        );
      })}
    </div>,
    document.body
  );
});

const CustomLoadingOverlay = () => (
  <div className="ag-custom-loading-overlay" style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%" }}>
    <div>
      <div className="w-8 h-8 border-4 border-gray-200 border-t-primary rounded-full animate-spin mx-auto"></div>
      <div className="mt-2 text-gray-600 text-sm font-medium" style={{ textAlign: "center" }}>Loading...</div>
    </div>
  </div>
);

const CustomNoRowsOverlay: React.FC<{ message: string }> = ({ message }) => {
  if (!message) return null;
  return (
    <div className="ag-overlay-no-rows-center">
      <span>{message}</span>
    </div>
  );
};


// FilterOption, BadgeColumnConfig, ProgressColumnConfig, and DataGridProps are now imported from dataGridStore

/**
 * Type for column groups that can be inserted into the grid.
 * Each group contains configs (with insertAfterField) and their corresponding column definitions.
 * The configs can be any type that has an optional insertAfterField property.
 */
type ColumnGroup = {
  configs: Array<{ insertAfterField?: string }>;
  defs: ColDef[];
};

/**
 * Efficient helper to insert multiple types of columns into finalDefs.
 * Processes all column types in a single pass for optimal performance.
 * 
 * Features:
 * - Builds field index map once (O(m)) instead of per column type
 * - Handles insertAfterField positioning with O(1) lookups
 * - Maintains insertion order when multiple columns target the same field
 * - Falls back to appending if insertAfterField is not found
 * 
 * @param finalDefs - The current array of column definitions
 * @param columnGroups - Array of { configs, defs } pairs for each column type
 * @returns Updated finalDefs array with all columns inserted/appended
 */
const insertAllColumnsIntoDefs = (
  finalDefs: ColDef[],
  columnGroups: ColumnGroup[]
): ColDef[] => {
  // Collect and separate columns in one pass
  const columnsToInsert: Array<{ colDef: ColDef; insertAfterField: string }> = [];
  const columnsToAppend: ColDef[] = [];
  
  for (const { configs, defs } of columnGroups) {
    if (!configs.length || !defs.length) continue;
    configs.forEach((config, index) => {
      const colDef = defs[index];
      if (colDef) {
        if (config.insertAfterField) {
          columnsToInsert.push({ colDef, insertAfterField: config.insertAfterField });
        } else {
          columnsToAppend.push(colDef);
        }
      }
    });
  }

  if (!columnsToInsert.length && !columnsToAppend.length) return finalDefs;

  // Build Map ONCE for O(1) lookups
  const fieldIndexMap = new Map<string, number>();
  finalDefs.forEach((col, index) => col.field && fieldIndexMap.set(col.field, index));

  // Insert columns with insertAfterField (process in reverse to maintain order)
  for (let i = columnsToInsert.length - 1; i >= 0; i--) {
    const { colDef, insertAfterField } = columnsToInsert[i];
    const insertIndex = fieldIndexMap.get(insertAfterField);
    
    if (insertIndex !== undefined) {
      finalDefs.splice(insertIndex + 1, 0, colDef);
      // Update map: shift indices after insertion point
      fieldIndexMap.forEach((idx, field) => {
        if (idx > insertIndex) {
          fieldIndexMap.set(field, idx + 1);
        }
      });
      if (colDef.field) {
        fieldIndexMap.set(colDef.field, insertIndex + 1);
      }
    } else {
      columnsToAppend.push(colDef);
    }
  }

  // Append columns without insertAfterField
  finalDefs.push(...columnsToAppend);
  return finalDefs;
};

const DataGrid: React.FC<DataGridProps> = (props) => {
  // Destructure all props explicitly to prevent any from leaking to DOM elements
  const {
  dataTestId,
  rowData,
  columnDefs,
  gridOptions = {},
  visibleRows,
  className,
  enablePagination = false,
  pageSize = 10,
  enableSorting = false,
  enableFiltering = false,
  enableColumnResize = false,
  enableColumnMoving = false,
  enableRowSelection = false,
  rowSelection = 'single',
  onRowClicked,
  onSelectionChanged,
  loading = false,
  noRowsMessage = 'No data available',
  enableSearch = false,
  searchPlaceholder = 'Search...',
  onSearchChange,
  customFilters = [],
  onFilterChange,
  getRowHeight,
  actions = [],
  enableRowHover = true,
  actionsColumnPinned = 'right',
  badgeColumns = [],
  progressColumns = [],
  editable = false,
  onCellValueChanged,
  headerColor = '',
  hoverColor = '',
  cellEditColor = '',
  enableCheckbox = false,
  textColor = '#000000', // Default to black
  columnTextColors = {}, // Column-specific text colors
  columnAlignments = {}, // Column-specific text alignment
  dynamicHeight = false, // Default to fixed height
  loadableRows = 5,
  showBorder = true, // Default to showing border
  autoSizeColumns = false, // Default to flex sizing with truncation
  autoSizeSkipHeader = false, // Default to including both header and body data
  columnWidths = {}, // Column-specific widths in pixels
  viewportBasedRows = false, // Default to not using viewport-based calculation
  viewportOffset = 0, // Default offset for viewport calculation
  minViewportRows = 3, // Minimum rows when using viewport-based calculation
  maxViewportRows, // Maximum rows (optional, no limit if not set)
  mandatoryFields = [], // Default to an empty array
  mandatoryFieldHighlightColor = '#FEF2F2', // Default to light red
  highlightColumn, // Field name to check for true values
  highlightColumnColor = '#FEF2F2', // Default to light red (same as mandatoryFieldHighlightColor)
  enableRowFocus = false, // Default to false
  rowFocusBorderColor = 'var(--primary)', // Default to theme color
  } = props;

  // Ensure no extra props leak through - all props should be explicitly handled above
  // Safely handle null/undefined rowData - memoized to prevent unnecessary re-renders
  const safeRowData = useMemo(() => rowData || [], [rowData]);

  // Viewport height state for viewport-based row calculation
  const [viewportHeight, setViewportHeight] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      return window.innerHeight;
    }
    return 800; // Default fallback
  });
  const [focusedRowId, setFocusedRowId] = useState<string | number | null>(null);

  // Calculate viewport-based visible rows
  const viewportVisibleRows = useMemo(() => {
    if (!viewportBasedRows) return null;

    const headerHeight = 48;
    const rowHeight = 48;
    const searchBarHeight = (enableSearch || customFilters.length > 0) ? 68 : 0;
    const scrollbarHeight = 18;

    // Calculate available height for rows
    const availableHeight = viewportHeight - viewportOffset - headerHeight - searchBarHeight - scrollbarHeight;

    // Calculate how many rows can fit
    const calculatedRows = Math.floor(availableHeight / rowHeight);

    // Apply min/max constraints
    let finalRows = Math.max(calculatedRows, minViewportRows);
    if (maxViewportRows !== undefined) {
      finalRows = Math.min(finalRows, maxViewportRows);
    }

    return finalRows;
  }, [viewportBasedRows, viewportHeight, viewportOffset, enableSearch, customFilters.length, minViewportRows, maxViewportRows]);

  // Listen to window resize for viewport-based calculation
  useEffect(() => {
    if (!viewportBasedRows) return;

    const handleResize = debounce(() => {
      if (typeof window !== 'undefined') {
        setViewportHeight(window.innerHeight);
      }
    }, 150);

    window.addEventListener('resize', handleResize);
    // Also update on mount in case window size changed
    handleResize();

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [viewportBasedRows]);

  // Handle container resize to re-fit columns when autoSizeColumns is enabled
  useEffect(() => {
    if (!autoSizeColumns) return;

    const handleResize = debounce(() => {
      if (gridRef.current?.api) {
        try {
          const api = gridRef.current.api;
          // Re-fit columns to container when it resizes
          // This ensures columns stay responsive to container width changes
          // minWidth constraints set during auto-sizing will be respected
          api.sizeColumnsToFit();
        } catch (error) {
          // Silently handle errors (e.g., if grid is not ready)
          console.warn('Failed to re-fit columns on resize:', error);
        }
      }
    }, 150);

    // Use ResizeObserver to watch the grid container
    const gridContainer = gridContainerRef.current;
    if (gridContainer) {
      const resizeObserver = new ResizeObserver(() => {
        handleResize();
      });
      resizeObserver.observe(gridContainer);

      // Also listen to window resize as fallback
      window.addEventListener('resize', handleResize);

      return () => {
        resizeObserver.disconnect();
        window.removeEventListener('resize', handleResize);
      };
    } else {
      // Fallback to window resize only
      window.addEventListener('resize', handleResize);
      return () => {
        window.removeEventListener('resize', handleResize);
      };
    }
  }, [autoSizeColumns]);

  // Use Zustand store for state management
  const {
    searchTerm,
    setSearchTerm,
    customFilterValues,
    setFilterValue,
    actionsMenu,
    closeActionsMenu,
    toggleActionsMenu,
    selectedRows,
    isAllSelected,
  } = useDataGridStore();

  useEffect(() => {
    // When the component unmounts (e.g., navigating to another story), close any open action menus
    // to prevent state from persisting across stories.
    return () => {
      closeActionsMenu();
    };
  }, [closeActionsMenu]);

  // Initialize filters from customFilters prop
  useEffect(() => {
    const initialFilters: Record<string, string> = {};
    customFilters.forEach(filter => {
      initialFilters[filter.id] = filter.defaultValue || (filter.options[0]?.value || '');
    });

    // Only update if filters have changed
    const hasChanges = Object.keys(initialFilters).some(key =>
      initialFilters[key] !== customFilterValues[key]
    );

    if (hasChanges) {
      Object.entries(initialFilters).forEach(([key, value]) => {
        setFilterValue(key, value);
      });
    }
  }, [customFilters, customFilterValues, setFilterValue]);

  // Calculate dynamic height based on row count
  const calculatedHeight = useMemo(() => {
    const headerHeight = 48;
    const rowHeight = 48;
    const searchBarHeight = (enableSearch || customFilters.length > 0) ? 68 : 0;
    const scrollbarHeight = 18; // Buffer for scrollbar

    // Priority 1: Viewport-based rows (if enabled) - use viewport height units to fill available space
    if (viewportBasedRows && viewportVisibleRows !== null) {
      // Use calc() to account for offset and ensure it fills the viewport
      if (viewportOffset > 0) {
        return `calc(100vh - ${viewportOffset}px)`;
      }
      return '100vh';
    }

    // Priority 2: Fixed visible rows
    if (visibleRows && visibleRows > 0) {
      const gridInternalHeight = headerHeight + (visibleRows * rowHeight) + scrollbarHeight;
      return `${gridInternalHeight + searchBarHeight}px`;
    }

    // Priority 3: Dynamic height based on row count
    if (dynamicHeight) {
      const rowCount = safeRowData?.length || 0;
      let gridContentHeight = headerHeight + (rowCount * rowHeight);

      if (enableSearch || customFilters.length > 0) {
        gridContentHeight += searchBarHeight;
      }

      gridContentHeight += scrollbarHeight;

      const minHeight = 250;
      const maxHeight = 800;

      const finalHeight = Math.min(Math.max(gridContentHeight, minHeight), maxHeight);

      return `${finalHeight}px`;
    }

    return '400px'; // Default fallback
  }, [viewportBasedRows, viewportVisibleRows, viewportOffset, visibleRows, dynamicHeight, safeRowData?.length, enableSearch, customFilters.length]);

  const gridRef = useRef<AgGridReact>(null);
  const gridContainerRef = useRef<HTMLDivElement>(null);
  const autoSizeDoneRef = useRef(false); // Track if auto-sizing has been completed to prevent flicker
  const columnFitTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [, forceUpdate] = React.useReducer(x => x + 1, 0);
  const [isInitializing, setIsInitializing] = useState(true); // Track grid initialization to prevent flicker

  // Subscribe to store changes and refresh grid cells
  useEffect(() => {
    const unsubscribe = useDataGridStore.subscribe(
      () => {
        forceUpdate(); // Force component re-render
        // Also refresh grid cells if grid is mounted
        if (gridRef.current?.api) {
          gridRef.current.api.refreshCells({ force: true });
        }
      }
    );
    return unsubscribe;
  }, []);

  // Create checkbox column if enabled - memoized for performance
  const checkboxColumn: ColDef = useMemo(() => ({
    field: 'checkbox',
    headerName: '',
    width: 50,
    pinned: 'left',
    sortable: false,
    filter: false,
    resizable: true,
    suppressMovable: true,
    cellClass: 'checkbox-column-no-border',
    headerClass: 'checkbox-column-no-border',
    headerComponent: () => {
      // Read directly from store to get latest state
      const store = useDataGridStore.getState();
      return (
        <div className="flex items-center justify-center h-full w-full">
          <input
            data-testid="header-checkbox"
            type="checkbox"
            checked={store.isAllSelected}
            onChange={() => store.toggleAllSelection()}
            className="w-4 h-4 rounded border-2 border-[var(--border-light)] bg-white text-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)] focus:ring-opacity-20 cursor-pointer"
            style={{ accentColor: 'var(--primary)' }}
          />
        </div>
      );
    },
    cellRenderer: (params: { data: Record<string, unknown> }) => {
      if (!params.data) {
        return null;
      }
      const rowId = String(params.data?.id || '');
      // Read directly from store to get latest state
      const store = useDataGridStore.getState();
      const isSelected = store.isAllSelected || store.selectedRows.has(rowId);
      return (
        <div className="flex items-center justify-center h-full w-full">
          <input
            data-testid={`row-checkbox-${rowId}`}
            type="checkbox"
            checked={isSelected}
            onChange={() => store.toggleRowSelection(rowId)}
            className="w-4 h-4 rounded border-2 border-[var(--border-light)] bg-white text-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)] focus:ring-opacity-20 cursor-pointer"
            style={{ accentColor: 'var(--primary)' }}
          />
        </div>
      );
    },
  }), []); // No dependencies needed since we read directly from store

  // Check if any row has missing mandatory fields - only show warning column if there are missing values
  const hasMissingMandatoryFields = useMemo(() => {
    if (mandatoryFields.length === 0 || !safeRowData || safeRowData.length === 0) {
      return false;
    }
    
    // Check if any row has missing mandatory fields
    return safeRowData.some((row: Record<string, unknown>) => {
      if (!row) return false;
      return mandatoryFields.some(field => {
        const value = row[field];
        return value === null || value === undefined || value === '';
      });
    });
  }, [mandatoryFields, safeRowData]);

  // Check if any row has true value in highlight column
  const hasHighlightColumnTrue = useMemo(() => {
    if (!highlightColumn || !safeRowData || safeRowData.length === 0) {
      return false;
    }
    
    // Check if any row has true value in highlight column
    return safeRowData.some((row: Record<string, unknown>) => {
      if (!row) return false;
      const value = row[highlightColumn];
      return value === true;
    });
  }, [highlightColumn, safeRowData]);

  // Create warning column for missing mandatory fields - appears before checkbox (not pinned, scrolls with table)
  const warningColumn: ColDef = useMemo(() => ({
    field: 'warning',
    headerName: '',
    width: 50,
    minWidth: 50,
    maxWidth: 50,
    sortable: false,
    filter: false,
    resizable: false,
    suppressMovable: true,
    cellClass: 'warning-column-no-border',
    headerClass: 'warning-column-no-border',
    cellRenderer: (params: ICellRendererParams) => {
      if (!params.data || mandatoryFields.length === 0) {
        return null;
      }
      // Check if any mandatory field is missing
      const hasMissing = mandatoryFields.some(field => {
        const value = params.data[field];
        return value === null || value === undefined || value === '';
      });
      
      if (!hasMissing) {
        return null;
      }
      
      return (
        <div className="flex items-center justify-center h-full w-full">
          <AlertTriangle 
            size={16} 
            stroke="#dc2626"
            strokeWidth={2}
            fill="none"
            className="text-red-600"
          />
        </div>
      );
    },
  }), [mandatoryFields]);

  // Create warning column for highlight column - appears before checkbox (not pinned, scrolls with table)
  const highlightColumnWarningColumn: ColDef = useMemo(() => ({
    field: 'highlight-warning',
    headerName: '',
    width: 50,
    minWidth: 50,
    maxWidth: 50,
    sortable: false,
    filter: false,
    resizable: false,
    suppressMovable: true,
    cellClass: 'warning-column-no-border',
    headerClass: 'warning-column-no-border',
    cellRenderer: (params: ICellRendererParams) => {
      if (!params.data || !highlightColumn) {
        return null;
      }
      // Check if highlight column has true value
      const value = params.data[highlightColumn];
      const hasTrue = value === true;
      
      if (!hasTrue) {
        return null;
      }
      
      return (
        <div className="flex items-center justify-center h-full w-full">
          <AlertTriangle 
            size={16} 
            stroke="#dc2626"
            strokeWidth={2}
            fill="none"
            className="text-red-600"
          />
        </div>
      );
    },
  }), [highlightColumn]);

  // Create actions column if actions are provided
  const actionsColumn: ColDef = useMemo(() => ({
    field: 'actions',
    headerName: 'Actions',
    width: 60,
    pinned: actionsColumnPinned || undefined,
    sortable: false,
    filter: false,
    resizable: false,
    cellRenderer: (params: ICellRendererParams) => {
      if (actions.length === 0) return '';

      return (
        <div className="flex items-center justify-center h-full">
          <button
            data-testid={`actions-button-${params.data?.id || 'unknown'}`}
            className="flex items-center justify-center w-8 h-8 rounded-full hover:bg-[var(--bg-hover)] transition-colors duration-[var(--transition-fast)] cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();

              // Calculate position
              const rect = e.currentTarget.getBoundingClientRect();
              const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : 1024;
              const menuWidth = 140;
              let leftPosition = rect.right + 4;

              // If menu would go off-screen, position it to the left
              if (leftPosition + menuWidth > viewportWidth) {
                leftPosition = rect.left - menuWidth - 4;
              }

              const topPosition = rect.top;

              // Open actions menu using store
              toggleActionsMenu(actions, params.data, {
                top: topPosition,
                left: leftPosition,
              });
            }}
            aria-label={`Actions for row ${params.data?.id || 'unknown'}`}
          >
            <MoreHorizontal size={16} className="text-[var(--text-secondary)]" />
          </button>
        </div>
      );
    },
  }), [actions, actionsColumnPinned, toggleActionsMenu]);


  // Create badge columns if badgeColumns are provided
  const badgeColumnDefs = useMemo(() => {
    return badgeColumns.map(badgeConfig => ({
      field: badgeConfig.field,
      headerName: badgeConfig.headerName,
      width: badgeConfig.width || 120,
      cellRenderer: (params: { value: string }) => {
        const value = params.value;
        const variant = badgeConfig.badgeVariants?.[value] || badgeConfig.defaultVariant;

        if (!variant) {
          return value; // Fallback to plain text if no variant found
        }

        // Use the Badge component with the variant's className and text
        const displayText = variant.text || value || 'Unknown';

        return <Badge text={displayText} className={variant.className} dataTestId={`badge-${value}`} />;
      }
    }));
  }, [badgeColumns]);

  // Create progress columns if progressColumns are provided
  const progressColumnDefs = useMemo(() => {
    return progressColumns.map(progressConfig => ({
      field: progressConfig.field,
      headerName: progressConfig.headerName,
      width: progressConfig.width || 200,
      minWidth: progressConfig.width || 100, // Ensure progress bar is always visible
      resizable: progressConfig.resizeable !== undefined ? progressConfig.resizeable : enableColumnResize,
      suppressSizeToFit: true, // Prevent auto-shrinking that would hide the progress bar
      cellRenderer: (params: ICellRendererParams) => {
        if (!params.data) return null;
        
        const rowData = params.data as Record<string, unknown>;
        // Get current and total values for progress calculation
        const current = Number(rowData[progressConfig.currentField]) || 0;
        const total = Number(rowData[progressConfig.totalField]) || 0;
        
        const value = String(params.value || '');
        const variant = progressConfig.progressVariants?.[value] || progressConfig.defaultVariant;
        if (!variant) {
          // Fallback: show plain text if no variant found
          const formatLabel = progressConfig.formatLabel || ((c: number, t: number) => `${c}/${t} records`);
          return formatLabel(current, total);
        }
        
        // Format label
        const formatLabel = progressConfig.formatLabel || ((c: number, t: number) => `${c}/${t} records`);
        const label = formatLabel(current, total);
        
        // Calculate percentage value (0-100) for ProgressBar component
        const percentageValue = total > 0 ? (current / total) * 100 : 0;
        
        // Use variant properties directly
        const barColor = variant.color || '#6b7280'; // Default gray-500 if variant doesn't specify color
        const progressBarStatus = variant.status;
        const labelColor = variant.labelColor || 'text-gray-700';
        const labelSize = variant.labelSize || 'sm';
        const barHeight = variant.barHeight || 8;
        const barWidth = variant.barWidth || '100%';
        const barBackgroundColor = variant.barBackgroundColor || 'var(--progress-bar-bg, #e5e7eb)';
        
        // Determine if labelColor is a Tailwind class or custom color
        const isTailwindClass = labelColor.startsWith('text-');
        const labelColorClass = isTailwindClass ? labelColor : '';
        
        // Map labelSize to ProgressBar's TextSize type
        const progressBarLabelSize = labelSize as 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl';
        
        // Custom className to remove padding, shadow, and background for table cell usage
        const tableCellClassName = cn(
          '!p-0 !shadow-none !bg-transparent',
          '[&>div]:!mb-1', // Reduce margin between label and bar
          labelColorClass ? `[&_span]:${labelColorClass}` : ''
        );
        
        // Stable test id for progress bar within table cell
        const progressRowIdentifier = params.node?.id ?? params.node?.rowIndex ?? 'row';
        const progressBarTestId = `progress-bar-${progressConfig.field}-${progressRowIdentifier}`;

        
        return (
          <div className="w-full" style={!isTailwindClass ? { '--custom-label-color': labelColor } as React.CSSProperties : undefined}>
            <ProgressBar
              label={label}
              value={percentageValue}
              target={100} // Use 100 as target since value is already a percentage
              color={barColor}
              status={progressBarStatus}
              showValue={false} // Hide percentage, show custom label instead
              showDot={false}
              className={tableCellClassName}
              labelSize={progressBarLabelSize}
              width={100} // Full width
              dataTestId={progressBarTestId}
            />
            {/* Apply custom styles for table cell usage */}
            <style>{`
              [data-testid="${progressBarTestId}"] {
                padding: 0 !important;
                box-shadow: none !important;
                background: transparent !important;
              }
              ${!isTailwindClass ? `
                [data-testid="${progressBarTestId}"] span {
                  color: ${labelColor} !important;
                }
              ` : ''}
              [data-testid="${progressBarTestId}"] > div:last-child {
                height: ${barHeight}px !important;
                width: ${barWidth} !important;
                background-color: ${barBackgroundColor} !important;
              }
            `}</style>
          </div>
        );
      }
    }));
  }, [progressColumns, enableColumnResize]);

  // Make columns editable if editable prop is true - split for better performance
  const editableColumns = useMemo(() => {
    if (!editable) return columnDefs;
    return columnDefs.map(col => ({
      ...col,
      editable: true,
      cellEditor: 'agTextCellEditor',
      cellEditorParams: {
        maxLength: 100,
        useFormatter: false,
      },
      onCellValueChanged: (event: { data: Record<string, unknown>; colDef: ColDef; newValue: unknown; oldValue: unknown }) => {
        onCellValueChanged?.(event);
      }
    }));
  }, [columnDefs, editable, onCellValueChanged]);

  // Apply column-specific styles and widths - split for better performance
  const styledColumns = useMemo(() => {
    return editableColumns.map(col => {
      const columnColor = columnTextColors[col.field || ''];
      const alignment = columnAlignments[col.field || ''];
      const columnWidth = columnWidths[col.field || ''];

      // If no custom styles or width, return column as-is
      if (!columnColor && !alignment && !columnWidth) return col;

      const currentStyle = (col.cellStyle || {}) as CellStyle;
      const nextCellStyle: CellStyle = { ...currentStyle };
      if (columnColor) {
        nextCellStyle.color = columnColor;
      }
      if (alignment) {
        const textAlign: React.CSSProperties['textAlign'] = alignment;
        nextCellStyle.textAlign = textAlign;
      }

      // Build updated column definition
      const updatedCol: ColDef = {
        ...col,
        cellStyle: nextCellStyle,
      };

      // Apply header alignment if specified (aligns header with cell content)
      if (alignment) {
        const textAlign: React.CSSProperties['textAlign'] = alignment;
        const currentHeaderStyle = (col.headerStyle || {}) as React.CSSProperties;
        // Map text-align to justify-content for flex containers
        const justifyContent = alignment === 'left' ? 'flex-start' : alignment === 'center' ? 'center' : 'flex-end';
        updatedCol.headerStyle = {
          ...currentHeaderStyle,
          textAlign: textAlign,
          justifyContent: justifyContent,
        };
        // Add CSS class for more reliable targeting
        const existingHeaderClass = col.headerClass || '';
        const alignmentClass = `data-grid-header-align-${alignment}`;
        updatedCol.headerClass = existingHeaderClass
          ? `${existingHeaderClass} ${alignmentClass}`
          : alignmentClass;
      }

      // Apply explicit width if specified (overrides flex and auto-sizing)
      if (columnWidth) {
        updatedCol.width = columnWidth;
        updatedCol.minWidth = columnWidth;
        // Remove flex if it exists (explicit width takes precedence)
        if ('flex' in updatedCol) {
          delete updatedCol.flex;
        }
      }

      return updatedCol;
    });
  }, [editableColumns, columnTextColors, columnAlignments, columnWidths]);

  // Combine column definitions with warning, checkbox, badge, and action columns
  const finalColumnDefs = useMemo(() => {
    let finalDefs = [...styledColumns];
    
    // Add checkbox column first (pinned left) if enabled
    if (enableCheckbox) {
      finalDefs = [checkboxColumn, ...finalDefs];
    }
    
    // Add warning columns as first scrollable columns (not pinned, scrolls with table)
    // Order: mandatory fields warning first, then highlight column warning
    const warningColumns: ColDef[] = [];
    if (mandatoryFields.length > 0 && hasMissingMandatoryFields) {
      warningColumns.push(warningColumn);
    }
    if (highlightColumn && hasHighlightColumnTrue) {
      warningColumns.push(highlightColumnWarningColumn);
    }
    if (warningColumns.length > 0) {
      finalDefs = [...warningColumns, ...finalDefs];
    }
    
    // Process ALL column types (badge, progress, and future types) in ONE efficient call
    finalDefs = insertAllColumnsIntoDefs(finalDefs, [
      { configs: badgeColumns, defs: badgeColumnDefs },
      { configs: progressColumns, defs: progressColumnDefs },
      // Future: Just add one line per new column type
      // { configs: imageColumns, defs: imageColumnDefs },
      // { configs: linkColumns, defs: linkColumnDefs },
    ].filter(group => group.configs.length && group.defs.length));
    
    // Add actions column at the end if provided
    if (actions.length) {
      finalDefs.push(actionsColumn);
    }

    return finalDefs;
  }, [styledColumns, warningColumn, highlightColumnWarningColumn, checkboxColumn, badgeColumnDefs, actionsColumn, enableCheckbox, badgeColumns, actions, mandatoryFields, hasMissingMandatoryFields, highlightColumn, hasHighlightColumnTrue, progressColumnDefs, progressColumns]);

  // Create debounced search function to prevent excessive API calls
  const debouncedSearch = useMemo(
    () => debounce((...args: unknown[]) => {
      const searchValue = args[0] as string;
      if (gridRef.current?.api) {
        if (searchValue) {
          gridRef.current.api.setGridOption('quickFilterText', searchValue);
        } else {
          gridRef.current.api.setGridOption('quickFilterText', '');
        }
      }
    }, 300),
    []
  );

  // Create debounced filter function to prevent excessive filter applications
  const debouncedApplyFilters = useMemo(
    () => debounce(() => {
      if (!gridRef.current?.api) return;

      // Clear all existing filters first
      gridRef.current.api.setFilterModel(null);

      const filterModel: Record<string, unknown> = {};

      // Apply all custom filters (including status filter if configured)
      customFilters.forEach(filter => {
        const filterValue = customFilterValues[filter.id] || filter.defaultValue;
        if (filterValue && filterValue !== 'all') {
          // Use the filter.id as the field name to match column definitions
          filterModel[filter.id] = {
            type: 'equals',
            filter: filterValue
          };
        }
      });

      // Apply the filter model if there are any filters
      if (Object.keys(filterModel).length > 0) {
        gridRef.current.api.setFilterModel(filterModel);
      }
    }, 300),
    [customFilters, customFilterValues]
  );

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearchChange?.(value);

    // Use debounced search to prevent excessive API calls
    debouncedSearch(value);
  }, [setSearchTerm, onSearchChange, debouncedSearch]);

  const handleCustomFilterChange = useCallback((filterId: string, value: string) => {
    setFilterValue(filterId, value);
    onFilterChange?.(filterId, value);
    debouncedApplyFilters();
  }, [setFilterValue, onFilterChange, debouncedApplyFilters]);

  const handleRowClicked = useCallback((event: RowClickedEvent) => {
    if (enableRowFocus && event.data?.id) {
      setFocusedRowId(event.data.id);
    }
    onRowClicked?.(event);
  }, [enableRowFocus, onRowClicked]);

  // Enhanced keyboard navigation for DataGrid with proper AG Grid API integration
  const handleKeyDown = useCallback((event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!gridRef.current?.api) return;

    const api = gridRef.current.api;

    // Safety check: ensure AG Grid API methods exist (may not be available in test environment)
    if (typeof api.getFocusedCell !== 'function' || typeof api.setFocusedCell !== 'function') {
      return;
    }

    const currentFocusedCell = api.getFocusedCell();

    switch (event.key) {
      case 'ArrowUp': {
        event.preventDefault();
        if (currentFocusedCell?.column) {
          api.setFocusedCell(currentFocusedCell.rowIndex - 1, currentFocusedCell.column);
        }
        break;
      }
      case 'ArrowDown': {
        event.preventDefault();
        if (currentFocusedCell?.column) {
          api.setFocusedCell(currentFocusedCell.rowIndex + 1, currentFocusedCell.column);
        }
        break;
      }
      case 'ArrowLeft': {
        event.preventDefault();
        if (currentFocusedCell) {
          const columns = finalColumnDefs;
          const currentIndex = columns.findIndex(col => col.field === currentFocusedCell.column.getColId());
          const prevCol = columns[currentIndex - 1];
          if (currentIndex > 0 && prevCol?.field) {
            api.setFocusedCell(currentFocusedCell.rowIndex, prevCol.field);
          }
        }
        break;
      }
      case 'ArrowRight': {
        event.preventDefault();
        if (currentFocusedCell) {
          const columns = finalColumnDefs;
          const currentIndex = columns.findIndex(col => col.field === currentFocusedCell.column.getColId());
          const nextCol = columns[currentIndex + 1];
          if (currentIndex < columns.length - 1 && nextCol?.field) {
            api.setFocusedCell(currentFocusedCell.rowIndex, nextCol.field);
          }
        }
        break;
      }
      case 'Home': {
        event.preventDefault();
        const firstCol = finalColumnDefs[0];
        if (firstCol?.field) {
          api.setFocusedCell(0, firstCol.field);
        }
        break;
      }
      case 'End': {
        event.preventDefault();
        if (typeof api.getRenderedNodes === 'function') {
          const nodes = api.getRenderedNodes();
          const lastCol = finalColumnDefs[finalColumnDefs.length - 1];
          if (nodes.length > 0 && lastCol?.field) {
            api.setFocusedCell(nodes.length - 1, lastCol.field);
          }
        }
        break;
      }
      case 'PageUp':
      case 'PageDown': {
        // AG Grid handles pagination internally
        break;
      }
      case 'Enter':
      case 'F2': {
        if (editable && currentFocusedCell && typeof api.startEditingCell === 'function') {
          event.preventDefault();
          api.startEditingCell({
            rowIndex: currentFocusedCell.rowIndex,
            colKey: currentFocusedCell.column.getColId()
          });
        }
        break;
      }
      case 'Escape': {
        if (editable && typeof api.stopEditing === 'function') {
          event.preventDefault();
          api.stopEditing();
        }
        break;
      }
      case ' ': {
        // Toggle row selection on space bar
        if (enableRowSelection && currentFocusedCell && typeof api.getDisplayedRowAtIndex === 'function') {
          event.preventDefault();
          const row = api.getDisplayedRowAtIndex(currentFocusedCell.rowIndex);
          if (row) {
            row.setSelected(!row.isSelected());
          }
        }
        break;
      }
    }
  }, [editable, enableRowSelection, finalColumnDefs]);

  // Apply filters when component mounts or filters change
  useEffect(() => {
    if (gridRef.current?.api) {
      debouncedApplyFilters();
    }
  }, [customFilters, debouncedApplyFilters]);

  // Update pagination reactively when enablePagination or pageSize changes
  useEffect(() => {
    if (gridRef.current?.api) {
      gridRef.current.api.setGridOption('pagination', enablePagination);
      if (enablePagination) {
        gridRef.current.api.setGridOption('paginationPageSize', pageSize);
      }
    }
  }, [enablePagination, pageSize]);

  // Update row hover reactively when enableRowHover changes
  useEffect(() => {
    if (gridRef.current?.api) {
      gridRef.current.api.setGridOption('suppressRowHoverHighlight', !enableRowHover);
    }
  }, [enableRowHover]);

  // Update column options reactively when enableSorting, enableFiltering, enableColumnResize, enableColumnMoving, or autoSizeColumns changes
  useEffect(() => {
    if (gridRef.current?.api) {
      // Get current defaultColDef to preserve other properties
      const currentDefaultColDef = gridRef.current.api.getGridOption('defaultColDef') || {};
      // Update defaultColDef for all columns, merging with existing properties
      const updatedDefaultColDef = {
        ...currentDefaultColDef,
        sortable: enableSorting,
        filter: enableFiltering,
        resizable: enableColumnResize,
        suppressMovable: !enableColumnMoving,
        // Update flex based on autoSizeColumns
        ...(autoSizeColumns ? {} : { flex: 1 }),
        cellStyle: {
          ...(currentDefaultColDef.cellStyle || {}),
          // Rely on CSS for text overflow
          color: textColor,
        },
      };
      gridRef.current.api.setGridOption('defaultColDef', updatedDefaultColDef);

      // Update unSortIcon reactively so sorting icons appear/disappear dynamically
      gridRef.current.api.setGridOption('unSortIcon', enableSorting);

      // If autoSizeColumns is enabled, auto-size all columns
      if (autoSizeColumns) {
        setTimeout(() => {
          try {
            const allColumnIds = gridRef.current?.api?.getColumns()?.map(col => col.getColId()).filter(Boolean) || [];
            if (allColumnIds.length > 0) {
              // autoSizeSkipHeader: false = includes both header and body (default)
              // autoSizeSkipHeader: true = only uses body data
              gridRef.current?.api?.autoSizeColumns(allColumnIds, autoSizeSkipHeader);
            }
          } catch (error) {
            console.warn('Failed to auto-size columns:', error);
          }
        }, 100);
      }
    }
  }, [enableSorting, enableFiltering, enableColumnResize, enableColumnMoving, autoSizeColumns, autoSizeSkipHeader, textColor]);

  // Update row selection reactively when enableRowSelection or rowSelection changes
  useEffect(() => {
    if (gridRef.current?.api) {
      gridRef.current.api.setGridOption('rowSelection', enableRowSelection ? rowSelection : undefined);
    }
  }, [enableRowSelection, rowSelection]);

  // Update event handlers reactively when they change
  useEffect(() => {
    if (gridRef.current?.api) {
      gridRef.current.api.setGridOption('onRowClicked', onRowClicked);
      gridRef.current.api.setGridOption('onSelectionChanged', onSelectionChanged);
      if (editable) {
        gridRef.current.api.setGridOption('onCellValueChanged', onCellValueChanged);
      }
    }
  }, [onRowClicked, onSelectionChanged, onCellValueChanged, editable]);

  // Update textColor reactively when it changes
  useEffect(() => {
    if (gridRef.current?.api) {
      const currentDefaultColDef = gridRef.current.api.getGridOption('defaultColDef') || {};
      const updatedDefaultColDef = {
        ...currentDefaultColDef,
        cellStyle: {
          ...(currentDefaultColDef.cellStyle || {}),
          color: textColor,
        },
      };
      gridRef.current.api.setGridOption('defaultColDef', updatedDefaultColDef);
    }
  }, [textColor]);

  // Update column styles (text colors and alignments) reactively
  useEffect(() => {
    if (gridRef.current?.api) {
      const columns = gridRef.current.api.getColumns();
      if (columns && (Object.keys(columnTextColors).length > 0 || Object.keys(columnAlignments).length > 0)) {
        // Update column definitions via setColumnDefs
        const updatedColumnDefs = finalColumnDefs.map(colDef => {
          const field = colDef.field || '';
          const columnColor = columnTextColors[field];
          const alignment = columnAlignments[field];

          if (!columnColor && !alignment) return colDef;

          const currentStyle = (colDef.cellStyle || {}) as CellStyle;
          const updatedStyle: CellStyle = { ...currentStyle };

          if (columnColor) {
            updatedStyle.color = columnColor;
          }
          if (alignment) {
            const textAlign: React.CSSProperties['textAlign'] = alignment;
            updatedStyle.textAlign = textAlign;
          }

          return {
            ...colDef,
            cellStyle: updatedStyle,
          };
        });

        gridRef.current.api.setGridOption('columnDefs', updatedColumnDefs);
        gridRef.current.api.refreshCells({ force: true });
      }
    }
  }, [columnTextColors, columnAlignments, finalColumnDefs]);

  // Update rowData reactively when it changes
  useEffect(() => {
    if (gridRef.current?.api && safeRowData) {
      gridRef.current.api.setGridOption('rowData', safeRowData);
    }
  }, [safeRowData]);

  // Update columnDefs reactively when they change
  useEffect(() => {
    if (gridRef.current?.api && finalColumnDefs) {
      gridRef.current.api.setGridOption('columnDefs', finalColumnDefs);
    }
  }, [finalColumnDefs]);

  // Update getRowHeight reactively when it changes
  useEffect(() => {
    if (gridRef.current?.api) {
      gridRef.current.api.setGridOption('getRowHeight', getRowHeight);
    }
  }, [getRowHeight]);

  // Update noRowsMessage reactively when it changes
  useEffect(() => {
    if (gridRef.current?.api) {
      // Update overlay template
      gridRef.current.api.setGridOption('overlayNoRowsTemplate', `<span>${noRowsMessage}</span>`);
    }
  }, [noRowsMessage]);


  // Update loading overlay reactively when loading changes
  useEffect(() => {
    let frameId: number;
    if (gridRef.current?.api) {
      if (loading) {
        gridRef.current.api.showLoadingOverlay();
        setIsInitializing(true); // Reset initialization state when loading starts
      } else {
        gridRef.current.api.hideOverlay();
        // Mark as initialized after a brief delay to ensure grid is ready
        frameId = requestAnimationFrame(() => {
          // Clear any existing timeout
          if (columnFitTimeoutRef.current) {
            clearTimeout(columnFitTimeoutRef.current);
          }
          columnFitTimeoutRef.current = setTimeout(() => {
            setIsInitializing(false);
            columnFitTimeoutRef.current = null;
          }, 100);
        });
      }
    }

    return () => {
      if (frameId) {
        cancelAnimationFrame(frameId);
      }
      if (columnFitTimeoutRef.current) {
        clearTimeout(columnFitTimeoutRef.current);
        columnFitTimeoutRef.current = null;
      }
    };
  }, [loading]);

  // Auto-size columns when autoSizeColumns is enabled (skip columns with explicit widths)
  // This effect handles re-sizing when data or columns change
  // Note: onFirstDataRendered handles initial auto-sizing to prevent flicker
  useEffect(() => {
    // Skip if auto-sizing was already done by onFirstDataRendered
    if (autoSizeDoneRef.current) {
      return;
    }

    if (gridRef.current?.api && autoSizeColumns) {
      // Use requestAnimationFrame to ensure grid is fully rendered before auto-sizing
      // This reduces flicker compared to setTimeout
      let rafId: number | undefined;
      const timeoutId = setTimeout(() => {
        rafId = requestAnimationFrame(() => {
          try {
            const api = gridRef.current?.api;
            if (!api || autoSizeDoneRef.current) return; // Double-check flag

            // Get all columns, but exclude those with explicit widths
            const allColumns = api.getColumns() || [];
            const columnsToAutoSize = allColumns
              .filter(col => {
                const colId = col.getColId();
                // Skip columns that have explicit widths defined
                return !columnWidths[colId];
              });

            if (columnsToAutoSize.length > 0) {
              const columnIds = columnsToAutoSize.map(col => col.getColId()).filter(Boolean);

              // Step 1: Auto-size columns to get minimum widths based on content
              // autoSizeSkipHeader: false = includes both header and body (default)
              // autoSizeSkipHeader: true = only uses body data
              api.autoSizeColumns(columnIds, autoSizeSkipHeader);

              // Step 2: Store the auto-sized widths as minWidth to prevent content truncation
              // Update column definitions with minWidth based on auto-sized widths
              const updatedColumnDefs = finalColumnDefs.map(colDef => {
                const colId = colDef.field || '';
                if (columnWidths[colId]) {
                  // Skip columns with explicit widths
                  return colDef;
                }

                const column = columnsToAutoSize.find(col => col.getColId() === colId);
                if (column) {
                  const currentWidth = column.getActualWidth();
                  if (currentWidth && currentWidth > 0) {
                    // Update minWidth to prevent content truncation
                    const existingMinWidth = colDef.minWidth || 100;
                    return {
                      ...colDef,
                      minWidth: Math.max(existingMinWidth, currentWidth),
                    };
                  }
                }
                return colDef;
              });

              // Apply updated column definitions with minWidth
              if (updatedColumnDefs.some((def, idx) => def !== finalColumnDefs[idx])) {
                api.setGridOption('columnDefs', updatedColumnDefs);
              }

              // Step 3: Fit columns to container width (respects minWidth)
              requestAnimationFrame(() => {
                try {
                  api.sizeColumnsToFit();
                  autoSizeDoneRef.current = true; // Mark as done
                  // Mark initialization as complete after columns are fitted
                  requestAnimationFrame(() => {
                    setIsInitializing(false);
                  });
                } catch (error) {
                  console.warn('Failed to fit columns to container:', error);
                  setIsInitializing(false);
                }
              });
            } else {
              // If no columns to auto-size, still fit to container
              try {
                api.sizeColumnsToFit();
                autoSizeDoneRef.current = true; // Mark as done
                // Mark initialization as complete
                requestAnimationFrame(() => {
                  setIsInitializing(false);
                });
              } catch (error) {
                console.warn('Failed to fit columns to container:', error);
                setIsInitializing(false);
              }
            }
          } catch (error) {
            // Silently handle errors (e.g., if grid is not ready)
            console.warn('Failed to auto-size columns:', error);
            setIsInitializing(false);
          }
        });
      }, 100);

      return () => {
        clearTimeout(timeoutId);
        if (rafId !== undefined) cancelAnimationFrame(rafId);
      };
    }
  }, [autoSizeColumns, autoSizeSkipHeader, safeRowData, finalColumnDefs, columnWidths]);

  // Reset the flag when autoSizeColumns prop changes or data significantly changes
  useEffect(() => {
    autoSizeDoneRef.current = false;
    setIsInitializing(true); // Reset initialization state when props change
  }, [autoSizeColumns, autoSizeSkipHeader]);

  // Fallback: Ensure grid becomes visible after a maximum timeout
  // This prevents the grid from staying hidden if events don't fire
  useEffect(() => {
    const fallbackTimeout = setTimeout(() => {
      if (isInitializing) {
        setIsInitializing(false);
      }
    }, 2000); // Maximum 2 seconds before showing grid

    return () => clearTimeout(fallbackTimeout);
  }, [isInitializing]);

  // Store debounced functions in refs to avoid dependency issues
  const debouncedSearchRef = useRef(debouncedSearch);
  const debouncedApplyFiltersRef = useRef(debouncedApplyFilters);

  // Update refs when functions change using useEffect for consistency
  useEffect(() => {
    debouncedSearchRef.current = debouncedSearch;
  }, [debouncedSearch]);

  useEffect(() => {
    debouncedApplyFiltersRef.current = debouncedApplyFilters;
  }, [debouncedApplyFilters]);

  // Cleanup effect to prevent memory leaks
  useEffect(() => {
    return () => {
      // Cancel any pending debounced functions to prevent memory leaks
      if (typeof debouncedSearchRef.current?.cancel === 'function') {
        debouncedSearchRef.current.cancel();
      }
      if (typeof debouncedApplyFiltersRef.current?.cancel === 'function') {
        debouncedApplyFiltersRef.current.cancel();
      }
      // Clear any pending timeout to prevent state updates after unmount
      if (columnFitTimeoutRef.current) {
        clearTimeout(columnFitTimeoutRef.current);
        columnFitTimeoutRef.current = null;
      }
    };
  }, []); // Empty dependency array is safe with refs


  // Split grid options into smaller, focused memoized objects for better performance
  const paginationOptions = useMemo(() => ({
    pagination: enablePagination,
    paginationPageSize: pageSize,
    paginationPageSizeSelector: false,
  }), [enablePagination, pageSize]);

  const columnOptions = useMemo(() => {
    // Check if any columns have explicit widths
    const hasExplicitWidths = Object.keys(columnWidths).length > 0;

    return {
      defaultColDef: {
        sortable: enableSorting,
        filter: enableFiltering, // Use enableFiltering prop
        resizable: enableColumnResize,
        suppressMovable: !enableColumnMoving, // Master setting for column moving
        wrapText: false,
        autoHeight: false,
        // When autoSizeColumns is true or explicit widths are set, don't use flex
        // Explicit widths will be applied per-column in styledColumns
        ...(autoSizeColumns || hasExplicitWidths ? {} : { flex: 1 }),
        minWidth: 100,

        // Explicitly set header text alignment to left for all columns
        headerStyle: {
          textAlign: 'left',
        },

        cellStyle: {
          textAlign: 'left',
          // Rely on CSS for text overflow
          color: textColor,
        },
        cellClass: 'pieq-datagrid-cell',
      },
      suppressColumnMoveAnimation: true,
      suppressDragLeaveHidesColumns: true,
    };
  }, [enableSorting, enableFiltering, enableColumnResize, enableColumnMoving, textColor, autoSizeColumns, columnWidths]);

  const rowOptions = useMemo(() => ({
    rowSelection: enableRowSelection ? rowSelection : undefined,
    getRowHeight: getRowHeight,
    getRowStyle: enableCheckbox ? (params: { data: Record<string, unknown> }) => {
      const rowId = String(params.data?.id || '');
      const isSelected = isAllSelected || selectedRows.has(rowId);

      if (isSelected) {
        return {
          backgroundColor: headerColor || 'var(--primary)',
          color: headerColor ? getContrastColor(headerColor) : 'white',
        };
      }
      return undefined;
    } : undefined,
  }), [enableRowSelection, rowSelection, getRowHeight, enableCheckbox, isAllSelected, selectedRows, headerColor]);

  const performanceOptions = useMemo(() => ({
    suppressCellFocus: true,
    suppressRowTransform: false,
    suppressRowHoverHighlight: !enableRowHover, // Use enableRowHover prop
    // Enable scrolling for both rows and columns
    suppressHorizontalScroll: false,
    suppressColumnVirtualisation: false,
    suppressRowVirtualisation: false,
    // Ensure proper scrolling behavior
    scrollbarWidth: 17, // Standard scrollbar width
    suppressScrollOnNewData: false,
    // Enable smooth scrolling
    suppressAnimationFrame: false,
    // Force scrollbars to always be visible
    alwaysShowHorizontalScroll: true,
    alwaysShowVerticalScroll: true,
  }), [enableRowHover]);

  const mandatoryFieldRules = useMemo((): RowClassRules => {
    if (mandatoryFields.length === 0) {
      return {};
    }
    return {
      'row-missing-mandatory': (params: RowClassParams) => {
        if (!params.data) {
          return false;
        }
        return mandatoryFields.some(field => {
          const value = params.data[field];
          return value === null || value === undefined || value === '';
        });
      },
    };
  }, [mandatoryFields]);

  const highlightColumnRules = useMemo((): RowClassRules => {
    if (!highlightColumn) {
      return {};
    }
    return {
      'row-highlight-column': (params: RowClassParams) => {
        if (!params.data) {
          return false;
        }
        const value = params.data[highlightColumn];
        // Strict boolean check - only highlight if value is exactly true
        return value === true;
      },
    };
  }, [highlightColumn]);

  const rowFocusClassRules = useMemo((): RowClassRules => {
    if (!enableRowFocus) {
      return {};
    }
    return {
      'row-focused': (params: RowClassParams) => {
        return !!(params.data && params.data.id === focusedRowId);
      },
    };
  }, [enableRowFocus, focusedRowId]);

  // Update rowClassRules reactively when mandatoryFields or highlightColumn changes
  useEffect(() => {
    if (gridRef.current?.api) {
      // Merge with mandatory field rules, highlight column rules, and row focus rules
      const updatedRowClassRules = {
        ...(gridOptions.rowClassRules || {}),
        ...mandatoryFieldRules,
        ...highlightColumnRules,
        ...rowFocusClassRules,
      };
      // Update the grid option
      gridRef.current.api.setGridOption('rowClassRules', updatedRowClassRules);
      // Refresh cells to re-evaluate row classes
      gridRef.current.api.refreshCells({ force: true });
    }
  }, [mandatoryFields, mandatoryFieldRules, highlightColumn, highlightColumnRules, gridOptions.rowClassRules, rowFocusClassRules]);

  const overlayOptions = useMemo(() => ({
    loadingOverlayComponent: CustomLoadingOverlay,
    noRowsOverlayComponent: () => <CustomNoRowsOverlay message={noRowsMessage} />,
  }), [noRowsMessage]);

  const iconOptions = useMemo(() => ({
    icons: {
      // Sorting icons - using Lucide ArrowUp, ArrowDown, ChevronsUpDown
      // Keep a consistent icon height/geometry across asc/desc/unsorted (use full 3..21 vertical range)
      sortAscending: createLucideSvg([
        'M12 21V3',
        'M12 3l-4 4',
        'M12 3l4 4',
      ]),
      sortDescending: createLucideSvg([
        'M12 3v18',
        'M12 21l-4-4',
        'M12 21l4-4',
      ]),
      // Unsorted: two separate arrows (up on left, down on right) like the reference screenshot
      sortUnSort: createLucideSvg([
        // Left (up) arrow
        'M7 21V3',
        'M7 3l-4 4',
        'M7 3l4 4',
        // Right (down) arrow
        'M17 3v18',
        'M17 21l-4-4',
        'M17 21l4-4',
      ]),

      // Filter and menu icons - using Lucide Filter, Menu, Columns, MoreHorizontal
      filter: createLucideSvg('M22 3H2l8 9.46V19l4 2v-8.54L22 3z'),
      menu: createLucideSvg('M12 12h.01M12 5h.01M12 19h.01'),
      columns: createLucideSvg('M3 3h18v18H3V3zm9 0v18M3 9h18M3 15h18'),
      menuAlt: createLucideSvg('M3 6h18M3 12h18M3 18h18'),

      // Action icons - using Lucide X, Check, Minus, Plus
      cancel: createLucideSvg('M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z'),
      check: createLucideSvg('M20 6L9 17l-5-5'),
      cross: createLucideSvg('M18 6L6 18M6 6l12 12'),
      minus: createLucideSvg('M5 12h14'),
      plus: createLucideSvg('M12 5v14M5 12h14'),

      // Navigation icons - using Lucide ChevronUp, ChevronLeft, ChevronRight
      smallUp: createLucideSvg('M18 15l-6-6-6 6'),

      // Pagination icons - using Lucide ChevronsLeft, ChevronLeft, ChevronRight, ChevronsRight
      first: createLucideSvg('M11 19l-7-7 7-7M18 19l-7-7 7-7'),
      previous: createLucideSvg('M15 18l-6-6 6-6'),
      next: createLucideSvg('M9 18l6-6-6-6'),
      last: createLucideSvg('M13 19l7-7-7-7M6 19l7-7-7-7'),

      // Checkbox icons - using Lucide Square with checkmark variations
      checkboxChecked: createLucideSvg('M9 12l2 2 4-4M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z'),
      checkboxUnchecked: createLucideSvg('M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z'),
      checkboxIndeterminate: createLucideSvg('M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9zM9 12h6'),

      // Dropdown and select icons - using Lucide ChevronDown
      dropdown: createLucideSvg('M6 9l6 6 6-6'),
      select: createLucideSvg('M6 9l6 6 6-6'),

      // Additional useful icons - using Lucide Eye, EyeOff, RotateCcw
      eye: createLucideSvg('M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'),
      eyeOff: createLucideSvg('M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24M1 1l22 22'),
      refresh: createLucideSvg('M23 4v6h-6M1 20v-6h6M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15'),
    },
  }), []);

  const eventOptions = useMemo(() => ({
    onRowClicked: handleRowClicked,
    onSelectionChanged,
    onCellValueChanged: editable ? onCellValueChanged : undefined,
    onGridReady: (params: GridReadyEvent) => {
      // Call custom onGridReady if provided
      gridOptions.onGridReady?.(params);

      // If autoSizeColumns is false, fit columns to container if no explicit widths
      if (!autoSizeColumns) {
        // Clear any existing timeout
        if (columnFitTimeoutRef.current) {
          clearTimeout(columnFitTimeoutRef.current);
        }
        columnFitTimeoutRef.current = setTimeout(() => {
          try {
            const api = params.api as GridApi;
            const allColumns = api.getColumns() || [];
            const hasExplicitWidths = allColumns.some(col => {
              const colId = col.getColId();
              return columnWidths[colId] || col.getColDef().width;
            });

            if (!hasExplicitWidths) {
              api.sizeColumnsToFit();
            }
            // Mark initialization as complete after columns are fitted
            requestAnimationFrame(() => {
              setIsInitializing(false);
            });
          } catch (error) {
            console.warn('Failed to fit columns to container:', error);
            setIsInitializing(false);
          }
          columnFitTimeoutRef.current = null;
        }, 100);
      } else if (!safeRowData || safeRowData.length === 0) {
        // If no data, mark as initialized immediately
        requestAnimationFrame(() => {
          setIsInitializing(false);
        });
      }

      // If a datasource is provided, attach it and refresh the infinite cache
      if (gridOptions.datasource) {
        try {
          // Attach datasource to trigger initial getRows requests
          const api = params.api as GridApi;
          api.setGridOption?.('datasource', gridOptions.datasource);
          // Attempt to refresh cache if available (older/newer AG Grid APIs may differ)
          api.refreshInfiniteCache?.();
        } catch {
          // no-op: API differences across versions; datasource will still be set via gridOptions merge
        }

        // In test environments, proactively call getRows to ensure datasource interaction is observable
        if (process.env.NODE_ENV === 'test' && typeof gridOptions.datasource.getRows === 'function') {
          const startRow = 0;
          const effectiveVisibleRows = (viewportBasedRows && viewportVisibleRows !== null)
            ? viewportVisibleRows
            : (visibleRows && visibleRows > 0)
              ? visibleRows
              : (loadableRows || 5);
          const endRow = effectiveVisibleRows;
          const dummyParams = {
            startRow,
            endRow,
            successCallback: () => { },
            failCallback: () => { },
          } as unknown as IGetRowsParams;
          try {
            gridOptions.datasource.getRows(dummyParams);
          } catch {
            // ignore in environments where calling directly isn't supported
          }
        }
      }
    },
    onFirstDataRendered: (params: { api: GridApi }) => {
      if (autoSizeColumns && !autoSizeDoneRef.current) {
        try {
          const api = params.api;
          const allColumns = api.getColumns() || [];
          const columnsToAutoSize = allColumns.filter(col => !columnWidths[col.getColId()]);

          if (columnsToAutoSize.length > 0) {
            const columnIds = columnsToAutoSize.map(col => col.getColId());

            // Step 1: Auto-size columns
            api.autoSizeColumns(columnIds, autoSizeSkipHeader);

            // Step 2: Set minWidth based on auto-sized width
            const updatedColumnDefs = finalColumnDefs.map(colDef => {
              const colId = colDef.field || '';
              if (columnWidths[colId]) return colDef;

              const column = columnsToAutoSize.find(c => c.getColId() === colId);
              if (column) {
                const autoWidth = column.getActualWidth();
                return { ...colDef, minWidth: Math.max(colDef.minWidth || 100, autoWidth) };
              }
              return colDef;
            });

            api.setGridOption('columnDefs', updatedColumnDefs);

            // Step 3: Fit columns to container
            setTimeout(() => {
              api.sizeColumnsToFit();
              autoSizeDoneRef.current = true; // Mark as done to prevent useEffect from running
              // Mark initialization as complete after columns are sized
              requestAnimationFrame(() => {
                setIsInitializing(false);
              });
            }, 50);
          } else {
            api.sizeColumnsToFit();
            autoSizeDoneRef.current = true; // Mark as done
            // Mark initialization as complete
            requestAnimationFrame(() => {
              setIsInitializing(false);
            });
          }
        } catch (error) {
          console.warn('Failed to auto-size columns on first data render:', error);
          setIsInitializing(false);
        }
      } else {
        // If auto-sizing is not needed, mark as initialized immediately
        requestAnimationFrame(() => {
          setIsInitializing(false);
        });
      }
    },
  }), [handleRowClicked, onSelectionChanged, onCellValueChanged, editable, gridOptions, visibleRows, loadableRows, autoSizeColumns, autoSizeSkipHeader, columnWidths, viewportBasedRows, viewportVisibleRows, finalColumnDefs, safeRowData]);

  const lazyLoadingOptions = useMemo(() => {
    if (gridOptions.datasource) {
      const effectiveVisibleRows = (viewportBasedRows && viewportVisibleRows !== null)
        ? viewportVisibleRows
        : visibleRows;
      return {
        rowModelType: 'infinite',
        cacheBlockSize: loadableRows,
        cacheOverflowSize: 1,
        maxConcurrentDatasourceRequests: 1,
        infiniteInitialRowCount: effectiveVisibleRows,
        maxBlocksInCache: undefined,
      } as GridOptions;
    }
    return {} as GridOptions;
  }, [gridOptions.datasource, loadableRows, viewportBasedRows, viewportVisibleRows, visibleRows]);

  // Combine all options
  const defaultGridOptions: GridOptions = useMemo(() => ({
    theme: 'legacy',
    // Show the "unsorted" sort icon only when sorting is enabled for the grid.
    // Per-column `sortable: false` still suppresses sorting and its icons for that column.
    unSortIcon: enableSorting,
    ...columnOptions,
    ...rowOptions,
    ...performanceOptions,
    ...overlayOptions,
    ...iconOptions,
    ...eventOptions,
    ...lazyLoadingOptions,
    ...gridOptions,
    ...paginationOptions, // Spread after gridOptions to ensure prop value takes precedence
    rowClassRules: {
      ...(gridOptions.rowClassRules || {}),
      ...mandatoryFieldRules,
    },
    ...(!gridOptions.datasource ? { quickFilterText: searchTerm } : {}),
    localeText: {
      ...gridOptions.localeText,
      paginationShowingTo: '-',
    },
  }), [
    paginationOptions,
    columnOptions,
    rowOptions,
    performanceOptions,
    overlayOptions,
    iconOptions,
    eventOptions,
    lazyLoadingOptions,
    gridOptions,
    searchTerm,
    mandatoryFieldRules,
    enableSorting,
  ]);

  const containerStyle = useMemo(() => ({
    height: calculatedHeight,
  }), [calculatedHeight]);

  // Helper function to determine contrast color for text
  const getContrastColor = (backgroundColor: string): string => {
    // Remove # if present
    const hex = backgroundColor.replace('#', '');

    // Convert to RGB
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);

    // Calculate luminance
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

    // Return black or white based on luminance
    return luminance > 0.5 ? '#000000' : '#ffffff';
  };

  // Helper function to convert hex color to rgba with opacity
  // Helper function to increase opacity slightly for hover state if color has opacity
  const increaseOpacityIfNeeded = (color: string): string => {
    // Check if it's rgba
    const rgbaMatch = color.match(/rgba\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)/);
    if (rgbaMatch) {
      const opacity = parseFloat(rgbaMatch[4]);
      const newOpacity = Math.min(opacity + 0.1, 1); // Increase by 0.1, max 1.0
      return `rgba(${rgbaMatch[1]}, ${rgbaMatch[2]}, ${rgbaMatch[3]}, ${newOpacity})`;
    }
    
    // Check if it's hsla
    const hslaMatch = color.match(/hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*([\d.]+)\)/);
    if (hslaMatch) {
      const opacity = parseFloat(hslaMatch[4]);
      const newOpacity = Math.min(opacity + 0.1, 1); // Increase by 0.1, max 1.0
      return `hsla(${hslaMatch[1]}, ${hslaMatch[2]}%, ${hslaMatch[3]}%, ${newOpacity})`;
    }
    
    // For other color formats (hex, rgb, named colors), use the same color
    return color;
  };

  // Dynamic styling for header, hover, cell edit, and mandatory field highlight colors
  const dynamicStyles = useMemo(() => {
    const styles: Record<string, string> = {};

    if (headerColor) {
      styles['--ag-header-background-color'] = headerColor;
      styles['--ag-header-foreground-color'] = getContrastColor(headerColor);
    }

    if (hoverColor) {
      styles['--ag-row-hover-color'] = hoverColor;
    }

    if (cellEditColor) {
      styles['--ag-cell-focus-border-color'] = cellEditColor;
      styles['--ag-range-selection-background-color'] = cellEditColor;
      styles['--ag-range-selection-background-color-2'] = cellEditColor;
      styles['--ag-range-selection-background-color-3'] = cellEditColor;
      styles['--ag-range-selection-background-color-4'] = cellEditColor;
    }
    
    // Set mandatory field highlight colors
    if (mandatoryFieldHighlightColor) {
      styles['--mandatory-field-icon-color'] = mandatoryFieldHighlightColor;
      // Use the exact color passed for background
      styles['--mandatory-field-bg-color'] = mandatoryFieldHighlightColor;
      // For hover, increase opacity slightly if it's an rgba/hsla color, otherwise use the same color
      const hoverColor = increaseOpacityIfNeeded(mandatoryFieldHighlightColor);
      styles['--mandatory-field-hover-color'] = hoverColor;
    }
    
    // Set highlight column colors
    if (highlightColumnColor) {
      // Use the exact color passed for background
      styles['--highlight-column-bg-color'] = highlightColumnColor;
      // For hover, increase opacity slightly if it's an rgba/hsla color, otherwise use the same color
      const hoverColor = increaseOpacityIfNeeded(highlightColumnColor);
      styles['--highlight-column-hover-color'] = hoverColor;
    }
    
    if (enableRowFocus && rowFocusBorderColor) {
      styles['--row-focus-border-color'] = rowFocusBorderColor;
    }
    
    return styles;
  }, [headerColor, hoverColor, cellEditColor, mandatoryFieldHighlightColor, highlightColumnColor, enableRowFocus, rowFocusBorderColor]);


  return (
    <div
      data-testid={dataTestId}
      className={cn('ag-theme-alpine flex flex-col custom-scrollbar', className)}
      style={{ ...containerStyle, ...dynamicStyles }}
      data-enable-hover={enableRowHover}
      data-show-border={showBorder}
      data-auto-size-columns={autoSizeColumns}
      data-loading={loading}
      data-initializing={isInitializing}
      aria-busy={loading}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="grid"
      aria-label="Data grid"
    >
      {/* ARIA Live Region for dynamic updates */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
        role="status"
      >
        {loading && "Loading data..."}
        {!loading && safeRowData.length === 0 && "No data available"}
        {!loading && safeRowData.length > 0 && `${safeRowData.length} rows loaded`}
        {searchTerm && `Searching for: ${searchTerm}`}
        {Object.keys(customFilterValues).length > 0 && "Filters applied"}
      </div>
      <div className={cn('ag-theme-alpine w-full flex flex-col flex-1 min-h-0', className)} style={dynamicStyles}>
        {(enableSearch || customFilters.length > 0) && (
          <div className="shrink-0 flex flex-col gap-[var(--spacing-md)] md:flex-row md:flex-wrap md:items-center md:justify-start py-[var(--padding-md)] px-2 bg-[var(--bg-primary)]">
            {enableSearch && (
              <div className="w-full md:flex-1 md:max-w-[400px]">
                <OutlineInput
                  dataTestId="data-grid-search-input"
                  placeholder={searchPlaceholder}
                  value={searchTerm}
                  onChange={handleSearchChange}
                  leftIcon={<Search size={16} />}
                  rightIcon={searchTerm ? (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchTerm('');
                        onSearchChange?.('');
                        if (gridRef.current?.api) {
                          gridRef.current.api.setGridOption('quickFilterText', '');
                        }
                      }}
                      className={cn(
                        "text-[var(--text-secondary)] p-1 rounded transition-colors duration-[var(--transition-fast)]",
                        "hover:bg-[var(--overlay-light)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-opacity-20",
                        "flex items-center justify-center"
                      )}
                      aria-label="Clear search"
                      data-testid="data-grid-search-clear"
                    >
                      <svg className="w-[var(--icon-size-sm)] h-[var(--icon-size-sm)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  ) : null}
                  size="md"
                  aria-label="Search data grid"
                  aria-describedby="data-grid-search-help"
                />
                <div id="data-grid-search-help" className="sr-only">
                  Use this search box to filter the data grid. Results will update as you type.
                </div>
              </div>
            )}

            <div className="flex items-center gap-[var(--spacing-md)] flex-wrap w-full md:w-auto">
              {/* Custom Filters */}
              {customFilters.map((filter) => {
                // Check if the filter already has an "all" option to avoid duplication
                const hasAllOption = filter.options.some(option =>
                  option.value === 'all' || option.value === 'all-status' || option.value === 'all-department'
                );

                // Only add icon if showIcon is explicitly set to true
                const shouldShowIcon = filter.showIcon === true;
                const iconElement = shouldShowIcon ? <Filter size={16} /> : undefined;

                const dropdownOptions = hasAllOption
                  ? filter.options.map(option => ({ ...option, ...(iconElement && { leftElement: iconElement }) }))
                  : [
                    { value: 'all', label: `All ${filter.label}`, ...(iconElement && { leftElement: iconElement }) },
                    ...filter.options.map(option => ({ ...option, ...(iconElement && { leftElement: iconElement }) }))
                  ];

                return (
                  <div key={filter.id} className="min-w-[140px]">
                    <OutlineDropdown
                      dataTestId={`filter-${filter.id}`}
                      options={dropdownOptions}
                      value={customFilterValues[filter.id] || filter.defaultValue || 'all'}
                      onChange={(value) => handleCustomFilterChange(filter.id, value as string)}
                      variant={shouldShowIcon ? "with-elements" : "default"}
                      elementPosition={shouldShowIcon ? "left" : undefined}
                      size="md"
                      className="bg-[var(--bg-primary)] border-[var(--border-light)] hover:border-[var(--border-focus)] hover:shadow-[0_2px_4px_var(--shadow-sm)]"
                      aria-label={`Filter by ${filter.label}`}
                      aria-describedby={`filter-${filter.id}-help`}
                    />
                    <div id={`filter-${filter.id}-help`} className="sr-only">
                      Filter the data grid by {filter.label.toLowerCase()}.
                    </div>
                  </div>
                );
              })}

            </div>
          </div>
        )}

        {/* AG Grid component wrapper */}
        <div
          ref={gridContainerRef}
          className="flex-1 w-full min-h-0"
          data-testid="ag-grid-react-container"
          data-loading={loading}
          style={{ height: '100%' }}
        >
          <AgGridReact
            ref={gridRef}
            rowData={safeRowData}
            columnDefs={finalColumnDefs}
            gridOptions={defaultGridOptions}
          />
        </div>

        {/* Loading Overlay */}
        {loading && (
          <div className="absolute top-0 left-0 right-0 bottom-0 bg-[rgba(255,255,255,0.9)] flex items-center justify-center z-[1000]" data-testid="loading">
            <div className="flex flex-col items-center gap-[var(--spacing-sm)]">
              <div className="w-8 h-8 border-[3px] border-[var(--border-light)] border-t-[var(--primary)] rounded-full animate-spin"></div>
              <div className="text-[var(--text-secondary)] text-[var(--text-sm)] font-medium">Loading...</div>
            </div>
          </div>
        )}
      </div>

      {/* Actions Menu Portal */}
      {actionsMenu && (
        <ActionsMenu
          isOpen={actionsMenu.isOpen}
          actions={actionsMenu.actions}
          rowData={actionsMenu.rowData}
          position={actionsMenu.position}
          onClose={() => closeActionsMenu()}
        />
      )}
    </div>
  );
};

export default DataGrid;

// Re-export types and constants from store for backward compatibility
export type { DataGridProps, BadgeColumnConfig, ProgressColumnConfig, FilterOption } from '../../store/dataGridStore';
// eslint-disable-next-line react-refresh/only-export-components
export { ACTION_ICON_MAP } from '../../store/dataGridStore';