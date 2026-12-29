import useMessages, { Messages } from '@i18n/hooks/messagesHook';
import LocaleService from '@i18n/locale/LocaleService';
import { Locale } from '@lib/locale-resolver/LocaleResolver';
import { Divider, MenuItem } from '@mui/material';
import SessionService from '@services/session/SessionService';
import { UserWithExpiration } from '@services/session/User';
import DropdownMenu from '@theme/dropdown-menu/DropdownMenu';
import Header from '@theme/header/Header';
import HeaderAction from '@theme/header/HeaderAction';
import LocaleSelector from '@theme/locale-selector/LocaleSelector';
import { useObservable } from 'micro-observables';
import { getGlobalInstance } from 'plume-ts-di';

function makeInitials(fullName?: string): string {
  if (!fullName) {
    return '';
  }
  const names: string[] = fullName.split(' ');
  let initials: string = names[0].substring(0, 1).toUpperCase();

  if (names.length > 1) {
    initials += names[names.length - 1].substring(0, 1).toUpperCase();
  }
  return initials;
}

type LocaleSelectorContainerProps = {
  className?: string,
};

function LocaleSelectorContainer({ className }: Readonly<LocaleSelectorContainerProps>) {
  const localeService: LocaleService = getGlobalInstance(LocaleService);
  const currentLocale: Locale = useObservable(localeService.getCurrentLocale());

  return (
    <LocaleSelector
      currentLocale={currentLocale}
      availableLocales={localeService.getAvailableLocales()}
      onLocaleSelected={(newLocale: Locale) => localeService.setCurrentLocale(newLocale)}
      className={className}
    />
  );
}

type Props = {
  className?: string,
};

export default function AppHeader({ className }: Readonly<Props>) {
  const sessionService: SessionService = getGlobalInstance(SessionService);
  const currentUser: UserWithExpiration | undefined = useObservable(sessionService.getCurrentUser());
  const { messages }: Messages = useMessages();

  return (
    <Header title={messages.app.name} className={className}>
      <HeaderAction>
        <LocaleSelectorContainer />
      </HeaderAction>
      {
        currentUser
        && (
          <HeaderAction circle>
            <DropdownMenu
              label={makeInitials(currentUser.fullName)}
              id="user-menu"
              hideEndIcon
            >
              <MenuItem disabled>
                {currentUser.fullName}
              </MenuItem>
              <Divider />
              <MenuItem
                onClick={() => sessionService.disconnect()}
              >
                {messages.action.disconnect}
              </MenuItem>
            </DropdownMenu>
          </HeaderAction>
        )
      }
    </Header>
  );
}
