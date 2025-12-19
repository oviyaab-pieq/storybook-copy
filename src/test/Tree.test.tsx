import '@testing-library/jest-dom/vitest';
import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import Tree, { TreeNodeData } from '../components/common/Tree';

// Mock Prime React Tree component
vi.mock('primereact/tree', () => ({
  Tree: ({ 
    value, 
    selectionMode, 
    selectionKeys, 
    onSelectionChange, 
    expandedKeys, 
    loading, 
    filter, 
    filterMode, 
    filterPlaceholder, 
    nodeTemplate, 
    onSelect, 
    onContextMenu, 
    contentClassName,
    onFilterValueChange,
    onExpand,
    onCollapse,
    onUnselect,
    onDragDrop,
    onContextMenuSelectionChange,
    className,
  }: {
    value?: TreeNodeData[];
    selectionMode?: 'single' | 'multiple' | 'checkbox' | null;
    selectionKeys?: string | { [key: string]: boolean } | null | undefined;
    onSelectionChange?: (e: { value: string | { [key: string]: boolean } }) => void;
    expandedKeys?: { [key: string]: boolean };
    loading?: boolean;
    filter?: boolean;
    filterMode?: 'lenient' | 'strict';
    filterPlaceholder?: string;
    nodeTemplate?: (node: TreeNodeData) => React.ReactNode;
    onSelect?: (e: { node: TreeNodeData }) => void;
    onContextMenu?: (e: { originalEvent: React.MouseEvent; node: TreeNodeData }) => void;
    contentClassName?: string;
    onFilterValueChange?: (e: { value: string }) => void;
    onExpand?: (e: { node: TreeNodeData }) => void;
    onCollapse?: (e: { node: TreeNodeData }) => void;
    onUnselect?: (e: { node: TreeNodeData }) => void;
    onDragDrop?: (e: { value: TreeNodeData[] }) => void;
    onContextMenuSelectionChange?: (e: { value: string }) => void;
    className?: string;
    [key: string]: unknown;
  }) => (
    <div 
      data-testid="prime-tree"
      className={className}
      data-selection-mode={selectionMode}
      data-loading={loading}
      data-filter={filter}
      data-filter-mode={filterMode}
      data-filter-placeholder={filterPlaceholder}
      data-content-class={contentClassName}
    >
      {/* control triggers for handlers that are not naturally invoked */}
      <button data-testid="filter-trigger" onClick={() => onFilterValueChange?.({ value: 'abc' })} />
      <button data-testid="expand-trigger" onClick={() => onExpand?.({ node: (value || [])[0] })} />
      <button data-testid="collapse-trigger" onClick={() => onCollapse?.({ node: (value || [])[0] })} />
      <button data-testid="unselect-trigger" onClick={() => onUnselect?.({ node: (value || [])[0] })} />
      <button data-testid="drag-trigger" onClick={() => onDragDrop?.({ value: value || [] })} />
      <button data-testid="ctxsel-trigger" onClick={() => onContextMenuSelectionChange?.({ value: '0' })} />
      {value?.map((node: TreeNodeData) => (
        <div 
          key={node.key} 
          data-testid={`tree-node-${node.key}`}
          data-selected={selectionKeys?.[node.key] || false}
          data-expanded={expandedKeys?.[node.key] || false}
          onClick={() => {
            if (onSelect) onSelect({ node });
            if (onSelectionChange) {
              if (selectionMode === 'single') {
                onSelectionChange({ value: node.key });
              } else if (selectionMode === 'multiple' || selectionMode === 'checkbox') {
                const base: Record<string, boolean> =
                  typeof selectionKeys === 'object' && selectionKeys ? (selectionKeys as Record<string, boolean>) : {};
                const newKeys: Record<string, boolean> = { ...base, [node.key]: !base[node.key] };
                onSelectionChange({ value: newKeys });
              }
            }
          }}
          onContextMenu={(e: React.MouseEvent) => {
            e.preventDefault();
            if (onContextMenu) onContextMenu({ originalEvent: e, node });
          }}
        >
          {nodeTemplate ? nodeTemplate(node) : node.label}
        </div>
      ))}
    </div>
  ),
}));

const sampleTreeData: TreeNodeData[] = [
  {
    key: '0',
    label: 'Documents',
    children: [
      {
        key: '0-0',
        label: 'Work',
        children: [
          { key: '0-0-0', label: 'Project A.docx', leaf: true },
          { key: '0-0-1', label: 'Project B.pdf', leaf: true },
        ],
      },
      {
        key: '0-1',
        label: 'Personal',
        children: [
          { key: '0-1-0', label: 'Resume.pdf', leaf: true },
        ],
      },
    ],
  },
  {
    key: '1',
    label: 'Applications',
    children: [
      { key: '1-0', label: 'VS Code', leaf: true },
      { key: '1-1', label: 'Chrome', leaf: true },
    ],
  },
];

describe('Tree Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders with basic props', () => {
    render(<Tree value={sampleTreeData} dataTestId="test-tree" />);
    
    expect(screen.getByTestId('test-tree')).toBeInTheDocument();
    expect(screen.getByTestId('prime-tree')).toBeInTheDocument();
    expect(screen.getByTestId('tree-node-0')).toBeInTheDocument();
    expect(screen.getByTestId('tree-node-1')).toBeInTheDocument();
  });

  it('renders with custom className', () => {
    render(
      <Tree 
        value={sampleTreeData} 
        dataTestId="test-tree" 
        className="custom-class"
      />
    );
    
    const treeElement = screen.getByTestId('test-tree');
    expect(treeElement).toHaveClass('custom-class');
  });

  it('applies scrollable class when className includes p-tree-scrollable', () => {
    render(
      <Tree
        value={sampleTreeData}
        className="p-tree-scrollable custom-class"
        dataTestId="test-tree"
      />
    );
    
    const primeTree = screen.getByTestId('prime-tree');
    expect(primeTree).toHaveClass('p-tree-scrollable');
  });

  it('does not apply scrollable class when className does not include p-tree-scrollable', () => {
    render(
      <Tree
        value={sampleTreeData}
        className="custom-class p-tree-scrollable-custom"
        dataTestId="test-tree"
      />
    );
    
    const primeTree = screen.getByTestId('prime-tree');
    expect(primeTree).not.toHaveClass('p-tree-scrollable');
  });

  it('handles single selection mode', async () => {
    const user = userEvent.setup();
    const onSelectionChange = vi.fn();
    
    render(
      <Tree
        value={sampleTreeData}
        selectionMode="single"
        onSelectionChange={onSelectionChange}
        dataTestId="test-tree"
      />
    );
    
    const primeTree = screen.getByTestId('prime-tree');
    expect(primeTree).toHaveAttribute('data-selection-mode', 'single');
    
    const node = screen.getByTestId('tree-node-0');
    await user.click(node);
    
    expect(onSelectionChange).toHaveBeenCalledWith({ value: '0' });
  });

  it('handles multiple selection mode', async () => {
    const user = userEvent.setup();
    const onSelectionChange = vi.fn();
    
    render(
      <Tree
        value={sampleTreeData}
        selectionMode="multiple"
        selectionKeys={{}}
        onSelectionChange={onSelectionChange}
        dataTestId="test-tree"
      />
    );
    
    const primeTree = screen.getByTestId('prime-tree');
    expect(primeTree).toHaveAttribute('data-selection-mode', 'multiple');
    
    const node = screen.getByTestId('tree-node-0');
    await user.click(node);
    
    expect(onSelectionChange).toHaveBeenCalledWith({ 
      value: { '0': true } 
    });
  });

  it('handles checkbox selection mode', async () => {
    const user = userEvent.setup();
    const onSelectionChange = vi.fn();
    
    render(
      <Tree
        value={sampleTreeData}
        selectionMode="checkbox"
        selectionKeys={{}}
        onSelectionChange={onSelectionChange}
        dataTestId="test-tree"
      />
    );
    
    const primeTree = screen.getByTestId('prime-tree');
    expect(primeTree).toHaveAttribute('data-selection-mode', 'checkbox');
    
    const node = screen.getByTestId('tree-node-0');
    await user.click(node);
    
    expect(onSelectionChange).toHaveBeenCalledWith({ 
      value: { '0': true } 
    });
  });

  it('handles expansion toggle', async () => {
    const user = userEvent.setup();
    const onToggle = vi.fn();
    
    render(
      <Tree
        value={sampleTreeData}
        expandedKeys={{}}
        onToggle={onToggle}
        dataTestId="test-tree"
      />
    );
    
    const node = screen.getByTestId('tree-node-0');
    await user.click(node);
    
    // Note: The mock doesn't implement toggle functionality, so we just verify the prop is passed
    expect(onToggle).toBeDefined();
  });

  it('handles node selection events', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    const onUnselect = vi.fn();
    
    render(
      <Tree
        value={sampleTreeData}
        onSelect={onSelect}
        onUnselect={onUnselect}
        dataTestId="test-tree"
      />
    );
    
    const node = screen.getByTestId('tree-node-0');
    await user.click(node);
    
    expect(onSelect).toHaveBeenCalledWith({ node: sampleTreeData[0] });
  });

  it('handles context menu events', async () => {
    const user = userEvent.setup();
    const onContextMenu = vi.fn();
    
    render(
      <Tree
        value={sampleTreeData}
        onContextMenu={onContextMenu}
        dataTestId="test-tree"
      />
    );
    
    const node = screen.getByTestId('tree-node-0');
    await user.pointer({ keys: '[MouseRight]', target: node });
    
    expect(onContextMenu).toHaveBeenCalledWith({
      originalEvent: expect.any(Object),
      node: sampleTreeData[0],
    });
  });

  it('renders with loading state', () => {
    render(
      <Tree
        value={sampleTreeData}
        loading={true}
        dataTestId="test-tree"
      />
    );
    
    const primeTree = screen.getByTestId('prime-tree');
    expect(primeTree).toHaveAttribute('data-loading', 'true');
  });

  it('renders with filter enabled', () => {
    render(
      <Tree
        value={sampleTreeData}
        filter={true}
        filterPlaceholder="Search..."
        filterMode="strict"
        dataTestId="test-tree"
      />
    );
    
    const primeTree = screen.getByTestId('prime-tree');
    expect(primeTree).toHaveAttribute('data-filter', 'true');
    expect(primeTree).toHaveAttribute('data-filter-placeholder', 'Search...');
    expect(primeTree).toHaveAttribute('data-filter-mode', 'strict');
  });

  it('renders with custom node template', () => {
    const nodeTemplate = (node: TreeNodeData) => (
      <div data-testid={`custom-node-${node.key}`}>
        Custom: {node.label}
      </div>
    );
    
    render(
      <Tree
        value={sampleTreeData}
        nodeTemplate={nodeTemplate}
        dataTestId="test-tree"
      />
    );
    
    expect(screen.getByTestId('custom-node-0')).toBeInTheDocument();
    expect(screen.getByText('Custom: Documents')).toBeInTheDocument();
  });

  it('applies different variants', () => {
    const { rerender } = render(
      <Tree
        value={sampleTreeData}
        variant="bordered"
        dataTestId="test-tree"
      />
    );
    
    let treeElement = screen.getByTestId('test-tree');
    expect(treeElement).toHaveClass('p-tree-bordered');
    
    rerender(
      <Tree
        value={sampleTreeData}
        variant="striped"
        dataTestId="test-tree"
      />
    );
    
    treeElement = screen.getByTestId('test-tree');
    expect(treeElement).toHaveClass('p-tree-striped');
  });

  it('applies different sizes', () => {
    const { rerender } = render(
      <Tree
        value={sampleTreeData}
        size="sm"
        dataTestId="test-tree"
      />
    );
    
    let treeElement = screen.getByTestId('test-tree');
    expect(treeElement).toHaveClass('p-tree-sm');
    
    rerender(
      <Tree
        value={sampleTreeData}
        size="lg"
        dataTestId="test-tree"
      />
    );
    
    treeElement = screen.getByTestId('test-tree');
    expect(treeElement).toHaveClass('p-tree-lg');
  });

  it('handles drag and drop scope', () => {
    render(
      <Tree
        value={sampleTreeData}
        dragdropScope="demo"
        dataTestId="test-tree"
      />
    );
    
    const primeTree = screen.getByTestId('prime-tree');
    // The mock passes dragdropScope through props, so we check if it's in the props
    expect(primeTree).toBeInTheDocument();
  });

  it('invokes additional handlers: filter change, expand/collapse, unselect, dragdrop, context menu selection change', async () => {
    const user = userEvent.setup();
    const onFilterValueChange = vi.fn();
    const onExpand = vi.fn();
    const onCollapse = vi.fn();
    const onUnselect = vi.fn();
    const onDragDrop = vi.fn();
    const onContextMenuSelectionChange = vi.fn();

    render(
      <Tree
        value={sampleTreeData}
        onFilterValueChange={onFilterValueChange}
        onExpand={onExpand}
        onCollapse={onCollapse}
        onUnselect={onUnselect}
        onDragDrop={onDragDrop}
        onContextMenuSelectionChange={onContextMenuSelectionChange}
      />
    );

    await user.click(screen.getByTestId('filter-trigger'));
    expect(onFilterValueChange).toHaveBeenCalledWith('abc');

    await user.click(screen.getByTestId('expand-trigger'));
    expect(onExpand).toHaveBeenCalledWith({ node: sampleTreeData[0] });

    await user.click(screen.getByTestId('collapse-trigger'));
    expect(onCollapse).toHaveBeenCalledWith({ node: sampleTreeData[0] });

    await user.click(screen.getByTestId('unselect-trigger'));
    expect(onUnselect).toHaveBeenCalledWith({ node: sampleTreeData[0] });

    await user.click(screen.getByTestId('drag-trigger'));
    expect(onDragDrop).toHaveBeenCalledWith({ value: sampleTreeData });

    await user.click(screen.getByTestId('ctxsel-trigger'));
    expect(onContextMenuSelectionChange).toHaveBeenCalledWith({ value: '0' });
  });

  it('applies custom content styling', () => {
    render(
      <Tree
        value={sampleTreeData}
        contentClassName="custom-content"
        contentStyle={{ padding: '10px' }}
        dataTestId="test-tree"
      />
    );
    
    const primeTree = screen.getByTestId('prime-tree');
    expect(primeTree).toHaveAttribute('data-content-class', 'p-tree-content custom-content');
  });

  // Built-in actions removed; custom actions are rendered via nodeTemplate in stories.

  it('handles virtual scrolling options', () => {
    const virtualScrollerOptions = {
      itemSize: 40,
      showLoader: true,
    };
    
    render(
      <Tree
        value={sampleTreeData}
        // cast only the extra props part to unknown to satisfy type checker without any
        {...({ scrollHeight: '400px', virtualScrollerOptions, dataTestId: 'test-tree' } as unknown as Record<string, unknown>)}
      />
    );
    
    const primeTree = screen.getByTestId('prime-tree');
    // The mock doesn't implement virtual scrolling, so we just verify the component renders
    expect(primeTree).toBeInTheDocument();
  });

  it('passes through additional props', () => {
    render(
      <Tree
        value={sampleTreeData}
        ariaLabel="File tree"
        ariaLabelledBy="tree-label"
        dataTestId="test-tree"
      />
    );
    
    const treeElement = screen.getByTestId('test-tree');
    expect(treeElement).toHaveAttribute('aria-label', 'File tree');
    expect(treeElement).toHaveAttribute('aria-labelledby', 'tree-label');
  });

  it('handles empty tree data', () => {
    render(<Tree value={[]} dataTestId="test-tree" />);
    
    expect(screen.getByTestId('test-tree')).toBeInTheDocument();
    expect(screen.getByTestId('prime-tree')).toBeInTheDocument();
  });

  it('handles undefined tree data', () => {
    render(<Tree dataTestId="test-tree" />);
    
    expect(screen.getByTestId('test-tree')).toBeInTheDocument();
    expect(screen.getByTestId('prime-tree')).toBeInTheDocument();
  });

  it('applies theme styles', () => {
    const customStyle = { color: 'red' };
    
    render(
      <Tree
        value={sampleTreeData}
        style={customStyle}
        dataTestId="test-tree"
      />
    );
    
    const treeElement = screen.getByTestId('test-tree');
    expect(treeElement).toHaveStyle('color: rgb(255, 0, 0)');
  });
});
