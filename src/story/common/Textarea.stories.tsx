import React, { useState, useEffect, useRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import Textarea from '../../components/common/Textarea';
import Badge from '../../components/common/Badge';
import { Lightbulb } from 'lucide-react';

const meta: Meta<typeof Textarea> = {
  title: 'Components/Textarea',
  component: Textarea,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A multiline text input component with validation states and customizable styling'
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
    success: {
      control: 'boolean',
      description: 'Shows success state when true',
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
    className: {
      control: 'text',
      description: 'Additional CSS classes for the textarea',
    },
    containerClassName: {
      control: 'text',
      description: 'Additional CSS classes for the container',
    },
    backgroundColor: {
      control: 'text',
      description: 'Background color (uses CSS var fallback when not provided)'
    },
    borderWidth: {
      control: 'number',
      description: 'Border width in pixels (default 2)'
    },
    borderColor: {
      control: 'text',
      description: 'Border color (overrides state color when provided)'
    },
    showBorder: {
      control: 'boolean',
      description: 'Show or hide the border (defaults to true if borderWidth > 0)'
    },
    resizable: {
      control: 'select',
      options: ['none', 'both', 'vertical', 'horizontal'],
      description: 'Allow manual resizing direction',
    },
    height: {
      control: 'text',
      description: 'Explicit height for the textarea (e.g., "200px", 200). Takes precedence over size prop.',
    },
    width: {
      control: 'text',
      description: 'Explicit width for the textarea (e.g., "500px", 500). Takes precedence over size prop.',
    },
    backgroundFillColor: {
      control: 'color',
      description: 'Background fill color for the textarea (applies to entire area including padding)',
    },
    scrollEnable: {
      control: 'boolean',
      description: 'When focusGrow is true, this determines if scrolling is enabled. Defaults to true.',
    },
    autoGrow: {
      control: 'boolean',
      description: 'Enable auto-grow behavior: textarea automatically grows based on content while typing',
    },
    autoGrowMinHeight: {
      control: { type: 'number', min: 50, max: 500, step: 10 },
      description: 'When autoGrow is true, this is the minimum height the textarea starts with (e.g., 250)',
    },
    autoGrowMaxHeight: {
      control: { type: 'number', min: 200, max: 1000, step: 50 },
      description: 'When autoGrow is true, this is the maximum height the textarea can grow to (e.g., 600)',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic textarea
export const Default: Story = {
  args: {
    dataTestId: 'textarea-default',
    placeholder: 'Enter your message here...',
  },
  parameters: {
    docs: {
      description: {
        story: 'Default textarea with light gray background (#f8f8f8) and border.',
      },
    },
  },
};

// With label
export const WithLabel: Story = {
  args: {
    dataTestId: 'textarea-with-label',
    label: 'Description',
    placeholder: 'Enter a description...',
  },
};

// States
export const Error: Story = {
  args: {
    dataTestId: 'textarea-error',
    label: 'Error State',
    placeholder: 'This field has an error...',
    error: true,
  },
};

export const Disabled: Story = {
  args: {
    dataTestId: 'textarea-disabled',
    label: 'Disabled State',
    placeholder: 'This textarea is disabled...',
    disabled: true,
  },
};

// Custom border props
export const CustomBorder: Story = {
  args: {
    dataTestId: 'textarea-custom-border',
    label: 'Custom Border',
    placeholder: 'Custom color and width',
    borderWidth: 2,
    borderColor: '#808080',
  },
};

// Without border (matching image style)
export const WithoutBorder: Story = {
  args: {
    dataTestId: 'textarea-no-border',
    placeholder: 'Example: Process the following commission statement data and extract these fields:\nRequired APL Fields:\n- Agent Name\n- Policy Number\n- Insured Name\n- Premium Amount\n- Commission Amount\n- Transaction Type\n- Effective Date',
    showBorder: false,
    backgroundColor: '#f8f8f8',
    resizable: "both",
    size: "lg"
  },
  parameters: {
    docs: {
      description: {
        story: 'Textarea without border, matching the image style with light gray background (#f8f8f8).',
      },
    },
  },
};

// Required field example
export const Required: Story = {
  args: {
    dataTestId: 'textarea-required',
    label: 'Description',
    placeholder: 'This field is required...',
    required: true,
  },
};


export const ResizableVertical: Story = {
  args: {
    dataTestId: 'textarea-resizable-vertical',
    label: 'Vertically Resizable',
    placeholder: 'Drag the bottom edge to resize vertically...',
    resizable: 'vertical',
  },
  parameters: {
    docs: {
      description: {
        story: 'Textarea that can only be resized vertically. Perfect for cases where you want to control height but maintain a fixed width.',
      },
    },
  },
};

export const Resizable: Story = {
  args: {
    dataTestId: 'textarea-resizable-horizontal',
    label: 'Horizontally Resizable',
    placeholder: 'Drag the right edge to resize horizontally...',
    resizable: 'horizontal',
  },
  parameters: {
    docs: {
      description: {
        story: 'Textarea that can only be resized horizontally. Useful when you want to control width but maintain a fixed height.',
      },
    },
  },
};

// Custom background color
export const WithBackgroundColor: Story = {
  args: {
    dataTestId: 'textarea-background',
    label: 'Custom Background',
    placeholder: 'Textarea with custom background color...',
    backgroundFillColor: '#f0f0f0',
  },
  parameters: {
    docs: {
      description: {
        story: 'Textarea with a custom background fill color. The background color fills the entire textarea area including padding.',
      },
    },
  },
};

// PromptsLibrary Design - Matching the exact design from PromptsLibrary component
export const AutoGrowTextareaWithContainer: Story = {
  args: {
    dataTestId: 'textarea-prompts-library-style',
    placeholder: 'Define the AI\'s role, expertise, processing guidelines, and expected output format...',
    rows: 8,
    showBorder: false,
    resizable: 'vertical',
    scrollEnable: false,
    backgroundFillColor: 'var(--bg-secondary, #f3f4f6)',
    autoGrow: true,
    autoGrowMinHeight: 250,
    autoGrowMaxHeight: 600,
    'aria-label': 'System prompt input',
    'aria-describedby': 'system-prompt-description',
    // Container and label props
    containerTitle: 'System Prompt',
    containerDescription: 'Sets the AI\'s behavior, role, and context for processing',
    helperText: 'Define the AI\'s role, expertise, processing guidelines, and expected output format',
    textareaCount: 1,
    // Color props with defaults
    titleColor: 'var(--text-primary, #0a0a0a)',
    descriptionColor: 'var(--text-secondary, #717182)',
    helperTextColor: 'var(--text-secondary, #717182)',
    badgeEmptyBgColor: 'var(--bg-secondary, #f3f4f6)',
    badgeEmptyTextColor: 'var(--text-primary, #0a0a0a)',
    badgeFilledBgColor: 'var(--primary, #0a0a0a)',
    badgeFilledTextColor: 'var(--bg-primary, #ffffff)',
    containerBorderColor: 'var(--color-gray-200, #e5e7eb)',
    containerMaxHeight: 400,
  } as Record<string, unknown>,
  argTypes: {
    containerTitle: {
      control: 'text',
      description: 'Title text displayed above the textarea',
    },
    containerDescription: {
      control: 'text',
      description: 'Description text displayed below the title',
    },
    helperText: {
      control: 'text',
      description: 'Helper text displayed below the textarea with icon',
    },
    textareaCount: {
      control: { type: 'number', min: 1, max: 5, step: 1 },
      description: 'Number of textareas to display in the container (default: 1)',
    },
    titleColor: {
      control: 'color',
      description: 'Color for the title text',
    },
    descriptionColor: {
      control: 'color',
      description: 'Color for the description text',
    },
    helperTextColor: {
      control: 'color',
      description: 'Color for the helper text and icon',
    },
    badgeEmptyBgColor: {
      control: 'color',
      description: 'Background color for badge when textarea is empty',
    },
    badgeEmptyTextColor: {
      control: 'color',
      description: 'Text color for badge when textarea is empty',
    },
    badgeFilledBgColor: {
      control: 'color',
      description: 'Background color for badge when textarea has content',
    },
    badgeFilledTextColor: {
      control: 'color',
      description: 'Text color for badge when textarea has content',
    },
    containerBorderColor: {
      control: 'color',
      description: 'Border color for the container',
    },
    containerMaxHeight: {
      control: { type: 'number', min: 200, max: 800, step: 50 },
      description: 'Maximum height of the container in pixels before scrolling',
    },
  } as Record<string, unknown>,
  render: (args: Record<string, unknown>) => {
    const {
      containerTitle = 'System Prompt',
      containerDescription = 'Sets the AI\'s behavior, role, and context for processing',
      helperText = 'Define the AI\'s role, expertise, processing guidelines, and expected output format',
      textareaCount = 1,
      titleColor = 'var(--text-primary, #0a0a0a)',
      descriptionColor = 'var(--text-secondary, #717182)',
      helperTextColor = 'var(--text-secondary, #717182)',
      badgeEmptyBgColor = 'var(--bg-secondary, #f3f4f6)',
      badgeEmptyTextColor = 'var(--text-primary, #0a0a0a)',
      badgeFilledBgColor = 'var(--primary, #0a0a0a)',
      badgeFilledTextColor = 'var(--bg-primary, #ffffff)',
      containerBorderColor = 'var(--color-gray-200, #e5e7eb)',
      ...textareaArgs
    } = args;
    
    const TextareaContainer: React.FC = () => {
      const count = Number(textareaCount) || 1;
      const containerRef = useRef<HTMLDivElement>(null);
      const dataTestId = String(textareaArgs.dataTestId || 'textarea-container');
      // Extract values from outer scope as constants within component
      const title = String(containerTitle);
      const description = String(containerDescription);
      
      // Create a stable variant identifier that changes when variant changes
      const variantKey = `${dataTestId}-${count}-${title}-${description}`;
      
      const [textareaValues, setTextareaValues] = useState<string[]>(
        Array(count).fill('')
      );
      
      // Reset scroll position to top whenever component mounts or variant changes
      // This ensures scroll is always at top when switching between variants
      useEffect(() => {
        const resetScroll = () => {
          if (containerRef.current) {
            containerRef.current.scrollTop = 0;
          }
        };
        
        // Reset immediately
        resetScroll();
        
        // Also reset after a brief delay to handle any async rendering
        const timeoutId = setTimeout(resetScroll, 0);
        
        return () => {
          clearTimeout(timeoutId);
        };
      }, [variantKey]);
      
      // Update textarea values array when count changes
      useEffect(() => {
        setTextareaValues((prev) => {
          const newValues = Array(count).fill('').map((_, index) => 
            prev[index] || ''
          );
          return newValues;
        });
      }, [count]);
    
      const updateTextareaValue = (index: number, value: string) => {
        setTextareaValues((prev) => {
          const newValues = [...prev];
          newValues[index] = value;
          return newValues;
        });
      };
      
      return (
      <div style={{ width: '100%', maxWidth: '800px' }} key={variantKey}>
        <div 
          ref={containerRef}
          className="space-y-6" 
          style={{ 
            border: `2px solid ${String(containerBorderColor)}`, 
            padding: 'var(--padding-md, 16px)', 
            borderRadius: 'var(--radius-lg, 8px)',
            overflowY: 'auto',
            height: 'auto',
            maxHeight: '80vh'
          }}
        >
          {Array.from({ length: count }).map((_, index) => {
            const value = textareaValues[index] || '';
            const uniqueId = `prompt-${index}`;
            const helper = String(helperText);
            
            return (
              <div key={index}>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 
                      className="text-base font-semibold mb-1" 
                      style={{ color: String(titleColor) }}
                    >
                      {count > 1 ? `${title} ${index + 1}` : title}
                    </h4>
                    <p 
                      className="text-sm" 
                      style={{ color: String(descriptionColor) }}
                    >
                      {description}
                    </p>
                    <br />
                  </div>
                  <Badge
                    dataTestId={`${uniqueId}-length-badge`}
                    text={value.length === 0 ? 'Empty' : `${value.length} characters`}
                    style={{
                      backgroundColor: value.length === 0 ? String(badgeEmptyBgColor) : String(badgeFilledBgColor),
                      color: value.length === 0 ? String(badgeEmptyTextColor) : String(badgeFilledTextColor),
                      borderColor: 'var(--border-none, rgba(0, 0, 0, 0))',
                      fontWeight: '550',
                    }}
                  />
                </div>
                <div className="relative w-full">
                  <Textarea
                    {...(textareaArgs as unknown as React.ComponentProps<typeof Textarea>)}
                    dataTestId={`${uniqueId}-textarea`}
                    value={value}
                    onChange={(e) => updateTextareaValue(index, e.target.value)}
                    aria-label={count > 1 ? `${title} ${index + 1} input` : `${title} input`}
                    aria-describedby={`${uniqueId}-description`}
                    style={{ 
                      padding: '10px', 
                      width: '100%', 
                      minWidth: '100%', 
                      maxWidth: '100%', 
                      boxSizing: 'border-box' 
                    }}
                  />
                </div>
                <div 
                  className="flex items-start gap-2 mt-2" 
                  id={`${uniqueId}-description`}
                >
                  <Lightbulb 
                    className="w-4 h-4 mt-0.5 flex-shrink-0" 
                    style={{ color: String(helperTextColor) }} 
                    aria-hidden="true" 
                  />
                  <p 
                    className="text-sm" 
                    style={{ color: String(helperTextColor) }}
                  >
                    {helper}
                  </p>
                </div>
                {index < count - 1 && <div style={{ marginTop: '24px', marginBottom: '24px' }} />}
              </div>
            );
          })}
        </div>
      </div>
      );
    };
    
    return <TextareaContainer />;
  },
  parameters: {
    docs: {
      description: {
        story: 'Textarea matching the exact design from PromptsLibrary component with container, badge, and helper text. All labels, colors, and number of textareas are configurable. Includes proper styling for background, focus, hover, and text sizes.',
      },
    },
  },
};

export const AutoGrowDynamicTextareaWithContainer: Story = {
  ...AutoGrowTextareaWithContainer,
  args: {
    ...AutoGrowTextareaWithContainer.args,
    dataTestId: 'textarea-prompts-library-style-two',
    textareaCount: 2,
    containerTitle: 'System & User Prompts',
    containerDescription: 'Define context for the AI and provide a user question',
  } as Record<string, unknown>,
  parameters: {
    docs: {
      description: {
        story: 'A container with two textareas, useful for scenarios like system and user prompts.',
      },
    },
  },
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
    <div>
      <Textarea {...args} />
    </div>
  ),
};
