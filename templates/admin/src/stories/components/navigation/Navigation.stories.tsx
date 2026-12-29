import LinkListItem from '@theme/navigation/LinkListItem';
import Navigation from '@theme/navigation/Navigation';
import NestedListItem from '@theme/navigation/NestedListItem';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from 'type-route';
import plumeLogo from '../../../../assets/icons/plume_logo.png';

const meta: Meta<typeof Navigation> = {
  title: 'Components/Navigation',
  component: Navigation,
  subcomponents: {
    LinkListItem,
    NestedListItem,
  },
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof meta>;

const HOME_LINK: Link = { href: '#', onClick: () => undefined };
const USERS_LINK: Link = { href: '#users', onClick: () => undefined };

type NavigationStoryProps = {
  drawerOpen: boolean,
};

function NavigationStory({ drawerOpen }: Readonly<NavigationStoryProps>) {
  return (
    <div style={{ display: 'flex', height: '500px' }}>
      <Navigation
        appName="Plume Admin"
        appLogo={plumeLogo}
        isDrawerOpened={drawerOpen}
        onToggleDrawer={() => undefined}
      >
        <LinkListItem
          icon="home"
          label="Home"
          link={HOME_LINK}
          active
          drawerOpen={drawerOpen}
        />
        <NestedListItem icon="manage_accounts" label="Users" drawerOpen={drawerOpen}>
          <LinkListItem
            icon="account_circle"
            label="User list"
            link={USERS_LINK}
            drawerOpen={drawerOpen}
            nested
          />
        </NestedListItem>
      </Navigation>
    </div>
  );
}

export const Default: Story = {
  render: () => <NavigationStory drawerOpen />,
};

export const Closed: Story = {
  render: () => <NavigationStory drawerOpen={false} />,
};
