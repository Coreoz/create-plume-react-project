import useMessages, { Messages } from '@i18n/hooks/messagesHook';
import { FilterMenuProps } from '@lib/plume-search/filters/FilterTypes';
import FilterMenu from '@theme/filter/menu/FilterMenu.tsx';

export default function DefaultFilterMenu(
  {
    title,
    onResetFilters,
    children,
  }: Readonly<FilterMenuProps>,
) {
  const { messages }: Messages = useMessages();

  return (
    <FilterMenu
      title={title}
      onResetFilters={onResetFilters}
      resetLabel={messages.filters.reset}
    >
      {children}
    </FilterMenu>
  );
}
