
import type { Meta, StoryObj } from '@storybook/react-vite';
import FileUpload from '../../components/common/FileUpload';

const meta: Meta<typeof FileUpload> = {
  title: 'Components/FileUpload',
  component: FileUpload,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A flexible file upload component with drag and drop functionality, file validation, multiple file support, and optional form fields with flexible positioning. Features a modern file preview layout for non-image files: icon on the left, bold file name and file size stacked vertically on the right, with a centered remove button below. The entire preview is vertically and horizontally centered within the drop area, and the remove button uses theme-aware hover colors that adapt to the current theme (orange, black, or custom).'
      }
    }
  },
  argTypes: {
    dataTestId: {
      control: 'text',
      description: 'Required test ID for the component'
    },
    label: {
      control: 'text',
      description: 'Label text for the file upload field'
    },
    accept: {
      control: 'text',
      description: 'File types to accept (e.g., ".jpg,.png" or "*" for all files)'
    },
    multiple: {
      control: 'boolean',
      description: 'Allow multiple file selection'
    },
    maxFileSize: {
      control: 'number',
      description: 'Maximum file size (unit controlled by maxSizeUnit)'
    },
    maxSizeUnit: {
      control: 'select',
      options: ['KB', 'MB'],
      description: 'Unit for maxFileSize (KB or MB, default: MB)'
    },
    disabled: {
      control: 'boolean',
      description: 'Disable the file upload component'
    },
    error: {
      control: 'boolean',
      description: 'Show error state styling'
    },
    success: {
      control: 'boolean',
      description: 'Show success state styling'
    },
    placeholder: {
      control: 'text',
      description: 'Custom placeholder text (default: "Drag and drop your file here")'
    },
    helperText: {
      control: 'text',
      description: 'Additional help text'
    },
    showFileSize: {
      control: 'boolean',
      description: 'Show file size in the preview'
    },
    showRemoveButton: {
      control: 'boolean',
      description: 'Show remove button for individual files'
    },
    clickToUpload: {
      control: 'boolean',
      description: 'Enable click-to-upload functionality'
    },
    showBrowseButton: {
      control: 'boolean',
      description: 'Show browse button when clickToUpload is true (default: true). When false, only click-to-upload and drag & drop are available.'
    },
    uploadText: {
      control: 'text',
      description: 'Custom upload text (default: "Click to upload workspace logo")'
    },
    requiredWidth: {
      control: 'number',
      description: 'Required image width in pixels'
    },
    requiredHeight: {
      control: 'number',
      description: 'Required image height in pixels'
    },
    customSubtitle: {
      control: 'text',
      description: 'Custom subtitle text (e.g., "PNG, JPG up to 2MB")'
    },
    boxHeight: {
      control: 'text',
      description: 'Custom box height (number for pixels or string like "300px", "50%")'
    },
    boxWidth: {
      control: 'text',
      description: 'Custom box width (number for pixels or string like "400px", "50%")'
    },
    backgroundColor: {
      control: 'color',
      description: 'Custom background color for the upload area'
    },
    formFields: {
      control: 'object',
      description: 'Array of rows, where each row is an array of form field configurations (optional)'
    },
    formPosition: {
      control: 'select',
      options: ['left', 'right', 'top', 'bottom'],
      description: 'Position of form relative to upload area (default: right)'
    },
    formGap: {
      control: 'number',
      description: 'Gap between form fields in pixels (default: 16) - used as fallback if formRowGap/formFieldGap not provided'
    },
    formRowGap: {
      control: 'number',
      description: 'Gap between form rows in pixels (default: uses formGap)'
    },
    formFieldGap: {
      control: 'number',
      description: 'Gap between fields within a row in pixels (default: uses formGap)'
    },
    formClassName: {
      control: 'text',
      description: 'Custom className for form container'
    },
    showActionButtons: {
      control: 'boolean',
      description: 'Show cancel and upload buttons at the bottom right (default: false)'
    },
    cancelButtonText: {
      control: 'text',
      description: 'Text for cancel button (default: "Cancel")'
    },
    uploadButtonText: {
      control: 'text',
      description: 'Text for upload button (default: "Upload & Process")'
    },
    cancelButtonLeftElement: {
      control: false,
      description: 'Optional left element for cancel button (e.g., icon)'
    },
    cancelButtonRightElement: {
      control: false,
      description: 'Optional right element for cancel button'
    },
    uploadButtonLeftElement: {
      control: false,
      description: 'Optional left element for upload button (e.g., icon)'
    },
    uploadButtonRightElement: {
      control: false,
      description: 'Optional right element for upload button'
    },
    onCancel: {
      action: 'cancel',
      description: 'Callback when cancel button is clicked'
    },
    onUpload: {
      action: 'upload',
      description: 'Callback when upload button is clicked'
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    dataTestId: 'file-upload-default',
    label: 'Upload File',
    clickToUpload: true,
    uploadText: 'Upload workspace logo',
    accept: ".xlsx,.xls,.csv",
    customSubtitle: "Supported formats  : XLSX, XLS, CSV (Max 50MB)",
    maxFileSize: 2,
    maxSizeUnit: 'MB',
    onFileSelected: () => {},
    helperText: 'Only PDF files are allowed. Maximum size: 2MB.',
    placeholder: "Click or drag & drop a PDF file here"
  },
  parameters: {
    docs: {
      description: {
        story: 'Basic file upload component with validation. Accepts PDF files only with a 2MB size limit. Demonstrates file type validation, size validation, and warning messages for invalid files. Supports click-to-upload and drag & drop functionality.'
      }
    }
  }
};

export const Disabled: Story = {
  args: {
    dataTestId: 'file-upload-disabled',
    label: 'Disabled Upload',
    accept: '.pdf,.doc,.docx',
    maxFileSize: 10,
    disabled: true,
    onFileSelected: () => {},
    helperText: 'This upload is currently disabled'
  },
  parameters: {
    docs: {
      description: {
        story: 'Disabled file upload component with file type restrictions. Shows the disabled state styling.'
      }
    }
  }
};

export const ErrorState: Story = {
  args: {
    dataTestId: 'file-upload-error',
    label: 'Upload with Error',
    accept: '.csv,.xlsx,.xls',
    uploadText: 'Upload workspace logo',
    maxFileSize: 1,
    error: true,
    clickToUpload:true,
    onFileSelected: () => {},
    helperText: 'There was an error with the file upload.',
    placeholder: "Click or Drag & drop a PDF file here"
  },
  parameters: {
    docs: {
      description: {
        story: 'File upload component in error state with spreadsheet file restrictions. Shows error styling and validation messages.'
      }
    }
  }
};

export const CustomFileUpload: Story = {
  args: {
    dataTestId: 'custom-file-upload',
    clickToUpload: true,

    // All three methods: click, browse, drag & drop
    showBrowseButton: true,

    uploadText: 'Upload workspace logo',
    customSubtitle: 'PNG, JPG up to 2MB',
    accept: '.png,.jpg,.jpeg',
    maxFileSize: 2,
    maxSizeUnit: 'MB',
    requiredWidth: 200,
    requiredHeight: 200,
    onFileSelected: () => {},
    placeholder: "Click or drag & drop a PDF file here"
  },
  parameters: {
    docs: {
      description: {
        story: 'Fully dynamic file upload component matching the wireframe design. Features include: click-to-upload enabled, custom upload text and subtitle, custom box dimensions, image preview with object-fit contain, and validation for file size (MB) and image dimensions. Shows inline error messages for oversized files and incorrect dimensions. All three upload methods are available: click anywhere, browse button, and drag & drop.'
      }
    }
  }
};


// Form Variant Story
export const WithForm: Story = {
  args: {
    dataTestId: 'file-upload-with-form',
    label: 'Statement File',
    required: true,
    accept: '.xlsx,.xls,.csv',
    maxFileSize: 50,
    maxSizeUnit: 'MB',
    clickToUpload: true,
    uploadText: "Upload workspace logo",
    placeholder: "Click or Drag & Drop a file here",
    customSubtitle: 'Supported formats: XLSX, XLS, CSV (Max 50MB)',
    formFields: [
      [
        {
          name: 'Additional Notes',
          type: 'input',
          label: 'Additional Notes',
          required: true,
          inputProps: {
            type: 'text',
            placeholder: ''
          }
        }
      ],
    ],
    formPosition: 'top',
    onFileSelected: () => {},
    onFormChange: () => {},
    showActionButtons: true,
    cancelButtonText: 'Cancel',
    uploadButtonText: 'Upload Statement',
    onCancel: () => {},
    onUpload: () => {}
  },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story: 'File upload component with form fields. This matches the commission statement upload design with dynamic form fields including dropdown, text inputs, and date pickers. Form data changes are tracked via the onFormChange callback. When a file is uploaded, it displays with a vertically and horizontally centered preview: icon on the left, bold file name and file size stacked vertically on the right, with a centered "✖ Remove" button below. The remove button uses theme-aware hover colors that adapt to the current theme.'
      }
    }
  }
};

