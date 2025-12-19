import { describe, it, expect, beforeEach } from 'vitest';
import { useDataGridStore } from '../store/dataGridStore';

describe('useDataGridStore', () => {
  beforeEach(() => {
    // reset store before each test
    useDataGridStore.getState().clearRows();
  });

  it('initializes with empty rows', () => {
    const { rows } = useDataGridStore.getState();
    expect(Array.isArray(rows)).toBe(true);
    expect(rows.length).toBe(0);
  });

  it('setRows stores 500 rows', () => {
    const rows = Array.from({ length: 500 }, (_, index) => ({ id: index + 1, name: `Row ${index + 1}` }));
    useDataGridStore.getState().setRows(rows);
    const state = useDataGridStore.getState();
    expect(state.rows.length).toBe(500);
    expect(state.rows[0]).toMatchObject({ id: 1, name: 'Row 1' });
  });

  it('clearRows resets to empty array', () => {
    useDataGridStore.getState().setRows([{ id: 1 }]);
    expect(useDataGridStore.getState().rows.length).toBe(1);
    useDataGridStore.getState().clearRows();
    expect(useDataGridStore.getState().rows.length).toBe(0);
  });
});


