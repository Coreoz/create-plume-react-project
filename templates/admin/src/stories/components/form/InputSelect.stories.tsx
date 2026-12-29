import InputSelect from '@theme/form/fields/InputSelect';
import { SelectOptionProps } from '@lib/plume-admin-theme/form/FormInputProps';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComponentProps } from 'react';
import { FieldError } from 'react-hook-form';
import FormStoryWrapper from './FormStoryWrapper';

const parseError: (fieldError: FieldError) => string = (fieldError: FieldError) => `Error: ${fieldError.type}`;

const options: SelectOptionProps[] = [
  { label: 'Administrator', value: 'admin' },
  { label: 'User', value: 'user' },
];

const meta: Meta<typeof InputSelect> = {
  title: 'Components/Form/InputSelect',
  component: InputSelect,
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
    name: 'role',
    label: 'Role',
    options,
    parseError,
  },
  render: (args: ComponentProps<typeof InputSelect>) => (
    <FormStoryWrapper>
      <InputSelect {...args} />
    </FormStoryWrapper>
  ),
};

export const WithError: Story = {
  args: {
    name: 'roleError',
    label: 'Role',
    options,
    parseError,
  },
  render: (args: ComponentProps<typeof InputSelect>) => (
    <FormStoryWrapper errorField={args.name}>
      <InputSelect {...args} />
    </FormStoryWrapper>
  ),
};

export const Required: Story = {
  args: {
    name: 'roleRequired',
    label: 'Role',
    options,
    required: true,
    parseError,
  },
  render: (args: ComponentProps<typeof InputSelect>) => (
    <FormStoryWrapper>
      <InputSelect {...args} />
    </FormStoryWrapper>
  ),
};
