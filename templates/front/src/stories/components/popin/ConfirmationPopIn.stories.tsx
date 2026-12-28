import ConfirmationPopIn from '@theme/popin/confirmation/ConfirmationPopIn';
import type { Meta, StoryObj } from '@storybook/react-vite';
import popinStoryDecorator from './popinStoryDecorator';

const meta: Meta<typeof ConfirmationPopIn> = {
  title: 'Components/Popin/ConfirmationPopIn',
  component: ConfirmationPopIn,
  args: {
    isOpen: true,
    title: 'Confirmation',
    message: 'Do you want to confirm this action?',
    onConfirm: {
      title: 'Confirm',
      action: () => undefined,
    },
    onCancel: {
      title: 'Cancel',
      action: () => undefined,
    },
  },
  parameters: {
    layout: 'centered',
  },
  decorators: [popinStoryDecorator],
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
