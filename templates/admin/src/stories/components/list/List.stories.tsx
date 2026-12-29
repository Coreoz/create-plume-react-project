import List from '@theme/list/List';
import ListItem from '@theme/list/item/ListItem';
import ListItemLoader from '@theme/list/item/ListItemLoader.tsx';
import type { Meta, StoryObj } from '@storybook/react-vite';

const meta: Meta<typeof List> = {
  title: 'Components/List/List',
  component: List,
  subcomponents: { ListItem, ListLoader: ListItemLoader },
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div style={{ height: '400px' }}>
      <List isEmpty={false} emptyStateLabel="No items">
        <ListItem>First item</ListItem>
        <ListItem>Second item</ListItem>
        <ListItem>Third item</ListItem>
      </List>
    </div>
  ),
};

export const Empty: Story = {
  render: () => (
    <div style={{ height: '400px' }}>
      <List isEmpty emptyStateLabel="No items">
        <ListItem>Never displayed</ListItem>
      </List>
    </div>
  ),
};

export const Loading: Story = {
  render: () => (
    <div style={{ height: '400px' }}>
      <List isEmpty={false} isLoading emptyStateLabel="No items">
        <ListItem>Never displayed</ListItem>
      </List>
    </div>
  ),
};

export const LoadingWithoutLoader: Story = {
  render: () => (
    <div style={{ height: '400px' }}>
      <List isEmpty={false} isLoading showLoader={false} emptyStateLabel="No items">
        <ListItem>First item</ListItem>
        <ListItem>Second item</ListItem>
      </List>
    </div>
  ),
};
