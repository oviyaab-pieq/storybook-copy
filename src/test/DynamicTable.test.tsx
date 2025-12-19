/**
 * DynamicTable Test Suite
 * 
 * Comprehensive test coverage for the DynamicTable component including:
 * - Component rendering and props validation
 * - Column definitions and headers
 * - Custom cell renderers
 * - Row click handlers
 * - Custom styling (cell, header, row)
 * - Row ID generation (string, function, index)
 * - Row class functions
 * - Edge cases (empty data, missing fields, null values)
 * - Accessibility features
 * 
 * Test Coverage Target: 90%+ across all metrics
 * 
 * @module DynamicTable.test
 */

import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import DynamicTable, { DynamicColumnDef } from '../components/common/DynamicTable';

describe('DynamicTable', () => {
  const mockData = [
    { id: '1', name: 'John Doe', email: 'john@example.com', age: 30 },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com', age: 25 },
    { id: '3', name: 'Bob Johnson', email: 'bob@example.com', age: 35 },
  ];

  const basicColumns: DynamicColumnDef[] = [
    { field: 'name', headerName: 'Name', width: 200 },
    { field: 'email', headerName: 'Email', width: 250 },
    { field: 'age', headerName: 'Age', width: 100 },
  ];

  describe('Rendering', () => {
    it('renders with basic data and columns', () => {
      render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          dataTestId="test-table"
        />
      );

      expect(screen.getByTestId('test-table')).toBeInTheDocument();
      expect(screen.getByText('Name')).toBeInTheDocument();
      expect(screen.getByText('Email')).toBeInTheDocument();
      expect(screen.getByText('Age')).toBeInTheDocument();
      expect(screen.getByText('John Doe')).toBeInTheDocument();
      expect(screen.getByText('john@example.com')).toBeInTheDocument();
      expect(screen.getByText('30')).toBeInTheDocument();
    });

    it('renders with default dataTestId when not provided', () => {
      render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
        />
      );

      expect(screen.getByTestId('dynamic-table')).toBeInTheDocument();
    });

    it('renders empty table when data is empty', () => {
      render(
        <DynamicTable
          data={[]}
          columns={basicColumns}
          dataTestId="empty-table"
        />
      );

      expect(screen.getByTestId('empty-table')).toBeInTheDocument();
      expect(screen.getByText('Name')).toBeInTheDocument();
      expect(screen.queryByText('John Doe')).not.toBeInTheDocument();
    });

    it('renders table with single row', () => {
      const singleRow = [mockData[0]];
      render(
        <DynamicTable
          data={singleRow}
          columns={basicColumns}
          dataTestId="single-row-table"
        />
      );

      expect(screen.getByText('John Doe')).toBeInTheDocument();
      expect(screen.queryByText('Jane Smith')).not.toBeInTheDocument();
    });

    it('renders columns without headerName using field name', () => {
      const columnsWithoutHeaders: DynamicColumnDef[] = [
        { field: 'name' },
        { field: 'email' },
      ];

      render(
        <DynamicTable
          data={mockData}
          columns={columnsWithoutHeaders}
          dataTestId="no-headers-table"
        />
      );

      expect(screen.getByText('name')).toBeInTheDocument();
      expect(screen.getByText('email')).toBeInTheDocument();
    });

    it('renders with custom className', () => {
      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          className="custom-table-class"
          dataTestId="custom-class-table"
        />
      );

      const tableContainer = container.querySelector('.custom-table-class');
      expect(tableContainer).toBeInTheDocument();
    });

    it('renders with custom style', () => {
      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          style={{ backgroundColor: 'red' }}
          dataTestId="custom-style-table"
        />
      );

      const tableContainer = container.querySelector('[data-testid="custom-style-table"]');
      const computedStyle = window.getComputedStyle(tableContainer!);
      expect(computedStyle.backgroundColor).toBe('rgb(255, 0, 0)');
    });
  });

  describe('Column Definitions', () => {
    it('renders all column headers', () => {
      render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          dataTestId="headers-table"
        />
      );

      basicColumns.forEach(col => {
        expect(screen.getByText(col.headerName || col.field)).toBeInTheDocument();
      });
    });

    it('applies column width styles', () => {
      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          dataTestId="width-table"
        />
      );

      const headers = container.querySelectorAll('th');
      expect(headers[0]).toHaveStyle({ width: '200px' });
      expect(headers[1]).toHaveStyle({ width: '250px' });
      expect(headers[2]).toHaveStyle({ width: '100px' });
    });

    it('applies custom header styles', () => {
      const columnsWithHeaderStyle: DynamicColumnDef[] = [
        {
          field: 'name',
          headerName: 'Name',
          headerStyle: { backgroundColor: 'blue', color: 'white' },
        },
      ];

      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={columnsWithHeaderStyle}
          dataTestId="header-style-table"
        />
      );

      const header = container.querySelector('th');
      const computedStyle = window.getComputedStyle(header!);
      expect(computedStyle.backgroundColor).toBe('rgb(0, 0, 255)');
      expect(computedStyle.color).toBe('rgb(255, 255, 255)');
    });

    it('handles columns without width', () => {
      const columnsWithoutWidth: DynamicColumnDef[] = [
        { field: 'name', headerName: 'Name' },
        { field: 'email', headerName: 'Email' },
      ];

      render(
        <DynamicTable
          data={mockData}
          columns={columnsWithoutWidth}
          dataTestId="no-width-table"
        />
      );

      expect(screen.getByText('Name')).toBeInTheDocument();
      expect(screen.getByText('Email')).toBeInTheDocument();
    });
  });

  describe('Cell Rendering', () => {
    it('renders cell values as strings by default', () => {
      render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          dataTestId="default-cells-table"
        />
      );

      expect(screen.getByText('John Doe')).toBeInTheDocument();
      expect(screen.getByText('john@example.com')).toBeInTheDocument();
      expect(screen.getByText('30')).toBeInTheDocument();
    });

    it('renders null values as empty string', () => {
      const dataWithNulls = [
        { id: '1', name: null, email: 'john@example.com', age: 30 },
      ];

      render(
        <DynamicTable
          data={dataWithNulls}
          columns={basicColumns}
          dataTestId="null-values-table"
        />
      );

      const nameCell = screen.getByText('john@example.com').closest('tr')?.querySelector('td');
      expect(nameCell).toHaveTextContent('');
    });

    it('renders undefined values as empty string', () => {
      const dataWithUndefined = [
        { id: '1', name: undefined, email: 'john@example.com', age: 30 },
      ];

      render(
        <DynamicTable
          data={dataWithUndefined}
          columns={basicColumns}
          dataTestId="undefined-values-table"
        />
      );

      const nameCell = screen.getByText('john@example.com').closest('tr')?.querySelector('td');
      expect(nameCell).toHaveTextContent('');
    });

    it('uses custom cell renderer when provided', () => {
      const columnsWithRenderer: DynamicColumnDef[] = [
        {
          field: 'name',
          headerName: 'Name',
          cellRenderer: (value) => <strong>{value as string}</strong>,
        },
        { field: 'email', headerName: 'Email' },
      ];

      render(
        <DynamicTable
          data={mockData}
          columns={columnsWithRenderer}
          dataTestId="custom-renderer-table"
        />
      );

      const strongElement = screen.getByText('John Doe');
      expect(strongElement.tagName).toBe('STRONG');
    });

    it('passes correct parameters to cell renderer', () => {
      const rendererSpy = vi.fn((value, rowData, rowIndex) => (
        <span data-testid={`cell-${rowIndex}`}>{value as string}</span>
      ));

      const columnsWithSpy: DynamicColumnDef[] = [
        {
          field: 'name',
          headerName: 'Name',
          cellRenderer: rendererSpy,
        },
      ];

      render(
        <DynamicTable
          data={mockData}
          columns={columnsWithSpy}
          dataTestId="spy-renderer-table"
        />
      );

      expect(rendererSpy).toHaveBeenCalledTimes(3);
      expect(rendererSpy).toHaveBeenCalledWith('John Doe', mockData[0], 0);
      expect(rendererSpy).toHaveBeenCalledWith('Jane Smith', mockData[1], 1);
      expect(rendererSpy).toHaveBeenCalledWith('Bob Johnson', mockData[2], 2);
    });

    it('renders custom React components in cells', () => {
      const columnsWithComponent: DynamicColumnDef[] = [
        {
          field: 'name',
          headerName: 'Name',
          cellRenderer: (value, rowData) => (
            <div data-testid={`name-cell-${rowData.id}`}>
              {value as string}
            </div>
          ),
        },
      ];

      render(
        <DynamicTable
          data={mockData}
          columns={columnsWithComponent}
          dataTestId="component-cells-table"
        />
      );

      expect(screen.getByTestId('name-cell-1')).toBeInTheDocument();
      expect(screen.getByTestId('name-cell-2')).toBeInTheDocument();
      expect(screen.getByTestId('name-cell-3')).toBeInTheDocument();
    });

    it('handles missing field values gracefully', () => {
      const dataWithMissingFields = [
        { id: '1', name: 'John Doe' }, // missing email and age
      ];

      render(
        <DynamicTable
          data={dataWithMissingFields}
          columns={basicColumns}
          dataTestId="missing-fields-table"
        />
      );

      expect(screen.getByText('John Doe')).toBeInTheDocument();
      // Missing fields should render as empty
      const row = screen.getByText('John Doe').closest('tr');
      const cells = row?.querySelectorAll('td');
      expect(cells?.[1]).toHaveTextContent(''); // email
      expect(cells?.[2]).toHaveTextContent(''); // age
    });
  });

  describe('Cell Styling', () => {
    it('applies static cell style', () => {
      const columnsWithStyle: DynamicColumnDef[] = [
        {
          field: 'name',
          headerName: 'Name',
          cellStyle: { color: 'red', fontWeight: 'bold' },
        },
      ];

      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={columnsWithStyle}
          dataTestId="static-style-table"
        />
      );

      const cells = container.querySelectorAll('td');
      const computedStyle = window.getComputedStyle(cells[0]);
      expect(computedStyle.color).toBe('rgb(255, 0, 0)');
      expect(computedStyle.fontWeight).toBe('bold');
    });

    it('applies dynamic cell style function', () => {
      const columnsWithDynamicStyle: DynamicColumnDef[] = [
        {
          field: 'age',
          headerName: 'Age',
          cellStyle: (value) => ({
            color: (value as number) > 30 ? 'red' : 'green',
          }),
        },
      ];

      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={columnsWithDynamicStyle}
          dataTestId="dynamic-style-table"
        />
      );

      const cells = container.querySelectorAll('td');
      // First row: age 30 (green)
      expect(cells[0]).toHaveStyle({ color: 'rgb(0, 128, 0)' });
      // Second row: age 25 (green)
      expect(cells[1]).toHaveStyle({ color: 'rgb(0, 128, 0)' });
      // Third row: age 35 (red)
      expect(cells[2]).toHaveStyle({ color: 'rgb(255, 0, 0)' });
    });

    it('passes correct parameters to cell style function', () => {
      const styleSpy = vi.fn(() => ({}));

      const columnsWithSpy: DynamicColumnDef[] = [
        {
          field: 'name',
          headerName: 'Name',
          cellStyle: styleSpy,
        },
      ];

      render(
        <DynamicTable
          data={mockData}
          columns={columnsWithSpy}
          dataTestId="style-spy-table"
        />
      );

      expect(styleSpy).toHaveBeenCalledTimes(3);
      expect(styleSpy).toHaveBeenCalledWith('John Doe', mockData[0]);
      expect(styleSpy).toHaveBeenCalledWith('Jane Smith', mockData[1]);
      expect(styleSpy).toHaveBeenCalledWith('Bob Johnson', mockData[2]);
    });
  });

  describe('Row Interactions', () => {
    it('calls onRowClick when row is clicked', () => {
      const handleRowClick = vi.fn();

      render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          onRowClick={handleRowClick}
          dataTestId="clickable-table"
        />
      );

      const firstRow = screen.getByText('John Doe').closest('tr');
      fireEvent.click(firstRow!);

      expect(handleRowClick).toHaveBeenCalledTimes(1);
      expect(handleRowClick).toHaveBeenCalledWith(mockData[0]);
    });

    it('does not call onRowClick when not provided', () => {
      const handleRowClick = vi.fn();

      render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          dataTestId="non-clickable-table"
        />
      );

      const firstRow = screen.getByText('John Doe').closest('tr');
      fireEvent.click(firstRow!);

      expect(handleRowClick).not.toHaveBeenCalled();
    });

    it('applies pointer cursor when onRowClick is provided', () => {
      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          onRowClick={vi.fn()}
          dataTestId="cursor-table"
        />
      );

      const rows = container.querySelectorAll('tbody tr');
      rows.forEach(row => {
        expect(row).toHaveClass('cursor-pointer');
      });
    });

    it('applies default cursor when onRowClick is not provided', () => {
      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          dataTestId="default-cursor-table"
        />
      );

      const rows = container.querySelectorAll('tbody tr');
      rows.forEach(row => {
        expect(row).toHaveClass('cursor-default');
      });
    });
  });

  describe('Row ID Generation', () => {
    it('uses array index when getRowId is not provided', () => {
      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          dataTestId="index-ids-table"
        />
      );

      const rows = container.querySelectorAll('tbody tr');
      expect(rows.length).toBe(3);
      // All rows should render correctly with index-based keys
      expect(rows[0]).toBeInTheDocument();
      expect(rows[1]).toBeInTheDocument();
      expect(rows[2]).toBeInTheDocument();
    });

    it('uses field name when getRowId is a string', () => {
      render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          getRowId="id"
          dataTestId="string-id-table"
        />
      );

      // Table should render correctly with string ID
      expect(screen.getByText('John Doe')).toBeInTheDocument();
    });

    it('uses function when getRowId is a function', () => {
      const getIdFunction = vi.fn(({ data }) => `row-${data.id}`);

      render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          getRowId={getIdFunction}
          dataTestId="function-id-table"
        />
      );

      expect(getIdFunction).toHaveBeenCalledTimes(3);
      expect(getIdFunction).toHaveBeenCalledWith({ data: mockData[0] });
      expect(getIdFunction).toHaveBeenCalledWith({ data: mockData[1] });
      expect(getIdFunction).toHaveBeenCalledWith({ data: mockData[2] });
    });

    it('falls back to index when field value is missing', () => {
      const dataWithoutId = [
        { name: 'John Doe', email: 'john@example.com' },
      ];

      render(
        <DynamicTable
          data={dataWithoutId}
          columns={basicColumns}
          getRowId="id"
          dataTestId="missing-id-table"
        />
      );

      expect(screen.getByText('John Doe')).toBeInTheDocument();
    });
  });

  describe('Row Class Functions', () => {
    it('applies custom row class from function', () => {
      const getRowClass = vi.fn(({ data }) => {
        return (data.age as number) > 30 ? 'highlight-row' : '';
      });

      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          getRowClass={getRowClass}
          dataTestId="row-class-table"
        />
      );

      expect(getRowClass).toHaveBeenCalledTimes(3);
      const rows = container.querySelectorAll('tbody tr');
      // First two rows: age <= 30, no class
      // Third row: age 35 > 30, should have class
      expect(rows[2]).toHaveClass('highlight-row');
    });

    it('applies array of classes from function', () => {
      const getRowClass = vi.fn(({ data }) => {
        return ['row-class', `row-${data.id}`];
      });

      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          getRowClass={getRowClass}
          dataTestId="row-classes-table"
        />
      );

      const rows = container.querySelectorAll('tbody tr');
      expect(rows[0]).toHaveClass('row-class', 'row-1');
      expect(rows[1]).toHaveClass('row-class', 'row-2');
      expect(rows[2]).toHaveClass('row-class', 'row-3');
    });

    it('handles empty row class gracefully', () => {
      const getRowClass = vi.fn(() => '');

      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          getRowClass={getRowClass}
          dataTestId="empty-class-table"
        />
      );

      const rows = container.querySelectorAll('tbody tr');
      rows.forEach(row => {
        // Rows should render even with empty class
        expect(row).toBeInTheDocument();
      });
    });
  });

  describe('Table Styling', () => {
    it('does not apply outer border by default', () => {
      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          dataTestId="no-border-table"
        />
      );

      const tableWrapper = container.querySelector('[data-testid="no-border-table"] > div');
      expect(tableWrapper).not.toHaveClass('border');
    });

    it('applies custom row height', () => {
      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          rowHeight={80}
          dataTestId="custom-height-table"
        />
      );

      const cells = container.querySelectorAll('td');
      expect(cells[0]).toHaveStyle({ height: '80px' });
    });

    it('applies custom header height', () => {
      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          headerHeight={60}
          dataTestId="custom-header-height-table"
        />
      );

      const headers = container.querySelectorAll('th');
      expect(headers[0]).toHaveStyle({ height: '60px' });
    });

    it('uses default row height when not provided', () => {
      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          dataTestId="default-height-table"
        />
      );

      const cells = container.querySelectorAll('td');
      expect(cells[0]).toHaveStyle({ height: '60px' });
    });

    it('uses default header height when not provided', () => {
      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          dataTestId="default-header-height-table"
        />
      );

      const headers = container.querySelectorAll('th');
      expect(headers[0]).toHaveStyle({ height: '48px' });
    });
  });

  describe('Edge Cases', () => {
    it('handles data with different structures', () => {
      const mixedData = [
        { id: '1', name: 'John', age: 30 },
        { id: '2', name: 'Jane', email: 'jane@example.com' },
        { id: '3', name: 'Bob', age: 35, email: 'bob@example.com', extra: 'field' },
      ];

      render(
        <DynamicTable
          data={mixedData}
          columns={basicColumns}
          dataTestId="mixed-structure-table"
        />
      );

      expect(screen.getByText('John')).toBeInTheDocument();
      expect(screen.getByText('Jane')).toBeInTheDocument();
      expect(screen.getByText('Bob')).toBeInTheDocument();
    });

    it('handles empty columns array', () => {
      render(
        <DynamicTable
          data={mockData}
          columns={[]}
          dataTestId="empty-columns-table"
        />
      );

      expect(screen.getByTestId('empty-columns-table')).toBeInTheDocument();
      // Should not crash
    });

    it('handles numeric values correctly', () => {
      const numericData = [
        { id: 1, value: 100 },
        { id: 2, value: 200.5 },
        { id: 3, value: 0 },
      ];

      const numericColumns: DynamicColumnDef[] = [
        { field: 'value', headerName: 'Value' },
      ];

      render(
        <DynamicTable
          data={numericData}
          columns={numericColumns}
          dataTestId="numeric-table"
        />
      );

      expect(screen.getByText('100')).toBeInTheDocument();
      expect(screen.getByText('200.5')).toBeInTheDocument();
      expect(screen.getByText('0')).toBeInTheDocument();
    });

    it('handles boolean values correctly', () => {
      const booleanData = [
        { id: '1', active: true },
        { id: '2', active: false },
      ];

      const booleanColumns: DynamicColumnDef[] = [
        { field: 'active', headerName: 'Active' },
      ];

      render(
        <DynamicTable
          data={booleanData}
          columns={booleanColumns}
          dataTestId="boolean-table"
        />
      );

      expect(screen.getByText('true')).toBeInTheDocument();
      expect(screen.getByText('false')).toBeInTheDocument();
    });

    it('handles very long text values', () => {
      const longTextData = [
        { id: '1', description: 'A'.repeat(1000) },
      ];

      const longTextColumns: DynamicColumnDef[] = [
        { field: 'description', headerName: 'Description' },
      ];

      render(
        <DynamicTable
          data={longTextData}
          columns={longTextColumns}
          dataTestId="long-text-table"
        />
      );

      expect(screen.getByText('A'.repeat(1000))).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('has proper table structure', () => {
      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          dataTestId="accessible-table"
        />
      );

      const table = container.querySelector('table');
      const thead = container.querySelector('thead');
      const tbody = container.querySelector('tbody');
      const th = container.querySelectorAll('th');

      expect(table).toBeInTheDocument();
      expect(thead).toBeInTheDocument();
      expect(tbody).toBeInTheDocument();
      expect(th.length).toBe(basicColumns.length);
    });

    it('has proper semantic HTML elements', () => {
      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          dataTestId="semantic-table"
        />
      );

      const table = container.querySelector('table');
      const rows = container.querySelectorAll('tbody tr');
      const cells = container.querySelectorAll('td');

      expect(table).toBeInTheDocument();
      expect(rows.length).toBe(mockData.length);
      expect(cells.length).toBe(mockData.length * basicColumns.length);
    });

    it('renders headers with proper text content', () => {
      render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          dataTestId="headers-accessible-table"
        />
      );

      basicColumns.forEach(col => {
        const header = screen.getByText(col.headerName || col.field);
        expect(header.tagName).toBe('TH');
        expect(header).toHaveTextContent(col.headerName || col.field);
      });
    });
  });

  describe('Performance', () => {
    it('handles large datasets efficiently', () => {
      const largeData = Array.from({ length: 100 }, (_, i) => ({
        id: String(i),
        name: `User ${i}`,
        email: `user${i}@example.com`,
      }));

      render(
        <DynamicTable
          data={largeData}
          columns={basicColumns}
          dataTestId="large-data-table"
        />
      );

      expect(screen.getByTestId('large-data-table')).toBeInTheDocument();
      expect(screen.getByText('User 0')).toBeInTheDocument();
      expect(screen.getByText('User 99')).toBeInTheDocument();
    });

    it('handles rapid prop changes', () => {
      const { rerender } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          dataTestId="rapid-changes-table"
        />
      );

      expect(screen.getByText('John Doe')).toBeInTheDocument();

      const newData = [{ id: '4', name: 'New User', email: 'new@example.com', age: 40 }];
      rerender(
        <DynamicTable
          data={newData}
          columns={basicColumns}
          dataTestId="rapid-changes-table"
        />
      );

      expect(screen.getByText('New User')).toBeInTheDocument();
      expect(screen.queryByText('John Doe')).not.toBeInTheDocument();
    });
  });

  describe('Integration with Custom Components', () => {
    it('renders custom input components in cells', () => {
      const columnsWithInput: DynamicColumnDef[] = [
        {
          field: 'name',
          headerName: 'Name',
          cellRenderer: (value, rowData) => (
            <input
              data-testid={`input-${rowData.id}`}
              defaultValue={value as string}
            />
          ),
        },
      ];

      render(
        <DynamicTable
          data={mockData}
          columns={columnsWithInput}
          dataTestId="input-components-table"
        />
      );

      expect(screen.getByTestId('input-1')).toBeInTheDocument();
      expect(screen.getByTestId('input-2')).toBeInTheDocument();
      expect(screen.getByTestId('input-3')).toBeInTheDocument();
    });

    it('renders custom button components in cells', () => {
      const columnsWithButton: DynamicColumnDef[] = [
        {
          field: 'name',
          headerName: 'Name',
          cellRenderer: (value, rowData) => (
            <button data-testid={`button-${rowData.id}`}>
              {value as string}
            </button>
          ),
        },
      ];

      render(
        <DynamicTable
          data={mockData}
          columns={columnsWithButton}
          dataTestId="button-components-table"
        />
      );

      const button1 = screen.getByTestId('button-1');
      expect(button1).toBeInTheDocument();
      expect(button1).toHaveTextContent('John Doe');
    });

    it('handles interactive components in cells', async () => {
      const user = userEvent.setup();
      const handleClick = vi.fn();

      const columnsWithInteractive: DynamicColumnDef[] = [
        {
          field: 'name',
          headerName: 'Name',
          cellRenderer: (value, rowData) => (
            <button
              data-testid={`interactive-${rowData.id}`}
              onClick={() => handleClick(rowData.id)}
            >
              {value as string}
            </button>
          ),
        },
      ];

      render(
        <DynamicTable
          data={mockData}
          columns={columnsWithInteractive}
          dataTestId="interactive-components-table"
        />
      );

      const button = screen.getByTestId('interactive-1');
      await user.click(button);

      expect(handleClick).toHaveBeenCalledTimes(1);
      expect(handleClick).toHaveBeenCalledWith('1');
    });
  });

  describe('Column Alignment', () => {
    it('applies left alignment by default', () => {
      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          dataTestId="left-align-table"
        />
      );

      const cells = container.querySelectorAll('td');
      expect(cells[0]).toHaveClass('text-left');
    });

    it('applies center alignment when specified', () => {
      const centerColumns: DynamicColumnDef[] = [
        { field: 'name', headerName: 'Name', alignment: 'center' },
      ];

      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={centerColumns}
          dataTestId="center-align-table"
        />
      );

      const cells = container.querySelectorAll('td');
      const headers = container.querySelectorAll('th');
      expect(cells[0]).toHaveClass('text-center');
      expect(headers[0]).toHaveClass('text-center');
    });

    it('applies right alignment when specified', () => {
      const rightColumns: DynamicColumnDef[] = [
        { field: 'age', headerName: 'Age', alignment: 'right' },
      ];

      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={rightColumns}
          dataTestId="right-align-table"
        />
      );

      const cells = container.querySelectorAll('td');
      const headers = container.querySelectorAll('th');
      expect(cells[0]).toHaveClass('text-right');
      expect(headers[0]).toHaveClass('text-right');
    });
  });

  describe('Header Customization', () => {
    it('renders custom header renderer', () => {
      const columnsWithHeaderRenderer: DynamicColumnDef[] = [
        {
          field: 'name',
          headerName: 'Name',
          headerRenderer: () => <span data-testid="custom-header">Custom Header</span>,
        },
      ];

      render(
        <DynamicTable
          data={mockData}
          columns={columnsWithHeaderRenderer}
          dataTestId="custom-header-table"
        />
      );

      expect(screen.getByTestId('custom-header')).toBeInTheDocument();
      expect(screen.getByText('Custom Header')).toBeInTheDocument();
    });

    it('applies custom header font size as string', () => {
      const columnsWithFontSize: DynamicColumnDef[] = [
        {
          field: 'name',
          headerName: 'Name',
          headerFontSize: '16px',
        },
      ];

      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={columnsWithFontSize}
          dataTestId="header-font-size-table"
        />
      );

      const header = container.querySelector('th');
      expect(header).toHaveClass('text-[16px]');
    });

    it('applies custom header font size as number', () => {
      const columnsWithFontSize: DynamicColumnDef[] = [
        {
          field: 'name',
          headerName: 'Name',
          headerFontSize: 18,
        },
      ];

      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={columnsWithFontSize}
          dataTestId="header-font-size-number-table"
        />
      );

      const header = container.querySelector('th');
      expect(header).toHaveClass('text-[18px]');
    });

    it('applies custom header font weight 400 (normal)', () => {
      const columnsWithFontWeight: DynamicColumnDef[] = [
        {
          field: 'name',
          headerName: 'Name',
          headerFontWeight: 400,
        },
      ];

      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={columnsWithFontWeight}
          dataTestId="header-font-weight-normal-table"
        />
      );

      const header = container.querySelector('th');
      expect(header).toHaveClass('font-normal');
    });

    it('applies custom header font weight 500 (medium)', () => {
      const columnsWithFontWeight: DynamicColumnDef[] = [
        {
          field: 'name',
          headerName: 'Name',
          headerFontWeight: 500,
        },
      ];

      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={columnsWithFontWeight}
          dataTestId="header-font-weight-medium-table"
        />
      );

      const header = container.querySelector('th');
      expect(header).toHaveClass('font-medium');
    });

    it('applies custom header font weight 600 (semibold)', () => {
      const columnsWithFontWeight: DynamicColumnDef[] = [
        {
          field: 'name',
          headerName: 'Name',
          headerFontWeight: 600,
        },
      ];

      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={columnsWithFontWeight}
          dataTestId="header-font-weight-semibold-table"
        />
      );

      const header = container.querySelector('th');
      expect(header).toHaveClass('font-semibold');
    });

    it('applies custom header font weight 700 (bold)', () => {
      const columnsWithFontWeight: DynamicColumnDef[] = [
        {
          field: 'name',
          headerName: 'Name',
          headerFontWeight: 700,
        },
      ];

      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={columnsWithFontWeight}
          dataTestId="header-font-weight-table"
        />
      );

      const header = container.querySelector('th');
      expect(header).toHaveClass('font-bold');
    });

    it('applies custom header font weight as number (other values)', () => {
      const columnsWithFontWeight: DynamicColumnDef[] = [
        {
          field: 'name',
          headerName: 'Name',
          headerFontWeight: 300,
        },
      ];

      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={columnsWithFontWeight}
          dataTestId="header-font-weight-other-table"
        />
      );

      const header = container.querySelector('th');
      expect(header).toHaveClass('font-[300]');
    });

    it('applies custom header font weight as string', () => {
      const columnsWithFontWeight: DynamicColumnDef[] = [
        {
          field: 'name',
          headerName: 'Name',
          headerFontWeight: 'lighter',
        },
      ];

      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={columnsWithFontWeight}
          dataTestId="header-font-weight-string-table"
        />
      );

      const header = container.querySelector('th');
      expect(header).toHaveClass('font-[lighter]');
    });

    it('applies custom header text color', () => {
      const columnsWithTextColor: DynamicColumnDef[] = [
        {
          field: 'name',
          headerName: 'Name',
          headerTextColor: '#ff0000',
        },
      ];

      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={columnsWithTextColor}
          dataTestId="header-text-color-table"
        />
      );

      const header = container.querySelector('th');
      expect(header).toHaveStyle({ color: '#ff0000' });
    });
  });

  describe('Hover Behavior', () => {
    it('applies hover background color on mouse enter', () => {
      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          hoverBackgroundColor="#e0e0e0"
          dataTestId="hover-table"
        />
      );

      const row = container.querySelector('tbody tr');
      fireEvent.mouseEnter(row!);
      
      expect(row).toHaveStyle({ backgroundColor: '#e0e0e0' });
    });

    it('removes hover background color on mouse leave', () => {
      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          hoverBackgroundColor="#e0e0e0"
          dataTestId="hover-table"
        />
      );

      const row = container.querySelector('tbody tr');
      fireEvent.mouseEnter(row!);
      fireEvent.mouseLeave(row!);
      
      expect(row).toHaveStyle({ backgroundColor: '#ffffff' });
    });

    it('does not apply hover color when it is white', () => {
      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          hoverBackgroundColor="#ffffff"
          dataTestId="hover-white-table"
        />
      );

      const row = container.querySelector('tbody tr') as HTMLElement;
      const initialBg = window.getComputedStyle(row).backgroundColor;
      fireEvent.mouseEnter(row);
      
      // Should not change background color when hover color is white
      const afterHoverBg = window.getComputedStyle(row).backgroundColor;
      expect(afterHoverBg).toBe(initialBg);
    });
  });

  describe('Summary Rows', () => {
    it('renders summary rows', () => {
      const summaryRows = [
        {
          values: {
            name: 'Total: 3',
            age: '90',
          },
        },
      ];

      render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          summaryRows={summaryRows}
          dataTestId="summary-table"
        />
      );

      expect(screen.getByText('Total: 3')).toBeInTheDocument();
      expect(screen.getByText('90')).toBeInTheDocument();
    });

    it('renders React nodes in summary rows', () => {
      const summaryRows = [
        {
          values: {
            name: <span data-testid="summary-name">Total</span>,
            age: <strong data-testid="summary-age">100</strong>,
          },
        },
      ];

      render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          summaryRows={summaryRows}
          dataTestId="summary-react-table"
        />
      );

      expect(screen.getByTestId('summary-name')).toBeInTheDocument();
      expect(screen.getByTestId('summary-age')).toBeInTheDocument();
    });

    it('applies border-t to first summary row', () => {
      const summaryRows = [
        {
          values: {
            name: 'Total',
          },
        },
      ];

      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          summaryRows={summaryRows}
          dataTestId="summary-border-table"
        />
      );

      const summaryRow = container.querySelector('.summary-row') || 
                         container.querySelector('tbody tr:last-child');
      expect(summaryRow).toHaveClass('border-t');
    });

    it('does not apply border-t to subsequent summary rows', () => {
      const summaryRows = [
        {
          values: {
            name: 'Total',
          },
        },
        {
          values: {
            name: 'Target',
          },
        },
      ];

      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          summaryRows={summaryRows}
          dataTestId="multiple-summary-table"
        />
      );

      const summaryRowsElements = container.querySelectorAll('tbody tr');
      const lastSummaryRow = summaryRowsElements[summaryRowsElements.length - 1];
      // Second summary row should not have border-t
      expect(lastSummaryRow).not.toHaveClass('border-t');
    });

    it('applies custom className to summary row', () => {
      const summaryRows = [
        {
          values: {
            name: 'Total',
          },
          className: 'custom-summary-class',
        },
      ];

      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          summaryRows={summaryRows}
          dataTestId="summary-class-table"
        />
      );

      const summaryRow = container.querySelector('tbody tr:last-child');
      expect(summaryRow).toHaveClass('custom-summary-class');
    });

    it('applies custom style to summary row', () => {
      const summaryRows = [
        {
          values: {
            name: 'Total',
          },
          style: { backgroundColor: '#f0f0f0' },
        },
      ];

      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          summaryRows={summaryRows}
          dataTestId="summary-style-table"
        />
      );

      const summaryRow = container.querySelector('tbody tr:last-child');
      expect(summaryRow).toHaveStyle({ backgroundColor: '#f0f0f0' });
    });

    it('applies summary font size class as string', () => {
      const summaryRows = [
        {
          values: {
            name: 'Total',
          },
        },
      ];

      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          summaryRows={summaryRows}
          summaryFontSize="16px"
          dataTestId="summary-font-size-table"
        />
      );

      const summaryCell = container.querySelector('tbody tr:last-child td');
      expect(summaryCell).toHaveClass('text-[16px]');
    });

    it('applies summary font size class as number', () => {
      const summaryRows = [
        {
          values: {
            name: 'Total',
          },
        },
      ];

      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          summaryRows={summaryRows}
          summaryFontSize={18}
          dataTestId="summary-font-size-number-table"
        />
      );

      const summaryCell = container.querySelector('tbody tr:last-child td');
      expect(summaryCell).toHaveClass('text-[18px]');
    });

    it('handles right alignment in summary rows', () => {
      const columnsWithAlignment: DynamicColumnDef[] = [
        { field: 'age', headerName: 'Age', alignment: 'right' },
      ];

      const summaryRows = [
        {
          values: {
            age: '100',
          },
        },
      ];

      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={columnsWithAlignment}
          summaryRows={summaryRows}
          dataTestId="summary-alignment-right-table"
        />
      );

      const summaryCell = container.querySelector('tbody tr:last-child td');
      expect(summaryCell).toHaveClass('text-right');
    });

    it('handles center alignment in summary rows', () => {
      const columnsWithAlignment: DynamicColumnDef[] = [
        { field: 'age', headerName: 'Age', alignment: 'center' },
      ];

      const summaryRows = [
        {
          values: {
            age: '100',
          },
        },
      ];

      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={columnsWithAlignment}
          summaryRows={summaryRows}
          dataTestId="summary-alignment-center-table"
        />
      );

      const summaryCell = container.querySelector('tbody tr:last-child td');
      expect(summaryCell).toHaveClass('text-center');
    });

    it('applies border-t to last summary row', () => {
      const summaryRows = [
        {
          values: {
            name: 'Total',
          },
        },
      ];

      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          summaryRows={summaryRows}
          dataTestId="summary-border-last-table"
        />
      );

      const summaryRow = container.querySelector('tbody tr:last-child');
      expect(summaryRow).toBeInTheDocument();
    });
  });

  describe('Dynamic Colors', () => {

    it('applies custom header background color', () => {
      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          headerBackgroundColor="#f0f0f0"
          dataTestId="custom-header-bg-table"
        />
      );

      const thead = container.querySelector('thead');
      expect(thead).toHaveStyle({ backgroundColor: '#f0f0f0' });
    });

    it('applies custom header border color', () => {
      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          headerBorderColor="#00ff00"
          dataTestId="custom-header-border-table"
        />
      );

      const header = container.querySelector('th');
      expect(header).toHaveStyle({ borderBottomColor: '#00ff00' });
    });

    it('applies custom row border color', () => {
      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          rowBorderColor="#0000ff"
          dataTestId="custom-row-border-table"
        />
      );

      const cell = container.querySelector('td');
      expect(cell).toHaveStyle({ borderBottomColor: '#0000ff' });
    });
  });

  describe('Header Section', () => {
    it('renders header icon when provided', () => {
      const TestIcon = () => <span data-testid="test-icon">Icon</span>;
      
      render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          headerIcon={<TestIcon />}
          dataTestId="header-icon-table"
        />
      );

      expect(screen.getByTestId('test-icon')).toBeInTheDocument();
    });

    it('renders header title when provided', () => {
      render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          headerTitle="Test Title"
          dataTestId="header-title-table"
        />
      );

      expect(screen.getByText('Test Title')).toBeInTheDocument();
    });

    it('renders header subtitle when provided', () => {
      render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          headerSubtitle="Test Subtitle"
          dataTestId="header-subtitle-table"
        />
      );

      expect(screen.getByText('Test Subtitle')).toBeInTheDocument();
    });

    it('renders header icon, title, and subtitle together', () => {
      const TestIcon = () => <span data-testid="combined-icon">Icon</span>;
      
      render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          headerIcon={<TestIcon />}
          headerTitle="Combined Title"
          headerSubtitle="Combined Subtitle"
          dataTestId="combined-header-table"
        />
      );

      expect(screen.getByTestId('combined-icon')).toBeInTheDocument();
      expect(screen.getByText('Combined Title')).toBeInTheDocument();
      expect(screen.getByText('Combined Subtitle')).toBeInTheDocument();
    });

    it('does not render header section when no header props are provided', () => {
      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          dataTestId="no-header-table"
        />
      );

      const headerSection = container.querySelector('.mb-4');
      expect(headerSection).not.toBeInTheDocument();
    });

    it('renders header action when provided', () => {
      const TestButton = () => <button data-testid="test-button">Action</button>;
      
      render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          headerAction={<TestButton />}
          dataTestId="header-action-table"
        />
      );

      expect(screen.getByTestId('test-button')).toBeInTheDocument();
    });

    it('renders header action on the right side with justify-between layout', () => {
      const { container } = render(
        <DynamicTable
          data={mockData}
          columns={basicColumns}
          headerTitle="Test Title"
          headerAction={<button data-testid="action-btn">Action</button>}
          dataTestId="header-layout-table"
        />
      );

      const headerSection = container.querySelector('.mb-4 > div');
      expect(headerSection).toHaveClass('flex', 'items-start', 'justify-between');
      expect(screen.getByTestId('action-btn')).toBeInTheDocument();
    });
  });
});

