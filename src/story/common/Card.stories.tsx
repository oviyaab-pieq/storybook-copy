import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { Package, Users, DollarSign, TrendingUp, TriangleAlert, Building, MoreVertical, MapPin } from 'lucide-react';

// Icon mapping function
const getIconComponent = (iconName: string | null) => {
  if (!iconName) return null;

  const iconMap = {
    Package: <Package className="w-5 h-5 text-green-500" />,
    Users: <Users className="w-5 h-5 text-blue-500" />,
    DollarSign: <DollarSign className="w-5 h-5 text-green-600" />,
    TrendingUp: <TrendingUp className="w-5 h-5 text-purple-500" />,
    Issue: <TriangleAlert className="w-5 h-5 text-red-500" />,
    Building: <Building className="w-5 h-5 text-gray-600" />,
  };

  return iconMap[iconName as keyof typeof iconMap] || null;
};

// Left element mapping
const leftElementMap = {
  Icon: <Package className="w-5 h-5 text-blue-500" />,
  Badge: <Badge dataTestId="left-element-badge" text="New" className="bg-blue-100 text-blue-800 border-blue-200" />,
  Text: <span className="text-gray-500 font-medium text-sm">#1</span>,
  Button: <Button variant="text" dataTestId="left-element-button" className="p-0 h-auto min-h-0 text-blue-600 hover:text-blue-700">Action</Button>,
  Dot: <div className="w-2 h-2 rounded-full bg-red-500" />,
};

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    dataTestId: {
      control: 'text',
      description: 'Test identifier for the card',
    },
    title: {
      control: 'text',
      description: 'Card title',
    },
    value: {
      control: 'text',
      description: 'Main value displayed in the card',
    },
    subtitle: {
      control: 'text',
      description: 'Optional subtitle text',
    },
    icon: {
      control: 'select',
      options: ['None', 'Package', 'Users', 'DollarSign', 'TrendingUp', 'Issue', 'Building'],
      mapping: {
        'None': null,
        'Package': 'Package',
        'Users': 'Users',
        'DollarSign': 'DollarSign',
        'TrendingUp': 'TrendingUp',
        'Issue': 'Issue',
        'Building': 'Building',
      },
      description: 'Optional icon component',
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes',
    },
    subtitleColor: {
      control: 'color',
      description: 'Custom color for subtitle text',
    },
    titleSize: {
      control: 'select',
      options: ['xs', 'sm', 'base', 'lg', 'xl', '2xl'],
      description: 'Dynamic title text size',
    },
    valueSize: {
      control: 'select',
      options: ['xs', 'sm', 'base', 'lg', 'xl', '2xl'],
      description: 'Dynamic value text size (default: 2xl)',
    },
    subtitleSize: {
      control: 'select',
      options: ['xs', 'sm', 'base', 'lg', 'xl', '2xl'],
      description: 'Dynamic subtitle text size (default: sm)',
    },
    iconSize: {
      control: 'select',
      options: ['xs', 'sm', 'base', 'lg', 'xl', '2xl'],
      description: 'Optional icon size',
    },
    subtitles: {
      control: 'object',
      description: 'Array of subtitles with optional { text, size, color, value }',
    },
    spacing: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      description: 'Controls vertical spacing between internal elements (xs, sm, md, lg, xl, or custom Tailwind class like "mb-3")',
    },
    toggle: {
      control: 'object',
      description: 'Toggle configuration object with checked, onChange, disabled, size, and dataTestId',
    },
    badge: {
      control: 'object',
      description: 'Badge configuration object with text, className, and style',
    },
    titleSubtitleSpacing: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      description: 'Controls spacing between title and subtitle (defaults to xs for closer spacing)',
    },
    width: {
      control: 'text',
      description: 'Custom card width (e.g., "300px", "50%", or number for pixels)',
    },
    height: {
      control: 'text',
      description: 'Custom card height (e.g., "200px", "auto", or number for pixels)',
    },
    leftBorder: {
      control: 'boolean',
      description: 'Whether to show a left border on the card',
    },
    leftBorderColor: {
      control: 'color',
      description: 'Color of the left border (defaults to grey)',
    },
    variant: {
      control: 'select',
      options: ['default', 'withToggle', 'withBadge', 'withDot', 'withRightText'],
      description: 'Card variant type',
    },
    dotColor: {
      control: 'color',
      description: 'Color for the colorful dot indicator',
    },
    showToggle: {
      control: 'boolean',
      description: 'Boolean to show/hide toggle',
    },
    showBadge: {
      control: 'boolean',
      description: 'Boolean to show/hide badge',
    },
    showDot: {
      control: 'boolean',
      description: 'Boolean to show/hide dot',
    },
    rightText: {
      control: 'text',
      description: 'Text to display on the right side (for withRightText variant)',
    },
    rightTextSize: {
      control: 'select',
      options: ['xs', 'sm', 'base', 'lg', 'xl', '2xl'],
      description: 'Size of the right text',
    },
    rightTextColor: {
      control: 'color',
      description: 'Color of the right text',
    },
    rightTextAlign: {
      control: 'select',
      options: ['top', 'center', 'bottom'],
      description: 'Vertical alignment of the right text',
    },
    enableRightTextBorder: {
      control: 'boolean',
      description: 'Enable border around right text',
    },
    rightTextBorderColor: {
      control: 'color',
      description: 'Color of the right text border (defaults to grey)',
    },
    rightTextBorderThickness: {
      control: 'text',
      description: 'Thickness of the right text border (e.g., "1px", "2px", "3px")',
    },
    rightTextBorderRadius: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg', 'full'],
      description: 'Border radius of the right text border (none, sm, md, lg, full)',
    },
    cardBackgroundColor: {
      control: 'color',
      description: 'Background color of the card (defaults to white)',
    },
    cardBackgroundOpacity: {
      control: { type: 'range', min: 0, max: 1, step: 0.1 },
      description: 'Opacity of the card background (0-1, defaults to 1)',
    },
    expandedBackgroundColor: {
      control: 'color',
      description: 'Background color when expanded',
    },
    hoverBackgroundColor: {
      control: 'color',
      description: 'Background color on hover',
    },
    leftElement: {
      control: 'select',
      options: ['Icon', 'Badge', 'Text', 'Button', 'Dot'],
      mapping: leftElementMap,
      description: 'Custom element to display on the left (replaces default dot)',
    },
    // Expandable props
    isExpanded: {
      control: 'boolean',
      description: 'Controlled mode - whether the card is expanded',
    },
    defaultExpanded: {
      control: 'boolean',
      description: 'Uncontrolled mode - initial expanded state',
    },
    onExpandChange: {
      action: 'expandChanged',
      description: 'Callback when expand state changes',
    },
    expandableContent: {
      control: false,
      description: 'Content to show when expanded (React.ReactNode)',
    },
    showExpandIcon: {
      control: 'boolean',
      description: 'Show chevron icon to indicate expandable state',
    },
    expandIconPosition: {
      control: 'select',
      options: ['left', 'right'],
      description: 'Position of the expand icon',
    },
    expandOnClick: {
      control: 'boolean',
      description: 'Allow clicking anywhere on card to expand',
    },
    collapseOnClick: {
      control: 'boolean',
      description: 'Allow clicking to collapse when expanded',
    },
  },
  render: (args) => {
    const { icon, width, height, ...restArgs } = args;
    const resolvedIcon = getIconComponent(icon as string | null);

    // Convert width/height to proper types (handle string numbers from Storybook controls)
    const processedWidth = width !== undefined
      ? (typeof width === 'string' && /^\d+$/.test(width) ? parseInt(width, 10) : width)
      : undefined;
    const processedHeight = height !== undefined
      ? (typeof height === 'string' && /^\d+$/.test(height) ? parseInt(height, 10) : height)
      : undefined;

    return <Card {...restArgs} icon={resolvedIcon} width={processedWidth} height={processedHeight} />;
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    dataTestId: 'default-card',
    title: 'Total Products',
    value: "",
    subtitle: "",

    subtitles: [{
      "text": "Prim",
      "size": "sm",
      "color": "green",
      "value": "5"
    }]
  },
};



export const WithIcon: Story = {
  args: {
    dataTestId: 'card-with-icon',
    title: 'Avg Commission',
    value: '$241',
    subtitle: 'Base commission rate',
    icon: 'Package',
  },
};





export const WithDynamicColours: Story = {
  args: {
    dataTestId: 'card-dynamic-colours',
    title: 'Avg Commission',
    value: '$241',
    subtitle: 'Base commission rate',
    icon: 'None',
    className: '',
    subtitleColor: '#000000',
  },
  render: (args) => <Card {...args} icon={null} />, // no icon, natural size matches WithIcon via identical content
  parameters: {
    docs: {
      description: {
        story: 'Card with user-customizable subtitle color via controls. Defaults to black and uses no icon.',
      },
    },
  },
};

export const DynamicSize: Story = {
  render: (args) => (
    <div className="w-full max-w-md mx-auto p-0">
      <Card {...args} />
    </div>
  ),
  args: {
    dataTestId: 'card-dynamic-size',
    title: "Edit Summary",
    value: '',
    titleSize: "lg",
    subtitles: [
      {
        text: 'Prim',
        size: 'sm',
        color: 'green',
        value: '5'
      },
      {
        text: 'Secondary detail in blue',
        size: 'sm',
        color: '#2563eb',
        value: '0'
      },
      {
        text: 'Tertiary note',
        size: 'sm',
        color: '#10b981',
        value: '0'
      }
    ],
    icon: "None",
    subtitleColor: "#ff1616"
  },
  parameters: {
    docs: {
      description: {
        story: 'Card with user-controlled title size, rectangular like other cards regardless of the title size, and multiple subtitles.'
      }
    }
  }
};

export const WithCustomChildren: Story = {
  render: (args) => (
    <div className="w-full max-w-md mx-auto p-0">
      <Card {...args}>
        {/* Top Section with Icon, Title, Subtitle, and Menu */}
        <div
          className="flex items-start justify-between"
          style={{ marginBottom: 'var(--card-spacing, 1rem)' }}
        >
          <div className="flex items-start gap-3 flex-1">
            {/* Light purple square icon with building icon */}
            <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center flex-shrink-0">
              <Building className="w-5 h-5 text-purple-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 text-lg mb-1">Urban Eats</h3>
              <p className="text-sm text-gray-500">Fast-casual healthy options</p>
            </div>
          </div>
          {/* Vertical ellipsis menu icon */}
          <button className="flex-shrink-0 p-1 hover:bg-gray-100 rounded transition-colors">
            <MoreVertical className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Middle Section with Info Items */}
        <div
          className="flex items-center gap-3 text-sm text-gray-500"
          style={{ marginBottom: 'var(--card-spacing, 1rem)' }}
        >
          <div className="flex items-center gap-1.5">
            <Building className="w-4 h-4 text-gray-600" />
            <span>0 QB companies</span>
          </div>
          <span className="text-gray-400">•</span>
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-gray-600" />
            <span>0 locations</span>
          </div>
        </div>

        {/* Bottom Section with Dashboard Link */}
        <div className="pt-2 border-t border-gray-100">
          <button
            type="button"
            className="inline-flex items-center gap-1 text-sm font-medium text-purple-600 hover:text-purple-700 transition-colors cursor-pointer"
          >
            View Dashboard
            <span>→</span>
          </button>


        </div>
      </Card>
    </div>
  ),
  args: {
    dataTestId: 'card-custom-children',

    // Not used when children is provided
    title: '',

    // Not used when children is provided
    value: '',

    spacing: "sm",
  },
  parameters: {
    docs: {
      description: {
        story: 'Card with custom content using the children prop. This example demonstrates a custom layout with icon, title, subtitle, info items, and a dashboard link. The spacing prop controls the vertical spacing between sections using the CSS variable --card-spacing.'
      }
    }
  }
};

export const DynamicHeightAndSizes: Story = {
  args: {
    height: "\"20\""
  },

  render: () => (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card
          dataTestId="card-small-height"
          title="Small Card"
          value="1,234"
          subtitle="Compact view"
          titleSize="sm"
          valueSize="lg"
          subtitleSize="xs"
          height={150}
          icon={getIconComponent('Package')}
        />
        <Card
          dataTestId="card-medium-height"
          title="Medium Card"
          value="5,678"
          subtitle="Standard view"
          titleSize="base"
          valueSize="2xl"
          subtitleSize="sm"
          height={200}
          icon={getIconComponent('Users')}
        />
        <Card
          dataTestId="card-large-height"
          title="Large Card"
          value="9,012"
          subtitle="Expanded view"
          titleSize="lg"
          valueSize="2xl"
          subtitleSize="base"
          height={300}
          icon={getIconComponent('TrendingUp')}
        />
      </div>
      <div className="p-4 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-600 mb-2">
          <strong>Note:</strong> When height is set, the card content scales dynamically. The value section expands to fill available space, while title and subtitle maintain their configured sizes.
        </p>
        <p className="text-xs text-gray-500">
          All text sizes (titleSize, valueSize, subtitleSize) are configurable independently. The card uses flexbox layout to ensure content adapts to the specified height.
        </p>
      </div>
    </div>
  ),

  parameters: {
    docs: {
      description: {
        story: 'Demonstrates cards with different heights and text sizes. The content dynamically adapts to the card height - the value section expands to fill available space while maintaining the configured text sizes for title, value, and subtitle.'
      }
    }
  }
};

export const WithLeftBorderAndCustomColor: Story = {
  args: {
    dataTestId: 'card-with-left-border',
    title: 'Beverage & Alcohol Sales',
    value: "",
    subtitle: 'All beverage revenue including alcohol',
    leftBorder: true,

    // Default grey
    leftBorderColor: "#0049c8",

    spacing: "xs",
    height: "100",
    rightText: "24"
  },
  parameters: {
    docs: {
      description: {
        story: 'Card with a left border. The border color defaults to grey but can be customized using the leftBorderColor prop.'
      }
    }
  }
};


export const WithToggle: Story = {
  render: (args) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [checked, setChecked] = React.useState(false);
    return (
      <Card
        {...args}
        toggle={{
          ...args.toggle,
          checked,
          onChange: setChecked,
        }}
      />
    );
  },
  args: {
    dataTestId: 'card-with-toggle',
    variant: 'withToggle',
    title: 'New York Downtown',
    subtitle: 'Last sync: 2 hours ago',
    toggle: {
      size: 'md',
      dataTestId: 'location-toggle',
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'Card with a toggle switch on the right side, vertically centered. The toggle is clickable and can be controlled via the toggle prop.'
      }
    }
  }
};

export const WithToggleAndDot: Story = {
  render: (args) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [checked, setChecked] = React.useState(false);
    return (
      <Card
        {...args}
        toggle={{
          ...args.toggle,
          checked,
          onChange: setChecked,
        }}
      />
    );
  },
  args: {
    dataTestId: 'card-with-toggle-dot',
    variant: "withBadge",
    title: 'New York Downtown',
    subtitle: 'Last sync: 2 hours ago',

    // Teal color
    dotColor: "#00c7b0",

    toggle: {
      size: 'md',
      dataTestId: 'location-toggle-dot',
    },

    showDot: true,
    showBadge: false,
    showToggle: true,
    subtitleColor: "#828282",
    titleSize: "sm",
    subtitleSize: "sm",
    titleSubtitleSpacing: "xs"
  },
  parameters: {
    docs: {
      description: {
        story: 'Card with toggle switch and colorful dot indicator. The dot appears on the left side next to the title.'
      }
    }
  }
};

export const WithBadge: Story = {
  args: {
    dataTestId: 'card-with-badge',
    variant: 'withBadge',
    title: '4000 - Dine-In Sales',
    subtitle: 'Last synced : 2 hrs ago',
    badge: {
      text: 'Revenue',
      className: 'bg-gray-100 text-gray-900 border-gray-300',
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'Card with a badge on the right side. The badge can be customized with text, className, and style props.'
      }
    }
  }
};

export const WithBadgeAndDot: Story = {
  args: {
    dataTestId: 'card-with-badge-dot',
    variant: "withBadge",
    title: '4000 - Dine-In Sales',
    subtitle: 'Last synced : 2 hrs ago',

    // Teal color
    dotColor: "#db2d2d",

    badge: {
      text: 'Revenue',
      className: 'bg-gray-100 text-gray-900 border-gray-300',
    },
    subtitleColor: "#7f7f7f",
    titleSize: "sm",
  },
  parameters: {
    docs: {
      description: {
        story: 'Card with badge and colorful dot indicator. Both elements are fully customizable.'
      }
    }
  }
};

export const WithCustomizableLeftElement: Story = {
  args: {
    dataTestId: 'card-with-dot',
    variant: "withToggle",
    title: 'Total Accounts',
    value: "",

    // Purple color
    dotColor: '#8b5cf6',

    height: "50",
    subtitle: "",
    spacing: "lg",
    titleSubtitleSpacing: "lg",
    showBadge: true,
    leftElement: "Dot"
  },
  parameters: {
    docs: {
      description: {
        story: 'Card with colorful dot indicator. The dot appears on the left side next to the title. The dotColor prop accepts any valid CSS color value.'
      }
    }
  }
};

export const WithLeftElement: Story = {
  args: {
    dataTestId: 'card-with-left-element',
    variant: "withToggle",
    title: 'Custom Left Element',
    value: "",
    leftElement: "Icon", // Uses the mapping key
    height: "50",
    subtitle: "",
    spacing: "lg",
    titleSubtitleSpacing: "lg",
    showBadge: true
  },
  parameters: {
    docs: {
      description: {
        story: 'Card with a custom left element instead of the default dot. You can select different elements (Icon, Badge, Text, Button, Dot) using the controls.'
      }
    }
  }
};

export const WithRightText: Story = {
  args: {
    dataTestId: 'card-with-right-text',
    variant: 'withRightText',
    title: 'Total Accounts',
    rightText: '24',
    rightTextSize: 'base',
    rightTextColor: '#8b5cf6', // Purple color
  },
  parameters: {
    docs: {
      description: {
        story: 'Card with customizable text on the right side. The text can be any string, with customizable size and color.'
      }
    }
  }
};


export const WithRightTextBorder: Story = {
  args: {
    dataTestId: 'card-with-right-text-border',
    variant: 'withRightText',
    title: 'Total Accounts',
    rightText: '24',
    rightTextSize: 'base',
    rightTextColor: '#8b5cf6',
    enableRightTextBorder: true,
    rightTextBorderColor: '#e5e7eb',
    rightTextBorderThickness: '1px',
    rightTextBorderRadius: 'md',
  },
  parameters: {
    docs: {
      description: {
        story: 'Card with right text that has a border. The border can be customized with color, thickness, and border radius props.'
      }
    }
  }
};








export const WithCustomBackgroundColor: Story = {
  args: {
    dataTestId: 'card-with-bg-color',
    title: 'Important Alert',
    subtitle: 'This card has a custom background color with adjustable opacity',
    leftBorder: true,
    leftBorderColor: '#8b5cf6',
    cardBackgroundColor: "#ff00cc",
    cardBackgroundOpacity: 0.1,
    titleSize: 'base',
    subtitleSize: 'sm',
  },
  parameters: {
    docs: {
      description: {
        story: 'Single card with custom background color and opacity. Use the controls to adjust the background color and opacity in real-time.'
      }
    }
  }
};

export const ExpandableCard: Story = {
  render: (args) => (
    <div className="w-full max-w-md mx-auto">
      <Card
        {...args}
        dataTestId="change-history-card-example"
        titleSubtitleSpacing="sm"
        height="auto"
        cardBackgroundColor="#f3f4f6"
        expandedBackgroundColor="#ffffff"
        title="Edited by Unknown User"
        subtitles={[
          {
            text: 'Fields changed: Database, Policy Number',
            size: 'xs',
            color: '#6b7280'
          },
          {
            text: 'Rationale: Update db',
            size: 'sm',
            color: '#1f2937'
          }
        ]}
        rightText="12/01/2025 at 12:01 PM"
        rightTextSize="xs"
        width="500px"
        rightTextColor="#6b7280"
        variant="withRightText"
        expandableContent={
          <div className="space-y-3">
            <div>
              <h4 className="font-semibold text-sm text-gray-700 mb-2">Field Changes:</h4>
              <div className="space-y-2">
                <div className="p-3 rounded border border-gray-200" style={{ backgroundColor: 'var(--expanded-bg-color, #f9fafb)' }}>
                  <span className="text-sm">
                    Database:{' '}
                    <span>(empty)</span>
                    {' → '}
                    <strong>DB</strong>
                  </span>
                </div>
                <div className="p-3 rounded border border-gray-200" style={{ backgroundColor: 'var(--expanded-bg-color, #f9fafb)' }}>
                  <span className="text-sm">
                    Policy Number:{' '}
                    <span className="text-gray-500">(empty)</span>
                    {' → '}
                    <strong>123</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>
        }
        showExpandIcon={true}
        expandIconPosition="left"
      />
    </div>
  ),
  args: {
    dataTestId: 'expandable-card',
    title: 'Edit History',
    subtitle: 'Fields changed: Statement Type, Database',
    showExpandIcon: true,
    expandIconPosition: 'left',
    rightTextAlign: 'top',
  },
  parameters: {
    docs: {
      description: {
        story: 'Basic expandable card. Click anywhere on the card to expand and see additional content. The chevron icon rotates to indicate the expanded state. Use the controls to modify props dynamically.'
      }
    }
  }
};

export const MultipleExpandableCards: Story = {
  render: () => (
    <div className="w-full max-w-3xl mx-auto space-y-4">
      <Card
        dataTestId="expandable-card-1"
        title="Edited by Unknown User"
        subtitle="Fields changed: Statement Type, Database"
        rightText="11/27/2025 at 11:44 PM"
        variant="withRightText"
        expandableContent={
          <div className="space-y-3">
            <div>
              <h4 className="font-semibold text-sm text-gray-700 mb-2">Field Changes:</h4>
              <div className="space-y-2">
                <div className="p-3 bg-gray-50 rounded border">
                  <span className="text-sm">Statement Type: <span className="line-through text-gray-500">RN</span> → <strong>RNN</strong></span>
                </div>
                <div className="p-3 bg-gray-50 rounded border">
                  <span className="text-sm">Database: <span className="line-through text-gray-500">DBB</span> → <strong>DBBB</strong></span>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              <strong>Rationale:</strong> update db
            </p>
          </div>
        }
        showExpandIcon={true}
        expandIconPosition="left"
      />
      <Card
        dataTestId="expandable-card-2"
        title="Edited by John Doe"
        subtitle="Fields changed: Status, Priority"
        rightText="11/26/2025 at 3:20 PM"
        variant="withRightText"
        expandableContent={
          <div className="space-y-3">
            <div>
              <h4 className="font-semibold text-sm text-gray-700 mb-2">Field Changes:</h4>
              <div className="space-y-2">
                <div className="p-3 bg-gray-50 rounded border">
                  <span className="text-sm">Status: <span className="line-through text-gray-500">Pending</span> → <strong>Completed</strong></span>
                </div>
                <div className="p-3 bg-gray-50 rounded border">
                  <span className="text-sm">Priority: <span className="line-through text-gray-500">Low</span> → <strong>High</strong></span>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              <strong>Rationale:</strong> Updated based on client feedback
            </p>
          </div>
        }
        showExpandIcon={true}
        expandIconPosition="left"
      />
      <Card
        dataTestId="expandable-card-3"
        title="Edited by Jane Smith"
        subtitle="Fields changed: Description"
        rightText="11/25/2025 at 9:15 AM"
        variant="withRightText"
        expandableContent={
          <div className="space-y-3">
            <div>
              <h4 className="font-semibold text-sm text-gray-700 mb-2">Field Changes:</h4>
              <div className="p-3 bg-gray-50 rounded border">
                <span className="text-sm">Description: Updated with additional context and requirements</span>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              <strong>Rationale:</strong> Added more details for clarity
            </p>
          </div>
        }
        showExpandIcon={true}
        expandIconPosition="left"
      />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Multiple expandable cards in a list. Each card can be expanded independently. This demonstrates how expandable cards work in a collection.'
      }
    }
  }
};

