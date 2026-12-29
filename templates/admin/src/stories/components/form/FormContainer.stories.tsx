import { SelectOptionProps } from '@lib/plume-admin-theme/form/FormInputProps';
import FormContainer from '@theme/form/FormContainer';
import InputSelect from '@theme/form/fields/InputSelect';
import InputText from '@theme/form/fields/InputText';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { FieldError, useForm, UseFormReturn } from 'react-hook-form';

const parseError: (fieldError: FieldError) => string = (fieldError: FieldError) => `Error: ${fieldError.type}`;

const options: SelectOptionProps[] = [
  { label: 'Administrator', value: 'admin' },
  { label: 'User', value: 'user' },
];

function FormContainerStory() {
  const formContext: UseFormReturn = useForm();

  return (
    <div style={{ width: '400px' }}>
      <FormContainer formContext={formContext}>
        <InputText
          name="userName"
          label="User name"
          parseError={parseError}
        />
        <InputSelect
          name="role"
          label="Role"
          options={options}
          parseError={parseError}
        />
      </FormContainer>
    </div>
  );
}

const meta: Meta<typeof FormContainer> = {
  title: 'Components/Form/FormContainer',
  component: FormContainer,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <FormContainerStory />,
};
