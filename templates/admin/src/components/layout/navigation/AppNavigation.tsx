import useMessages, { Messages } from '@i18n/hooks/messagesHook';
import useToggle from '@lib/react-hook-toggle/ReactHookToggle';
import { ROUTE_USERS, usersGroup } from '@lib/plume-admin-users/router/UsersRouter';
import { routes, ROUTE_HOME, useRoute, UseRoute } from '@components/router/RouterDefinition';
import Permission from '@services/session/Permission';
import SessionService from '@services/session/SessionService';
import LinkListItem from '@theme/navigation/LinkListItem';
import Navigation from '@theme/navigation/Navigation';
import NestedListItem from '@theme/navigation/NestedListItem';
import { getGlobalInstance } from 'plume-ts-di';
import plumeLogo from '../../../../assets/icons/plume_logo.png';

type Props = {
  className?: string,
};

export default function AppNavigation({ className }: Readonly<Props>) {
  const sessionService: SessionService = getGlobalInstance(SessionService);
  const { messages }: Messages = useMessages();

  const [isDrawerOpened, toggleDrawerOpening] = useToggle(true);
  const activeRoute: UseRoute = useRoute();

  const isHomeRouteActive: boolean = routes[ROUTE_HOME].name === activeRoute.name;
  const isUsersRouteActive: boolean = usersGroup.has(activeRoute);

  return (
    <Navigation
      appName={messages.app.name}
      appLogo={plumeLogo}
      isDrawerOpened={isDrawerOpened}
      onToggleDrawer={toggleDrawerOpening}
      className={className}
    >
      <LinkListItem
        icon="home"
        label={messages.nav.home}
        link={routes[ROUTE_HOME]().link}
        active={isHomeRouteActive}
        drawerOpen={isDrawerOpened}
      />
      {
        sessionService.hasPermission(Permission.MANAGE_USERS)
        && (
          <NestedListItem
            icon="manage_accounts"
            label={messages.nav.users}
            drawerOpen={isDrawerOpened}
          >
            <LinkListItem
              icon="account_circle"
              label={messages.nav.user_list}
              link={routes[ROUTE_USERS]().link}
              active={isUsersRouteActive}
              drawerOpen={isDrawerOpened}
              nested
            />
          </NestedListItem>
        )
      }
    </Navigation>
  );
}
