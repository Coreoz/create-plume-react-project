import InputText from '@theme/form/fields/InputText';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComponentProps } from 'react';
import { FieldError } from 'react-hook-form';
import FormStoryWrapper from './FormStoryWrapper';

const parseError: (fieldError: FieldError) => string = (fieldError: FieldError) => `Error: ${fieldError.type}`;

const meta: Meta<typeof InputText> = {
  title: 'Components/Form/InputText',
  component: InputText,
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
    name: 'userName',
    label: 'User name',
    parseError,
  },
  render: (args: ComponentProps<typeof InputText>) => (
    <FormStoryWrapper>
      <InputText {...args} />
    </FormStoryWrapper>
  ),
};

export const WithError: Story = {
  args: {
    name: 'userNameError',
    label: 'User name',
    parseError,
  },
  render: (args: ComponentProps<typeof InputText>) => (
    <FormStoryWrapper errorField={args.name}>
      <InputText {...args} />
    </FormStoryWrapper>
  ),
};

export const Disabled: Story = {
  args: {
    name: 'userNameDisabled',
    label: 'User name',
    disabled: true,
    parseError,
  },
  render: (args: ComponentProps<typeof InputText>) => (
    <FormStoryWrapper>
      <InputText {...args} />
    </FormStoryWrapper>
  ),
};
