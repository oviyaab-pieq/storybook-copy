import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Edit, Eye, Trash2 } from 'lucide-react';
import ActionsCellRenderer, { ActionItem } from '../../components/common/ActionsCellRenderer';

const meta: Meta<typeof ActionsCellRenderer> = {
  title: 'Components/ActionsCellRenderer',
  component: ActionsCellRenderer,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A reusable dropdown actions component for AG Grid cells. Displays a button that opens a dropdown menu with configurable actions.'
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    actions: {
      description: 'Array of action items to display in the dropdown',
      control: 'object'
    },
    buttonIcon: {
      description: 'Icon for the trigger button',
      control: false
    },
    iconOrientation: {
      description: 'Icon orientation - horizontal or vertical three-dots icon',
      control: 'select',
      options: ['horizontal', 'vertical']
    },
    iconColor: {
      description: 'Color for the icon (e.g., #000000, red, rgb(255, 0, 0))',
      control: 'color'
    },
    buttonClassName: {
      description: 'Additional CSS classes for the trigger button',
      control: 'text'
    },
    dataTestId: {
      description: 'Test ID for the trigger button',
      control: 'text'
    },
    headerTitle: {
      description: 'Optional header title displayed at the top of the dropdown',
      control: 'text'
    },
    headerBadge: {
      description: 'Optional header badge displayed on the right side of the header',
      control: 'text'
    },
    headerLogo: {
      description: 'Optional header logo displayed on the right side of the header (takes priority over badge)',
      control: false
    },
    headerPadding: {
      description: 'Optional header padding class (defaults to \'px-3 py-2\')',
      control: 'text'
    },
    headerGap: {
      description: 'Optional gap between header title and badge/logo (e.g., \'gap-4\')',
      control: 'text'
    },
    maxHeight: {
      description: 'Optional max height for the dropdown list',
      control: 'text'
    },
    dropdownWidth: {
      description: 'Optional width for the dropdown menu',
      control: 'text'
    },
    menuAlignment: {
      description: 'Menu alignment relative to the trigger button',
      control: 'select',
      options: ['left', 'center', 'right']
    },
    hoverBgRadius: {
      description: 'Controls border-radius of the hover background (defaults to \'none\')',
      control: 'select',
      options: ['none', 'rounded', 'curved', 'circular']
    },
    hoverBgPadding: {
      description: 'Controls padding applied when the hover background appears',
      control: 'select',
      options: ['p-1', 'p-2', 'p-3']
    },
    hoverBgColor: {
      description: 'Controls the background color + opacity during hover (e.g., bg-gray-100, rgba(0,0,0,0.1))',
      control: 'color'
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic Edit Action
const basicActions: ActionItem[] = [
  {
    text: 'Edit',
    className: 'cursor-pointer',
    icon: <Edit className="w-4 h-4" />,
    onClick: () => alert('Edit clicked!')
  }
];

// Multiple Actions
const multipleActions: ActionItem[] = [
  {
    text: 'View',
    className: 'cursor-pointer',
    icon: <Eye className="w-4 h-4" />,
    onClick: () => alert('View clicked!')
  },
  {
    text: 'Edit',
    className: 'cursor-pointer',
    icon: <Edit className="w-4 h-4" />,
    onClick: () => alert('Edit clicked!')
  },
  {
    text: 'Delete',
    
    icon: <Trash2 className="w-4 h-4" />,
    onClick: () => alert('Delete clicked!'),
    className: 'text-red-600 hover:bg-red-50 cursor-pointer'
  }
];

// Actions without icons
const textOnlyActions: ActionItem[] = [
  {
    className: 'cursor-pointer',
    text: 'View Details',
    onClick: () => alert('View Details clicked!')
  },
  {
    className: 'cursor-pointer',
    text: 'Edit Record',
    onClick: () => alert('Edit Record clicked!')
  },
  { 
    className: 'cursor-pointer',
    text: 'Archive',
    onClick: () => alert('Archive clicked!')
  }
];

const salesActions: ActionItem[] = [
  {
    text: '4000',
    icon: <span className="text-gray-600">Dine-In Sales</span>,
    onClick: () => { },
    className: 'justify-between text-gray-400 cursor-pointer'
  },
  {
    text: '4010',
    icon: <span className="text-gray-600">Delivery Sales</span>,
    onClick: () => { },
    className: 'justify-between text-gray-400 cursor-pointer'
  },
  {
    text: '4020',
    icon: <span className="text-gray-600">Takeout Sales</span>,
    onClick: () => { },
    className: 'justify-between text-gray-400 cursor-pointer'
  },
  {
    text: '4030',
    icon: <span className="text-gray-600">Catering Sales</span>,
    onClick: () => { },
    className: 'justify-between text-gray-400 cursor-pointer'
  },
  {
    text: '4100',
    icon: <span className="text-gray-600">Food Sales</span>,
    onClick: () => { },
    className: 'justify-between text-gray-400 cursor-pointer'
  },
  {
    text: '4110',
    icon: <span className="text-gray-600">Beverage Sales</span>,
    onClick: () => { },
    className: 'justify-between text-gray-400 cursor-pointer'
  },
  {
    text: '4120',
    icon: <span className="text-gray-600">Alcohol Sales</span>,
    onClick: () => { },
    className: 'justify-between text-gray-400 cursor-pointer'
  },
  {
    text: '4200',
    icon: <span className="text-gray-600">Merchandise Sales</span>,
    onClick: () => { },
    className: 'justify-between text-gray-400 cursor-pointer'
  },
  {
    text: '4210',
    icon: <span className="text-gray-600">Gift Card Sales</span>,
    onClick: () => { },
    className: 'justify-between text-gray-400 cursor-pointer'
  }
];

export const Default: Story = {
  args: {
    actions: basicActions,
    dataTestId: 'default-actions',
    hoverBgRadius: "none",
    hoverBgPadding: "p-2"
  }
};

export const MultipleActions: Story = {
  args: {
    actions: multipleActions,
    dataTestId: 'multiple-actions',
    hoverBgRadius: 'none'
  }
};

export const TextOnlyActions: Story = {
  args: {
    actions: textOnlyActions,
    dataTestId: 'text-only-actions',
    hoverBgRadius: 'none',

  }
};



export const WithHeaderAndCustomRightElement: Story = {
  args: {
    actions: multipleActions,
    headerTitle: 'Account Actions',
    headerLogo: <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold">A</div>,
    headerPadding: 'px-4 py-2.5',
    headerGap: 'gap-3',
    dataTestId: 'actions-with-header-logo',
    hoverBgRadius: 'none'
  }
};


export const HeaderTitleOnly: Story = {
  args: {
    actions: basicActions,
    headerTitle: 'Quick Actions',
    dataTestId: 'actions-header-title-only',
    hoverBgRadius: 'none'
  }
};


export const WithCustomWidthAndHeight: Story = {
  args: {
    actions: salesActions,
    headerTitle: 'Total Sales',
    headerBadge: '9 accounts',
    maxHeight: '200px',
    dropdownWidth: '280px',
    dataTestId: 'sales-menu-actions',
    hoverBgRadius: 'none'
  }
};

export const VerticalIcon: Story = {
  args: {
    actions: multipleActions,
    iconOrientation: 'vertical',
    dataTestId: 'vertical-icon-actions',
    hoverBgRadius: 'none'
  }
};

export const CustomIconColor: Story = {
  args: {
    actions: multipleActions,
    iconColor: '#3B82F6',
    dataTestId: 'custom-color-actions',
    hoverBgRadius: 'none'
  }
};

export const VerticalIconWithColor: Story = {
  args: {
    actions: multipleActions,
    iconOrientation: 'vertical',
    iconColor: '#EF4444',
    dataTestId: 'vertical-colored-actions',
    hoverBgRadius: 'none'
  }
};

export const WithHoverBackground: Story = {
  args: {
    actions: multipleActions,
    hoverBgRadius: 'circular',
    hoverBgPadding: 'p-2',
    hoverBgColor: 'bg-gray-100',
    dataTestId: 'hover-bg-actions',
    iconOrientation: "vertical",
    menuAlignment: "right"
  }
};

export const CustomAlignment: Story = {
  args: {
    hoverBgColor: "bg-gray-100",
    hoverBgRadius: "circular",
    hoverBgPadding: "p-2",
    iconColor: "#000000"
  },

  render: (args) => (
    <div className="flex flex-row gap-8 items-start">
      <div className="flex flex-col gap-4">
        <h3 className="text-sm font-semibold text-gray-700">Left Alignment</h3>
        <ActionsCellRenderer
          actions={multipleActions}
          menuAlignment="left"
          dataTestId="menu-alignment-left"
          hoverBgRadius={args.hoverBgRadius}
          hoverBgPadding={args.hoverBgPadding}
          hoverBgColor={args.hoverBgColor}
          iconColor={args.iconColor}
        />
      </div>
      <div className="flex flex-col gap-4">
        <h3 className="text-sm font-semibold text-gray-700">Center Alignment</h3>
        <ActionsCellRenderer
          actions={multipleActions}
          menuAlignment="center"
          dataTestId="menu-alignment-center"
          hoverBgRadius={args.hoverBgRadius}
          hoverBgPadding={args.hoverBgPadding}
          hoverBgColor={args.hoverBgColor}
          iconColor={args.iconColor}
        />
      </div>
      <div className="flex flex-col gap-4">
        <h3 className="text-sm font-semibold text-gray-700">Right Alignment (Default)</h3>
        <ActionsCellRenderer
          actions={multipleActions}
          menuAlignment="right"
          dataTestId="menu-alignment-right"
          hoverBgRadius={args.hoverBgRadius}
          hoverBgPadding={args.hoverBgPadding}
          hoverBgColor={args.hoverBgColor}
          iconColor={args.iconColor}
        />
      </div>
    </div>
  )
};
