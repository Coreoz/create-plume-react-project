import Button from '@theme/action/button/Button';
import { ActionsContainer } from '@theme/action/container/ActionContainer';
import Popin from '@theme/popin/Popin';
import PopinBody from '@theme/popin/body/PopinBody';
import PopinFooter from '@theme/popin/footer/PopinFooter';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta: Meta<typeof Popin> = {
  title: 'Components/Popin/Popin',
  component: Popin,
  args: {
    isOpen: true,
    onClose: () => undefined,
    title: 'Popin title',
  },
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Popin content',
  },
};

export const WithBodyAndFooter: Story = {
  args: {
    title: 'Edit user',
    children: (
      <>
        <PopinBody>
          <span>Popin body content</span>
        </PopinBody>
        <PopinFooter>
          <ActionsContainer position="end">
            <Button color="danger" style="outlined">Cancel</Button>
            <Button color="primary" style="filled">Save</Button>
          </ActionsContainer>
        </PopinFooter>
      </>
    ),
  },
};
