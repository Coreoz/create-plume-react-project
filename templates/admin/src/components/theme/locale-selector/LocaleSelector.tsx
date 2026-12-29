import { MenuItem } from '@mui/material';
import { Locale } from '@lib/locale-resolver/LocaleResolver';
import DropdownMenu, { useOnClickSubscriber } from '@theme/dropdown-menu/DropdownMenu';

type LocaleSelectorProps = {
  currentLocale: Locale,
  availableLocales: Locale[],
  onLocaleSelected: (locale: Locale) => void,
  className?: string,
};

export default function LocaleSelector(
  {
    currentLocale,
    availableLocales,
    onLocaleSelected,
    className,
  }: LocaleSelectorProps,
) {
  const { subscribeOnClick, wrapOnClick } = useOnClickSubscriber();

  return (
    <DropdownMenu
      label={currentLocale.code.toUpperCase()}
      id="lang-menu"
      className={className}
      subscribeOnClick={subscribeOnClick}
    >
      {
        availableLocales.map((availableLocale: Locale) => (
          <MenuItem
            key={availableLocale.code}
            onClick={wrapOnClick(() => onLocaleSelected(availableLocale))}
          >
            {availableLocale.name}
          </MenuItem>
        ))
      }
    </DropdownMenu>
  );
}
