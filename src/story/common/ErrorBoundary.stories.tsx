import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import ErrorBoundary from '../../components/common/ErrorBoundary';

// Component that throws an error for testing
const ThrowErrorComponent = ({ shouldThrow }: { shouldThrow: boolean }) => {
  if (shouldThrow) {
    throw new Error('This is a test error for ErrorBoundary');
  }
  return <div className="p-4 bg-green-100 text-green-800 rounded">Component rendered successfully!</div>;
};

// Component that can be controlled to throw errors
const ControllableErrorComponent = ({ shouldThrow }: { shouldThrow: boolean }) => {
  const [errorState, setErrorState] = useState(shouldThrow);
  
  if (errorState) {
    throw new Error('Controlled error for testing');
  }
  
  return (
    <div className="p-4 bg-blue-100 text-blue-800 rounded">
      <p>This component is working correctly!</p>
      <button 
        onClick={() => setErrorState(true)}
        className="mt-2 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
      >
        Trigger Error
      </button>
    </div>
  );
};

const meta: Meta<typeof ErrorBoundary> = {
  title: 'Components/ErrorBoundary',
  component: ErrorBoundary,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'An error boundary component that catches JavaScript errors anywhere in the child component tree, logs those errors, and displays a fallback UI instead of the component tree that crashed.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    children: {
      control: false,
      description: 'Child components to wrap with error boundary',
    },
    fallback: {
      control: false,
      description: 'Custom fallback UI component to render when an error occurs',
    },
    onError: {
      control: false,
      description: 'Callback function called when an error occurs',
    },
    dataTestId: {
      control: 'text',
      description: 'Test identifier for the error boundary',
    },
    isDevelopment: {
      control: 'boolean',
      description: 'Override development mode detection for error details display',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Basic error boundary story
export const Default: Story = {
  args: {
    dataTestId: 'error-boundary-default',
    children: <ThrowErrorComponent shouldThrow={false} />,
  },
};

// Error boundary catching an error
export const WithError: Story = {
  args: {
    dataTestId: 'error-boundary-with-error',
    children: <ThrowErrorComponent shouldThrow={true} />,
  },
};

// Interactive error boundary
export const Interactive: Story = {
  render: (args) => (
    <ErrorBoundary {...args}>
      <ControllableErrorComponent shouldThrow={false} />
    </ErrorBoundary>
  ),
  args: {
    dataTestId: 'error-boundary-interactive',
  },
};