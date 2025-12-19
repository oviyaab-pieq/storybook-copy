import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';
import { Download, Plus, ArrowRight, User, Building, Globe, Package, Users, DollarSign, TrendingUp, TriangleAlert, Edit, Eye, Trash2 } from 'lucide-react';
import { IDatasource, IGetRowsParams } from 'ag-grid-community';

// Import all components
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import OutlineInput from '../../components/common/OutlineInput';
import OutlineDropdown from '../../components/common/OutlineDropdown';
import OutlineTextarea from '../../components/common/OutlineTextarea';
import Card from '../../components/common/Card';
import Modal from '../../components/common/Modal';
import Textarea from '../../components/common/Textarea';
import Toast from '../../components/common/Toast';
import TabNavigation from '../../components/common/TabNavigation';
import ProfileDropdown from '../../components/common/ProfileDropdown';
import ActionsCellRenderer from '../../components/common/ActionsCellRenderer';
import ErrorBoundary from '../../components/common/ErrorBoundary';
import DataGrid from '../../components/common/DataGrid';
import { ColDef } from 'ag-grid-community';
import { ActionOption } from '../../store/dataGridStore'; 

// Define a type for the employee data
type Employee = {
  id: number;
  name: string;
  email: string;
  age: number;
  department: string;
  salary: number;
  status: string;
};

const meta: Meta = {
  title: 'Components/AllVariants',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'Quick comparison view of all component variants for easy reference and testing.'
      }
    }
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

const tabItems = [
  { id: 'tab1', label: 'Overview', content: 'Overview content here' },
  { id: 'tab2', label: 'Details', content: 'Details content here' },
  { id: 'tab3', label: 'Settings', content: 'Settings content here' },
];

// Sample data for DataGrid
const employeeData: Employee[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', age: 30, department: 'Engineering', salary: 75000, status: 'Active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', age: 28, department: 'Marketing', salary: 65000, status: 'Active' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', age: 35, department: 'Sales', salary: 70000, status: 'Inactive' },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com', age: 32, department: 'HR', salary: 60000, status: 'Active' },
  { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', age: 29, department: 'Engineering', salary: 80000, status: 'Active' },
];

const basicColumnDefs: ColDef[] = [
  { field: 'id', headerName: 'ID', width: 80 },
  { field: 'name', headerName: 'Name', width: 150 },
  { field: 'status', headerName: 'Status', width: 100 },
  { field: 'email', headerName: 'Email', width: 200 },
  { field: 'department', headerName: 'Department', width: 120 },
  { 
    field: 'salary', 
    headerName: 'Salary', 
    width: 100, 
    valueFormatter: (params) => {
      const v = params?.value;
      if (v === null || v === undefined) return '';
      const n = typeof v === 'number' ? v : Number(v);
      if (Number.isNaN(n)) return String(v);
      return `$${n.toLocaleString()}`;
    }
  },
];

// Larger dataset for demonstrating lazy loading
const bigEmployeeData: Employee[] = Array.from({ length: 200 }, (_, idx) => ({
  id: idx + 1,
  name: `Employee ${idx + 1}`,
  email: `employee${idx + 1}@example.com`,
  age: 20 + (idx % 40),
  department: ['Engineering', 'Marketing', 'Sales', 'HR'][idx % 4],
  salary: 50000 + (idx % 50) * 1000,
  status: ['Active', 'Inactive', 'Pending'][idx % 3],
}));


const actions: ActionOption[] = [
  {
    label: 'Edit',
    icon: <Edit size={16} />,
    onClick: (rowData: Record<string, unknown>) => {
      const name = (rowData as Employee).name;
      alert(`Editing: ${name}`);
    }
  },
  {
    label: 'Delete',
    icon: <Trash2 size={16} />,
    onClick: (rowData: Record<string, unknown>) => {
      const name = (rowData as Employee).name;
      alert(`Deleting: ${name}`);
    }
  }
];

const statusBadgeConfig = {
  field: 'status',
  headerName: 'Status',
  width: 120,
  badgeVariants: {
    'Active': { className: 'badge-success', text: 'Active' },
    'Inactive': { className: 'badge-error', text: 'Inactive' },
    'Pending': { className: 'badge-warning', text: 'Pending' }
  },
  defaultVariant: { className: 'badge-neutral', text: 'Unknown' }
};


// Button Variants
export const ButtonVariants: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">Button Variants</h2>
        <div className="flex flex-wrap gap-4">
          <Button dataTestId="contained-btn" variant="contained">Contained</Button>
          <Button dataTestId="text-btn" variant="text">Text</Button>
          <Button dataTestId="cell-btn" variant="cell">Cell</Button>
          <Button dataTestId="outline-btn" variant="outline">Outline</Button>
        </div>
      </div>
      
      <div>
        <h3 className="text-lg font-semibold mb-3">With Icons</h3>
        <div className="flex flex-wrap gap-4">
          <Button dataTestId="download-btn" variant="contained" leftElement={<Download className="w-[var(--icon-size-sm)] h-[var(--icon-size-sm)]" />}>
            Download
          </Button>
          <Button dataTestId="continue-btn" variant="outline" rightElement={<ArrowRight className="w-[var(--icon-size-sm)] h-[var(--icon-size-sm)]" />}>
            Continue
          </Button>
          <Button dataTestId="add-btn" variant="cell" leftElement={<Plus className="w-[var(--icon-size-xs)] h-[var(--icon-size-xs)]" />}>
            Add
          </Button>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3">States</h3>
        <div className="flex flex-wrap gap-4">
          <Button dataTestId="loading-btn" variant="contained" isLoading>Loading</Button>
          <Button dataTestId="disabled-btn" variant="contained" disabled>Disabled</Button>
          <Button dataTestId="disabled-text-btn" variant="text" disabled>Disabled Text</Button>
        </div>
      </div>
    </div>
  ),
};

// Data Grid Variants
export const DataGridVariants: Story = {
  render: () => (
    <div className="space-y-12">
      <div>
        <h2 className="text-2xl font-bold mb-8">Data Grid Variants</h2>

        <div className="space-y-16">
          <div>
            <h3 className="text-lg font-semibold mb-4">Basic Grid</h3>
            <div style={{ height: '350px', width: '100%' }}>
              <DataGrid
                dataTestId="basic-grid"
                rowData={employeeData}
                columnDefs={basicColumnDefs}
              />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">With Pagination and Sorting</h3>
            <div style={{ height: '350px', width: '100%' }}>
              <DataGrid
                dataTestId="pagination-grid"
                rowData={employeeData}
                columnDefs={basicColumnDefs}
                enablePagination
                pageSize={3}
                enableSorting
              />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">With Checkboxes and Custom Colors</h3>
            <div style={{ height: '350px', width: '100%' }}>
              <DataGrid
                dataTestId="checkbox-grid"
                rowData={employeeData}
                columnDefs={basicColumnDefs}
                enableCheckbox
                columnTextColors={{
                  name: "#2563eb", // Blue
                  email: "#dc2626", // Red
                  department: "#059669", // Green
                }}
                gridOptions={{
                  suppressCellFocus: true,
                }}
              />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Editable Grid</h3>
            <div style={{ height: '350px', width: '100%' }}>
              <DataGrid
                dataTestId="editable-grid"
                rowData={employeeData}
                columnDefs={basicColumnDefs}
                editable
              />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Grid with Row Actions</h3>
            <div style={{ height: '350px', width: '100%' }}>
              <DataGrid
                dataTestId="actions-grid"
                rowData={employeeData}
                columnDefs={basicColumnDefs.filter(c => c.field !== 'status')}
                actions={actions}
              />
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Grid with Badges</h3>
            <div style={{ height: '350px', width: '100%' }}>
              <DataGrid
                dataTestId="badge-grid"
                rowData={employeeData}
                columnDefs={basicColumnDefs.filter(c => c.field !== 'status')}
                badgeColumns={[statusBadgeConfig]}
              />
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">With Lazy Loading</h3>
            <div style={{ height: '350px', width: '100%' }}>
              <DataGrid
                dataTestId="lazy-grid"
                // rowData must be undefined to use datasource
                rowData={undefined as unknown as Employee[]}
                columnDefs={basicColumnDefs}
                visibleRows={5}
                loadableRows={5}
                enableColumnResize
                gridOptions={{
                  datasource: {
                    rowCount: undefined,
                    getRows: (params: IGetRowsParams) => {
                      const { startRow, endRow } = params;
                      const rows = bigEmployeeData.slice(startRow, endRow);
                      const lastRow = endRow >= bigEmployeeData.length ? bigEmployeeData.length : -1;
                      params.successCallback(rows, lastRow);
                    },
                  } as IDatasource,
                }}
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  ),
};

// Badge Variants
export const BadgeVariants: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">Badge Variants</h2>
        <div className="flex flex-wrap gap-4">
          <Badge text="Default" className="bg-gray-100 text-gray-800 border-gray-200" />
          <Badge text="Active" className="bg-orange-100 text-orange-800 border-orange-200" />
          <Badge text="Pending" className="bg-yellow-100 text-yellow-800 border-yellow-200" />
          <Badge text="Success" className="bg-green-100 text-green-800 border-green-200" />
          <Badge text="Error" className="bg-red-100 text-red-800 border-red-200" />
          <Badge text="AETNA" className="bg-white text-gray-700 border-gray-300 font-normal" />
        </div>
      </div>
    </div>
  ),
};

export const OutlineInputVariants: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">OutlineInput Variants</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <OutlineInput dataTestId="default-input" label="Default Input" placeholder="Enter text here..." />
          <OutlineInput dataTestId="email-input" label="Email" type="email" placeholder="Enter your email" />
          <OutlineInput dataTestId="password-input" label="Password" type="password" placeholder="Enter your password" />
          <OutlineInput dataTestId="search-input" label="Search" type="text" placeholder="Search for anything..." />
          <OutlineInput dataTestId="date-input" label="Date" type="date" placeholder="mm/dd/yyyy" />
          <OutlineInput dataTestId="phone-input" label="Phone" type="tel" placeholder="(000) 000-0000" />
        </div>
      </div>
      <div>
        <h3 className="text-xl font-semibold mb-3">States</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <OutlineInput dataTestId="disabled-input" label="Disabled" placeholder="Cannot edit" disabled />
          <OutlineInput dataTestId="error-input" label="Error" placeholder="Invalid input" error />
          <OutlineInput dataTestId="required-input" label="Required" placeholder="This field is required" required />
          <OutlineInput dataTestId="readonly-input" label="Read Only" value="This is read-only text" readOnly />
        </div>
      </div>
      <div>
        <h3 className="text-xl font-semibold mb-3">With Icons</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <OutlineInput dataTestId="left-icon-input" label="With Left Icon" placeholder="Search..." />
          <OutlineInput dataTestId="right-icon-input" label="With Right Icon" placeholder="Filter..." />
        </div>
      </div>
    </div>
  ),
};

export const OutlineDropdownVariants: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">OutlineDropdown Variants</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <OutlineDropdown
            dataTestId="default-dropdown"
            label="Default Dropdown"
            options={[
              { value: '1', label: 'Option 1' },
              { value: '2', label: 'Option 2' },
            ]}
            onChange={() => {}}
          />
          <OutlineDropdown
            dataTestId="multiselect-dropdown"
            label="Multi-Select Dropdown"
            options={[
              { value: '1', label: 'Option 1' },
              { value: '2', label: 'Option 2' },
            ]}
            onChange={() => {}}
            multiSelect
          />
        </div>
      </div>
    </div>
  ),
};

export const OutlineTextareaVariants: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">OutlineTextarea Variants</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <OutlineTextarea dataTestId="disabled-textarea" label="Disabled Textarea" placeholder="Cannot edit" disabled />
          <OutlineTextarea dataTestId="error-textarea" label="Error Textarea" placeholder="Invalid input" error />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3">Focus-Grow Variants</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <OutlineTextarea 
            dataTestId="focus-grow-custom-dimensions"
            label="Focus-Grow with Custom Dimensions" 
            placeholder="Custom width and height..." 
            focusGrow={true}
            resizable="both"
            width={600}
            height={120}
            defaultValue="This has custom width (600px) and height (120px). Focus to see height grow."
          />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3">Custom Dimensions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <OutlineTextarea 
            dataTestId="custom-both"
            label="Custom Width & Height" 
            placeholder="Width: 500px, Height: 200px..." 
            width={500}
            height={200}
            defaultValue="Width set to 500px and height set to 200px."
          />
        </div>
      </div>
    </div>
  ),
};

// Card Variants
export const CardVariants: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">Card Variants</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card dataTestId="products-card" title="Total Products" value="25" />
          <Card dataTestId="commission-card" title="Avg Commission" value="$241" subtitle="Base commission rate" icon={<Package className="w-5 h-5 text-green-500" />} />
          <Card dataTestId="users-card" title="Active Users" value="1,234" subtitle="Last 30 days" icon={<Users className="w-5 h-5 text-blue-500" />} />
          <Card dataTestId="revenue-card" title="Revenue" value="$12,345" subtitle="This month" icon={<DollarSign className="w-5 h-5 text-green-600" />} />
          <Card dataTestId="growth-card" title="Growth" value="+15%" subtitle="vs last month" icon={<TrendingUp className="w-5 h-5 text-purple-500" />} />
          <Card dataTestId="issues-card" title="Issues" value="3" subtitle="Needs attention" icon={<TriangleAlert className="w-5 h-5 text-red-500" />} />
          {/* Dynamic Size card matching the DynamicSize story */}
          <Card
            dataTestId="card-dynamic-size"
            title="Edit Summary"
            value=""
            titleSize="lg"
            subtitles={[
              { text: 'Prim', size: 'sm', color: 'green', value: '5' },
              { text: 'Secondary detail in blue', size: 'sm', color: '#2563eb', value: '0' },
              { text: 'Tertiary note', size: 'sm', color: '#10b981', value: '0' },
            ]}
            icon={null}
          />
        </div>
      </div>
    </div>
  ),
};

// Modal Variants
const ModalWrapper = ({ 
  dataTestId, 
  title, 
  message, 
  type, 
  alertType, 
  confirmText, 
  cancelText 
}: {
  dataTestId: string;
  title: string;
  message: string;
  type: 'alert' | 'confirmation';
  alertType?: 'success' | 'error' | 'warning' | 'info';
  confirmText?: string;
  cancelText?: string;
}) => {
  const [isOpen, setIsOpen] = useState(true);
  
  return (
    <Modal 
      dataTestId={dataTestId}
      isOpen={isOpen} 
      title={title} 
      message={message} 
      type={type} 
      alertType={alertType}
      confirmText={confirmText}
      cancelText={cancelText}
      onClose={() => setIsOpen(false)} 
    />
  );
};

export const ModalVariants: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">Modal Variants</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 border rounded">
            <h3 className="font-semibold mb-2">Alert Modals</h3>
            <div className="space-y-2">
              <ModalWrapper 
                dataTestId="success-modal"
                title="Success" 
                message="Operation completed successfully!" 
                type="alert" 
                alertType="success" 
              />
              <ModalWrapper 
                dataTestId="error-modal"
                title="Error" 
                message="Something went wrong." 
                type="alert" 
                alertType="error" 
              />
            </div>
          </div>
          
          <div className="p-4 border rounded">
            <h3 className="font-semibold mb-2">Confirmation Modal</h3>
            <ModalWrapper 
              dataTestId="confirmation-modal"
              title="Confirm Action" 
              message="Are you sure you want to proceed?" 
              type="confirmation" 
              confirmText="Yes, Continue" 
              cancelText="Cancel" 
            />
          </div>
        </div>
      </div>
    </div>
  ),
};

// Textarea Variants
export const TextareaVariants: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">Textarea Variants</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Textarea 
            dataTestId="default-textarea"
            label="Default Textarea" 
            placeholder="Enter your message here..." 
            rows={4} 
          />
          <Textarea 
            dataTestId="character-count-textarea"
            label="With Character Count" 
            placeholder="Type something..." 
            maxLength={100} 
            rows={3} 
          />
          <Textarea 
            dataTestId="error-textarea"
            label="Error State" 
            placeholder="This has an error" 
            error 
            rows={3} 
          />
          <Textarea 
            dataTestId="disabled-textarea"
            label="Disabled State" 
            placeholder="This is disabled" 
            disabled 
            rows={3} 
          />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3">Focus-Grow Variants</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Textarea 
            dataTestId="focus-grow-textarea"
            label="Focus-Grow Textarea"
            placeholder="Focus to see it grow..."
            focusGrow={true}
            resizable="both"
            width={400}
            height={100}
            defaultValue="Focus to see it grow."
          />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3">Custom Dimensions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Textarea 
            dataTestId="custom-width-number"
            label="Custom Width (Number)" 
            placeholder="Width: 400px..." 
            resizable="both"
            width={400}
            height={200}
            defaultValue="Width set to 400px and height set to 200px."
          />
        </div>
      </div>
    </div>
  ),
};

// Toast Variants
export const ToastVariants: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">Toast Variants</h2>
        <div className="space-y-4">
          <Toast 
            id="success-toast"
            type="success" 
            title="Success!" 
            message="Your action was completed successfully." 
            onClose={() => {}} 
          />
          <Toast 
            id="error-toast"
            type="error" 
            title="Error!" 
            message="Something went wrong. Please try again." 
            onClose={() => {}} 
          />
          <Toast 
            id="warning-toast"
            type="warning" 
            title="Warning!" 
            message="Please review your input before proceeding." 
            onClose={() => {}} 
          />
          <Toast 
            id="info-toast"
            type="info" 
            title="Information" 
            message="Here's some helpful information for you." 
            onClose={() => {}} 
          />
        </div>
      </div>
    </div>
  ),
};

// TabNavigation Variants
const TabNavigationWrapper = ({ tabs, dataTestId }: { tabs: Array<{ id: string; label: string; icon?: React.ReactNode }>, dataTestId: string }) => {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id || 'tab1');
  
  return (
    <TabNavigation 
      dataTestId={dataTestId}
      tabs={tabs} 
      activeTab={activeTab} 
      onTabChange={setActiveTab} 
    />
  );
};

export const TabNavigationVariants: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">Tab Navigation Variants</h2>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-3">Default Tabs</h3>
            <TabNavigationWrapper 
              dataTestId="default-tabs"
              tabs={tabItems} 
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3">Tabs with Icons</h3>
            <TabNavigationWrapper 
              dataTestId="tabs-with-icons"
              tabs={[
                { id: 'overview', label: 'Overview', icon: <User className="w-4 h-4" /> },
                { id: 'details', label: 'Details', icon: <Building className="w-4 h-4" /> },
                { id: 'settings', label: 'Settings', icon: <Globe className="w-4 h-4" /> }
              ]} 
            />
          </div>
        </div>
      </div>
    </div>
  ),
};

// ProfileDropdown Variants
export const ProfileDropdownVariants: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">Profile Dropdown Variants</h2>
        <div className="flex justify-center items-center min-h-[200px] p-8">
          <div className="relative">
            <ProfileDropdown 
              user={{
                name: "John Doe",
                email: "john@example.com",
                role: "Developer",
                avatar: undefined
              }}
              dataTestId="profile-dropdown"
              onProfileClick={() => {}} 
              onSettingsClick={() => {}} 
              onLogoutClick={() => {}} 
            />
          </div>
        </div>
      </div>
    </div>
  ),
};

// ActionsCellRenderer Variants
export const ActionsCellRendererVariants: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">Actions Cell Renderer Variants</h2>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-3">Basic Actions</h3>
            <div className="flex justify-center items-center min-h-[100px] p-4">
              <div className="relative">
                <ActionsCellRenderer 
                  dataTestId="basic-actions"
                  actions={[
                    {
                      text: 'Edit',
                      icon: <Edit className="w-4 h-4" />,
                      onClick: () => alert('Edit clicked!')
                    }
                  ]}
                />
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-3">Multiple Actions</h3>
            <div className="flex justify-center items-center min-h-[100px] p-4">
              <div className="relative">
                <ActionsCellRenderer 
                  dataTestId="multiple-actions"
                  actions={[
                    {
                      text: 'View',
                      icon: <Eye className="w-4 h-4" />,
                      onClick: () => alert('View clicked!')
                    },
                    {
                      text: 'Edit',
                      icon: <Edit className="w-4 h-4" />,
                      onClick: () => alert('Edit clicked!')
                    },
                    {
                      text: 'Delete',
                      icon: <Trash2 className="w-4 h-4" />,
                      onClick: () => alert('Delete clicked!'),
                      className: 'text-red-600 hover:bg-red-50'
                    }
                  ]}
                />
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-3">Text Only Actions</h3>
            <div className="flex justify-center items-center min-h-[100px] p-4">
              <div className="relative">
                <ActionsCellRenderer 
                  dataTestId="text-only-actions"
                  actions={[
                    {
                      text: 'View Details',
                      onClick: () => alert('View Details clicked!')
                    },
                    {
                      text: 'Edit Record',
                      onClick: () => alert('Edit Record clicked!')
                    },
                    {
                      text: 'Archive',
                      onClick: () => alert('Archive clicked!')
                    }
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  ),
};

// ErrorBoundary Variants
const ThrowErrorComponent = ({ shouldThrow }: { shouldThrow: boolean }) => {
  if (shouldThrow) {
    throw new Error('This is a test error for ErrorBoundary');
  }
  return <div className="p-4 bg-green-100 text-green-800 rounded">Component rendered successfully!</div>;
};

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

export const ErrorBoundaryVariants: Story = {
  render: () => (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">Error Boundary Variants</h2>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-3">Working Component</h3>
            <ErrorBoundary dataTestId="error-boundary-working">
              <ThrowErrorComponent shouldThrow={false} />
            </ErrorBoundary>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-3">Error Caught</h3>
            <ErrorBoundary dataTestId="error-boundary-error">
              <ThrowErrorComponent shouldThrow={true} />
            </ErrorBoundary>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-3">Interactive Error Boundary</h3>
            <ErrorBoundary dataTestId="error-boundary-interactive">
              <ControllableErrorComponent shouldThrow={false} />
            </ErrorBoundary>
          </div>
        </div>
      </div>
    </div>
  ),
};

// All Components Overview
export const AllComponentsOverview: Story = {
  render: () => (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Pieq Component Library</h1>
        <p className="text-lg text-gray-600">Complete overview of all available components and their variants</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="p-6 border rounded-lg">
          <h3 className="text-xl font-semibold mb-4">Form Components</h3>
          <ul className="space-y-2 text-sm">
            <li>• Input (12 variants)</li>
            <li>• Textarea (4 variants)</li>
            <li>• Dropdown (8 variants)</li>
            <li>• Button (8 variants)</li>
          </ul>
        </div>
        
        <div className="p-6 border rounded-lg">
          <h3 className="text-xl font-semibold mb-4">Display Components</h3>
          <ul className="space-y-2 text-sm">
            <li>• Card (6 variants)</li>
            <li>• Badge (6 variants)</li>
            <li>• Toast (4 variants)</li>
          </ul>
        </div>
        
        <div className="p-6 border rounded-lg">
          <h3 className="text-xl font-semibold mb-4">Navigation Components</h3>
          <ul className="space-y-2 text-sm">
            <li>• TabNavigation (2 variants)</li>
            <li>• ProfileDropdown (1 variant)</li>
            <li>• Modal (3 variants)</li>
            <li>• ActionsCellRenderer (3 variants)</li>
          </ul>
        </div>
        
        <div className="p-6 border rounded-lg">
          <h3 className="text-xl font-semibold mb-4">Utility Components</h3>
          <ul className="space-y-2 text-sm">
            <li>• ErrorBoundary (3 variants)</li>
          </ul>
        </div>
      </div>
      
      <div className="text-center p-8 bg-gray-50 rounded-lg">
        <h2 className="text-2xl font-semibold mb-2">Ready to Use</h2>
        <p className="text-gray-600">All components are fully typed, accessible, and follow consistent design patterns.</p>
      </div>
    </div>
  ),
};
