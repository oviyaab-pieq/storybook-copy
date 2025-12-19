import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import OutlineInput from '../../components/common/OutlineInput';
import Textarea from '../../components/common/Textarea';
import OutlineDropdown from '../../components/common/OutlineDropdown';

const stateOptions = [
  { value: 'AL', label: 'AL Alabama' },
  { value: 'AK', label: 'AK Alaska' },
  { value: 'AZ', label: 'AZ Arizona' },
  { value: 'AR', label: 'AR Arkansas' },
  { value: 'CA', label: 'CA California' },
  { value: 'CO', label: 'CO Colorado' },
  { value: 'CT', label: 'CT Connecticut' },
  { value: 'DE', label: 'DE Delaware' },
  { value: 'FL', label: 'FL Florida' },
  { value: 'GA', label: 'GA Georgia' },
  { value: 'HI', label: 'HI Hawaii' },
  { value: 'ID', label: 'ID Idaho' },
  { value: 'IL', label: 'IL Illinois' },
  { value: 'IN', label: 'IN Indiana' },
  { value: 'IA', label: 'IA Iowa' },
  { value: 'KS', label: 'KS Kansas' },
  { value: 'KY', label: 'KY Kentucky' },
  { value: 'LA', label: 'LA Louisiana' },
  { value: 'ME', label: 'ME Maine' },
  { value: 'MD', label: 'MD Maryland' },
  { value: 'MA', label: 'MA Massachusetts' },
  { value: 'MI', label: 'MI Michigan' },
  { value: 'MN', label: 'MN Minnesota' },
  { value: 'MS', label: 'MS Mississippi' },
  { value: 'MO', label: 'MO Missouri' },
  { value: 'MT', label: 'MT Montana' },
  { value: 'NE', label: 'NE Nebraska' },
  { value: 'NV', label: 'NV Nevada' },
  { value: 'NH', label: 'NH New Hampshire' },
  { value: 'NJ', label: 'NJ New Jersey' },
  { value: 'NM', label: 'NM New Mexico' },
  { value: 'NY', label: 'NY New York' },
  { value: 'NC', label: 'NC North Carolina' },
  { value: 'ND', label: 'ND North Dakota' },
  { value: 'OH', label: 'OH Ohio' },
  { value: 'OK', label: 'OK Oklahoma' },
  { value: 'OR', label: 'OR Oregon' },
  { value: 'PA', label: 'PA Pennsylvania' },
  { value: 'RI', label: 'RI Rhode Island' },
  { value: 'SC', label: 'SC South Carolina' },
  { value: 'SD', label: 'SD South Dakota' },
  { value: 'TN', label: 'TN Tennessee' },
  { value: 'TX', label: 'TX Texas' },
  { value: 'UT', label: 'UT Utah' },
  { value: 'VT', label: 'VT Vermont' },
  { value: 'VA', label: 'VA Virginia' },
  { value: 'WA', label: 'WA Washington' },
  { value: 'WV', label: 'WV West Virginia' },
  { value: 'WI', label: 'WI Wisconsin' },
  { value: 'WY', label: 'WY Wyoming' },
];


const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A flexible modal component that supports both props-based and compositional patterns. The modal now features improved scrolling behavior where the entire modal container scrolls when content overflows, providing better user experience for large content.'
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    isOpen: {
      control: 'boolean',
      description: 'Controls whether the modal is open',
    },
    onClose: {
      action: 'closed',
      description: 'Callback when modal is closed',
    },
    dataTestId: {
      control: 'text',
      description: 'Test ID for the modal element',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl', '2xl', '3xl'],
      description: 'Size of the modal',
    },
    position: {
      control: 'select',
      options: ['center', 'left', 'right'],
      description: 'Position of the modal - center (default), left (side panel), or right (side panel)',
    },
    closeOnBackdropClick: {
      control: 'boolean',
      description: 'Whether the modal should close when clicking outside (on the backdrop)',
    },
    autoFocus: {
      control: 'boolean',
      description: 'Whether the modal should automatically receive focus when opened',
    },
    // Props-based pattern props
    title: {
      control: 'text',
      description: 'Title for props-based modal',
    },
    message: {
      control: 'text',
      description: 'Message for props-based modal',
    },
    type: {
      control: 'select',
      options: ['alert', 'confirmation', 'form'],
      description: 'Type of props-based modal',
    },
    confirmText: {
      control: 'text',
      description: 'Text for confirm button',
    },
    cancelText: {
      control: 'text',
      description: 'Text for cancel button',
    },
    height: {
      control: 'text',
      description: 'Fixed height for the modal (e.g., "500px", "50%", "30rem")',
    },
    width: {
      control: 'text',
      description: 'Fixed width for the modal (e.g., "800px", "50%", "40rem")',
    },
    showBorder: {
      control: 'boolean',
      description: 'Whether to show border lines in header and footer (default: true)',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Single Alert Modal story showing all alert types
export const AlertModal: Story = {
  args: {
    isOpen: true,
    size: 'sm',
    title: 'Success',
    message: 'Operation completed successfully!',
    type: 'alert',
    alertType: 'success',
    dataTestId: 'modal-alert',
  },
  argTypes: {
    alertType: {
      control: 'select',
      options: ['success', 'error', 'warning', 'info'],
      description: 'Alert type for alert modals',
    },
    title: {
      control: 'text',
      description: 'Alert title',
    },
    message: {
      control: 'text',
      description: 'Alert message',
    },
  },
};

// Props-based Confirmation Modal
export const Confirmation: Story = {
  args: {
    isOpen: true,
    size: 'sm',
    title: 'Confirm Action',
    message: 'Are you sure you want to proceed with this action?',
    type: 'confirmation',
    confirmText: 'Yes, Continue',
    cancelText: 'Cancel',
    dataTestId: 'modal-confirmation',
  },
};

// Form Modal using reusable components
export const FormModal: Story = {
  args: {
    isOpen: true,
    size: 'md',
    title: 'Create New Item',
    dataTestId: 'modal-form',
  },
  render: (args) => (
    <Modal {...args}>
      <Modal.Header onClose={() => {}}>
        <Modal.Title>Create New Item</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Name *
            </label>
            <OutlineInput
              dataTestId="name-input"
              placeholder="Enter name"
              required
            />
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <Textarea
              dataTestId="description-textarea"
              placeholder="Enter description"
              rows={3}
            />
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <div className="flex gap-2">
          <Button dataTestId="cancel-button" variant="outline">
            Cancel
          </Button>
          <Button dataTestId="create-button" variant="contained">
            Create
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  ),
};

// Modal Size Variants - demonstrates different sizes
export const TinyModal: Story = {
  args: {
    isOpen: true,
    size: 'sm',
    title: 'Tiny Modal',
    dataTestId: 'modal-tiny',
  },
  render: (args) => (
    <Modal {...args}>
      <Modal.Header onClose={() => {}}>
        <Modal.Title className="text-sm">Tiny Modal</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p className="text-xs text-gray-600">Quick confirmation.</p>
      </Modal.Body>
      <Modal.Footer>
        <div className="flex justify-end">
          <Button dataTestId="ok-button" variant="contained">
            OK
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  ),
};

export const SmallModal: Story = {
  args: {
    isOpen: true,
    size: 'sm',
    title: 'Small Modal',
    dataTestId: 'modal-small',
  },
  render: (args) => (
    <Modal {...args}>
      <Modal.Header onClose={() => {}}>
        <Modal.Title>Small Modal</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p className="text-sm">This is a small modal with minimal content.</p>
      </Modal.Body>
      <Modal.Footer>
        <Button dataTestId="close-button" variant="outline">
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  ),
};

export const MediumModal: Story = {
  args: {
    isOpen: true,
    size: 'md',
    title: 'Medium Modal',
    dataTestId: 'modal-medium',
  },
  render: (args) => (
    <Modal {...args}>
      <Modal.Header onClose={() => {}}>
        <Modal.Title>Medium Modal</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>This is a medium-sized modal with moderate content.</p>
        <div className="mt-4 space-y-3">
          <OutlineInput dataTestId="text-input-1" placeholder="Enter some text" />
          <OutlineInput dataTestId="text-input-2" placeholder="Enter more text" />
          <p className="text-sm text-gray-600">Additional information goes here.</p>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <div className="flex gap-2">
          <Button dataTestId="cancel-button" variant="outline">
            Cancel
          </Button>
          <Button dataTestId="save-button" variant="contained">
            Save
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  ),
};

export const LargeModal: Story = {
  args: {
    isOpen: true,
    size: 'lg',
    title: 'Large Modal',
    dataTestId: 'modal-large',
  },
  render: (args) => (
    <Modal {...args}>
      <Modal.Header onClose={() => {}}>
        <Modal.Title>Large Modal</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>This is a large modal with extensive content and multiple sections.</p>
        <div className="mt-4 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <OutlineInput dataTestId="first-name-lg" placeholder="First name" />
            <OutlineInput dataTestId="last-name-lg" placeholder="Last name" />
          </div>
          <OutlineInput dataTestId="email-lg" placeholder="Email address" />
          <OutlineInput dataTestId="phone-lg" placeholder="Phone number" />
          <div className="grid grid-cols-2 gap-4">
            <OutlineInput dataTestId="city-lg" placeholder="City" />
            <OutlineInput dataTestId="state-lg" placeholder="State" />
          </div>
          <div className="border-t pt-4">
            <h3 className="font-semibold mb-2">Additional Information</h3>
            <p className="text-sm text-gray-600 mb-3">Please provide any additional details that might be relevant.</p>
            <Textarea dataTestId="notes-lg" placeholder="Notes or comments" rows={3} />
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <div className="flex justify-between items-center w-full">
          <p className="text-sm text-gray-600">All fields are required</p>
          <div className="flex gap-2">
            <Button dataTestId="cancel-button" variant="outline">
              Cancel
            </Button>
            <Button dataTestId="save-button" variant="contained">
              Save Changes
            </Button>
          </div>
        </div>
      </Modal.Footer>
    </Modal>
  ),
};

export const ExtraLargeModal: Story = {
  args: {
    isOpen: true,
    size: 'xl',
    title: 'Extra Large Modal',
    dataTestId: 'modal-extra-large',
  },
  render: (args) => (
    <Modal {...args}>
      <Modal.Header onClose={() => {}}>
        <Modal.Title>Extra Large Modal</Modal.Title>
      </Modal.Header>
        <Modal.Body>
          <p>This is an extra large modal (70% width) with comprehensive content and multiple sections.</p>
          <div className="mt-4 space-y-6">
            <div className="border-b pb-4">
              <h3 className="font-semibold mb-3">Personal Information</h3>
              <div className="grid grid-cols-3 gap-4">
                <OutlineInput dataTestId="first-name" placeholder="First name" />
                <OutlineInput dataTestId="middle-name" placeholder="Middle name" />
                <OutlineInput dataTestId="last-name" placeholder="Last name" />
              </div>
            </div>
            
            <div className="border-b pb-4">
              <h3 className="font-semibold mb-3">Contact Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <OutlineInput dataTestId="email" placeholder="Email address" />
                <OutlineInput dataTestId="phone" placeholder="Phone number" />
              </div>
            </div>
            
            <div className="border-b pb-4">
              <h3 className="font-semibold mb-3">Address Information</h3>
              <div className="grid grid-cols-3 gap-4">
                <OutlineInput dataTestId="street" placeholder="Street address" />
                <OutlineInput dataTestId="city" placeholder="City" />
                <OutlineInput dataTestId="state" placeholder="State" />
              </div>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <OutlineInput dataTestId="country" placeholder="Country" />
                <OutlineInput dataTestId="postal" placeholder="Postal code" />
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold mb-3">Additional Details</h3>
              <p className="text-sm text-gray-600 mb-3">Please provide any additional information that might be relevant.</p>
              <Textarea dataTestId="notes" placeholder="Additional notes or comments" rows={4} />
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <div className="flex justify-between items-center w-full">
            <div className="text-sm text-gray-600">
              <span>Required fields: 8</span>
            </div>
            <div className="flex gap-2">
              <Button dataTestId="cancel-button" variant="outline">
                Cancel
              </Button>
              <Button dataTestId="save-button" variant="contained">
                Save Changes
              </Button>
            </div>
          </div>
        </Modal.Footer>
    </Modal>
  ),
};

export const TwoXLargeModal: Story = {
  args: {
    isOpen: true,
    size: '2xl',
    title: '2XL Modal',
    dataTestId: 'modal-2xl',
  },
  render: (args) => (
    <Modal {...args}>
      <Modal.Header onClose={() => {}}>
        <Modal.Title>2XL Modal</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>This is a 2XL modal (85% width) with comprehensive content and multiple sections.</p>
        <div className="mt-4 space-y-6">
          <div className="border-b pb-4">
            <h3 className="font-semibold mb-3">Personal Information</h3>
            <div className="grid grid-cols-3 gap-4">
              <OutlineInput dataTestId="first-name" placeholder="First name" />
              <OutlineInput dataTestId="middle-name" placeholder="Middle name" />
              <OutlineInput dataTestId="last-name" placeholder="Last name" />
            </div>
          </div>
          
          <div className="border-b pb-4">
            <h3 className="font-semibold mb-3">Contact Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <OutlineInput dataTestId="email" placeholder="Email address" />
              <OutlineInput dataTestId="phone" placeholder="Phone number" />
            </div>
          </div>
          
          <div className="border-b pb-4">
            <h3 className="font-semibold mb-3">Address Information</h3>
            <div className="grid grid-cols-3 gap-4">
              <OutlineInput dataTestId="street" placeholder="Street address" />
              <OutlineInput dataTestId="city" placeholder="City" />
              <OutlineInput dataTestId="state" placeholder="State" />
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <OutlineInput dataTestId="country" placeholder="Country" />
              <OutlineInput dataTestId="postal" placeholder="Postal code" />
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-3">Additional Details</h3>
            <p className="text-sm text-gray-600 mb-3">Please provide any additional information that might be relevant.</p>
            <Textarea dataTestId="notes" placeholder="Additional notes or comments" rows={4} />
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <div className="flex justify-between items-center w-full">
          <div className="text-sm text-gray-600">
            <span>Required fields: 8</span>
          </div>
          <div className="flex gap-2">
            <Button dataTestId="cancel-button" variant="outline">
              Cancel
            </Button>
            <Button dataTestId="save-button" variant="contained">
              Save All Information
            </Button>
          </div>
        </div>
      </Modal.Footer>
    </Modal>
  ),
};

// Scrolling Demo Modal - demonstrates the new scrolling behavior
export const WideDataModal: Story = {
  args: {
    isOpen: true,
    size: '2xl',
    title: 'Wide Data Table',
    dataTestId: 'modal-wide-data',
  },
  render: (args) => (
    <Modal {...args}>
      <Modal.Header onClose={() => {}}>
        <Modal.Title>Wide Data Table</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            This 2xl modal demonstrates the maximum width (85%) for wide data tables and complex content.
          </p>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 px-4 py-2 text-left">ID</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Name</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Email</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Department</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Position</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Salary</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Start Date</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Status</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 10 }, (_, i) => (
                  <tr key={i}>
                    <td className="border border-gray-300 px-4 py-2">{i + 1}</td>
                    <td className="border border-gray-300 px-4 py-2">Employee {i + 1}</td>
                    <td className="border border-gray-300 px-4 py-2">employee{i + 1}@company.com</td>
                    <td className="border border-gray-300 px-4 py-2">Engineering</td>
                    <td className="border border-gray-300 px-4 py-2">Developer</td>
                    <td className="border border-gray-300 px-4 py-2">${(50000 + i * 5000).toLocaleString()}</td>
                    <td className="border border-gray-300 px-4 py-2">2023-01-{(i % 28) + 1}</td>
                    <td className="border border-gray-300 px-4 py-2">
                      <span className={`px-2 py-1 rounded text-xs ${i % 3 === 0 ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                        {i % 3 === 0 ? 'Active' : 'Pending'}
                      </span>
                    </td>
                    <td className="border border-gray-300 px-4 py-2">
                      <button className="text-blue-600 hover:text-blue-800 text-sm">Edit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <div className="flex justify-between items-center w-full">
          <div className="text-sm text-gray-600">
            <span>Total Rows: 10</span>
          </div>
          <div className="flex gap-2">
            <Button dataTestId="close-button" variant="outline">
              Close
            </Button>
            <Button dataTestId="export-button" variant="contained">
              Export Data
            </Button>
          </div>
        </div>
      </Modal.Footer>
    </Modal>
  ),
};

export const ScrollingDemoModal: Story = {
  args: {
    isOpen: true,
    size: 'lg',
    title: 'Scrolling Demo',
    dataTestId: 'modal-scrolling-demo',
  },
  render: (args) => (
    <Modal {...args}>
      <Modal.Header onClose={() => {}}>
        <Modal.Title>Modal Scrolling Demo</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            This modal demonstrates the new scrolling behavior. The entire modal container (including header, body, and footer) will scroll when content overflows.
          </p>
          
          {/* Vertical scrolling content */}
          <div className="space-y-4">
            {Array.from({ length: 20 }, (_, i) => (
              <div key={i} className="p-4 border border-gray-200 rounded-lg">
                <h3 className="font-semibold">Section {i + 1}</h3>
                <p className="text-sm text-gray-600">
                  This is content for section {i + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
                  Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
              </div>
            ))}
          </div>
          
          {/* Horizontal scrolling content */}
          <div className="mt-6">
            <h3 className="font-semibold mb-2">Wide Content (Horizontal Scrolling)</h3>
            <div className="overflow-x-auto">
              <div className="flex space-x-4 min-w-max">
                {Array.from({ length: 15 }, (_, i) => (
                  <div key={i} className="min-w-[200px] p-4 border border-gray-200 rounded-lg">
                    <h4 className="font-medium">Card {i + 1}</h4>
                    <p className="text-sm text-gray-600">Wide content that requires horizontal scrolling</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <div className="flex justify-between items-center w-full">
          <div className="text-sm text-gray-600">
            <span>Total Sections: 20</span>
          </div>
          <div className="flex gap-2">
            <Button dataTestId="close-button" variant="outline">
              Close
            </Button>
            <Button dataTestId="save-button" variant="contained">
              Save Changes
            </Button>
          </div>
        </div>
      </Modal.Footer>
    </Modal>
  ),
};

export const ThreeXLargeModal: Story = {
  args: {
    isOpen: true,
    size: '3xl',
    title: '3XL Modal - Full Page',
    dataTestId: 'modal-3xl',
  },
  render: (args) => (
    <Modal {...args}>
      <Modal.Header onClose={() => {}}>
        <Modal.Title>3XL Modal - Full Page</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>This is a 3XL modal that covers the entire page with no gaps. Perfect for full-page forms, dashboards, or comprehensive data views.</p>
        <div className="mt-4 space-y-6">
          <div className="border-b pb-4">
            <h3 className="font-semibold mb-3">Personal Information</h3>
            <div className="grid grid-cols-3 gap-4">
              <OutlineInput dataTestId="first-name-3xl" placeholder="First name" />
              <OutlineInput dataTestId="middle-name-3xl" placeholder="Middle name" />
              <OutlineInput dataTestId="last-name-3xl" placeholder="Last name" />
            </div>
          </div>
          
          <div className="border-b pb-4">
            <h3 className="font-semibold mb-3">Contact Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <OutlineInput dataTestId="email-3xl" placeholder="Email address" />
              <OutlineInput dataTestId="phone-3xl" placeholder="Phone number" />
            </div>
          </div>
          
          <div className="border-b pb-4">
            <h3 className="font-semibold mb-3">Address Information</h3>
            <div className="grid grid-cols-3 gap-4">
              <OutlineInput dataTestId="street-3xl" placeholder="Street address" />
              <OutlineInput dataTestId="city-3xl" placeholder="City" />
              <OutlineInput dataTestId="state-3xl" placeholder="State" />
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <OutlineInput dataTestId="country-3xl" placeholder="Country" />
              <OutlineInput dataTestId="postal-3xl" placeholder="Postal code" />
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-3">Additional Details</h3>
            <p className="text-sm text-gray-600 mb-3">Please provide any additional information that might be relevant.</p>
            <Textarea dataTestId="notes-3xl" placeholder="Additional notes or comments" rows={4} />
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer>
        <div className="flex justify-between items-center w-full">
          <div className="text-sm text-gray-600">
            <span>Required fields: 8</span>
          </div>
          <div className="flex gap-2">
            <Button dataTestId="cancel-button-3xl" variant="outline">
              Cancel
            </Button>
            <Button dataTestId="save-button-3xl" variant="contained">
              Save All Information
            </Button>
          </div>
        </div>
      </Modal.Footer>
    </Modal>
  ),
};

// Side Panel Modal - demonstrates the new position="left" and position="right" features
const SidePanelComponent = (args: React.ComponentProps<typeof Modal>) => {
  const [isOpen, setIsOpen] = React.useState(false);
  
  return (
    <>
      <div className="p-8">
        <Button 
          dataTestId="open-side-panel-button" 
          variant="contained"
          onClick={() => setIsOpen(true)}
        >
          Show Side Panel
        </Button>
        <p className="mt-4 text-sm text-gray-600">
          Click the button above to open the side panel.
        </p>
      </div>
      <Modal 
        {...args}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      >
        <Modal.Header onClose={() => setIsOpen(false)}>
          <Modal.Title>Side Panel</Modal.Title>
          <Modal.Description>
            This modal slides in from the side and occupies full height. Use the controls to toggle between left and right positions.
          </Modal.Description>
        </Modal.Header>
        <Modal.Body>
          <div className="space-y-4">
            <p>This is a side panel modal that can slide from either left or right.</p>
            <p className="text-sm text-gray-600">It should:</p>
            <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
              <li>Slide in from the selected side (left or right)</li>
              <li>Occupy full height (100vh)</li>
              <li>Be aligned to the selected edge</li>
              <li>Have no rounded corners on the side edge</li>
            </ul>
            <div className="mt-4 space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Field 1
                </label>
                <OutlineInput dataTestId="field-1" placeholder="Enter value" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Field 2
                </label>
                <OutlineInput dataTestId="field-2" placeholder="Enter value" />
              </div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <div className="flex gap-2">
            <Button dataTestId="cancel-button" variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button dataTestId="save-button" variant="contained">
              Save
            </Button>
          </div>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export const SidePanel: Story = {
  args: {
    position: 'right',
    size: 'lg',
    title: 'Side Panel',
    dataTestId: 'modal-side-panel',
    closeOnBackdropClick: true,
  },
  render: (args) => <SidePanelComponent {...args} />,
  argTypes: {
    position: {
      control: 'select',
      options: ['left', 'right','center'],
      description: 'Toggle between left and right side panel positions',
    },
    closeOnBackdropClick: {
      control: 'boolean',
      description: 'Whether the modal should close when clicking outside (on the backdrop)',
    },
  },
};


// Simple modal with just the states dropdown (matching the new image)
const StatesModalComponent = (args: React.ComponentProps<typeof Modal>) => {
  const [isOpen, setIsOpen] = useState(true);
  const [selectedStates, setSelectedStates] = useState<string[]>([]);

  return (
    <div>
      <Button
        dataTestId="open-states-modal-button"
        variant="contained"
        onClick={() => setIsOpen(true)}
      >
        Open States Modal
      </Button>
      <Modal
        {...args}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        dataTestId="states-modal"
        size="md"
        type="custom"
        closeOnBackdropClick={false}
      >
        <Modal.Header onClose={() => setIsOpen(false)}>
          <Modal.Title>Available States for this Product</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="flex flex-col gap-2">
            <OutlineDropdown
              dataTestId="states-dropdown"
              options={stateOptions}
              value={selectedStates}
              onChange={(values) => setSelectedStates(values as string[])}
              placeholder="Select states..."
              multiSelect={true}
              searchable={true}
              searchPlaceholder="Search states..."
              showSelectAllClearAll={true}
              showTagsBelow={true}
              selectedCountText="states selected"
              dropdownWidth="auto"
            />
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button
            dataTestId="cancel-button"
            variant="outline"
            onClick={() => setIsOpen(false)}
            primaryColor="#FF6B35"
            borderColor="#FF6B35"
          >
            Cancel
          </Button>
          <Button
            dataTestId="add-button"
            variant="contained"
            onClick={() => {
              setIsOpen(false);
            }}
            primaryColor="#FF6B35"
            primaryHoverColor="#E55A2B"
          >
            Add
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export const StatesModal: Story = {
  render: (args) => <StatesModalComponent {...args} />,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        story: 'A simple modal with a multi-select dropdown for selecting states. The dropdown automatically renders outside the modal boundaries when opened, ensuring it\'s always fully visible.',
      }
    }
  },
};

// Fixed Dimensions Modal - demonstrates the new height and width props
const FixedDimensionsModalComponent = (args: React.ComponentProps<typeof Modal>) => {
  const [isOpen, setIsOpen] = useState(true);
  const [selectedStates, setSelectedStates] = useState<string[]>([]);

  return (
    <div>
      <Button
        dataTestId="open-states-modal-button"
        variant="contained"
        onClick={() => setIsOpen(true)}
      >
        Open Modal with Fixed Dimensions
      </Button>
      <Modal
        {...args}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        dataTestId="fixed-dimensions-modal"
        size="md"
        type="custom"
        closeOnBackdropClick={false}
        height="60%"
        width="80%"
      >
        <Modal.Header onClose={() => setIsOpen(false)}>
          <Modal.Title>Modal with Fixed Dimensions</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="flex flex-col gap-2">
            <OutlineDropdown
              dataTestId="states-dropdown"
              options={stateOptions}
              value={selectedStates}
              onChange={(values) => setSelectedStates(values as string[])}
              placeholder="Select states..."
              multiSelect={true}
              searchable={true}
              searchPlaceholder="Search states..."
              showSelectAllClearAll={true}
              showTagsBelow={true}
              selectedCountText="states selected"
              dropdownWidth="auto"
            />
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button
            dataTestId="cancel-button"
            variant="outline"
            onClick={() => setIsOpen(false)}
            primaryColor="#FF6B35"
            borderColor="#FF6B35"
          >
            Cancel
          </Button>
          <Button
            dataTestId="add-button"
            variant="contained"
            onClick={() => {
              setIsOpen(false);
            }}
            primaryColor="#FF6B35"
            primaryHoverColor="#E55A2B"
          >
            Add
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export const FixedDimensionsModal: Story = {
  render: (args) => <FixedDimensionsModalComponent {...args} />,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        story: 'A modal with fixed dimensions. The modal can be resized to the desired width and height.',
      }
    }
  },
};
