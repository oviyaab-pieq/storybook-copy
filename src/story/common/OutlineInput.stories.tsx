import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import OutlineInput from '../../components/common/OutlineInput';
import { User, Search } from 'lucide-react';

const meta: Meta<typeof OutlineInput> = {
  title: 'Components/OutlineInput',
  component: OutlineInput,
  parameters: {
    layout: 'centered',
    backgrounds: {
      default: 'light',
      values: [
        { name: 'dark', value: '#000000' },
        { name: 'light', value: '#FFFFFF' },
      ],
    },
  },
  tags: ['autodocs'],
  argTypes: {
    placeholder: {
      control: 'text',
      description: 'Placeholder text for the input',
    },
    label: {
      control: 'text',
      description: 'Label text for the input',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the input is disabled',
    },
    value: {
      control: 'text',
      description: 'Value of the input',
    },
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'tel', 'url'],
    },
    required: {
      control: 'boolean',
      description: 'Whether the input is required',
    },
    error: {
        control: 'boolean',
        description: 'Whether the input has an error',
    },
    size: {
        control: 'select',
        options: ['sm', 'md', 'lg'],
        description: 'Size of the input and label',
    },
    helperText: {
      control: 'text',
      description: 'Helper text to display below the input',
    },
    helperTextSize: {
      control: 'select',
      options: ['text-xs', 'text-sm', 'text-base'],
      description: 'Size of the helper text',
    },
    helperTextColor: {
      control: 'color',
      description: 'Color of the helper text',
    },
    calendarAccentColor: {
        control: 'color',
        description: 'Accent color for the calendar',
    },
    calendarSize: {
        control: 'select',
        options: ['sm', 'md', 'lg'],
        description: 'Size of the calendar',
    },
    mask: {
      control: 'select',
      options: ['none', 'ssn', 'us-phone', 'npn'],
      description: 'Input mask type for formatting',
    },
    isFileUpload: {
      control: 'boolean',
      description: 'If true, the input will be a file upload field.',
      defaultValue: false,
    },
    maxFileSizeKB: {
      control: 'number',
      description: 'Maximum file size in KB for file uploads.',
      defaultValue: 20,
    },
    imageMaxWidth: {
      control: 'number',
      description: 'Maximum width for image uploads.',
      defaultValue: 50,
    },
    imageMaxHeight: {
      control: 'number',
      description: 'Maximum height for image uploads.',
      defaultValue: 50,
    },
    // Theme props
    primaryColor: {
      control: 'color',
      description: 'Primary color for the input',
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
    labelClassName: {
      control: 'text',
      description: 'Custom CSS classes to apply to the label element',
    },
    labelStyle: {
      control: 'object',
      description: 'Custom inline styles to apply to the label element',
    },
    labelAboveBorder: {
      control: 'boolean',
      description: 'If true, label is positioned above the border. If false, label is positioned on the border with background.',
    },
  },
};
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  args: {
    label: 'Your Name',
    placeholder: "John Doe",
    required: false,
    error: false,
    size: "md"
  },
  render: function Default(args) {
    const [value, setValue] = React.useState('');
    return (
      <div className="w-80 pt-4">
        <OutlineInput {...args} value={value} onChange={(e) => setValue(e.target.value)} />
      </div>
    );
  }
};
export const WithLeftIcon: Story = {
  args: {
    label: 'Username',
    leftIcon: <User className="text-gray-400" size={20} />,
  },
  render: (args) => (
    <div className="w-80 pt-4">
      <OutlineInput {...args} />
    </div>
  ),
};
export const WithRightIcon: Story = {
  args: {
    label: 'Search',
    rightIcon: <Search className="text-gray-400" size={20} />,
    onRightIconClick: () => alert('Search clicked!'),
  },
  render: (args) => (
    <div className="w-80 pt-4">
      <OutlineInput {...args} />
    </div>
  ),
};
export const Password: Story = {
  args: {
    label: 'Password',
    type: 'password',
  },
  render: (args) => (
    <div className="w-80 pt-4">
      <OutlineInput {...args} />
    </div>
  ),
};
export const WithValue: Story = {
  args: {
    label: 'Company Name',
    value: 'PieQ',
  },
  render: (args) => (
    <div className="w-80 pt-4">
      <OutlineInput {...args} />
    </div>
  )
};
export const Disabled: Story = {
  args: {
    label: 'Disabled',
    value: 'Hello World',
    disabled: true,
  },
  render: (args) => (
    <div className="w-80 pt-4">
      <OutlineInput {...args} />
    </div>
  )
};
export const Required: Story = {
  args: {
    label: 'Required Field',
    required: true,
  },
  render: (args) => (
    <div className="w-80 pt-4">
      <OutlineInput {...args} />
    </div>
  ),
};
export const Error: Story = {
    args: {
      label: 'Field with Error',
      error: true,
      value: 'Invalid input'
    },
    render: (args) => (
      <div className="w-80 pt-4">
        <OutlineInput {...args} />
      </div>
    ),
  };
export const WithHelperText: Story = {
  args: {
    label: 'Field with Helper Text',
    helperText: 'This is a helpful message.',
  },
  render: (args) => (
    <div className="w-80 pt-4">
      <OutlineInput {...args} />
    </div>
  ),
};
export const DateInput: Story = {
  args: {
    label: 'Date Input',
    type: 'date',
    placeholder: 'mm/dd/yyyy',
  },
  render: function DateStory(args) {
    const [value, setValue] = React.useState('');
    return (
      <div className="w-80 pt-4">
        <OutlineInput {...args} value={value} onChange={(e) => setValue(e.target.value)} />
      </div>
    );
  },
};
export const SSNInput: Story = {
  args: {
    dataTestId: 'ssn-input',
    label: 'Social Security Number',
    placeholder: 'xxx-xx-xxxx',
    mask: 'ssn',
  },
  parameters: {
    docs: {
      description: {
        story: 'SSN input with automatic formatting as ###-##-####. Returns both unmasked digits and formatted value in onChange.'
      }
    }
  },
  render: function SSNStory(args) {
    const [value, setValue] = React.useState('');
    return (
      <div className="w-80 pt-4">
        <OutlineInput {...args} value={value} onChange={(e) => setValue(e.target.value)} />
      </div>
    );
  },
};
export const USPhoneInput: Story = {
  args: {
    dataTestId: 'phone-input',
    label: 'Phone Number',
    placeholder: '(000) 000-0000',
    mask: 'us-phone',
  },
  parameters: {
    docs: {
      description: {
        story: 'US phone input with automatic formatting as (###) ###-####. Returns both unmasked digits and formatted value in onChange.'
      }
    }
  },
  render: function USPhoneStory(args) {
    const [value, setValue] = React.useState('');
    return (
      <div className="w-80 pt-4">
        <OutlineInput {...args} value={value} onChange={(e) => setValue(e.target.value)} />
      </div>
    );
  },
};
export const NPNInput: Story = {
  args: {
    dataTestId: 'npn-input',
    label: 'National Producer Number',
    placeholder: '0000000000',
    mask: 'npn',
  },
  parameters: {
    docs: {
      description: {
        story: 'NPN input with 10-digit numeric format. Accepts only digits and limits input to 10 characters.'
      }
    }
  },
  render: function NPNStory(args) {
    const [value, setValue] = React.useState('');
    return (
      <div className="w-80 pt-4">
        <OutlineInput {...args} value={value} onChange={(e) => setValue(e.target.value)} />
      </div>
    );
  },
};
export const FileUpload: Story = {
  args: {
    label: 'Upload Document',
    isFileUpload: true,
    maxFileSizeKB: 20, // Example of overriding default
    imageMaxWidth: 50,
    imageMaxHeight: 50,
  },
  render: function FileUploadStory(args) {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files.length > 0) {
        alert(`File selected: ${e.target.files[0].name}`);
      }
    };
    return (
      <div className="w-80 pt-4">
        <OutlineInput {...args} onChange={handleChange} />
      </div>
    );
  },
};

// Custom Label Stories


export const CustomLabelWithStyle: Story = {
  args: {
    dataTestId: 'custom-label-style-outline-input',
    label: 'Custom Styled Label',
    placeholder: 'Enter your text here',
    labelStyle: {
      color: '#8b5cf6',
      fontWeight: '600',
      fontSize: '0.875rem',
      letterSpacing: '0.05em',
      textTransform: 'uppercase',
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'OutlineInput with custom label styling using labelStyle prop. This allows you to apply inline styles to the label element.'
      }
    }
  },
  render: (args) => (
    <div className="w-80 pt-4">
      <OutlineInput {...args} />
    </div>
  ),
};

// LabelAboveBorder Stories
export const LabelAboveBorder: Story = {
  args: {
    dataTestId: 'label-above-border-input',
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
    <div className="w-80 pt-4">
      <OutlineInput {...args} />
    </div>
  ),
};

export const LabelOnBorder: Story = {
  args: {
    dataTestId: 'label-on-border-input',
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
    <div className="w-80 pt-4">
      <OutlineInput {...args} />
    </div>
  ),
};

export const LabelAboveBorderWithLeftIcon: Story = {
  args: {
    dataTestId: 'label-above-border-icon-input',
    label: 'Label Above Border',
    placeholder: 'With left icon',
    labelAboveBorder: true,
    leftIcon: <User className="text-gray-400" size={20} />,
  },
  render: (args) => (
    <div className="w-80 pt-4">
      <OutlineInput {...args} />
    </div>
  ),
};

export const LabelOnBorderWithLeftIcon: Story = {
  args: {
    dataTestId: 'label-on-border-icon-input',
    label: 'Label On Border',
    placeholder: 'With left icon',
    labelAboveBorder: false,
    leftIcon: <User className="text-gray-400" size={20} />,
  },
  render: (args) => (
    <div className="w-80 pt-4">
      <OutlineInput {...args} />
    </div>
  ),
};

export const LabelAboveBorderComparison: Story = {
  render: () => (
    <div className="flex flex-col gap-8 w-80 pt-4">
      <div>
        <OutlineInput
          dataTestId="comparison-above"
          label="Label Above Border"
          placeholder="Enter text here"
          labelAboveBorder={true}
        />
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Label On Border</h3>
        <OutlineInput
          dataTestId="comparison-on"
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
