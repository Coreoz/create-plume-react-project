import DropdownMenu, { useOnClickSubscriber } from '@theme/dropdown-menu/DropdownMenu';
import { Divider, MenuItem } from '@mui/material';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta: Meta<typeof DropdownMenu> = {
  title: 'Components/DropdownMenu',
  component: DropdownMenu,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    icon: { control: 'text' },
    label: { control: 'text' },
    id: { control: 'text' },
    hideEndIcon: { control: 'boolean' },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    id: 'actions-menu',
    label: 'Actions',
    children: (
      <>
        <MenuItem>Edit</MenuItem>
        <MenuItem>Delete</MenuItem>
      </>
    ),
  },
};

export const WithIcon: Story = {
  args: {
    id: 'settings-menu',
    label: 'Settings',
    icon: 'settings',
    children: (
      <>
        <MenuItem>Profile</MenuItem>
        <Divider />
        <MenuItem>Logout</MenuItem>
      </>
    ),
  },
};

function DropdownMenuWithSubscriber() {
  const { subscribeOnClick, wrapOnClick } = useOnClickSubscriber();

  return (
    <DropdownMenu
      id="subscriber-menu"
      label="Close on click"
      subscribeOnClick={subscribeOnClick}
    >
      <MenuItem onClick={wrapOnClick(() => undefined)}>First action</MenuItem>
      <MenuItem onClick={wrapOnClick(() => undefined)}>Second action</MenuItem>
    </DropdownMenu>
  );
}

export const WithClickSubscriber: Story = {
  render: () => <DropdownMenuWithSubscriber />,
};
