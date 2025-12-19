import React, { useState } from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Checkbox, { CheckboxProps } from '../../components/common/Checkbox';

export default {
    title: 'components/Checkbox',
    component: Checkbox,
    argTypes: {
        label: {
            control: 'text',
            description: 'Label text',
        },
        labelPosition: {
            control: { type: 'select' },
            options: ['left', 'right'],
            description: 'Position of the label relative to the checkbox',
        },
        checked: {
            control: 'boolean',
            description: 'Checked state',
        },
        disabled: {
            control: 'boolean',
            description: 'Disabled state',
        },
        indeterminate: {
            control: 'boolean',
            description: 'Indeterminate state (visual only)',
        },
        // Customization props
        size: {
            control: { type: 'select' },
            options: ['small', 'medium', 'large', 20, 30, 40],
            description: 'Size of the checkbox',
        },
        shape: {
            control: { type: 'select' },
            options: ['square', 'rounded', 'circle'],
            description: 'Shape of the checkbox',
        },
        borderType: {
            control: { type: 'select' },
            options: ['solid', 'dashed', 'dotted', 'none'],
            description: 'Style of the border',
        },
        borderSize: {
            control: 'number',
            description: 'Width of the border in pixels',
        },
        borderColor: {
            control: 'color',
            description: 'Color of the border',
        },
        tickColor: {
            control: 'color',
            description: 'Color of the check mark',
        },
        tickThickness: {
            control: 'number',
            description: 'Thickness of the check mark stroke',
        },
        checkedBgColor: {
            control: 'color',
            description: 'Background color when checked',
        },
        uncheckedBgColor: {
            control: 'color',
            description: 'Background color when unchecked',
        },
    },
    parameters: {
        layout: 'centered',
    },
} as Meta;

const Template: StoryFn<CheckboxProps> = (args) => {
    const [checked, setChecked] = useState(args.checked || false);

    // Sync internal state with args.checked if it changes from controls
    React.useEffect(() => {
        setChecked(args.checked || false);
    }, [args.checked]);

    return (
        <Checkbox
            {...args}
            checked={checked}
            onChange={(val) => {
                setChecked(val);
                args.onChange?.(val);
            }}
        />
    );
};

export const Default = Template.bind({});
Default.args = {
    dataTestId: 'default-checkbox',
};

export const Custom = Template.bind({});
Custom.args = {
    dataTestId: 'custom-checkbox',
    label: 'Customizable Checkbox',
    checked: true,
    size: 'medium',
    shape: 'rounded',
    borderType: 'solid',
    borderSize: 1,
    tickThickness: 2,
    tickColor: 'white',
};
