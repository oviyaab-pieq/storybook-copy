import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import Tooltip from '../../components/common/Tooltip';
import Button from '../../components/common/Button';

const meta: Meta<typeof Tooltip> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A flexible tooltip component with support for placement, arrows, delays, interactive mode, and customizable colors. Supports both controlled and uncontrolled visibility states.'
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    content: {
      control: 'text',
      description: 'Tooltip content - can be a string or React node'
    },
    header: {
      control: 'text',
      description: 'Optional header content'
    },
    placement: {
      control: { type: 'select' },
      options: ['top', 'bottom', 'left', 'right'],
      description: 'Placement of the tooltip relative to the trigger'
    },
    alignment: {
      control: { type: 'select' },
      options: ['start', 'center', 'end'],
      description: 'Alignment of the tooltip along the placement axis (deprecated: use arrowPosition instead)'
    },
    arrowPosition: {
      control: { type: 'text' },
      description: 'Dynamic arrow position - can be a number (pixels) or string (percentage like "50%"). Defaults to center. For example: 50, "50%", "25%", 100'
    },
    arrowType: {
      control: { type: 'select' },
      options: ['none', 'solid', 'outline'],
      description: 'Type of arrow to display'
    },
    arrowSize: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Size of the arrow'
    },
    showDelay: {
      control: { type: 'number', min: 0, max: 2000, step: 100 },
      description: 'Show delay in milliseconds'
    },
    hideDelay: {
      control: { type: 'number', min: 0, max: 2000, step: 100 },
      description: 'Hide delay in milliseconds'
    },
    interactive: {
      control: 'boolean',
      description: 'Whether the tooltip is interactive (can be hovered)'
    },
    backgroundColor: {
      control: 'color',
      description: 'Background color of the tooltip'
    },
    textColor: {
      control: 'color',
      description: 'Text color of the tooltip content'
    },
    headerColor: {
      control: 'color',
      description: 'Header text color'
    },
    customArrowColor: {
      control: 'color',
      description: 'Custom arrow color - overrides default arrow color (background color for solid, text color for outline)'
    },
    open: {
      control: 'boolean',
      description: 'Controlled visibility state'
    },
    contentAlignment: {
      control: { type: 'select' },
      options: ['left', 'center', 'right'],
      description: 'Content alignment within the tooltip'
    },
    messageSize: {
      control: { type: 'number', min: 8, max: 32, step: 1 },
      description: 'Message text size in pixels'
    },
    headerSize: {
      control: { type: 'number', min: 8, max: 32, step: 1 },
      description: 'Header text size in pixels'
    },
    offset: {
      control: { type: 'number', min: 0, max: 50, step: 1 },
      description: 'Offset from the trigger element in pixels'
    },
    disabled: {
      control: 'boolean',
      description: 'Whether to disable the tooltip'
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic tooltip
export const Basic: Story = {
  args: {
    dataTestId: 'basic-tooltip',
    content: 'This is a basic tooltip',
    placement: 'bottom',
    children: <Button dataTestId="trigger-btn">Hover me</Button>,
  },
};


// With action element
export const WithAction: Story = {
  args: {
    dataTestId: 'action-tooltip',
    header: 'Information',
    content: 'This tooltip includes an action button. Click the button below to see interactivity!',

    action: (
      <Button
        dataTestId="tooltip-action-btn"
        variant="outline"
        onClick={() => alert('Tooltip is interactive! You can click buttons and interact with elements inside the tooltip.')}
        style={{
          backgroundColor: 'transparent',
          borderColor: '#ffffff',
          color: '#ffffff',
          padding: '4px 8px',
          fontSize: '12px'
        }}
      >
        Learn More
      </Button>
    ),

    placement: 'bottom',
    backgroundColor: '#6b46c1',
    textColor: '#ffffff',
    children: <Button dataTestId="trigger-btn">Hover me</Button>,
    hideDelay: 600,
    interactive: true
  },
};

// All placements
export const AllPlacements: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '60px', alignItems: 'center', padding: '100px' }}>
      <Tooltip
        dataTestId="top-tooltip"
        content="Top placement"
        placement="top"
        children={<Button dataTestId="top-btn">Top</Button>}
      />
      <div style={{ display: 'flex', gap: '60px' }}>
        <Tooltip
          dataTestId="left-tooltip"
          content="Left placement"
          placement="left"
          children={<Button dataTestId="left-btn">Left</Button>}
        />
        <Tooltip
          dataTestId="right-tooltip"
          content="Right placement"
          placement="right"
          children={<Button dataTestId="right-btn">Right</Button>}
        />
      </div>
      <Tooltip
        dataTestId="bottom-tooltip"
        content="Bottom placement"
        placement="bottom"
        children={<Button dataTestId="bottom-btn">Bottom</Button>}
      />
    </div>
  ),
};



// Custom colors
export const WithHeaderAndCustomColors: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '40px', alignItems: 'center', padding: '60px', flexWrap: 'wrap' }}>
      <Tooltip
        dataTestId="purple-tooltip"
        content="Purple background"
        backgroundColor="#6b46c1"
        textColor="#ffffff"
        placement="bottom"
        children={<Button dataTestId="purple-btn">Purple</Button>}
      />
      <Tooltip
        dataTestId="blue-tooltip"
        content="Blue background"
        backgroundColor="#3b82f6"
        textColor="#ffffff"
        placement="bottom"
        children={<Button dataTestId="blue-btn">Blue</Button>}
      />
      <Tooltip
        dataTestId="green-tooltip"
        content="Green background"
        backgroundColor="#10b981"
        textColor="#ffffff"
        placement="bottom"
        children={<Button dataTestId="green-btn">Green</Button>}
      />
      <Tooltip
        dataTestId="red-tooltip"
        content="Red background"
        backgroundColor="#ef4444"
        textColor="#ffffff"
        placement="bottom"
        children={<Button dataTestId="red-btn">Red</Button>}
      />
      <Tooltip
        dataTestId="dark-tooltip"
        content="Dark background with custom header color"
        header="Dark Theme"
        backgroundColor="#1f2937"
        textColor="#f3f4f6"
        headerColor="#fbbf24"
        placement="bottom"
        children={<Button dataTestId="dark-btn">Dark</Button>}
      />
    </div>
  ),
};


// Arrow position and color examples
export const ArrowPositionAndColor: Story = {
  args: {
    messageSize: 8
  },

  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', alignItems: 'center', padding: '60px' }}>
      <div style={{ display: 'flex', gap: '40px', alignItems: 'center', flexWrap: 'wrap' }}>
        <Tooltip
          dataTestId="arrow-center-red-tooltip"
          content="Center position, red arrow"
          placement="bottom"
          arrowPosition="50%"
          arrowType="solid"
          backgroundColor="#6b46c1"
          customArrowColor="#ef4444"
          children={<Button dataTestId="center-red-btn">Center Red</Button>}
        />
        <Tooltip
          dataTestId="arrow-25-blue-tooltip"
          content="25% position, blue arrow"
          placement="bottom"
          arrowPosition="25%"
          arrowType="solid"
          backgroundColor="#6b46c1"
          customArrowColor="#3b82f6"
          children={<Button dataTestId="25-blue-btn">25% Blue</Button>}
        />
        <Tooltip
          dataTestId="arrow-75-green-tooltip"
          content="75% position, green arrow"
          placement="bottom"
          arrowPosition="75%"
          arrowType="solid"
          backgroundColor="#6b46c1"
          customArrowColor="#10b981"
          children={<Button dataTestId="75-green-btn">75% Green</Button>}
        />
        <Tooltip
          dataTestId="arrow-pixel-yellow-tooltip"
          content="80px position, yellow arrow"
          placement="bottom"
          arrowPosition={80}
          arrowType="solid"
          backgroundColor="#6b46c1"
          customArrowColor="#fbbf24"
          children={<Button dataTestId="pixel-yellow-btn">80px Yellow</Button>}
        />
      </div>
      <div style={{ display: 'flex', gap: '40px', alignItems: 'center', flexWrap: 'wrap' }}>
        <Tooltip
          dataTestId="arrow-top-purple-tooltip"
          content="Top placement, center, purple arrow"
          placement="top"
          arrowPosition="50%"
          arrowType="solid"
          backgroundColor="#1f2937"
          customArrowColor="#8b5cf6"
          children={<Button dataTestId="top-purple-btn">Top Purple</Button>}
        />
        <Tooltip
          dataTestId="arrow-right-outline-tooltip"
          content="Right, 30% position, blue outline"
          placement="right"
          arrowPosition="30%"
          arrowType="outline"
          backgroundColor="#ffffff"
          textColor="#1f2937"
          customArrowColor="#3b82f6"
          children={<Button dataTestId="right-outline-btn">Right Outline</Button>}
        />
        <Tooltip
          dataTestId="arrow-left-outline-tooltip"
          content="Left, 70% position, orange outline"
          placement="left"
          arrowPosition="70%"
          arrowType="outline"
          backgroundColor="#1f2937"
          textColor="#ffffff"
          customArrowColor="#f59e0b"
          children={<Button dataTestId="left-outline-btn">Left Outline</Button>}
        />
      </div>
    </div>
  ),

  parameters: {
    docs: {
      description: {
        story: 'Examples combining arrowPosition and customArrowColor props. Arrow position can be set using pixels (number) or percentage (string like "50%"). Custom arrow color works with both solid and outline arrow types. Defaults to center position when arrowPosition is not specified.'
      }
    }
  }
};

