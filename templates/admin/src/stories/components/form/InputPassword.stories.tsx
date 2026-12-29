import InputPassword from '@theme/form/fields/InputPassword';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComponentProps } from 'react';
import { FieldError } from 'react-hook-form';
import FormStoryWrapper from './FormStoryWrapper';

const parseError: (fieldError: FieldError) => string = (fieldError: FieldError) => `Error: ${fieldError.type}`;

const meta: Meta<typeof InputPassword> = {
  title: 'Components/Form/InputPassword',
  component: InputPassword,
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
    name: 'password',
    label: 'Password',
    autoComplete: 'off',
    parseError,
  },
  render: (args: ComponentProps<typeof InputPassword>) => (
    <FormStoryWrapper>
      <InputPassword {...args} />
    </FormStoryWrapper>
  ),
};

export const WithError: Story = {
  args: {
    name: 'passwordError',
    label: 'Password',
    autoComplete: 'off',
    parseError,
  },
  render: (args: ComponentProps<typeof InputPassword>) => (
    <FormStoryWrapper errorField={args.name}>
      <InputPassword {...args} />
    </FormStoryWrapper>
  ),
};
