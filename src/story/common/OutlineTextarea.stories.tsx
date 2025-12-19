import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import OutlineTextarea from '../../components/common/OutlineTextarea';
import { MessageSquare, AlertCircle, CheckCircle2 } from 'lucide-react';

const meta: Meta<typeof OutlineTextarea> = {
  title: 'Components/OutlineTextarea',
  component: OutlineTextarea,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A multiline text input component with a floating label, validation states, auto-resize, manual resizing, icons, and customizable styling.'
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    dataTestId: {
      control: 'text',
      description: 'Test ID for the textarea element',
    },
    label: {
      control: 'text',
      description: 'Label text for the textarea',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text for the textarea',
    },
    error: {
      control: 'boolean',
      description: 'Shows error state when true',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the textarea when true',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size variant of the textarea',
    },
    required: {
      control: 'boolean',
      description: 'Marks the field as required and shows red asterisk'
    },
    autoResize: {
      control: 'boolean',
      description: 'Enable auto-resize based on content',
    },
    focusGrow: {
      control: 'boolean',
      description: 'Enable focus-grow behavior: fixed height/width when unfocused, grows to show all content when focused',
    },
    height: {
      control: 'text',
      description: 'Explicit height for the textarea (e.g., "200px", 200). Takes precedence over size prop.',
    },
    width: {
      control: 'text',
      description: 'Explicit width for the textarea (e.g., "500px", 500). Takes precedence over size prop.',
    },
    resizable: {
      control: 'select',
      options: ['none', 'both', 'vertical', 'horizontal'],
      description: 'Allow manual resizing direction',
    },
    backgroundFillColor: {
      control: 'color',
      description: 'Background fill color for the textarea',
    },
    leftIcon: {
      control: false,
      description: 'Left icon element',
    },
    rightIcon: {
      control: false,
      description: 'Right icon element',
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes for the textarea',
    },
    containerClassName: {
      control: 'text',
      description: 'Additional CSS classes for the container',
    },
    // Theme props
    primaryColor: {
      control: 'color',
      description: 'Primary color for the textarea',
    },
    primaryHoverColor: {
      control: 'color',
      description: 'Primary hover color',
    },
    textColor: {
      control: 'color',
      description: 'Text color',
    },
    textPlaceholderColor: {
      control: 'color',
      description: 'Placeholder text color',
    },
    backgroundColor: {
      control: 'color',
      description: 'Background color',
    },
    borderColor: {
      control: 'color',
      description: 'Border color',
    },
    borderFocusColor: {
      control: 'color',
      description: 'Border focus color',
    },
    errorColor: {
      control: 'color',
      description: 'Error color',
    },
    successColor: {
      control: 'color',
      description: 'Success color',
    },
    labelAboveBorder: {
      control: 'boolean',
      description: 'If true, label is positioned above the border. If false, label is positioned on the border with background.',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic textarea
export const Default: Story = {
  args: {
    dataTestId: 'textarea-default',
    label: 'Message',
    placeholder: 'Enter your message here...',
  },
  render: (args) => (
    <div className="w-96 pt-4">
      <OutlineTextarea {...args} />
    </div>
  ),
};

// With label
export const WithLabel: Story = {
  args: {
    dataTestId: 'textarea-with-label',
    label: 'Description',
    placeholder: 'Enter a description...',
  },
  render: (args) => (
    <div className="w-96 pt-4">
      <OutlineTextarea {...args} />
    </div>
  ),
};

// Size variants
export const Small: Story = {
  args: {
    dataTestId: 'textarea-small',
    label: 'Small Textarea',
    placeholder: 'Small size textarea...',
    size: 'sm',
  },
  render: (args) => (
    <div className="w-96 pt-4">
      <OutlineTextarea {...args} />
    </div>
  ),
};

export const Medium: Story = {
  args: {
    dataTestId: 'textarea-medium',
    label: 'Medium Textarea',
    placeholder: 'Medium size textarea...',
    size: 'md',
  },
  render: (args) => (
    <div className="w-96 pt-4">
      <OutlineTextarea {...args} />
    </div>
  ),
};

export const Large: Story = {
  args: {
    dataTestId: 'textarea-large',
    label: 'Large Textarea',
    placeholder: 'Large size textarea...',
    size: 'lg',
  },
  render: (args) => (
    <div className="w-96 pt-4">
      <OutlineTextarea {...args} />
    </div>
  ),
};

// States
export const Error: Story = {
  args: {
    dataTestId: 'textarea-error',
    label: 'Error State',
    placeholder: 'This field has an error...',
    error: true,
  },
  render: (args) => (
    <div className="w-96 pt-4">
      <OutlineTextarea {...args} />
    </div>
  ),
};

export const Disabled: Story = {
  args: {
    dataTestId: 'textarea-disabled',
    label: 'Disabled State',
    placeholder: 'This textarea is disabled...',
    disabled: true,
    value: 'This is disabled text',
  },
  render: (args) => (
    <div className="w-96 pt-4">
      <OutlineTextarea {...args} />
    </div>
  ),
};

// Required field
export const Required: Story = {
  args: {
    dataTestId: 'textarea-required',
    label: 'Description',
    placeholder: 'This field is required...',
    required: true,
  },
  render: (args) => (
    <div className="w-96 pt-4">
      <OutlineTextarea {...args} />
    </div>
  ),
};

// With icons
export const WithLeftIcon: Story = {
  args: {
    dataTestId: 'textarea-left-icon',
    label: 'Message',
    placeholder: 'Enter your message...',
    leftIcon: <MessageSquare className="text-gray-400" size={20} />,
  },
  render: (args) => (
    <div className="w-96 pt-4">
      <OutlineTextarea {...args} />
    </div>
  ),
};

export const WithRightIcon: Story = {
  args: {
    dataTestId: 'textarea-right-icon',
    label: 'Status',
    placeholder: 'Enter status...',
    rightIcon: <CheckCircle2 className="text-green-500" size={20} />,
  },
  render: (args) => (
    <div className="w-96 pt-4">
      <OutlineTextarea {...args} />
    </div>
  ),
};

export const WithBothIcons: Story = {
  args: {
    dataTestId: 'textarea-both-icons',
    label: 'Feedback',
    placeholder: 'Enter your feedback...',
    leftIcon: <MessageSquare className="text-gray-400" size={20} />,
    rightIcon: <AlertCircle className="text-blue-500" size={20} />,
  },
  render: (args) => (
    <div className="w-96 pt-4">
      <OutlineTextarea {...args} />
    </div>
  ),
};

// Auto-resize
export const AutoResize: Story = {
  args: {
    dataTestId: 'textarea-auto-resize',
    label: 'Auto-Resize Textarea',
    placeholder: 'Type or paste content to see auto-resize...',
    autoResize: true,
    resizable: 'both',
    defaultValue: 'This textarea will automatically resize based on content.\n\nTry adding more lines or pasting a large amount of text.',
  },
  render: (args) => (
    <div className="w-96 pt-4">
      <OutlineTextarea {...args} />
    </div>
  ),
};

// Resizable
export const Resizable: Story = {
  args: {
    dataTestId: 'textarea-resizable',
    label: 'Resizable Textarea',
    placeholder: 'Drag the bottom-right corner to resize...',
    resizable: 'both',
    defaultValue: 'This textarea can be resized. When you resize it smaller, the text will wrap and scrollbars will appear if the content overflows.',
  },
  render: (args) => (
    <div className="w-96 pt-4">
      <OutlineTextarea {...args} />
    </div>
  ),
};

export const ResizableVertical: Story = {
  args: {
    dataTestId: 'textarea-resizable-vertical',
    label: 'Vertically Resizable',
    placeholder: 'Drag the bottom edge to resize vertically...',
    resizable: 'vertical',
  },
  render: (args) => (
    <div className="w-96 pt-4">
      <OutlineTextarea {...args} />
    </div>
  ),
};

export const ResizableHorizontal: Story = {
  args: {
    dataTestId: 'textarea-resizable-horizontal',
    label: 'Horizontally Resizable',
    placeholder: 'Drag the right edge to resize horizontally...',
    resizable: 'horizontal',
  },
  render: (args) => (
    <div className="w-96 pt-4">
      <OutlineTextarea {...args} />
    </div>
  ),
};

// Auto-resize with resizable
export const AutoResizeWithResizable: Story = {
  args: {
    dataTestId: 'textarea-auto-resize-resizable',
    label: 'Auto-Resize + Resizable',
    placeholder: 'Auto-resizes until you manually resize...',
    autoResize: true,
    resizable: 'both',
    defaultValue: 'This textarea auto-resizes until you manually resize it.\n\nAfter manual resize, scrollbars will appear if needed.',
  },
  render: (args) => (
    <div className="w-96 pt-4">
      <OutlineTextarea {...args} />
    </div>
  ),
};

// Custom background
export const CustomBackground: Story = {
  args: {
    dataTestId: 'textarea-custom-background',
    label: 'Custom Background',
    placeholder: 'Textarea with custom background color...',
    backgroundFillColor: '#f0f0f0',
  },
  render: (args) => (
    <div className="w-96 pt-4">
      <OutlineTextarea {...args} />
    </div>
  ),
};

// Resizable with custom background color
export const ResizableWithBackground: Story = {
  args: {
    dataTestId: 'textarea-resizable-bg',
    label: 'Resizable with Background',
    placeholder: 'Drag the corner to resize. Notice the background color fills the entire area...',
    resizable: 'both',
    backgroundFillColor: '#e8f4f8',
    defaultValue: 'This textarea is resizable and has a custom background color.\n\nTry dragging the bottom-right corner to resize it.\n\nThe background color (#e8f4f8) fills the entire textarea area including padding.',
  },
  parameters: {
    docs: {
      description: {
        story: 'OutlineTextarea with both resizable functionality and custom background color. The textarea can be resized by dragging the corner, and the background color fills the entire area including padding.',
      },
    },
  },
  render: (args) => (
    <div className="w-96 pt-4">
      <OutlineTextarea {...args} />
    </div>
  ),
};

// Custom border
export const CustomBorder: Story = {
  args: {
    dataTestId: 'textarea-custom-border',
    label: 'Custom Border',
    placeholder: 'Custom border color...',
    borderColor: '#808080',
  },
  render: (args) => (
    <div className="w-96 pt-4">
      <OutlineTextarea {...args} />
    </div>
  ),
};

// With value
export const WithValue: Story = {
  args: {
    dataTestId: 'textarea-with-value',
    label: 'Pre-filled Textarea',
    placeholder: 'Enter text...',
    defaultValue: 'This textarea has a pre-filled value.\n\nYou can edit this text.',
  },
  render: (args) => (
    <div className="w-96 pt-4">
      <OutlineTextarea {...args} />
    </div>
  ),
};

// Focus-grow with custom width
export const FocusGrow: Story = {
  args: {
    dataTestId: 'textarea-focus-grow-custom-width',
    label: 'Focus-Grow with Custom Width',
    placeholder: 'Type here...',
    focusGrow: true,
    size: 'md',
    width: 500,
    defaultValue: 'This textarea has a custom fixed width of 500px.\n\nThe width stays fixed, but the height grows when focused.\n\nTry focusing and typing to see the height grow while the width remains constant.',
  },
  render: (args) => (
    <div className="pt-4">
      <OutlineTextarea {...args} />
    </div>
  ),
};

// Explicit width with string
export const CustomWidthHeight: Story = {
  args: {
    dataTestId: 'textarea-custom-width-height',
    label: 'Custom Width (String)',
    placeholder: 'Width set to "400px" and height set to "150px"...',
    width: '400px',
    height: '150px',
    defaultValue: 'You can pass width as a string ("400px") and height as a string ("150px").',
  },
  render: (args) => (
    <div className="pt-4">
      <OutlineTextarea {...args} />
    </div>
  ),
};

// Interactive example
export const Interactive: Story = {
  args: {
    dataTestId: 'textarea-interactive',
    label: 'Interactive Example',
    placeholder: 'Type here...',
  },
  render: function InteractiveStory(args) {
    const [value, setValue] = React.useState('');
    return (
      <div className="w-96 pt-4">
        <OutlineTextarea 
          {...args} 
          value={value} 
          onChange={(e) => setValue(e.target.value)} 
        />
        <div className="mt-2 text-sm text-gray-500">
          Character count: {value.length}
        </div>
      </div>
    );
  },
};

// LabelAboveBorder Stories
export const LabelAboveBorder: Story = {
  args: {
    dataTestId: 'textarea-label-above-border',
    label: 'Label Above Border',
    placeholder: 'Label positioned above the border',
    labelAboveBorder: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'Label is positioned above the border (default behavior). This is the default when labelAboveBorder is true.'
      }
    }
  },
  render: (args) => (
    <div className="w-96 pt-4">
      <OutlineTextarea {...args} />
    </div>
  ),
};

export const LabelOnBorder: Story = {
  args: {
    dataTestId: 'textarea-label-on-border',
    label: 'Label On Border',
    placeholder: 'Label positioned on the border',
    labelAboveBorder: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Label is positioned on the border with a background. This creates a floating label effect on the border.'
      }
    }
  },
  render: (args) => (
    <div className="w-96 pt-4">
      <OutlineTextarea {...args} />
    </div>
  ),
};

export const LabelAboveBorderWithLeftIcon: Story = {
  args: {
    dataTestId: 'textarea-label-above-border-icon',
    label: 'Label Above Border',
    placeholder: 'With left icon',
    labelAboveBorder: true,
    leftIcon: <MessageSquare className="text-gray-400" size={20} />,
  },
  render: (args) => (
    <div className="w-96 pt-4">
      <OutlineTextarea {...args} />
    </div>
  ),
};

export const LabelOnBorderWithLeftIcon: Story = {
  args: {
    dataTestId: 'textarea-label-on-border-icon',
    label: 'Label On Border',
    placeholder: 'With left icon',
    labelAboveBorder: false,
    leftIcon: <MessageSquare className="text-gray-400" size={20} />,
  },
  render: (args) => (
    <div className="w-96 pt-4">
      <OutlineTextarea {...args} />
    </div>
  ),
};

export const LabelAboveBorderComparison: Story = {
  render: () => (
    <div className="flex flex-col gap-8 w-96 pt-4">
      <div>
        <OutlineTextarea
          dataTestId="textarea-comparison-above"
          label="Label Above Border"
          placeholder="Enter text here"
          labelAboveBorder={true}
        />
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Label On Border</h3>
        <OutlineTextarea
          dataTestId="textarea-comparison-on"
          label="Label On Border"
          placeholder="Enter text here"
          labelAboveBorder={false}
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Side-by-side comparison of labelAboveBorder={true} (default) and labelAboveBorder={false} to show the visual difference.'
      }
    }
  },
};
