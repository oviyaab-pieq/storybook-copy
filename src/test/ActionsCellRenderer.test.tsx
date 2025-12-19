import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Edit, Eye, Trash2 } from 'lucide-react';
import ActionsCellRenderer, { ActionItem } from '../components/common/ActionsCellRenderer';

// Mock createPortal since we're testing in jsdom
vi.mock('react-dom', async () => {
  const actual = await vi.importActual('react-dom');
  return {
    ...actual,
    createPortal: (children: React.ReactNode) => children,
  };
});

describe('ActionsCellRenderer', () => {
  const mockEditAction = vi.fn();
  const mockViewAction = vi.fn();
  const mockDeleteAction = vi.fn();

  const singleAction: ActionItem[] = [
    {
      text: 'Edit',
      icon: <Edit className="w-4 h-4" />,
      onClick: mockEditAction
    }
  ];

  const multipleActions: ActionItem[] = [
    {
      text: 'View',
      icon: <Eye className="w-4 h-4" />,
      onClick: mockViewAction
    },
    {
      text: 'Edit',
      icon: <Edit className="w-4 h-4" />,
      onClick: mockEditAction
    },
    {
      text: 'Delete',
      icon: <Trash2 className="w-4 h-4" />,
      onClick: mockDeleteAction,
      className: 'text-red-600 hover:text-red-800'
    }
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Rendering', () => {
    it('renders the trigger button', () => {
      render(<ActionsCellRenderer actions={singleAction} />);

      const button = screen.getByTestId('actions-cell-button');
      expect(button).toBeInTheDocument();
    });

    it('renders with custom button icon', () => {
      const CustomIcon = () => <div data-testid="custom-icon">Custom</div>;

      render(
        <ActionsCellRenderer
          actions={singleAction}
          buttonIcon={<CustomIcon />}
        />
      );

      expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
    });

    it('renders with custom button className', () => {
      render(
        <ActionsCellRenderer
          actions={singleAction}
          buttonClassName="custom-button-class"
        />
      );

      const button = screen.getByTestId('actions-cell-button');
      expect(button).toHaveClass('custom-button-class');
    });

    it('renders with custom data test id', () => {
      render(
        <ActionsCellRenderer
          actions={singleAction}
          dataTestId="custom-test-id"
        />
      );

      expect(screen.getByTestId('custom-test-id')).toBeInTheDocument();
    });
  });

  describe('Menu Interaction', () => {
    it('opens menu when button is clicked', async () => {
      render(<ActionsCellRenderer actions={singleAction} />);

      const button = screen.getByTestId('actions-cell-button');
      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByText('Edit')).toBeInTheDocument();
      });
    });

    it('closes menu when overlay is clicked', async () => {
      render(<ActionsCellRenderer actions={singleAction} />);

      const button = screen.getByTestId('actions-cell-button');
      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByText('Edit')).toBeInTheDocument();
      });

      // Find and click the overlay
      const overlay = document.querySelector('.fixed.inset-0.z-\\[9999\\]');
      expect(overlay).toBeInTheDocument();
      fireEvent.click(overlay!);

      await waitFor(() => {
        expect(screen.queryByText('Edit')).not.toBeInTheDocument();
      });
    });

    it('toggles menu when button is clicked multiple times', async () => {
      render(<ActionsCellRenderer actions={singleAction} />);

      const button = screen.getByTestId('actions-cell-button');

      // Open menu
      fireEvent.click(button);
      await waitFor(() => {
        expect(screen.getByText('Edit')).toBeInTheDocument();
      });

      // Close menu
      fireEvent.click(button);
      await waitFor(() => {
        expect(screen.queryByText('Edit')).not.toBeInTheDocument();
      });
    });

    it('prevents event propagation when button is clicked', () => {
      const mockContainerClick = vi.fn();

      render(
        <div onClick={mockContainerClick}>
          <ActionsCellRenderer actions={singleAction} />
        </div>
      );

      const button = screen.getByTestId('actions-cell-button');
      fireEvent.click(button);

      expect(mockContainerClick).not.toHaveBeenCalled();
    });
  });

  describe('Actions Execution', () => {
    it('executes single action when clicked', async () => {
      render(<ActionsCellRenderer actions={singleAction} />);

      const button = screen.getByTestId('actions-cell-button');
      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByText('Edit')).toBeInTheDocument();
      });

      const editButton = screen.getByText('Edit');
      fireEvent.click(editButton);

      expect(mockEditAction).toHaveBeenCalledTimes(1);

      // Menu should close after action
      await waitFor(() => {
        expect(screen.queryByText('Edit')).not.toBeInTheDocument();
      });
    });

    it('executes correct action from multiple actions', async () => {
      render(<ActionsCellRenderer actions={multipleActions} />);

      const button = screen.getByTestId('actions-cell-button');
      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByText('View')).toBeInTheDocument();
        expect(screen.getByText('Edit')).toBeInTheDocument();
        expect(screen.getByText('Delete')).toBeInTheDocument();
      });

      // Click View action
      fireEvent.click(screen.getByText('View'));
      expect(mockViewAction).toHaveBeenCalledTimes(1);
      expect(mockEditAction).not.toHaveBeenCalled();
      expect(mockDeleteAction).not.toHaveBeenCalled();
    });

    it('applies custom className to action items', async () => {
      render(<ActionsCellRenderer actions={multipleActions} />);

      const button = screen.getByTestId('actions-cell-button');
      fireEvent.click(button);

      await waitFor(() => {
        const deleteButton = screen.getByText('Delete');
        expect(deleteButton).toHaveClass('text-red-600', 'hover:text-red-800');
      });
    });
  });

  describe('Menu Content', () => {
    it('displays all actions with icons', async () => {
      render(<ActionsCellRenderer actions={multipleActions} />);

      const button = screen.getByTestId('actions-cell-button');
      fireEvent.click(button);

      await waitFor(() => {
        // Check all action texts
        expect(screen.getByText('View')).toBeInTheDocument();
        expect(screen.getByText('Edit')).toBeInTheDocument();
        expect(screen.getByText('Delete')).toBeInTheDocument();

        // Check icons are present (Lucide icons have specific classes)
        const actionButtons = screen.getAllByRole('button');
        const actionMenuButtons = actionButtons.filter(btn =>
          btn.textContent === 'View' || btn.textContent === 'Edit' || btn.textContent === 'Delete'
        );
        expect(actionMenuButtons).toHaveLength(3);
      });
    });

    it('handles actions without icons', async () => {
      const textOnlyActions: ActionItem[] = [
        {
          text: 'Text Only Action',
          onClick: mockEditAction
        }
      ];

      render(<ActionsCellRenderer actions={textOnlyActions} />);

      const button = screen.getByTestId('actions-cell-button');
      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByText('Text Only Action')).toBeInTheDocument();
      });

      fireEvent.click(screen.getByText('Text Only Action'));
      expect(mockEditAction).toHaveBeenCalledTimes(1);
    });
  });

  describe('Edge Cases', () => {
    it('handles empty actions array', async () => {
      render(<ActionsCellRenderer actions={[]} />);

      const button = screen.getByTestId('actions-cell-button');
      fireEvent.click(button);

      // Menu should open but show no action items
      await waitFor(() => {
        const overlay = document.querySelector('.fixed.inset-0.z-\\[9999\\]');
        expect(overlay).toBeInTheDocument();
        const dropdown = document.querySelector('.data-grid-actions-menu');
        expect(dropdown).toBeInTheDocument();
        // Dropdown should be empty (no action buttons inside)
        const dropdownContent = dropdown?.querySelector('.py-1');
        expect(dropdownContent?.children.length).toBe(0);
      });
    });

    it('handles action with empty text', async () => {
      const emptyTextAction: ActionItem[] = [
        {
          text: '',
          onClick: mockEditAction
        }
      ];

      render(<ActionsCellRenderer actions={emptyTextAction} />);

      const button = screen.getByTestId('actions-cell-button');
      fireEvent.click(button);

      await waitFor(() => {
        // Should find a button with empty text
        const actionButtons = screen.getAllByRole('button');
        const emptyTextButton = actionButtons.find(btn => btn.textContent === '');
        expect(emptyTextButton).toBeInTheDocument();
      });
    });

    it('maintains proper DOM structure with portals', async () => {
      render(<ActionsCellRenderer actions={singleAction} />);

      const button = screen.getByTestId('actions-cell-button');
      fireEvent.click(button);

      await waitFor(() => {
        // Menu should be rendered (mocked createPortal renders directly)
        expect(screen.getByText('Edit')).toBeInTheDocument();

        // Check that the overlay exists with correct z-index
        const overlay = document.querySelector('.fixed.inset-0.z-\\[9999\\]');
        expect(overlay).toBeInTheDocument();

        // Check that the dropdown container exists with the correct classes
        const dropdown = document.querySelector('.fixed.z-\\[10000\\].data-grid-actions-menu');
        expect(dropdown).toBeInTheDocument();
      });
    });
  });

  describe('Accessibility', () => {
    it('has proper button role and accessibility attributes', () => {
      render(<ActionsCellRenderer actions={singleAction} />);

      const button = screen.getByTestId('actions-cell-button');
      expect(button.tagName).toBe('BUTTON');
    });

    it('action buttons are keyboard accessible', async () => {
      render(<ActionsCellRenderer actions={singleAction} />);

      const button = screen.getByTestId('actions-cell-button');
      fireEvent.click(button);

      await waitFor(() => {
        const editButton = screen.getByText('Edit');
        expect(editButton.tagName).toBe('BUTTON');
      });
    });
  });

  describe('Menu Alignment', () => {
    it('defaults to right alignment', async () => {
      render(<ActionsCellRenderer actions={singleAction} />);

      const button = screen.getByTestId('actions-cell-button');
      fireEvent.click(button);

      await waitFor(() => {
        const dropdown = document.querySelector('.data-grid-actions-menu');
        expect(dropdown).toBeInTheDocument();
        const styles = (dropdown as HTMLElement).style;
        // Right alignment: transform should be translateX(0)
        expect(styles.transform).toBe('translateX(0)');
      });
    });

    it('applies left alignment when menuAlignment is left', async () => {
      render(
        <ActionsCellRenderer
          actions={singleAction}
          menuAlignment="left"
        />
      );

      const button = screen.getByTestId('actions-cell-button');
      fireEvent.click(button);

      await waitFor(() => {
        const dropdown = document.querySelector('.data-grid-actions-menu');
        expect(dropdown).toBeInTheDocument();
        const styles = (dropdown as HTMLElement).style;
        // Left alignment: transform should be translateX(-75%)
        expect(styles.transform).toBe('translateX(-75%)');
      });
    });

    it('applies center alignment when menuAlignment is center', async () => {
      render(
        <ActionsCellRenderer
          actions={singleAction}
          menuAlignment="center"
        />
      );

      const button = screen.getByTestId('actions-cell-button');
      fireEvent.click(button);

      await waitFor(() => {
        const dropdown = document.querySelector('.data-grid-actions-menu');
        expect(dropdown).toBeInTheDocument();
        const styles = (dropdown as HTMLElement).style;
        // Center alignment: transform should be translateX(-50%)
        expect(styles.transform).toBe('translateX(-50%)');
      });
    });

    it('applies right alignment when menuAlignment is right', async () => {
      render(
        <ActionsCellRenderer
          actions={singleAction}
          menuAlignment="right"
        />
      );

      const button = screen.getByTestId('actions-cell-button');
      fireEvent.click(button);

      await waitFor(() => {
        const dropdown = document.querySelector('.data-grid-actions-menu');
        expect(dropdown).toBeInTheDocument();
        const styles = (dropdown as HTMLElement).style;
        // Right alignment: transform should be translateX(0)
        expect(styles.transform).toBe('translateX(0)');
      });
    });

    it('maintains functionality with different alignments', async () => {
      const { rerender } = render(
        <ActionsCellRenderer
          actions={multipleActions}
          menuAlignment="left"
        />
      );

      const button = screen.getByTestId('actions-cell-button');
      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByText('View')).toBeInTheDocument();
      });

      fireEvent.click(screen.getByText('View'));
      expect(mockViewAction).toHaveBeenCalledTimes(1);

      // Test with center alignment
      rerender(
        <ActionsCellRenderer
          actions={multipleActions}
          menuAlignment="center"
        />
      );

      fireEvent.click(button);
      await waitFor(() => {
        expect(screen.getByText('Edit')).toBeInTheDocument();
      });

      fireEvent.click(screen.getByText('Edit'));
      expect(mockEditAction).toHaveBeenCalledTimes(1);
    });
  });

  describe('Header Rendering', () => {
    it('renders header title', async () => {
      render(
        <ActionsCellRenderer
          actions={singleAction}
          headerTitle="Menu Header"
        />
      );

      const button = screen.getByTestId('actions-cell-button');
      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByText('Menu Header')).toBeInTheDocument();
      });
    });

    it('renders header badge', async () => {
      render(
        <ActionsCellRenderer
          actions={singleAction}
          headerBadge={5}
        />
      );

      const button = screen.getByTestId('actions-cell-button');
      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByText('5')).toBeInTheDocument();
      });
    });

    it('renders header logo', async () => {
      const Logo = () => <div data-testid="header-logo">Logo</div>;
      render(
        <ActionsCellRenderer
          actions={singleAction}
          headerLogo={<Logo />}
        />
      );

      const button = screen.getByTestId('actions-cell-button');
      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByTestId('header-logo')).toBeInTheDocument();
      });
    });

    it('prioritizes logo over badge', async () => {
      const Logo = () => <div data-testid="header-logo">Logo</div>;
      render(
        <ActionsCellRenderer
          actions={singleAction}
          headerBadge={5}
          headerLogo={<Logo />}
        />
      );

      const button = screen.getByTestId('actions-cell-button');
      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByTestId('header-logo')).toBeInTheDocument();
        expect(screen.queryByText('5')).not.toBeInTheDocument();
      });
    });

    it('renders both title and badge', async () => {
      render(
        <ActionsCellRenderer
          actions={singleAction}
          headerTitle="Notifications"
          headerBadge={3}
        />
      );

      const button = screen.getByTestId('actions-cell-button');
      fireEvent.click(button);

      await waitFor(() => {
        expect(screen.getByText('Notifications')).toBeInTheDocument();
        expect(screen.getByText('3')).toBeInTheDocument();
      });
    });

    it('applies custom header padding and gap', async () => {
      render(
        <ActionsCellRenderer
          actions={singleAction}
          headerTitle="Header"
          headerBadge={1}
          headerPadding="p-4"
          headerGap="gap-8"
        />
      );

      const button = screen.getByTestId('actions-cell-button');
      fireEvent.click(button);

      await waitFor(() => {
        // We need to find the header container to check classes
        // The header is the first child of the dropdown menu
        const dropdown = document.querySelector('.data-grid-actions-menu');
        const header = dropdown?.firstElementChild;
        expect(header).toHaveClass('p-4');

        // The inner div has the gap class
        const innerDiv = header?.firstElementChild;
        expect(innerDiv).toHaveClass('gap-8');
      });
    });
  });

  describe('Hover Background', () => {
    it('applies hover styles when hover props are provided and hovered', () => {
      render(
        <ActionsCellRenderer
          actions={singleAction}
          hoverBgRadius="rounded"
          hoverBgPadding="p-2"
          hoverBgColor="bg-gray-100"
        />
      );

      const wrapper = screen.getByTestId('actions-hover-wrapper');

      // Initially not hovered
      expect(wrapper).toHaveClass('transition-all', 'duration-200', 'rounded-md', 'p-2');
      expect(wrapper).not.toHaveClass('bg-gray-100');

      // Hover
      fireEvent.mouseEnter(wrapper);
      expect(wrapper).toHaveClass('bg-gray-100');

      // Unhover
      fireEvent.mouseLeave(wrapper);
      expect(wrapper).not.toHaveClass('bg-gray-100');
    });

    it('does not apply hover styles when no hover props are provided', () => {
      render(
        <ActionsCellRenderer
          actions={singleAction}
        />
      );

      const wrapper = screen.getByTestId('actions-hover-wrapper');

      // Should not have any of the hover classes
      expect(wrapper).not.toHaveClass('transition-all', 'duration-200', 'rounded-md', 'p-2');

      // Hover shouldn't do anything
      fireEvent.mouseEnter(wrapper);
      expect(wrapper).not.toHaveClass('bg-gray-100');
    });

    it('applies custom color style for non-tailwind colors', () => {
      render(
        <ActionsCellRenderer
          actions={singleAction}
          hoverBgRadius="rounded"
          hoverBgColor="rgba(0,0,0,0.1)"
        />
      );

      const wrapper = screen.getByTestId('actions-hover-wrapper');

      fireEvent.mouseEnter(wrapper);
      expect(wrapper.style.backgroundColor).toBe('rgba(0, 0, 0, 0.1)');

      fireEvent.mouseLeave(wrapper);
      expect(wrapper.style.backgroundColor).toBe('');
    });

    it('uses none as default for hoverBgRadius and prevents hover when set to none', () => {
      // Test that when hoverBgRadius is 'none' (default), no hover styles are applied
      // even if padding and color are provided
      render(
        <ActionsCellRenderer
          actions={singleAction}
          hoverBgRadius="none"
          hoverBgPadding="p-2"
          hoverBgColor="bg-gray-100"
        />
      );

      const wrapper = screen.getByTestId('actions-hover-wrapper');

      // Should NOT have any hover classes when radius is 'none'
      expect(wrapper).not.toHaveClass('transition-all', 'duration-200', 'p-2');
      expect(wrapper).not.toHaveClass('rounded-sm', 'rounded-md', 'rounded-lg', 'rounded-full');
      
      // Hover should not apply background color
      fireEvent.mouseEnter(wrapper);
      expect(wrapper.style.backgroundColor).toBe('');
    });
  });
});
