import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import ContactInformationCard, { createSectionConfig, createFieldConfig } from '../../components/common/ContactInformationCard';
import { UserCheck, Building, User, Users, MapPin as MapPinIcon } from 'lucide-react';

// Sample US States data for the dropdown (5 examples)
const US_STATES = [
  { value: 'NY', label: 'New York' },
  { value: 'CA', label: 'California' },
  { value: 'TX', label: 'Texas' },
  { value: 'FL', label: 'Florida' },
  { value: 'IL', label: 'Illinois' }
];

const meta: Meta<typeof ContactInformationCard> = {
  title: 'Components/ContactInformationCard',
  component: ContactInformationCard,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A reusable contact information card component that includes fields for personal details, contact information, and address. This component is used in both CreateCarrier and UpdateCarrier pages.'
      }
    }
  },
  argTypes: {
    dataTestId: {
      control: 'text',
      description: 'Test ID for the component'
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes'
    },
    title: {
      control: 'text',
      description: 'Title displayed in the card header'
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Size of all input fields'
    },
    onInputChange: {
      action: 'input changed',
      description: 'Callback function when input values change'
    },
    onDropdownChange: {
      action: 'dropdown changed',
      description: 'Callback function when dropdown values change'
    },
    icon: {
      control: false,
      description: 'Custom icon to display in the header (React element)'
    },
    fieldConfigs: {
      control: 'object',
      description: 'Dynamic field configuration for sections and fields'
    },
    success: {
      control: 'object',
      description: 'Success states for form fields'
    },
    required: {
      control: 'object',
      description: 'Required states for form fields'
    },
    customStyling: {
      control: 'object',
      description: 'Custom styling options for input fields'
            },
            showSectionHeaders: {
              control: 'boolean',
              description: 'Show section headers with horizontal lines (for sectional layout)'
    }
  },
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<typeof ContactInformationCard>;

// Default story with empty form
export const Default: Story = {
  args: {
    dataTestId: 'contact-information-card',
    fieldConfigs: [
      // First row: First Name, Last Name
      createSectionConfig('name-fields', '', [
        createFieldConfig('firstName', 'user', 'Enter first name', { label: 'First Name' }),
        createFieldConfig('lastName', 'user', 'Enter last name', { label: 'Last Name' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'),
      // Second row: Email, Phone
      createSectionConfig('contact-fields', '', [
        createFieldConfig('email', 'email', 'john.doe@example.com', { label: 'Email Address' }),
        createFieldConfig('phoneNumber', 'phone', '(555) 123-4567', { label: 'Phone Number', mask: 'us-phone' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'),
      // Third row: Address (full width)
      createSectionConfig('address-field', '', [
        createFieldConfig('address', 'location', 'Enter address', { label: 'Address' })
      ], undefined, 'mb-4'),
      // Fourth row: City, State, Zip Code
      createSectionConfig('location-fields', '', [
        createFieldConfig('city', 'default', 'New York', { label: 'City' }),
        createFieldConfig('state', 'dropdown', 'Select a state', { 
          label: 'State', 
          searchable: true, 
          searchPlaceholder: 'Search states...' 
        }),
        createFieldConfig('zipCode', 'default', '12345 or 12345-6789', { label: 'Zip Code' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-3 gap-4')
    ],
    formData: {
      firstName: '',
      lastName: '',
      email: '',
      phoneNumber: '',
      address: '',
      city: '',
      state: '',
      zipCode: ''
    },
    errors: {},
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onInputChange: (field: string, value: string) => {
    },
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onDropdownChange: (field: string, value: string) => {
    },
    dropdownOptions: US_STATES
  }
};

// Story with pre-filled data
export const WithData: Story = {
  args: {
    dataTestId: 'contact-information-card-filled',
    fieldConfigs: [
      // First row: First Name, Last Name
      createSectionConfig('name-fields', '', [
        createFieldConfig('firstName', 'user', 'Enter first name', { label: 'First Name' }),
        createFieldConfig('lastName', 'user', 'Enter last name', { label: 'Last Name' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'),
      // Second row: Email, Phone
      createSectionConfig('contact-fields', '', [
        createFieldConfig('email', 'email', 'john.doe@example.com', { label: 'Email Address' }),
        createFieldConfig('phoneNumber', 'phone', '(555) 123-4567', { label: 'Phone Number', mask: 'us-phone' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'),
      // Third row: Address (full width)
      createSectionConfig('address-field', '', [
        createFieldConfig('address', 'location', 'Enter address', { label: 'Address' })
      ], undefined, 'mb-4'),
      // Fourth row: City, State, Zip Code
      createSectionConfig('location-fields', '', [
        createFieldConfig('city', 'default', 'New York', { label: 'City' }),
        createFieldConfig('state', 'dropdown', 'Select a state', { 
          label: 'State', 
          searchable: true, 
          searchPlaceholder: 'Search states...' 
        }),
        createFieldConfig('zipCode', 'default', '12345 or 12345-6789', { label: 'Zip Code' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-3 gap-4')
    ],
    formData: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phoneNumber: '5551234567', // Unmasked digits - Input component will format as (555) 123-4567
      address: '123 Main Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001'
    },
    errors: {},
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onInputChange: (field: string, value: string) => {
    },
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onDropdownChange: (field: string, value: string) => {
    },
    dropdownOptions: US_STATES
  }
};

// Story with validation errors
export const WithErrors: Story = {
  args: {
    dataTestId: 'contact-information-card-errors',
    fieldConfigs: [
      // First row: First Name, Last Name
      createSectionConfig('name-fields', '', [
        createFieldConfig('firstName', 'user', 'Enter first name', { label: 'First Name' }),
        createFieldConfig('lastName', 'user', 'Enter last name', { label: 'Last Name' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'),
      // Second row: Email, Phone
      createSectionConfig('contact-fields', '', [
        createFieldConfig('email', 'email', 'john.doe@example.com', { label: 'Email Address' }),
        createFieldConfig('phoneNumber', 'phone', '(555) 123-4567', { label: 'Phone Number', mask: 'us-phone' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'),
      // Third row: Address (full width)
      createSectionConfig('address-field', '', [
        createFieldConfig('address', 'location', 'Enter address', { label: 'Address' })
      ], undefined, 'mb-4'),
      // Fourth row: City, State, Zip Code
      createSectionConfig('location-fields', '', [
        createFieldConfig('city', 'default', 'New York', { label: 'City' }),
        createFieldConfig('state', 'dropdown', 'Select a state', { 
          label: 'State', 
          searchable: true, 
          searchPlaceholder: 'Search states...' 
        }),
        createFieldConfig('zipCode', 'default', '12345 or 12345-6789', { label: 'Zip Code' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-3 gap-4')
    ],
    formData: {
      firstName: '',
      lastName: '',
      email: 'invalid-email',
      phoneNumber: '123', // Partial phone number to show error state
      address: '',
      city: '',
      state: '',
      zipCode: '123'
    },
    errors: {
      firstName: true,
      lastName: true,
      email: true,
      phoneNumber: true,
      address: true,
      city: true,
      state: true,
      zipCode: true
    },
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onInputChange: (field: string, value: string) => {
    },
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onDropdownChange: (field: string, value: string) => {
    },
    dropdownOptions: US_STATES
  }
};

// Story with custom title and styling
export const WithCustomTitleAndStyling: Story = {
  args: {
    dataTestId: 'contact-information-card-custom-styled',
    title: 'Primary Contact Details',
    className: 'shadow-lg border-2 border-blue-200',
    fieldConfigs: [
      // First row: First Name, Last Name
      createSectionConfig('name-fields', '', [
        createFieldConfig('firstName', 'user', 'Enter first name', { label: 'First Name' }),
        createFieldConfig('lastName', 'user', 'Enter last name', { label: 'Last Name' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'),
      // Second row: Email, Phone
      createSectionConfig('contact-fields', '', [
        createFieldConfig('email', 'email', 'john.doe@example.com', { label: 'Email Address' }),
        createFieldConfig('phoneNumber', 'phone', '(555) 123-4567', { label: 'Phone Number', mask: 'us-phone' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'),
      // Third row: Address (full width)
      createSectionConfig('address-field', '', [
        createFieldConfig('address', 'location', 'Enter address', { label: 'Address' })
      ], undefined, 'mb-4'),
      // Fourth row: City, State, Zip Code
      createSectionConfig('location-fields', '', [
        createFieldConfig('city', 'default', 'New York', { label: 'City' }),
        createFieldConfig('state', 'dropdown', 'Select a state', { 
          label: 'State', 
          searchable: true, 
          searchPlaceholder: 'Search states...' 
        }),
        createFieldConfig('zipCode', 'default', '12345 or 12345-6789', { label: 'Zip Code' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-3 gap-4')
    ],
    formData: {
      firstName: 'Alex',
      lastName: 'Johnson',
      email: 'alex.johnson@example.com',
      phoneNumber: '5554567890', // Unmasked digits - Input component will format as (555) 456-7890
      address: '789 Oak Street',
      city: 'Chicago',
      state: 'IL',
      zipCode: '60601'
    },
    errors: {},
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onInputChange: (field: string, value: string) => {
    },
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onDropdownChange: (field: string, value: string) => {
    },
    dropdownOptions: US_STATES
  }
};



// Story with PNG image icon
export const WithImageIcon: Story = {
  args: {
    dataTestId: 'contact-information-card-image',
    title: 'Contact with Image Icon',
    icon: <img src="/favicon.svg" alt="Contact" className="w-4 h-4" />,
    fieldConfigs: [
      // First row: First Name, Last Name
      createSectionConfig('name-fields', '', [
        createFieldConfig('firstName', 'user', 'Enter first name', { label: 'First Name' }),
        createFieldConfig('lastName', 'user', 'Enter last name', { label: 'Last Name' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'),
      // Second row: Email, Phone
      createSectionConfig('contact-fields', '', [
        createFieldConfig('email', 'email', 'john.doe@example.com', { label: 'Email Address' }),
        createFieldConfig('phoneNumber', 'phone', '(555) 123-4567', { label: 'Phone Number', mask: 'us-phone' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'),
      // Third row: Address (full width)
      createSectionConfig('address-field', '', [
        createFieldConfig('address', 'location', 'Enter address', { label: 'Address' })
      ], undefined, 'mb-4'),
      // Fourth row: City, State, Zip Code
      createSectionConfig('location-fields', '', [
        createFieldConfig('city', 'default', 'New York', { label: 'City' }),
        createFieldConfig('state', 'dropdown', 'Select a state', { 
          label: 'State', 
          searchable: true, 
          searchPlaceholder: 'Search states...' 
        }),
        createFieldConfig('zipCode', 'default', '12345 or 12345-6789', { label: 'Zip Code' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-3 gap-4')
    ],
    formData: {
      firstName: 'Emma',
      lastName: 'Davis',
      email: 'emma.davis@example.com',
      phoneNumber: '5554567890', // Unmasked digits - Input component will format as (555) 456-7890
      address: '123 Image Street',
      city: 'Portland',
      state: 'OR',
      zipCode: '97201'
    },
    errors: {},
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onInputChange: (field: string, value: string) => {
    },
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onDropdownChange: (field: string, value: string) => {
    },
    dropdownOptions: US_STATES
  }
};



// Story with custom field labels
export const WithCustomFieldLabels: Story = {
  args: {
    dataTestId: 'contact-information-card-custom-labels',
    title: 'Personal Information Form',
    icon: <UserCheck className="w-4 h-4" />,
    fieldConfigs: [
      // First row: First Name, Last Name
      createSectionConfig('name-fields', '', [
        createFieldConfig('firstName', 'user', 'Enter first name', { label: 'Given Name' }),
        createFieldConfig('lastName', 'user', 'Enter last name', { label: 'Family Name' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'),
      // Second row: Email, Phone
      createSectionConfig('contact-fields', '', [
        createFieldConfig('email', 'email', 'john.doe@example.com', { label: 'Email ID' }),
        createFieldConfig('phoneNumber', 'phone', '(555) 123-4567', { label: 'Mobile Number', mask: 'us-phone' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'),
      // Third row: Address (full width)
      createSectionConfig('address-field', '', [
        createFieldConfig('address', 'location', 'Enter address', { label: 'Street Address' })
      ], undefined, 'mb-4'),
      // Fourth row: City, State, Zip Code
      createSectionConfig('location-fields', '', [
        createFieldConfig('city', 'default', 'New York', { label: 'Town/City' }),
        createFieldConfig('state', 'dropdown', 'Select a state', { 
          label: 'Province/State', 
          searchable: true, 
          searchPlaceholder: 'Search states...' 
        }),
        createFieldConfig('zipCode', 'default', '12345 or 12345-6789', { label: 'Postal Code' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-3 gap-4')
    ],
    formData: {
      firstName: 'Isabella',
      lastName: 'Garcia',
      email: 'isabella.garcia@international.com',
      phoneNumber: '5556789012', // Unmasked digits - Input component will format as (555) 678-9012
      address: '789 International Boulevard',
      city: 'Vancouver',
      state: 'BC',
      zipCode: 'V6B 1A1'
    },
    errors: {},
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onInputChange: (field: string, value: string) => {
    },
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onDropdownChange: (field: string, value: string) => {
    },
    dropdownOptions: US_STATES
  }
};

// Story with success states
export const WithSuccessStates: Story = {
  args: {
    dataTestId: 'contact-information-card-success',
    title: 'Validated Contact Information',
    fieldConfigs: [
      // First row: First Name, Last Name
      createSectionConfig('name-fields', '', [
        createFieldConfig('firstName', 'user', 'Enter first name', { label: 'First Name' }),
        createFieldConfig('lastName', 'user', 'Enter last name', { label: 'Last Name' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'),
      // Second row: Email, Phone
      createSectionConfig('contact-fields', '', [
        createFieldConfig('email', 'email', 'john.doe@example.com', { label: 'Email Address' }),
        createFieldConfig('phoneNumber', 'phone', '(555) 123-4567', { label: 'Phone Number', mask: 'us-phone' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'),
      // Third row: Address (full width)
      createSectionConfig('address-field', '', [
        createFieldConfig('address', 'location', 'Enter address', { label: 'Address' })
      ], undefined, 'mb-4'),
      // Fourth row: City, State, Zip Code
      createSectionConfig('location-fields', '', [
        createFieldConfig('city', 'default', 'New York', { label: 'City' }),
        createFieldConfig('state', 'dropdown', 'Select a state', { 
          label: 'State', 
          searchable: true, 
          searchPlaceholder: 'Search states...' 
        }),
        createFieldConfig('zipCode', 'default', '12345 or 12345-6789', { label: 'Zip Code' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-3 gap-4')
    ],
    formData: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phoneNumber: '5551234567',
      address: '123 Main Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001'
    },
    errors: {},
    success: {
      firstName: true,
      lastName: true,
      email: true,
      phoneNumber: true,
      address: true,
      city: true,
      zipCode: true
    },
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onInputChange: (field: string, value: string) => {
    },
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onDropdownChange: (field: string, value: string) => {
    },
    dropdownOptions: US_STATES
  }
};

// Dynamic Field Configuration Stories

// Story with minimal fields (only name and email)
export const MinimalFields: Story = {
  args: {
    dataTestId: 'contact-information-card-minimal',
    title: 'Basic Contact Info',
    fieldConfigs: [
      // First row: First Name, Last Name
      createSectionConfig('name-fields', '', [
        createFieldConfig('firstName', 'user', 'Enter first name', { label: 'First Name' }),
        createFieldConfig('lastName', 'user', 'Enter last name', { label: 'Last Name' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'),
      // Second row: Email (full width)
      createSectionConfig('email-field', '', [
        createFieldConfig('email', 'email', 'john.doe@example.com', { label: 'Email Address' })
      ], undefined, 'mb-4')
    ],
    formData: {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com'
    },
    errors: {},
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onInputChange: (field: string, value: string) => {
    },
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onDropdownChange: (field: string, value: string) => {
    },
    dropdownOptions: US_STATES
  }
};

// Story with extended fields including calendar
export const ExtendedFields: Story = {
  args: {
    dataTestId: 'contact-information-card-extended',
    title: 'Extended Contact Information',
    icon: <User className="w-4 h-4" />,
    fieldConfigs: [
      // First row: First Name, Last Name
      createSectionConfig('name-fields', '', [
        createFieldConfig('firstName', 'user', 'Enter first name', { label: 'First Name' }),
        createFieldConfig('lastName', 'user', 'Enter last name', { label: 'Last Name' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'),
      // Second row: Email, Phone
      createSectionConfig('contact-fields', '', [
        createFieldConfig('email', 'email', 'john.doe@example.com', { label: 'Email Address' }),
        createFieldConfig('phoneNumber', 'phone', '(555) 123-4567', { label: 'Phone Number', mask: 'us-phone' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'),
      // Third row: Date of Birth (calendar field)
      createSectionConfig('date-field', '', [
        createFieldConfig('dateOfBirth', 'calendar', 'Select date of birth', { label: 'Date of Birth' })
      ], undefined, 'mb-4'),
      // Fourth row: Address (full width)
      createSectionConfig('address-field', '', [
        createFieldConfig('address', 'location', 'Enter address', { label: 'Address' })
      ], undefined, 'mb-4'),
      // Fifth row: City, State, Zip Code
      createSectionConfig('location-fields', '', [
        createFieldConfig('city', 'default', 'New York', { label: 'City' }),
        createFieldConfig('state', 'dropdown', 'Select a state', { 
          label: 'State', 
          searchable: true, 
          searchPlaceholder: 'Search states...' 
        }),
        createFieldConfig('zipCode', 'default', '12345 or 12345-6789', { label: 'Zip Code' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-3 gap-4 mb-4'),
      // Sixth row: Emergency Contact
      createSectionConfig('emergency-fields', '', [
        createFieldConfig('emergencyContact', 'user', 'Enter emergency contact name', { label: 'Emergency Contact Name' }),
        createFieldConfig('emergencyPhone', 'phone', '(555) 987-6543', { label: 'Emergency Contact Phone', mask: 'us-phone' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'),
      // Seventh row: Additional Notes
      createSectionConfig('notes-field', '', [
        createFieldConfig('notes', 'default', 'Enter any additional notes or preferences', { label: 'Additional Notes' })
      ], undefined, 'mb-4')
    ],
    formData: {
      firstName: 'Michael',
      lastName: 'Anderson',
      email: 'michael.anderson@example.com',
      phoneNumber: '5551234567',
      dateOfBirth: '1990-05-15',
      address: '123 Extended Street',
      city: 'Boston',
      state: 'MA',
      zipCode: '02101',
      emergencyContact: 'Jane Anderson',
      emergencyPhone: '5559876543',
      notes: 'Prefers morning calls'
    },
    errors: {},
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onInputChange: (field: string, value: string) => {
    },
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onDropdownChange: (field: string, value: string) => {
    },
    dropdownOptions: US_STATES
  }
};

// Story with sectional layout (like the image)
export const SectionalLayout: Story = {
  args: {
    dataTestId: 'contact-information-card-multi-section',
    title: 'Policy Details',
    icon: <Building className="w-4 h-4" />,
    showSectionHeaders: true,
    fieldConfigs: [
      // Commission Amount Section
      createSectionConfig('commission-section', 'Commission Amount *', [
        createFieldConfig('policyValue', 'default', '0.00', { label: 'Policy Value *' }),
        createFieldConfig('commissionRate', 'default', '0.00', { label: 'Commission Rate % *' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-2 gap-4 mb-4'),
      
      // Commission Amount (full width)
      createSectionConfig('commission-amount', '', [
        createFieldConfig('commissionAmount', 'default', 'Auto-calculated', { label: 'Commission Amount *' })
      ], undefined, 'mb-6'),
      
      // Member Information Section
      createSectionConfig('member-info-section', 'Member Information', [
        createFieldConfig('firstName', 'user', 'Enter first name', { label: 'First Name *' }),
        createFieldConfig('lastName', 'user', 'Enter last name', { label: 'Last Name *' }),
        createFieldConfig('dateOfBirth', 'calendar', 'mm/dd/yyyy', { label: 'Date of Birth *' }),
        createFieldConfig('phoneNumber', 'phone', 'Enter phone number', { label: 'Phone No', mask: 'us-phone' })
      ], <Users className="w-4 h-4" />, 'grid grid-cols-1 md:grid-cols-2 gap-4 mb-6'),
      
      // Member Address Section
      createSectionConfig('member-address-section', 'Member Address', [
        createFieldConfig('address', 'location', 'Enter street address', { label: 'Street Address' })
      ], <MapPinIcon className="w-4 h-4" />, 'mb-4'),
      
      // Location Details
      createSectionConfig('location-details', '', [
        createFieldConfig('city', 'default', 'Enter city', { label: 'City' }),
        createFieldConfig('state', 'dropdown', 'Select state', { 
          label: 'State', 
          searchable: true, 
          searchPlaceholder: 'Search states...' 
        }),
        createFieldConfig('zipCode', 'default', 'Enter zip code', { label: 'Zip Code' })
      ], undefined, 'grid grid-cols-1 md:grid-cols-3 gap-4')
    ],
    formData: {
      policyValue: '50000.00',
      commissionRate: '5.00',
      commissionAmount: '2500.00',
      firstName: 'John',
      lastName: 'Doe',
      dateOfBirth: '1990-05-15',
      phoneNumber: '5551234567',
      address: '123 Main Street',
      city: 'New York',
      zipCode: '10001',
      state: 'NY'
    },
    errors: {},
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onInputChange: (field: string, value: string) => {
    },
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    onDropdownChange: (field: string, value: string) => {
    },
    dropdownOptions: US_STATES
  }
};



