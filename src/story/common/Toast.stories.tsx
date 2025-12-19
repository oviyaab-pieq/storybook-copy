import type { Meta, StoryObj } from '@storybook/react-vite';
import Toast, { ToastContainer, ToastTrigger, ToastProvider } from '../../components/common/Toast';
import React from 'react';

// Custom Tick Icon Component
const CustomTickIcon = () => (
  <div 
    style={{
      width: '18px',
      height: '18px',
      borderRadius: '50%',
      backgroundColor: '#000000',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }}
  >
    <svg
      width="10"
      height="10"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M13.3333 4L6 11.3333L2.66667 8"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);
const meta: Meta<typeof Toast> = {
  title: 'Components/Toast',
  component: Toast,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A custom toast notification component with support for success, error, warning, and info types. Features smooth animations, customizable styling with CSS variables, and proper accessibility attributes.'
      }
    }
  },
  argTypes: {
    dataTestId: {
      control: 'text',
      description: 'Test identifier for the toast component'
    },
    id: {
      control: 'text',
      description: 'Unique identifier for the toast'
    },
    type: {
      control: 'select',
      options: ['success', 'error', 'info', 'warning'],
      description: 'Toast variant type'
    },
    title: {
      control: 'text',
      description: 'Title text for the toast'
    },
    message: {
      control: 'text',
      description: 'Message text for the toast'
    },
    duration: {
      control: 'number',
      description: 'Auto-close duration in milliseconds (0 = no auto-close)'
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes for styling'
    },
    customTitleTextColor: {
      control: 'color',
      description: 'Custom text color for the toast title'
    },
    customMessageTextColor: {
      control: 'color',
      description: 'Custom text color for the toast message'
    },
    customIcon: {
      control: false,
      description: 'Custom icon element to display instead of the default icon'
    },
    iconStyle: {
      control: 'object',
      description: 'Custom CSS styles for the icon (e.g., padding, position, margin, transform)'
    },
    customCloseIconColor: {
      control: 'color',
      description: 'Custom color for the close icon'
    },
    closeIconStyle: {
      control: 'object',
      description: 'Custom CSS styles for the close icon (e.g., padding, position, margin)'
    },
    customBorderColor: {
      control: 'color',
      description: 'Custom color for the left border (only applies when hideLeftBorder is false)'
    },
    messageAlignment: {
      control: 'select',
      options: ['left', 'center', 'right'],
      description: 'Text alignment for the message (defaults to center when no title, left when title exists)'
    },
    hideIcon: {
      control: 'boolean',
      description: 'Hide the icon in the toast'
    },
    hideLeftBorder: {
      control: 'boolean',
      description: 'Hide the left border of the toast'
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {
  args: {
    dataTestId: 'toast-success-story',
    id: 'toast-1',
    type: 'success',
    title: 'Success',
    message: 'Default address updated',
    duration: 0,
    onClose: () => {}
  }
};

export const Error: Story = {
  args: {
    dataTestId: 'toast-error-story',
    id: 'toast-2',
    type: 'error',
    title: 'Error',
    message: 'Failed to save changes',
    duration: 0,
    onClose: () => {}
  }
};

export const Warning: Story = {
  args: {
    dataTestId: 'toast-warning-story',
    id: 'toast-3',
    type: 'warning',
    title: 'Warning',
    message: 'This action cannot be undone',
    duration: 0,
    onClose: () => {}
  }
};

export const Info: Story = {
  args: {
    dataTestId: 'toast-info-story',
    id: 'toast-4',
    type: 'info',
    title: 'Info',
    message: 'New features are available',
    duration: 0,
    onClose: () => {}
  }
};

export const WithAutoClose: Story = {
  args: {
    dataTestId: 'toast-autoclose-story',
    id: 'toast-5',
    type: 'success',
    title: 'Success',
    message: 'This toast will auto-close in 3 seconds',
    duration: 3000,
    onClose: () => {}
  }
};

export const WithoutTitle: Story = {
  args: {
    dataTestId: 'toast-no-title-story',
    id: 'toast-6',
    type: 'success',
    message: 'This toast has no title - just the message',
    duration: 0,
    onClose: () => {}
  }
};

export const WithoutTitleError: Story = {
  args: {
    dataTestId: 'toast-no-title-error-story',
    id: 'toast-7',
    type: 'error',
    message: 'Something went wrong without a title',
    duration: 0,
    onClose: () => {}
  }
};

export const CustomToast: Story = {
  args: {
    dataTestId: 'toast-custom-story',
    id: 'toast-custom',
    type: 'success',
    title: "",
    message: 'Account group created successfully',
    duration: 0,
    hideLeftBorder: true,
    customMessageTextColor: '#0a0a0a',
    customIcon: <CustomTickIcon />,
    messageAlignment: 'center',

    closeIconStyle: {
      "marginTop": "-5px"
    },

    onClose: () => {},
    hideIcon: false,
    customCloseIconColor: "#0e0e0e",
    customTitleTextColor: "#050505"
  },
  parameters: {
    docs: {
      description: {
        story: 'Custom toast with black circular icon, no left border, and custom message styling.'
      }
    }
  }
};


// Position Variants using ToastContainer
export const PositionTopRight: StoryObj<typeof ToastContainer> = {
  render: () => (
    <ToastContainer
      dataTestId="toast-container-top-right"
      toasts={[{
        id: 'toast-top-right',
        type: 'success',
        title: 'Top Right',
        message: 'This toast appears in the top-right corner',
        duration: 0
      }]}
      onClose={() => {}}
      position="top-right"
    />
  ),
  parameters: {
    docs: {
      description: {
        story: 'Toast positioned in the top-right corner.'
      }
    }
  }
};

export const PositionTopLeft: StoryObj<typeof ToastContainer> = {
  render: () => (
    <ToastContainer
      dataTestId="toast-container-top-left"
      toasts={[{
        id: 'toast-top-left',
        type: 'info',
        title: 'Top Left',
        message: 'This toast appears in the top-left corner',
        duration: 0
      }]}
      onClose={() => {}}
      position="top-left"
    />
  ),
  parameters: {
    docs: {
      description: {
        story: 'Toast positioned in the top-left corner.'
      }
    }
  }
};

export const PositionTopCenter: StoryObj<typeof ToastContainer> = {
  render: () => (
    <ToastContainer
      dataTestId="toast-container-top-center"
      toasts={[{
        id: 'toast-top-center',
        type: 'warning',
        title: 'Top Center',
        message: 'This toast appears in the top-center',
        duration: 0
      }]}
      onClose={() => {}}
      position="top-center"
    />
  ),
  parameters: {
    docs: {
      description: {
        story: 'Toast positioned in the top-center.'
      }
    }
  }
};

export const PositionBottomRight: StoryObj<typeof ToastContainer> = {
  render: () => (
    <ToastContainer
      dataTestId="toast-container-bottom-right"
      toasts={[{
        id: 'toast-bottom-right',
        type: 'error',
        title: 'Bottom Right',
        message: 'This toast appears in the bottom-right corner',
        duration: 0
      }]}
      onClose={() => {}}
      position="bottom-right"
    />
  ),
  parameters: {
    docs: {
      description: {
        story: 'Toast positioned in the bottom-right corner.'
      }
    }
  }
};

export const PositionBottomLeft: StoryObj<typeof ToastContainer> = {
  render: () => (
    <ToastContainer
      dataTestId="toast-container-bottom-left"
      toasts={[{
        id: 'toast-bottom-left',
        type: 'success',
        title: 'Bottom Left',
        message: 'This toast appears in the bottom-left corner',
        duration: 0
      }]}
      onClose={() => {}}
      position="bottom-left"
    />
  ),
  parameters: {
    docs: {
      description: {
        story: 'Toast positioned in the bottom-left corner.'
      }
    }
  }
};

export const PositionBottomCenter: StoryObj<typeof ToastContainer> = {
  render: () => (
    <ToastContainer
      dataTestId="toast-container-bottom-center"
      toasts={[{
        id: 'toast-bottom-center',
        type: 'info',
        title: 'Bottom Center',
        message: 'This toast appears in the bottom-center',
        duration: 0
      }]}
      onClose={() => {}}
      position="bottom-center"
    />
  ),
  parameters: {
    docs: {
      description: {
        story: 'Toast positioned in the bottom-center.'
      }
    }
  }
};




export const AllTriggers: StoryObj<typeof ToastTrigger> = {
  render: () => (
    <ToastProvider dataTestId="toast-provider-all-triggers">
      <div className="flex flex-col gap-4">
        <div className="space-y-2">
          <h3 className="font-semibold">With Titles:</h3>
          <ToastTrigger
            dataTestId="toast-trigger-success-all"
            type="success"
            title="Success"
            message="Success message"
          />
          <ToastTrigger
            dataTestId="toast-trigger-error-all"
            type="error"
            title="Error"
            message="Error message"
          />
        </div>
        <div className="space-y-2">
          <h3 className="font-semibold">Without Titles:</h3>
          <ToastTrigger
            dataTestId="toast-trigger-info-all"
            type="info"
            message="Info message without title"
          />
          <ToastTrigger
            dataTestId="toast-trigger-warning-all"
            type="warning"
            message="Warning message without title"
          />
        </div>
      </div>
    </ToastProvider>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Toast triggers with and without titles for comparison.'
      }
    }
  }
};
