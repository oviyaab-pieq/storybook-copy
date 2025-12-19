/**
 * DynamicTable Component
 * 
 * A flexible, generic table component using standard HTML table that accepts:
 * - Any custom field components inside cells
 * - Any row data structure
 * - Any Lucid icons
 * - Full customization from external projects
 * 
 * This component is designed to be a basic table that accepts any custom changes
 * from external projects while maintaining a clean, consistent structure.
 * 
 * @packageDocumentation
 * @module DynamicTable
 */

import React, { useCallback } from 'react';

/**
 * Column definition with support for custom cell renderers
 */
export interface DynamicColumnDef {
  /**
   * Field name in the row data
   */
  field: string;
  
  /**
   * Column header name
   */
  headerName?: string;
  
  /**
   * Width of the column (default: 150)
   */
  width?: number;
  
  /**
   * Text alignment for header and cells ('left' | 'center' | 'right')
   * Similar to DataGrid's columnAlignments
   */
  alignment?: 'left' | 'center' | 'right';
  
  /**
   * Custom header renderer (can include icons)
   */
  headerRenderer?: () => React.ReactNode;
  
  /**
   * Custom cell renderer function that receives:
   * - value: The cell value
   * - rowData: The entire row data object
   * - rowIndex: The index of the row
   * 
   * Should return a React element or null
   */
  cellRenderer?: (value: unknown, rowData: Record<string, unknown>, rowIndex: number) => React.ReactNode;
  
  /**
   * Custom cell style object or function
   */
  cellStyle?: React.CSSProperties | ((value: unknown, rowData: Record<string, unknown>) => React.CSSProperties);
  
  /**
   * Header style
   */
  headerStyle?: React.CSSProperties;
  
  /**
   * Header font size (default: 13px)
   */
  headerFontSize?: string | number;
  
  /**
   * Header font weight (default: 600)
   */
  headerFontWeight?: string | number;
  
  /**
   * Header text color
   */
  headerTextColor?: string;
  
  /**
   * Whether the column is editable (default: false)
   */
  editable?: boolean;
  
  /**
   * Additional custom properties
   */
  [key: string]: unknown;
}

/**
 * Summary row configuration for totals/targets
 * Values can be placed in any column field - allows flexible placement of summary content
 */
export interface SummaryRow {
  /**
   * Values for each column field - place summary content (labels + values) directly in the desired columns
   * Example: { dollarAmount: "Total: $8.50", percentRetained: "Target: $8.50" }
   */
  values: Record<string, React.ReactNode>;
  
  /**
   * Custom row class
   */
  className?: string;
  
  /**
   * Custom row style
   */
  style?: React.CSSProperties;
}

/**
 * Props for DynamicTable component
 */
export interface DynamicTableProps {
  /**
   * Array of row data objects. Each object can have any structure.
   */
  data: Record<string, unknown>[];
  
  /**
   * Column definitions. Each column can have a custom cell renderer.
   */
  columns: DynamicColumnDef[];
  
  /**
   * Optional callback when a cell value changes
   */
  onCellValueChange?: (rowId: string | number, field: string, value: unknown) => void;
  
  /**
   * Optional callback when a row is clicked
   */
  onRowClick?: (rowData: Record<string, unknown>) => void;
  
  /**
   * Row height in pixels (default: 60)
   */
  rowHeight?: number;
  
  /**
   * Header height in pixels (default: 48)
   */
  headerHeight?: number;
  
  /**
   * Header background color (default: #ffffff - white to match wireframe)
   */
  headerBackgroundColor?: string;
  
  /**
   * Header border color (default: #e5e7eb)
   */
  headerBorderColor?: string;
  
  /**
   * Row border color (default: #f3f4f6)
   */
  rowBorderColor?: string;
  
  /**
   * Hover background color (default: #f9fafb)
   */
  hoverBackgroundColor?: string;
  
  /**
   * Summary rows (totals, targets, etc.) - content can be placed in any column
   * Use the values object to place summary content directly in desired columns
   */
  summaryRows?: SummaryRow[];
  
  /**
   * Summary row font size (default: 14px)
   */
  summaryFontSize?: string | number;
  
  /**
   * Additional CSS classes
   */
  className?: string;
  
  /**
   * Additional inline styles
   */
  style?: React.CSSProperties;
  
  /**
   * Unique identifier for each row (field name or function)
   * If not provided, uses array index
   */
  getRowId?: string | ((params: { data: Record<string, unknown> }) => string);
  
  /**
   * Custom row class function
   */
  getRowClass?: (params: { data: Record<string, unknown> }) => string | string[];
  
  /**
   * Data test ID for testing
   */
  dataTestId?: string;

  /**
   * Optional header icon (React node) - displayed before the title
   */
  headerIcon?: React.ReactNode;

  /**
   * Optional header title text
   */
  headerTitle?: string;

  /**
   * Optional header subtitle/description text
   */
  headerSubtitle?: string;

  /**
   * Optional header action (e.g., button) - displayed on the right side of the header
   */
  headerAction?: React.ReactNode;
}

/**
 * DynamicTable Component
 * 
 * A flexible table component that accepts any custom components in cells,
 * any row data structure, and any Lucid icons. Perfect for building
 * custom tables from external projects.
 * 
 * @component
 * @example
 * ```tsx
 * const columns = [
 *   {
 *     field: 'order',
 *     headerName: 'Order',
 *     width: 80,
 *     cellRenderer: (value) => <span>{value}</span>
 *   },
 *   {
 *     field: 'role',
 *     headerName: 'Role',
 *     width: 150,
 *     cellRenderer: (value, rowData) => (
 *       <OutlineDropdown
 *         value={value}
 *         options={roleOptions}
 *         onChange={(val) => handleChange(rowData.id, 'role', val)}
 *       />
 *     )
 *   }
 * ];
 * 
 * <DynamicTable
 *   data={rowData}
 *   columns={columns}
 *   onCellValueChange={(id, field, value) => {
 *     // Handle cell value change
 *   }}
 * />
 * ```
 */
const DynamicTable: React.FC<DynamicTableProps> = ({
  data,
  columns,
  // onCellValueChange is available for cellRenderers to use, but not needed here
  onRowClick,
  rowHeight = 60,
  headerHeight = 48,
  headerBackgroundColor = '#ffffff',
  headerBorderColor = '#e5e7eb',
  rowBorderColor = '#f3f4f6',
  hoverBackgroundColor = '#d1d5db', // gray-300 - darker than summary row default (gray-100: #f3f4f6)
  summaryRows = [],
  summaryFontSize = '14px',
  className = '',
  style = {},
  getRowId,
  getRowClass,
  dataTestId = 'dynamic-table',
  headerIcon,
  headerTitle,
  headerSubtitle,
  headerAction,
}) => {
  
  // Get row ID helper
  const getRowIdValue = useCallback((rowData: Record<string, unknown>, index: number): string | number => {
    if (getRowId) {
      if (typeof getRowId === 'function') {
        return getRowId({ data: rowData });
      }
      return rowData[getRowId] as string | number || index;
    }
    return index;
  }, [getRowId]);

  // Get row class helper
  const getRowClassName = useCallback((rowData: Record<string, unknown>): string => {
    if (getRowClass) {
      const classes = getRowClass({ data: rowData });
      return Array.isArray(classes) ? classes.join(' ') : classes;
    }
    return '';
  }, [getRowClass]);

  // Handle row click
  const handleRowClick = useCallback((rowData: Record<string, unknown>) => {
    if (onRowClick) {
      onRowClick(rowData);
    }
  }, [onRowClick]);

  // Get cell alignment class
  const getCellAlignmentClass = useCallback((col: DynamicColumnDef): string => {
    if (col.alignment === 'center') return 'text-center';
    if (col.alignment === 'right') return 'text-right';
    return 'text-left';
  }, []);

  // Get header alignment class
  const getHeaderAlignmentClass = useCallback((col: DynamicColumnDef): string => {
    if (col.alignment === 'center') return 'text-center';
    if (col.alignment === 'right') return 'text-right';
    return 'text-left';
  }, []);

  // Get header font size class
  const getHeaderFontSizeClass = useCallback((col: DynamicColumnDef): string => {
    if (col.headerFontSize) {
      if (typeof col.headerFontSize === 'number') {
        return `text-[${col.headerFontSize}px]`;
      }
      return `text-[${col.headerFontSize}]`;
    }
    return 'text-[13px]';
  }, []);

  // Get header font weight class
  const getHeaderFontWeightClass = useCallback((col: DynamicColumnDef): string => {
    if (col.headerFontWeight) {
      if (typeof col.headerFontWeight === 'number') {
        if (col.headerFontWeight === 400) return 'font-normal';
        if (col.headerFontWeight === 500) return 'font-medium';
        if (col.headerFontWeight === 600) return 'font-semibold';
        if (col.headerFontWeight === 700) return 'font-bold';
        return `font-[${col.headerFontWeight}]`;
      }
      return `font-[${col.headerFontWeight}]`;
    }
    return 'font-semibold';
  }, []);

  // Build border classes and styles - use Tailwind for structure, inline styles for dynamic colors
  const headerBgStyle = { backgroundColor: headerBackgroundColor };
  const headerBorderStyle = { 
    borderBottomColor: headerBorderColor,
    borderTopColor: headerBorderColor,
  };
  const rowBorderStyle = { borderBottomColor: rowBorderColor };
  const headerHeightStyle = { height: `${headerHeight}px` };
  const rowHeightStyle = { height: `${rowHeight}px` };
  
  // Summary row font size
  const summaryFontSizeClass = typeof summaryFontSize === 'number' 
    ? `text-[${summaryFontSize}px]` 
    : `text-[${summaryFontSize}]`;

  return (
    <div 
      className={`w-full ${className}`}
      style={style}
      data-testid={dataTestId}
    >
      {/* Optional Header Section */}
      {(headerIcon || headerTitle || headerSubtitle || headerAction) && (
        <div className="mb-4">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-1">
              {headerIcon && (
                <div className="shrink-0 pb-0.5">
                  {headerIcon}
                </div>
              )}
              {(headerTitle || headerSubtitle) && (
                <div>
                  {headerTitle && (
                    <h3 className="text-lg font-semibold text-gray-900">{headerTitle}</h3>
                  )}
                  {headerSubtitle && (
                    <p className="text-sm text-gray-600 mt-1">{headerSubtitle}</p>
                  )}
                </div>
              )}
            </div>
            {headerAction && (
              <div className="shrink-0">
                {headerAction}
              </div>
            )}
          </div>
        </div>
      )}
      <div className="w-full">
        <table className="w-full border-collapse border-spacing-0">
        <thead style={headerBgStyle}>
          <tr>
            {columns.map((col) => {
              const alignmentClass = getHeaderAlignmentClass(col);
              const fontSizeClass = getHeaderFontSizeClass(col);
              const fontWeightClass = getHeaderFontWeightClass(col);
              const headerTextColorStyle = col.headerTextColor ? { color: col.headerTextColor } : {};
              const widthStyle = col.width ? { width: `${col.width}px` } : {};
              
              return (
                <th
                  key={col.field}
                  className={`px-3 py-3 ${alignmentClass} ${fontSizeClass} ${fontWeightClass} text-gray-900 align-middle border-b`}
                  style={{
                    ...headerBorderStyle,
                    ...headerHeightStyle,
                    ...headerTextColorStyle,
                    ...widthStyle,
                    ...(col.headerStyle || {}),
                  }}
                >
                  {col.headerRenderer ? col.headerRenderer() : (col.headerName || col.field)}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {data.map((rowData, rowIndex) => {
            const rowId = getRowIdValue(rowData, rowIndex);
            const rowClassName = getRowClassName(rowData);
            
            return (
              <tr
                key={rowId}
                className={`bg-white transition-colors duration-150 ${onRowClick ? 'cursor-pointer' : 'cursor-default'} ${rowClassName}`}
                onMouseEnter={(e) => {
                  if (hoverBackgroundColor && hoverBackgroundColor !== '#ffffff') {
                    e.currentTarget.style.backgroundColor = hoverBackgroundColor;
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#ffffff';
                }}
                onClick={() => handleRowClick(rowData)}
              >
                {columns.map((col) => {
                  const value = rowData[col.field];
                  const alignmentClass = getCellAlignmentClass(col);
                  const customCellStyle = col.cellStyle 
                    ? (typeof col.cellStyle === 'function' ? col.cellStyle(value, rowData) : col.cellStyle)
                    : {};
                  
                  return (
                    <td
                      key={col.field}
                      className={`px-3 py-2 ${alignmentClass} align-middle border-b`}
                      style={{
                        ...rowBorderStyle,
                        ...rowHeightStyle,
                        ...customCellStyle,
                      }}
                    >
                      {col.cellRenderer 
                        ? col.cellRenderer(value, rowData, rowIndex)
                        : <span>{String(value ?? '')}</span>
                      }
                    </td>
                  );
                })}
              </tr>
            );
          })}
          {/* Summary rows (totals, targets, etc.) - content can be placed in any column */}
          {summaryRows.map((summaryRow, summaryIndex) => {
            const isLastSummaryRow = summaryIndex === summaryRows.length - 1;
            const isFirstSummaryRow = summaryIndex === 0;
            const alignmentClass = (col: DynamicColumnDef) => {
              if (col.alignment === 'center') return 'text-center';
              if (col.alignment === 'right') return 'text-right';
              return 'text-left';
            };
            
            return (
              <tr
                key={`summary-${summaryIndex}`}
                className={`bg-gray-100 ${isFirstSummaryRow ? 'border-t' : ''} ${summaryRow.className || ''}`}
                style={{
                  ...(isFirstSummaryRow ? rowBorderStyle : {}),
                  ...summaryRow.style,
                }}
              >
                {columns.map((col) => {
                  const summaryValue = summaryRow.values[col.field];
                  const alignClass = alignmentClass(col);
                  
                  return (
                    <td
                      key={col.field}
                      className={`px-3 py-3 ${alignClass} ${summaryFontSizeClass} ${isLastSummaryRow ? '' : 'border-b-0'}`}
                    >
                      {summaryValue !== undefined && summaryValue !== null ? (
                        React.isValidElement(summaryValue) ? (
                          summaryValue
                        ) : (
                          <span>{summaryValue}</span>
                        )
                      ) : null}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
      </div>
    </div>
  );
};

export default DynamicTable;
