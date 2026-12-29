import FormField from '@theme/form/fields/FormField';
import { TextField } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComponentProps } from 'react';
import { FieldError } from 'react-hook-form';
import FormStoryWrapper from './FormStoryWrapper';

const parseError: (fieldError: FieldError) => string = (fieldError: FieldError) => `Error: ${fieldError.type}`;

const meta: Meta<typeof FormField> = {
  title: 'Components/Form/FormField',
  component: FormField,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    parseError: { control: false },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    name: 'customField',
    parseError,
  },
  render: (args: ComponentProps<typeof FormField>) => (
    <FormStoryWrapper>
      <FormField {...args}>
        <TextField label="Custom field" name={args.name} variant="filled" />
      </FormField>
    </FormStoryWrapper>
  ),
};

export const WithError: Story = {
  args: {
    name: 'customFieldError',
    parseError,
  },
  render: (args: ComponentProps<typeof FormField>) => (
    <FormStoryWrapper errorField={args.name}>
      <FormField {...args}>
        <TextField label="Custom field" name={args.name} variant="filled" />
      </FormField>
    </FormStoryWrapper>
  ),
};
