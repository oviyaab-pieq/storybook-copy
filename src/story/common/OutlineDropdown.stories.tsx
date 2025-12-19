import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import OutlineDropdown from '../../components/common/OutlineDropdown';
import { User, Building, Globe, Mail, Phone, MapPin } from 'lucide-react';

const meta: Meta<typeof OutlineDropdown> = {
  title: 'Components/OutlineDropdown',
  component: OutlineDropdown,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A powerful outline-style dropdown component with search, multi-select, add new functionality, section headers, checkboxes, and various display options.'
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Optional label displayed above the trigger'
    },
    required: {
      control: 'boolean',
      description: 'Marks the field as required (adds * and aria-required)'
    },
    containerClassName: {
      control: 'text',
      description: 'Classes applied to the outer wrapper container'
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'compact', 'with-elements'],
      description: 'Visual variant of the dropdown'
    },
    elementPosition: {
      control: { type: 'select' },
      options: ['left', 'right'],
      description: 'Position of elements in dropdown options'
    },
    searchable: {
      control: 'boolean',
      description: 'Enable search functionality'
    },
    showSearchIcon: {
      control: 'boolean',
      description: 'Show search icon in search input (default: false)'
    },
    searchIconPosition: {
      control: { type: 'select' },
      options: ['left', 'right'],
      description: 'Position of search icon in search input (only used when showSearchIcon is true, default: "left")'
    },
    multiSelect: {
      control: 'boolean',
      description: 'Enable multi-selection mode'
    },
    showCheckbox: {
      control: 'boolean',
      description: 'Show checkbox next to each option (useful for multi-select)'
    },
    maxTagsBeforeCount: {
      control: { type: 'number', min: 0, max: 10, step: 1 },
      description: 'Max number of tags to show before switching to count display (default: 3, set to 0 to always show count)'
    },
    showAddNew: {
      control: 'boolean',
      description: 'Show add new option at bottom'
    },
    error: {
      control: 'boolean',
      description: 'Show error state'
    },
    disabled: {
      control: 'boolean',
      description: 'Disable the dropdown'
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Size variant of the dropdown (controls input, label, menu items, etc.)',
    },
    tagSize: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Size variant for tags (defaults to size prop if not provided). Allows independent control of tag size from dropdown size.',
    },
    // Theme props
    primaryColor: {
      control: 'color',
      description: 'Primary color for the dropdown',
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
      description: 'Background color for the trigger button and dropdown menu',
    },
    backgroundHoverColor: {
      control: 'color',
      description: 'Background color for hover states (trigger button and dropdown options)',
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
    dropdownWidth: {
      control: { type: 'select' },
      options: ['full', 'auto', '300px', '400px', '500px'],
      description: 'Width of the dropdown options panel: "full" (matches input width, default), "auto" (content-based), or custom CSS value (e.g., "300px", "20rem")',
    },
    showSelectAllClearAll: {
      control: 'boolean',
      description: 'Show "Select All" and "Clear All" buttons in multi-select mode',
    },
    selectAllText: {
      control: 'text',
      description: 'Text for the "Select All" button (default: "Select All")',
    },
    clearAllText: {
      control: 'text',
      description: 'Text for the "Clear All" button (default: "Clear All")',
    },
    showTagsBelow: {
      control: 'boolean',
      description: 'Show selected tags below the input field instead of inside it',
    },
    selectedCountText: {
      control: 'text',
      description: 'Custom text for selected count (e.g., "states selected", default: "selected")',
    },
    noResultsText: {
      control: 'text',
      description: 'Custom text to display when no search results are found (default: "No results found")',
    },
    dropdownPosition: {
      control: { type: 'select' },
      options: ['top-left', 'top-right', 'bottom-left', 'bottom-right'],
      description: 'Position of the dropdown panel relative to the trigger (default: "bottom-left")',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Sample data
const sampleOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
  { value: 'option5', label: 'Option 5' },
  { value: 'option6', label: 'Option 6' },
  { value: 'option7', label: 'Option 7' },
  { value: 'option8', label: 'Option 8' },
];

const elementOptions = [
  { value: 'user', label: 'User Profile', leftElement: <User className="w-[var(--icon-size-sm)] h-[var(--icon-size-sm)]" /> },
  { value: 'company', label: 'Company', leftElement: <Building className="w-[var(--icon-size-sm)] h-[var(--icon-size-sm)]" /> },
  { value: 'website', label: 'Website', leftElement: <Globe className="w-[var(--icon-size-sm)] h-[var(--icon-size-sm)]" /> },
  { value: 'email', label: 'Email', leftElement: <Mail className="w-[var(--icon-size-sm)] h-[var(--icon-size-sm)]" /> },
  { value: 'phone', label: 'Phone', leftElement: <Phone className="w-[var(--icon-size-sm)] h-[var(--icon-size-sm)]" /> },
  { value: 'location', label: 'Location', leftElement: <MapPin className="w-[var(--icon-size-sm)] h-[var(--icon-size-sm)]" /> },
];

// Options with section headers
const optionsWithHeaders = [
  { label: 'SALES ANALYSIS', isHeader: true },
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
  { value: 'option5', label: 'Option 5' },
  { label: 'COGS ANALYSIS', isHeader: true },
  { value: 'option6', label: 'Option 6' },
  { value: 'option7', label: 'Option 7' },
];

// Basic Dropdown Stories
export const Default: Story = {
  args: {
    dataTestId: 'default-dropdown',
    label: 'Choose an option',
    options: sampleOptions,
    placeholder: 'Select an option',
    variant: 'default',
    onChange: () => { },
  },
};

export const WithValue: Story = {
  args: {
    dataTestId: 'with-value-dropdown',
    label: 'Preselected option',
    required: true,
    options: sampleOptions,
    value: 'option2',
    placeholder: 'Select an option',
    variant: 'default',
    onChange: () => { },
  },
};

export const Required: Story = {
  args: {
    dataTestId: 'required-dropdown',
    label: 'Required Dropdown',
    required: true,
    options: sampleOptions,
    placeholder: 'Select an option',
    variant: 'default',
    onChange: () => { },
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows a red * next to the label and sets aria-required on the trigger button.'
      }
    }
  }
};

export const WithElementsLeft: Story = {
  args: {
    dataTestId: 'elements-left-dropdown',
    label: 'With Elements (Left)',
    options: elementOptions,
    placeholder: 'Select with elements',
    variant: 'with-elements',
    elementPosition: 'left',
    onChange: () => { },
  },
};

export const WithElementsRight: Story = {
  args: {
    dataTestId: 'elements-right-dropdown',
    label: 'With Elements (Right)',
    options: elementOptions,
    value: 'user',
    placeholder: 'Select with elements',
    variant: 'with-elements',
    elementPosition: 'right',
    onChange: () => { },
  },
};

// Search Functionality
export const Search: Story = {
  args: {
    dataTestId: 'searchable-dropdown',
    label: 'Searchable Dropdown',
    options: sampleOptions,
    placeholder: 'Search and select...',
    searchable: true,
    searchPlaceholder: 'Type to search...',
    onChange: () => { },
  },
};

export const SearchWithElements: Story = {
  args: {
    dataTestId: 'searchable-elements-dropdown',
    label: 'Search With Elements',
    options: elementOptions,
    placeholder: 'Search with icons...',
    variant: 'with-elements',
    elementPosition: 'left',
    searchable: true,
    searchPlaceholder: 'Search options...',
    onChange: () => { },
  },
};

// Multi-Select Functionality
export const MultiSelect: Story = {
  render: (args) => (
    <div style={{ width: 320 }}>
      <OutlineDropdown {...args} />
    </div>
  ),
  args: {
    dataTestId: 'multiselect-dropdown',
    label: 'Multi-Select Dropdown',
    options: sampleOptions,
    placeholder: 'Select multiple options',
    multiSelect: true,
    onChange: () => { },
  },
};

export const MultiSelectWithValue: Story = {
  render: (args) => (
    <div style={{ width: 320 }}>
      <OutlineDropdown {...args} />
    </div>
  ),
  args: {
    dataTestId: 'multiselect-with-value-dropdown',
    label: 'Multi-Select With Value',
    options: sampleOptions,
    value: ['option1', 'option3', 'option5'],
    placeholder: 'Select multiple options',
    multiSelect: true,
    onChange: () => { },
  },
};

// Add New Functionality
export const AddNew: Story = {
  args: {
    dataTestId: 'add-new-dropdown',
    label: 'With Add New',
    options: sampleOptions,
    placeholder: 'Select or create new',
    showAddNew: true,
    addNewText: 'Add new option',
    onAddNew: () => alert('Add new clicked!'),
    onChange: () => { },
  },
};

export const SearchAndAddNew: Story = {
  args: {
    dataTestId: 'searchable-add-new-dropdown',
    label: 'Search and Add New',
    options: sampleOptions,
    placeholder: 'Search or create new',
    searchable: true,
    searchPlaceholder: 'Type to search or create...',
    showAddNew: true,
    addNewText: 'Add new option',
    onAddNew: () => alert('Add new clicked!'),
    onChange: () => { },
  },
};

// States and Error Handling
export const ErrorState: Story = {
  args: {
    dataTestId: 'error-dropdown',
    label: 'Error State',
    options: sampleOptions,
    placeholder: 'This has an error',
    error: true,
    onChange: () => { },
  },
};

export const Disabled: Story = {
  args: {
    dataTestId: 'disabled-dropdown',
    label: 'Disabled State',
    options: sampleOptions,
    placeholder: 'This is disabled',
    disabled: true,
    onChange: () => { },
  },
};

// Custom Styling Examples
export const CustomBackground: Story = {
  args: {
    dataTestId: 'custom-bg-dropdown',
    label: 'Custom Background',
    options: sampleOptions,
    placeholder: 'Custom background color',
    backgroundColor: '#f0f9ff',
    backgroundHoverColor: '#e0f2fe',
    onChange: () => { },
  },
  parameters: {
    docs: {
      description: {
        story: 'Dropdown with custom background color. The backgroundColor prop sets the background of the trigger button and dropdown menu. The backgroundHoverColor prop sets the hover color for options and the trigger button. You can use any color value (hex, named colors, CSS variables, etc.).'
      }
    }
  }
};

export const CustomBorderWidth: Story = {
  args: {
    dataTestId: 'custom-border-width-dropdown',
    label: 'Custom Border Width',
    options: sampleOptions,
    placeholder: 'Custom border width',// not supported
    onChange: () => { },
  },
  parameters: {
    docs: {
      description: {
        story: 'Dropdown with custom border width. You can set any pixel value from 0 to 10.'
      }
    }
  }
};

export const CustomBorderColor: Story = {
  args: {
    dataTestId: 'custom-border-color-dropdown',
    label: 'Custom Border Color',
    options: sampleOptions,
    placeholder: 'Custom border color',
    onChange: () => { },
  },
  parameters: {
    docs: {
      description: {
        story: 'Dropdown with custom border color. You can use any color value (hex, named colors, CSS variables, etc.).'
      }
    }
  }
};

export const CustomHoverColor: Story = {
  args: {
    dataTestId: 'custom-hover-color-dropdown',
    label: 'Custom Hover Color',
    options: sampleOptions,
    placeholder: 'Custom hover color',
    onChange: () => { },
  },
  parameters: {
    docs: {
      description: {
        story: 'Dropdown with custom hover color for options. Hover over the options to see the custom color.'
      }
    }
  }
};

export const AllCustomStyling: Story = {
  args: {
    dataTestId: 'all-custom-styling-dropdown',
    label: 'All Custom Styling',
    options: sampleOptions,
    placeholder: 'All custom styling',
    backgroundColor: '#fef3c7',
    backgroundHoverColor: '#fde68a',
    borderColor: '#f59e0b',
    borderFocusColor: '#d97706',
    primaryColor: '#d97706',
    textColor: '#78350f',
    onChange: () => { },
  },
  parameters: {
    docs: {
      description: {
        story: 'Dropdown with all custom styling props combined - background color, background hover color, border color, border focus color, primary color, and text color.'
      }
    }
  }
};

// Interactive Examples
const InteractiveSingleSelectComponent = () => {
  const [selectedValue, setSelectedValue] = useState<string>('');

  return (
    <div className="flex flex-col gap-4 items-start w-80">
      <h3 className="text-lg font-semibold">Single Select Dropdown</h3>
      <OutlineDropdown
        dataTestId="interactive-single-dropdown"
        options={sampleOptions}
        value={selectedValue}
        onChange={(value) => setSelectedValue(value as string)}
        placeholder="Select an option"
        searchable={true}
        searchPlaceholder="Search options..."
      />
      <div className="p-3 bg-gray-100 rounded text-sm">
        <strong>Selected:</strong> {selectedValue || 'None'}
      </div>
    </div>
  );
};

export const InteractiveSingleSelect: Story = {
  render: () => <InteractiveSingleSelectComponent />,
};

// Section Headers
export const WithSectionHeaders: Story = {
  render: (args) => (
    <div style={{ width: 320 }}>
      <OutlineDropdown {...args} />
    </div>
  ),
  args: {
    dataTestId: 'section-headers-dropdown',
    label: 'With Section Headers',
    options: optionsWithHeaders,
    placeholder: 'Select an option',
    variant: 'default',
    onChange: () => { },
    searchable: true,
    showCheckbox: true,
    multiSelect: true
  },
  parameters: {
    docs: {
      description: {
        story: 'Dropdown with section headers to organize options into groups. Headers are non-selectable and displayed in uppercase with secondary text color.'
      }
    }
  }
};

// LabelAboveBorder Stories
export const LabelAboveBorder: Story = {
  args: {
    dataTestId: 'dropdown-label-above-border',
    label: 'Label Above Border',
    options: sampleOptions,
    placeholder: 'Select an option',
    labelAboveBorder: true,
    onChange: () => { },
  },
  parameters: {
    docs: {
      description: {
        story: 'Label is positioned above the border (default behavior). This is the default when labelAboveBorder is true.'
      }
    }
  },
};

export const LabelOnBorder: Story = {
  args: {
    dataTestId: 'dropdown-label-on-border',
    label: 'Label On Border',
    options: sampleOptions,
    placeholder: 'Select an option',
    labelAboveBorder: false,
    onChange: () => { },
  },
  parameters: {
    docs: {
      description: {
        story: 'Label is positioned on the border with a background. This creates a floating label effect on the border.'
      }
    }
  },
};

export const LabelAboveBorderComparison: Story = {
  render: () => (
    <div className="flex flex-col gap-8" style={{ width: 320 }}>
      <div>
        <OutlineDropdown
          dataTestId="dropdown-comparison-above"
          label="Label Above Border"
          options={sampleOptions}
          placeholder="Select an option"
          labelAboveBorder={true}
          onChange={() => { }}
        />
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Label On Border</h3>
        <OutlineDropdown
          dataTestId="dropdown-comparison-on"
          label="Label On Border"
          options={sampleOptions}
          placeholder="Select an option"
          labelAboveBorder={false}
          onChange={() => { }}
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

// Dynamic Dropdown Width
export const DynamicDropdownWidth: Story = {
  render: () => (
    <div className="flex flex-col gap-8" style={{ width: 400 }}>
      <div>
        <h3 className="text-sm font-semibold mb-2">Full Width (Default)</h3>
        <OutlineDropdown
          dataTestId="dropdown-width-full"
          label="Full Width Dropdown"
          options={sampleOptions}
          placeholder="Select an option"
          dropdownWidth="full"
          onChange={() => { }}
        />
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Auto Width (Content-based)</h3>
        <OutlineDropdown
          dataTestId="dropdown-width-auto"
          label="Auto Width Dropdown"
          options={sampleOptions}
          placeholder="Select an option"
          dropdownWidth="auto"
          onChange={() => { }}
        />
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Custom Width (300px)</h3>
        <OutlineDropdown
          dataTestId="dropdown-width-custom"
          label="Custom Width Dropdown"
          options={sampleOptions}
          placeholder="Select an option"
          dropdownWidth="300px"
          onChange={() => { }}
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Comparison of different dropdownWidth options. "full" makes the dropdown panel match the input width (default). "auto" makes it size based on content. Custom values like "300px" set a specific width.',
      }
    }
  },
};

// State Selector Example (similar to image)
const stateOptions = [
  { value: 'CA', label: 'CA California' },
  { value: 'FL', label: 'FL Florida' },
  { value: 'IL', label: 'IL Illinois' },
  { value: 'NY', label: 'NY New York' },
  { value: 'TX', label: 'TX Texas' },
];

// Select All / Clear All Examples
export const MultiSelectWithSelectAllClearAll: Story = {
  render: (args) => (
    <div style={{ width: 320 }}>
      <OutlineDropdown {...args} />
    </div>
  ),
  args: {
    dataTestId: 'multiselect-select-all-clear-all',
    label: 'Multi-Select with Select All/Clear All',
    options: sampleOptions,
    placeholder: 'Select multiple options',
    multiSelect: true,
    showSelectAllClearAll: true,
    onChange: () => { },
  },
  parameters: {
    docs: {
      description: {
        story: 'Multi-select dropdown with "Select All" and "Clear All" buttons. Selected items show tick icons on the left. These buttons allow quick selection or deselection of all available options.',
      }
    }
  },
};

// Size Variants
export const SizeComparison: Story = {
  render: () => (
    <div className="flex flex-col gap-8" style={{ width: 320 }}>
      <div>
        <h3 className="text-sm font-semibold mb-2">Small Size</h3>
        <OutlineDropdown
          dataTestId="dropdown-size-sm"
          label="Small Dropdown"
          options={sampleOptions}
          placeholder="Select an option"
          size="sm"
          onChange={() => { }}
        />
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Medium Size (Default)</h3>
        <OutlineDropdown
          dataTestId="dropdown-size-md"
          label="Medium Dropdown"
          options={sampleOptions}
          placeholder="Select an option"
          size="md"
          onChange={() => { }}
        />
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Large Size</h3>
        <OutlineDropdown
          dataTestId="dropdown-size-lg"
          label="Large Dropdown"
          options={sampleOptions}
          placeholder="Select an option"
          size="lg"
          onChange={() => { }}
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Comparison of all three size variants: sm, md (default), and lg. Notice how both the dropdown trigger and menu items scale appropriately with each size.'
      }
    }
  },
};

// Tags Below Input
export const TagsBelowInput: Story = {
  render: (args) => (
    <div style={{ width: 400 }}>
      <OutlineDropdown {...args} />
    </div>
  ),
  args: {
    dataTestId: 'tags-below-input-dropdown',
    label: 'Select States',
    options: stateOptions,
    placeholder: 'Select states...',
    multiSelect: true,
    showTagsBelow: true,
    selectedCountText: 'states selected',
    onChange: () => { },
  },
  parameters: {
    docs: {
      description: {
        story: 'Multi-select dropdown with tags displayed below the input field. The input shows the count (e.g., "5 states selected") and selected items appear as removable tags below. Tags are formatted with a dash separator (e.g., "CA - California").',
      }
    }
  },
};

// Tag Size Examples
export const TagSizeComparison: Story = {
  render: () => (
    <div className="flex flex-col gap-8" style={{ width: 400 }}>
      <div>
        <h3 className="text-sm font-semibold mb-2">Small Tags (tagSize="sm")</h3>
        <OutlineDropdown
          dataTestId="dropdown-tag-size-sm"
          label="Select States"
          options={stateOptions}
          value={['CA', 'FL', 'IL', 'NY', 'TX']}
          placeholder="Select states..."
          multiSelect={true}
          showTagsBelow={true}
          selectedCountText="states selected"
          size="md"
          tagSize="sm"
          onChange={() => { }}
        />
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Medium Tags (tagSize="md", default)</h3>
        <OutlineDropdown
          dataTestId="dropdown-tag-size-md"
          label="Select States"
          options={stateOptions}
          value={['CA', 'FL', 'IL', 'NY', 'TX']}
          placeholder="Select states..."
          multiSelect={true}
          showTagsBelow={true}
          selectedCountText="states selected"
          size="md"
          tagSize="md"
          onChange={() => { }}
        />
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Large Tags (tagSize="lg")</h3>
        <OutlineDropdown
          dataTestId="dropdown-tag-size-lg"
          label="Select States"
          options={stateOptions}
          value={['CA', 'FL', 'IL', 'NY', 'TX']}
          placeholder="Select states..."
          multiSelect={true}
          showTagsBelow={true}
          selectedCountText="states selected"
          size="md"
          tagSize="lg"
          onChange={() => { }}
        />
      </div>
      <div>
        <h3 className="text-sm font-semibold mb-2">Independent Sizing (size="sm", tagSize="lg")</h3>
        <OutlineDropdown
          dataTestId="dropdown-independent-sizing"
          label="Select States"
          options={stateOptions}
          value={['CA', 'FL', 'IL', 'NY', 'TX']}
          placeholder="Select states..."
          multiSelect={true}
          showTagsBelow={true}
          selectedCountText="states selected"
          size="sm"
          tagSize="lg"
          onChange={() => { }}
        />
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Demonstration of the tagSize prop. Tags can be sized independently from the dropdown size. Notice how the dropdown input size remains constant while tag sizes change. The last example shows a small dropdown with large tags.',
      }
    }
  },
};

// Dropdown Position Examples
export const DropdownPositions: Story = {
  render: () => (
    <div className="flex flex-col gap-12 p-8" style={{ minHeight: '600px' }}>
      <div className="flex justify-between items-start gap-8">
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-semibold">Top Left</h3>
          <OutlineDropdown
            dataTestId="dropdown-top-left"
            label="Top Left Position"
            options={sampleOptions}
            placeholder="Select an option"
            dropdownPosition="top-left"
            dropdownWidth="auto"
            onChange={() => { }}
          />
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-semibold">Top Right</h3>
          <OutlineDropdown
            dataTestId="dropdown-top-right"
            label="Top Right Position"
            options={sampleOptions}
            placeholder="Select an option"
            dropdownPosition="top-right"
            dropdownWidth="auto"
            onChange={() => { }}
          />
        </div>
      </div>
      <div className="flex justify-between items-start gap-8">
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-semibold">Bottom Left (Default)</h3>
          <OutlineDropdown
            dataTestId="dropdown-bottom-left"
            label="Bottom Left Position"
            options={sampleOptions}
            placeholder="Select an option"
            dropdownPosition="bottom-left"
            dropdownWidth="auto"
            onChange={() => { }}
          />
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-semibold">Bottom Right</h3>
          <OutlineDropdown
            dataTestId="dropdown-bottom-right"
            label="Bottom Right Position"
            options={sampleOptions}
            placeholder="Select an option"
            dropdownPosition="bottom-right"
            dropdownWidth="auto"
            onChange={() => { }}
          />
        </div>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Demonstration of all four dropdown position options: top-left, top-right, bottom-left (default), and bottom-right. The dropdown panel will appear in the specified position relative to the trigger button.',
      }
    }
  },
};
