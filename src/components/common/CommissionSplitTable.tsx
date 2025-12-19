/**
 * CommissionSplitTable Component
 * 
 * A specialized data grid component for displaying and editing commission split distributions
 * across multiple agent levels. Features editable input fields with percentage display,
 * dynamic column discovery, automatic totals calculation, and color-coded validation.
 * 
 * @packageDocumentation
 * @module CommissionSplitTable
 */

import React, { useMemo, useState, useRef, useEffect, forwardRef, useImperativeHandle, useCallback } from 'react';
import { ColDef, ICellRendererParams, CellStyle, ICellEditorParams } from 'ag-grid-community';
import DataGrid from './DataGrid';

/**
 * Types for commission splits data
 */
export interface CommissionSplitValue {
  value: number;
  percentage: number;
}

export interface CommissionSplitRow {
  role: string | React.ReactNode;
  // Any number of value columns with arbitrary names
  [key: string]: CommissionSplitValue | string | React.ReactNode;
}

export type TotalRow = {
  role: string;
} & Record<string, number>;

// Cell renderer for regular cells (value + percentage)
const CommissionSplitCellRenderer: React.FC<ICellRendererParams & { 
  inputBoxSize?: 'sm' | 'md' | 'lg';
  edit?: boolean;
  inputBorderColor?: string;
  showPercentages?: boolean;
  onCellValueChange?: (rowId: string, level: string, value: number) => void;
}> = ({ 
  inputBoxSize = 'md', 
  edit = true,
  inputBorderColor = '#ff6b35',
  showPercentages = true,
  onCellValueChange,
  ...params 
}) => {
  // Hooks must be called before any early returns
  const inputRef = React.useRef<HTMLInputElement>(null);
  const isEditingRef = React.useRef<boolean>(false);
  
  // Get initial value safely
  const initialValue = params.value && typeof params.value === 'object' && 'value' in params.value 
    ? (params.value as CommissionSplitValue).value 
    : 0;
  
  const previousValueRef = React.useRef<number>(initialValue);
  const [localValue, setLocalValue] = React.useState<string>(() => {
    return initialValue % 1 === 0 
      ? initialValue.toString() 
      : initialValue.toFixed(2);
  });
  
  // Update local value when params.value changes (from external updates)
  React.useEffect(() => {
    if (params.value && typeof params.value === 'object' && 'value' in params.value) {
      const splitValue = params.value as CommissionSplitValue;
      if (!isEditingRef.current && splitValue.value !== previousValueRef.current) {
        const newFormattedValue = splitValue.value % 1 === 0 
          ? splitValue.value.toString() 
          : splitValue.value.toFixed(2);
        setLocalValue(newFormattedValue);
        previousValueRef.current = splitValue.value;
      }
    }
  }, [params.value]);

  // Early return after hooks
  if (!params.value || typeof params.value !== 'object') {
    return null;
  }

  const splitValue = params.value as CommissionSplitValue;
  
  // Use inputBorderColor to satisfy linter (it's used via CSS variables)
  void inputBorderColor;

  const finishEditing = () => {
    if (isEditingRef.current) {
      isEditingRef.current = false;
      const numericValue = parseFloat(localValue) || 0;

      if (splitValue.value !== numericValue && onCellValueChange && params.data?.role && params.colDef?.field) {
        onCellValueChange(params.data.role, params.colDef.field, numericValue);
      }
    }
  };

  // Plain text display for summary view
  if (params.colDef?.cellRendererParams?.plainText) {
    const isTerminalNodes = params.colDef?.field === 'terminalNodes';
    const roleValue = params.data?.role;
    const isOverallAverage = roleValue === 'Overall Average' || 
      (typeof roleValue === 'object' && roleValue !== null && 
       React.isValidElement(roleValue) && 
       typeof (roleValue as React.ReactElement<{ children?: unknown }>).props?.children === 'string' &&
       String((roleValue as React.ReactElement<{ children?: unknown }>).props.children).includes('Overall Average'));

    if (isTerminalNodes && params.colDef?.cellRendererParams?.showTerminalNodesBadge) {
      return (
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '32px',
          height: '32px',
          borderRadius: '50%',
          backgroundColor: isOverallAverage ? '#FFE5D4' : '#FFFBF5',
          color: '#FF6B35',
          fontWeight: isOverallAverage ? '700' : '600'
        }}>
          {splitValue.value}
        </div>
      );
    }
    
    const displayValue = typeof splitValue.value === 'number'
      ? (splitValue.value.toString().endsWith('.0') ? splitValue.value.toFixed(1) : (splitValue.value % 1 === 0 ? splitValue.value : splitValue.value.toFixed(1))) + (isTerminalNodes ? '' : '%')
      : splitValue.value;
      
    const isTotalAvg = params.colDef?.field === 'totalAvg';
    const textColor = isTotalAvg ? '#FF6B35' : 'inherit';
    const fontWeight = isOverallAverage ? '900' : (isTotalAvg ? '600' : 'normal');

    return <span style={{ color: textColor, fontWeight }}>{displayValue}</span>;
  }

  return (
    <div 
      className="flex flex-col items-center justify-center h-full w-full" 
      style={{ 
        gap: '4px',
        minHeight: '60px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <input
        ref={inputRef}
        type="number"
        value={localValue}
        data-role={params.data?.role}
        data-field={params.colDef?.field}
         onChange={(e) => {
           e.stopPropagation();
           setLocalValue(e.target.value);
           isEditingRef.current = true;
         }}
        onClick={(e) => {
          e.stopPropagation();
        }}
         onFocus={(e) => {
           e.stopPropagation();
         }}
        onKeyDown={(e) => {
          e.stopPropagation();
          
          // Handle Enter key to finish editing
          if (e.key === 'Enter') {
            finishEditing();
            (e.target as HTMLInputElement).blur(); // Remove focus
          }
        }}
        onKeyUp={(e) => {
          e.stopPropagation();
        }}
        onKeyPress={(e) => {
          e.stopPropagation();
        }}
        onInput={(e) => {
          e.stopPropagation();
        }}
        readOnly={!edit}
        disabled={!edit}
        placeholder="0"
        className={`commission-input text-center input-${inputBoxSize}`}
         style={{
           border: '1px solid #e5e7eb',
           backgroundColor: edit ? '#ffffff' : '#f9fafb',
           color: edit ? '#111827' : '#6b7280',
           fontWeight: '500',
           textAlign: 'center',
           display: 'inline-block',
           flexShrink: 0,
           flexGrow: 0,
           boxSizing: 'border-box',
           resize: 'none',
           overflow: 'hidden',
           cursor: edit ? 'text' : 'default',
           borderRadius: '8px',
           padding: '8px 12px',
           outline: 'none',
           transition: 'border-color 0.2s ease-in-out'
         }}
         onBlur={() => {
           finishEditing();
         }}
      />

      {showPercentages && (
        <span 
          className="text-xs text-gray-600" 
          style={{ 
            color: '#6b7280',
            lineHeight: '1'
          }}
        >
          {splitValue.percentage.toFixed(1)}%
        </span>
      )}
    </div>
  );
};

// Cell renderer for total row - just colored text, no background box
const TotalCellRenderer: React.FC<ICellRendererParams & { 
  expectedTotal?: number; 
  totalFieldColors?: { [key: string]: string };
  fieldName?: string;
}> = (params) => {
  if (typeof params.value !== 'number') {
    return null;
  }

  const total = params.value;
  const expectedTotal = params.expectedTotal ?? 100;
  const difference = Math.abs(total - expectedTotal);

  // Use custom color for this specific field if provided, otherwise determine text color based on validation rules
  let textColor = '';

  if (params.totalFieldColors && params.fieldName && params.totalFieldColors[params.fieldName]) {
    // Use custom color for this specific field
    textColor = params.totalFieldColors[params.fieldName];
  } else {
    // Default validation-based colors
    if (difference <= 0.01) {
      // Green: matches carrier commission ± 0.01
      textColor = '#10b981'; // green-500
    } else if (difference <= 0.50) {
      // Amber: within ± 0.50
      textColor = '#f59e0b'; // amber-500
    } else {
      // Red: > 0.50 difference
      textColor = '#ef4444'; // red-500
    }
  }

  // Format total - show as 100.00 for totals
  const formattedTotal = total.toFixed(2);

  return (
    <div 
      className="flex items-center justify-center h-full w-full font-semibold"
      style={{ color: textColor, height: '100%', minHeight: '100%' }}
    >
      {formattedTotal}
    </div>
  );
};

// Custom cell editor for editable commission split values
const CommissionSplitCellEditor = forwardRef<{
  getValue: () => CommissionSplitValue;
  isCancelBeforeStart: () => boolean;
  isCancelAfterEnd: () => boolean;
}, ICellEditorParams & {
  inputBoxSize?: 'sm' | 'md' | 'lg';
  inputBorderColor?: string;
}>((params, ref) => {
  const [value, setValue] = useState<string>('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Extract parameters
  const {
    inputBoxSize = 'md',
    inputBorderColor = '#ff6b35'
  } = params;

  useEffect(() => {
    // Initialize with current value
    const currentValue = params.value;

    if (currentValue && typeof currentValue === 'object' && 'value' in currentValue && typeof currentValue.value === 'number') {
      setValue(currentValue.value.toString());
    } else if (typeof currentValue === 'number') {
      setValue(currentValue.toString());
    } else if (currentValue && typeof currentValue === 'string') {
      setValue(currentValue);
    } else {
      setValue('');
    }
  }, [params.value]);

  useEffect(() => {
    // Focus and select the input when editor opens
    if (inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, []);

  useImperativeHandle(ref, () => {
    return {
      getValue() {
        const numValue = parseFloat(value) || 0;
        const currentValue = params.value as CommissionSplitValue;

        // Return the CommissionSplitValue object structure
        return {
          value: numValue,
          percentage: currentValue?.percentage || 0, // Keep existing percentage or recalculate
        };
      },
      isCancelBeforeStart() {
        return false;
      },
      isCancelAfterEnd() {
        return false;
      },
    };
  });

  return (
    <div 
      className="flex flex-col items-center justify-center h-full w-full" 
      style={{ 
        gap: '4px',
        minHeight: '60px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <input
        ref={inputRef}
        type="number"
        step="0.01"
        value={value || ''}
        onChange={(e) => setValue(e.target.value)}
        placeholder="0"
        className={`commission-input text-center input-${inputBoxSize}`}
        style={{
          borderColor: inputBorderColor,
          backgroundColor: '#f5f5f5',
          color: '#111827',
          fontWeight: '500',
          cursor: 'text',
          textAlign: 'center',
          display: 'inline-block',
          outline: 'none',
          flexShrink: 0,
          flexGrow: 0,
          boxSizing: 'border-box',
          resize: 'none',
          overflow: 'hidden',
          position: 'relative',
          whiteSpace: 'nowrap',
          textOverflow: 'ellipsis',
          width: '100%',
          maxWidth: '100%',
          minWidth: 0,
        }}
        onKeyDown={(e) => {
          // Allow Enter key to save the data
          if (e.key === 'Enter') {
            // Let AG Grid handle the save by not preventing default
            // The getValue() method will be called to save the data
          }
        }}
      />
    </div>
  );
});

CommissionSplitCellEditor.displayName = 'CommissionSplitCellEditor';

// Export for testing
export { CommissionSplitCellEditor };

/**
 * Main component interface for CommissionSplitTable
 * 
 * @interface CommissionSplitTableProps
 * @property {CommissionSplitRow[]} data - Array of commission split rows with role and level values
 * @property {'sm' | 'md' | 'lg'} [inputBoxSize='md'] - Size of input boxes for commission values
 * @property {number} [levels=5] - Number of commission levels (used for backwards compatibility, not actively used)
 * @property {boolean} [edit=true] - Enable/disable editing of commission values
 * @property {string} [inputBorderColor='#ff6b35'] - Color for input field focus border
 * @property {boolean} [showPercentages=true] - Show/hide percentage values below inputs
 * @property {Record<string, string>} [totalFieldColors={}] - Object mapping field names to custom colors for total row values
 * @property {number} [expectedTotal=100] - Expected total value for validation color coding (green: ±0.01, amber: ±0.50, red: >0.50)
 * @property {(rowId: string, level: string, value: number) => void} [onCellValueChange] - Callback fired when a cell value changes
 * @property {string} [className] - Additional CSS classes for the wrapper div
 * @property {React.CSSProperties} [style] - Additional inline styles for the wrapper div
 */
export interface CommissionSplitTableProps {
  data: CommissionSplitRow[];
  inputBoxSize?: 'sm' | 'md' | 'lg';
  levels?: number;
  edit?: boolean;
  inputBorderColor?: string;
  showPercentages?: boolean;
  totalFieldColors?: { [key: string]: string };
  expectedTotal?: number;
  onCellValueChange?: (rowId: string, level: string, value: number) => void;
  className?: string;
  style?: React.CSSProperties;
  showBorder?: boolean; // Show/hide the outer border of the grid
  plainText?: boolean; // Render plain text instead of input boxes
  showTotalRow?: boolean; // Show/hide the total row
  showTerminalNodesBadge?: boolean; // Show/hide the badge for terminal nodes
  roleColumnHeader?: string; // Custom header name for the role/first column (default: 'Role')
}

/**
 * CommissionSplitTable Component
 * 
 * Displays commission splits in a table format with editable input fields. Dynamically discovers
 * value columns from the data structure, calculates totals automatically, and provides validation
 * feedback through color-coded total row values.
 * 
 * Features:
 * - Dynamic column discovery from data structure
 * - Editable input fields with real-time updates
 * - Percentage display for each commission value
 * - Automatic totals calculation with validation
 * - Color-coded total row based on expected values
 * - Customizable input sizes and border colors
 * - Support for arbitrary field names (level1, level2, streetAgent, etc.)
 * 
 * @component
 * @example
 * ```tsx
 * const data = [
 *   {
 *     role: 'Agent',
 *     level1: { value: 50, percentage: 50 },
 *     level2: { value: 30, percentage: 30 }
 *   }
 * ];
 * 
 * <CommissionSplitTable
 *   data={data}
 *   edit={true}
 *   showPercentages={true}
 *   expectedTotal={100}
 *   onCellValueChange={(rowId, level, value) => {
 *     // Handle cell value change
 *   }}
 * />
 * ```
 */
const CommissionSplitTable: React.FC<CommissionSplitTableProps> = ({ 
  data, 
  inputBoxSize = 'md',
  levels: _levels = 5, // Unused but kept for backwards compatibility
  edit = true,
  inputBorderColor = '#ff6b35',
  showPercentages = true,
  totalFieldColors = {},
  expectedTotal = 100,
  onCellValueChange,
  className = '',
  style = {},
  showBorder = false,
  plainText = false,
  showTotalRow = true,
  showTerminalNodesBadge = false,
  roleColumnHeader = 'Role',
}) => {
  // Suppress unused variable warning for backwards compatibility
  void _levels;
  const [localData, setLocalData] = useState(data);

  // Update localData when data prop changes
  useEffect(() => {
    setLocalData(data);
  }, [data]);

  // Handle cell value changes from the custom input fields
  const handleCellValueChange = useCallback((rowId: string, level: string, value: number) => {
    // Only call the parent's onCellValueChange - let the parent handle data updates
    if (onCellValueChange) {
      onCellValueChange(rowId, level, value);
    }
  }, [onCellValueChange]);

  // Discover value column keys dynamically from data rows (exclude 'role')
  const valueFieldKeys = useMemo<string[]>(() => {
    const keys = new Set<string>();
    for (const row of localData) {
      Object.entries(row).forEach(([key, val]) => {
        if (key === 'role') return;
        if (val && typeof val === 'object' && 'value' in (val as CommissionSplitValue) && 'percentage' in (val as CommissionSplitValue)) {
          keys.add(key);
        }
      });
    }
    return Array.from(keys);
  }, [localData]);

  // Calculate totals for each discovered value column
  const totals = useMemo<TotalRow>(() => {
    const calcTotalsMap: Record<string, number> = {};
    valueFieldKeys.forEach((k) => { calcTotalsMap[k] = 0; });

    localData.forEach((row) => {
      valueFieldKeys.forEach((k) => {
        const v = row[k] as CommissionSplitValue | undefined;
        calcTotalsMap[k] = (calcTotalsMap[k] || 0) + (v?.value || 0);
      });
    });

    return { role: 'Total', ...calcTotalsMap } as TotalRow;
  }, [localData, valueFieldKeys]);

  // Combine data with totals row
  const rowData = useMemo<Record<string, unknown>[]>(() => {
    const rows = [...localData.map(row => ({ ...row }))];
    if (showTotalRow) {
      rows.push({ ...totals });
    }
    return rows;
  }, [localData, totals, showTotalRow]);

  // Format header names: level1 -> Level 1, streetAgent -> Street Agent
  const formatHeaderName = (fieldKey: string): string => {
    // Handle levelN pattern
    if (fieldKey.startsWith('level') && fieldKey.length > 5) {
      const levelNum = fieldKey.substring(5);
      return `Level ${levelNum}`;
    }
    // Handle streetAgent -> Street Agent
    if (fieldKey === 'streetAgent') {
      return 'Street Agent';
    }
    // Default: capitalize first letter and add spaces before capitals
    return fieldKey
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())
      .trim();
  };

  // Column definitions
  const columnDefs = useMemo<ColDef[]>(() => {
    return [
      {
        field: 'role',
        headerName: roleColumnHeader,
        width: 120,
        cellStyle: { 
          fontWeight: '600',
          textAlign: 'left',
          whiteSpace: 'normal',
          wordWrap: 'break-word',
          overflow: 'visible'
        },
        headerStyle: {
          textAlign: 'left',
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center'
        },
        cellRenderer: (params: ICellRendererParams) => {
          if (typeof params.value === 'string' && params.value === 'Overall Average') {
            return <span style={{ fontWeight: '700' }}>{params.value}</span>;
          }
          if (typeof params.value === 'string') {
            return params.value;
          }
          return params.value;
        },
      },
      ...valueFieldKeys.map((fieldKey) => ({
        field: fieldKey,
        headerName: formatHeaderName(fieldKey),
        width: 130, // Fixed width for each column
        editable: false, // Disable AG Grid's built-in editing
        headerStyle: { 
          textAlign: 'center',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        },
        
        // Add value formatter to handle CommissionSplitValue objects
        valueFormatter: (params: { data?: { role?: string }; value?: CommissionSplitValue | number | string }) => {
          if (params.data?.role === 'Total') {
            return typeof params.value === 'number' ? params.value.toFixed(2) : '0.00';
          }
          if (params.value && typeof params.value === 'object' && 'value' in params.value) {
            return params.value.value.toString();
          }
          return params.value?.toString() || '';
        },

        // Add value parser to handle string input back to CommissionSplitValue
        valueParser: (params: { data?: Record<string, CommissionSplitValue | unknown>; newValue?: string | number; colDef?: { field?: string } }) => {
          if (params.data?.role === 'Total') {
            const newValueStr = params.newValue != null ? String(params.newValue) : '0';
            return parseFloat(newValueStr) || 0;
          }
          const newValueStr = params.newValue != null ? String(params.newValue) : '0';
          const numValue = parseFloat(newValueStr) || 0;
          const fieldName = params.colDef?.field;
          const currentValue = params.data && fieldName ? params.data[fieldName] as CommissionSplitValue : undefined;
          return {
            value: numValue,
            percentage: currentValue?.percentage || 0
          };
        },

        cellRenderer: (params: ICellRendererParams) => {
          // Check if this is the total row
          if (params.data?.role === 'Total') {
            return <TotalCellRenderer 
              {...params} 
              value={params.value as number} 
              expectedTotal={expectedTotal} 
              totalFieldColors={totalFieldColors}
              fieldName={params.colDef?.field}
            />;
          }

          // Regular cell with value and percentage
          return <CommissionSplitCellRenderer 
            {...params} 
            inputBoxSize={inputBoxSize}
            edit={edit}
            inputBorderColor={inputBorderColor}
            showPercentages={showPercentages}
            onCellValueChange={handleCellValueChange}
          />;
        },

        cellRendererParams: {
          plainText: plainText,
          showTerminalNodesBadge: showTerminalNodesBadge,
        },

        // No cell editor - we handle editing through the cell renderer

        cellStyle: (params: { data: { role?: string } }): CellStyle => {
          // Add special styling for total row
          if (params.data?.role === 'Total') {
            return { 
              fontWeight: '600', 
              textAlign: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            } as CellStyle;
          }

          // Add special styling for Overall Average row
          if (params.data?.role === 'Overall Average') {
            return { 
              fontWeight: '700', 
              textAlign: 'center',
              padding: '8px 4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            } as CellStyle;
          }

          return { 
            textAlign: 'center',
            padding: '8px 4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          } as CellStyle;
        },
      })),
    ];
  }, [valueFieldKeys, inputBoxSize, edit, inputBorderColor, showPercentages, totalFieldColors, expectedTotal, handleCellValueChange, plainText, showTerminalNodesBadge, roleColumnHeader]);

  // Row height constants
  const headerHeight = 48;
  const regularRowHeight = 80;
  
  // Calculate dynamic height based on row count
  const totalHeight = headerHeight + (rowData.length * regularRowHeight);

  return (
    <div 
      className={`w-full ${className}`} 
      style={{ 
        overflow: 'hidden', 
        height: `${totalHeight}px`, // Set exact height
        ...style
      }}
    >
       <style>{`
        /* Force disable hover effect for this component instance */
        .commission-splits-grid .ag-row:hover {
          background-color: transparent !important;
        }

        /* Force remove border when showBorder is false */
        .commission-splits-grid[data-show-border="false"] .ag-theme-alpine,
        .commission-splits-grid .ag-theme-alpine[data-show-border="false"] {
          border: none !important;
          border-top: none !important;
          border-right: none !important;
          border-bottom: none !important;
          border-left: none !important;
        }

         /* Set CSS custom properties for input colors */
         .commission-splits-grid {
           --input-border-color: ${inputBorderColor};
           --input-focus-shadow: ${inputBorderColor}30;
         }
         
         /* Center-align all column headers */
         .commission-splits-grid .ag-header-cell {
          text-align: center !important;
          display: flex !important;
          justify-content: center !important;
          align-items: center !important;
          font-size: 13px !important;
        }
        
        .commission-splits-grid .ag-header-cell-label {
          width: 100% !important;
          text-align: center !important;
          display: flex !important;
          justify-content: center !important;
          align-items: center !important;
        }
        
        .commission-splits-grid .ag-header-cell-text {
          text-align: center !important;
          width: 100% !important;
          display: flex !important;
          justify-content: center !important;
        }
        
        /* Center-align all cells */
        .commission-splits-grid .ag-cell {
          text-align: center !important;
          display: flex !important;
          justify-content: center !important;
          align-items: center !important;
          font-size: 13px !important;
        }
        
        /* Left-align role column header */
        .commission-splits-grid .ag-header-cell[col-id="role"] {
          text-align: left !important;
          justify-content: flex-start !important;
        }
        
        .commission-splits-grid .ag-header-cell[col-id="role"] .ag-header-cell-label {
          text-align: left !important;
          justify-content: flex-start !important;
        }
        
        .commission-splits-grid .ag-header-cell[col-id="role"] .ag-header-cell-text {
          text-align: left !important;
          justify-content: flex-start !important;
        }
        
        /* Left-align role column cells with same font weight as headers */
        .commission-splits-grid .ag-cell[col-id="role"] {
          text-align: left !important;
          justify-content: flex-start !important;
          font-weight: 600 !important;
          white-space: normal !important;
          word-wrap: break-word !important;
          word-break: break-word !important;
          overflow-wrap: break-word !important;
          line-height: 1.4 !important;
          overflow: visible !important;
        }
        
        .commission-splits-grid .ag-cell[col-id="role"] > * {
          justify-content: flex-start !important;
          font-weight: 600 !important;
          white-space: normal !important;
          word-wrap: break-word !important;
          word-break: break-word !important;
        }
        
        /* Specific alignment for level columns */
        .commission-splits-grid .ag-header-cell[col-id^="level"],
        .commission-splits-grid .ag-header-cell[col-id="streetAgent"] {
          text-align: center !important;
          display: flex !important;
          justify-content: center !important;
          align-items: center !important;
        }
        
        .commission-splits-grid .ag-header-cell[col-id^="level"] .ag-header-cell-label,
        .commission-splits-grid .ag-header-cell[col-id="streetAgent"] .ag-header-cell-label {
          width: 100% !important;
          text-align: center !important;
          display: flex !important;
          justify-content: center !important;
          align-items: center !important;
        }
        
        .commission-splits-grid .ag-header-cell[col-id^="level"] .ag-header-cell-text,
        .commission-splits-grid .ag-header-cell[col-id="streetAgent"] .ag-header-cell-text {
          text-align: center !important;
          width: 100% !important;
          display: flex !important;
          justify-content: center !important;
        }
        
        .commission-splits-grid .ag-cell[col-id^="level"],
        .commission-splits-grid .ag-cell[col-id="streetAgent"] {
          text-align: center !important;
          display: flex !important;
          justify-content: center !important;
          align-items: center !important;
        }
        
        .commission-splits-grid .ag-cell[col-id^="level"] > *,
        .commission-splits-grid .ag-cell[col-id="streetAgent"] > * {
          width: 100% !important;
          display: flex !important;
          justify-content: center !important;
        }
        
        /* Remove any extra empty rows */
        .commission-splits-grid .ag-body-viewport {
          overflow: hidden !important;
        }
        
        .commission-splits-grid .ag-center-cols-container {
          width: 100% !important;
        }
        
        /* Ensure no extra spacing after last row */
        .commission-splits-grid .ag-body-viewport .ag-center-cols-container::after {
          display: none !important;
        }
        
        /* Ensure grid takes exact height */
        .commission-splits-grid {
          height: 100% !important;
          min-height: ${totalHeight}px !important;
          max-height: ${totalHeight}px !important;
        }
        
        .commission-splits-grid .ag-root-wrapper {
          height: 100% !important;
        }
        
        .commission-splits-grid .ag-root {
          height: 100% !important;
        }
        
         /* Ensure input boxes maintain their size and clean design */
         .commission-splits-grid .commission-input {
           width: 100% !important;
           max-width: 100% !important;
           min-width: 0 !important;
           flex-shrink: 1 !important;
           flex-grow: 0 !important;
           resize: none !important;
           overflow: hidden !important;
           box-sizing: border-box !important;
           border: 2.5px solid #e0e0e0 !important;
           background-color: #f9fafb !important;
           border-radius: 8px !important;
           padding: 8px 12px !important;
           font-weight: 500 !important;
           text-align: center !important;
           outline: none !important;
           transition: border 0.2s ease-in-out !important;
         }
         
         /* Size-specific styling for clean input boxes */
         .commission-splits-grid .commission-input.input-sm {
           width: 60px !important;
           height: 32px !important;
           padding: 4px 8px !important;
           font-size: .875rem !important;
         }
         
         .commission-splits-grid .commission-input.input-md {
           width: 80px !important;
           height: 36px !important;
           padding: 6px 10px !important;
           font-size: .875rem !important;
         }
         
         .commission-splits-grid .commission-input.input-lg {
           width: 100px !important;
           height: 40px !important;
           padding: 8px 12px !important;
           font-size: .875rem !important;
         }
         
         /* Focus state for clean design */
         .commission-splits-grid .commission-input:focus {
           border: 3px solid var(--input-border-color, #ff6b35) !important;
           box-shadow: none !important;
         }
         
         /* Read-only state */
         .commission-splits-grid .commission-input[readonly] {
           background-color: #f0f0f0 !important;
           color: #6b7280 !important;
           cursor: default !important;
           border-color: #e5e7eb !important;
         }

         /* Selection color matches border color */
         .commission-splits-grid .commission-input::selection {
           background-color: var(--input-border-color, #ff6b35) !important;
           color: #ffffff !important;
         }
      `}</style>
      <div className="commission-splits-grid" data-show-border={showBorder}>
        <DataGrid
          dataTestId="commission-splits-grid"
        rowData={rowData}
        columnDefs={columnDefs}
        enablePagination={false}
        enableSorting={false}
        enableFiltering={false}
        enableColumnResize={false}
        enableColumnMoving={false}
        enableRowSelection={false}
        enableRowHover={false}
        enableSearch={false}
        showBorder={showBorder}
        hoverColor="transparent"
        cellEditColor="transparent"
        getRowHeight={() => regularRowHeight}
        gridOptions={{
          suppressCellFocus: false,
          suppressHorizontalScroll: true,
          domLayout: 'autoHeight', // Change back to autoHeight for dynamic sizing
          headerHeight: headerHeight,
          suppressRowVirtualisation: true,
          rowHeight: regularRowHeight,
          suppressScrollOnNewData: true,
          alwaysShowHorizontalScroll: false,
          alwaysShowVerticalScroll: false,
          suppressAutoSize: true,
        }}
      />
      </div>
    </div>
  );
};

export default CommissionSplitTable;
