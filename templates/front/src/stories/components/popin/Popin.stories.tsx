import Popin from '@theme/popin/Popin';
import type { Meta, StoryObj } from '@storybook/react-vite';
import popinStoryDecorator from './popinStoryDecorator';

const meta: Meta<typeof Popin> = {
  title: 'Components/Popin/Popin',
  component: Popin,
  args: {
    isOpen: true,
    onClose: () => undefined,
    title: 'Popin title',
    subtitle: 'Popin subtitle',
    closeLabel: 'Close',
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
