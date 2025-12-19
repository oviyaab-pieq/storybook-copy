import type { Meta, StoryObj } from '@storybook/react-vite';
import Toggle from '../../components/common/Toggle';

const meta: Meta<typeof Toggle> = {
  title: 'Components/Toggle',
  component: Toggle,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'PrimeReact InputSwitch-based Toggle with iOS-like visuals, theme adoption, custom colors, sizes, and dynamic label placement. Label and helperText can be strings or config objects with text, position, and size.'
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Visual size of the toggle',
    },
    label: {
      control: 'object',
      description: 'Label config: string or { text, position?, size? }',
    },
    helperText: {
      control: 'object',
      description: 'Helper text config: string or { text, position?, size? }',
    },
    defaultChecked: {
      control: 'boolean',
      description: 'Unchecked/checked initial state for uncontrolled usage',
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled state',
    },
    onChange: {
      action: 'changed',
      description: 'Change handler -> (checked: boolean) => void',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    dataTestId: 'toggle-default'
  },
};

export const Disabled: Story = {
  args: {
    dataTestId: 'toggle-disabled',
    disabled: true,
  },
};

export const SimpleStringLabel: Story = {
  args: {
    dataTestId: 'toggle-simple-label',
    label: 'Enable feature',
  },
};

export const WithLabelAndHelperText: Story = {
  args: {
    dataTestId: 'toggle-label-config',
    size: 'sm',
    label: { text: 'PMPM Setting', position: 'top', size: '14px' },
    helperText: { text: 'Enable PMPM (Per Month Per Member)', position: 'right' },
  },
};

export const CustomSizes: Story = {
  args: {
    dataTestId: 'toggle-custom-sizes',
    size: 'lg',
    label: { text: 'Large Toggle', position: 'top', size: '18px' },
    helperText: { text: 'This is helper text', position: 'bottom', size: '12px' },
  },
};

