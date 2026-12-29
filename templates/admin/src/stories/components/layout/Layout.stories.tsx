import Header from '@theme/header/Header';
import LinkListItem from '@theme/navigation/LinkListItem';
import Navigation from '@theme/navigation/Navigation';
import NestedListItem from '@theme/navigation/NestedListItem';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from 'type-route';
import plumeLogo from '../../../../assets/icons/plume_logo.png';

const meta: Meta = {
  title: 'Components/Layout',
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof meta>;

const HOME_LINK: Link = { href: '#', onClick: () => undefined };
const USERS_LINK: Link = { href: '#users', onClick: () => undefined };

export const Composition: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', height: '500px' }}>
      <Navigation
        appName="Plume Admin"
        appLogo={plumeLogo}
        isDrawerOpened
        onToggleDrawer={() => undefined}
      >
        <LinkListItem
          icon="home"
          label="Home"
          link={HOME_LINK}
          active
          drawerOpen
        />
        <NestedListItem icon="manage_accounts" label="Users" drawerOpen>
          <LinkListItem
            icon="account_circle"
            label="User list"
            link={USERS_LINK}
            drawerOpen
            nested
          />
        </NestedListItem>
      </Navigation>
      <div style={{ display: 'grid', gridTemplateRows: 'auto 1fr', overflow: 'hidden' }}>
        <Header title="Plume Admin" />
        <div style={{ padding: '24px' }}>
          Main content
        </div>
      </div>
    </div>
  ),
};
