import BasePopin from '@theme/popin/base/BasePopin';
import type { Meta, StoryObj } from '@storybook/react-vite';
import popinStoryDecorator from './popinStoryDecorator';

const meta: Meta<typeof BasePopin> = {
  title: 'Components/Popin/BasePopin',
  component: BasePopin,
  args: {
    isOpen: true,
    onClose: () => undefined,
  },
  parameters: {
    layout: 'centered',
  },
  decorators: [popinStoryDecorator],
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Popin content',
  },
};
