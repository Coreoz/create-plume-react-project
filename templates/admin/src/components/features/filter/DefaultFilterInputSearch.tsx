import useMessages, { Messages } from '@i18n/hooks/messagesHook';
import { FilterInputSearchProps } from '@lib/plume-search/filters/FilterTypes';
import FilterInputSearch from '@theme/filter/input-search/FilterInputSearch';

export default function DefaultFilterInputSearch(
  {
    value,
    className,
    onChange,
    onClear,
    InputProps,
    children,
  }: Readonly<FilterInputSearchProps>,
) {
  const { messages }: Messages = useMessages();

  return (
    <FilterInputSearch
      value={value}
      className={className}
      onChange={onChange}
      onClear={onClear}
      InputProps={InputProps}
      searchPlaceholder={messages.action.search}
      moreOptionsLabel={messages.label.more_options}
    >
      {children}
    </FilterInputSearch>
  );
}
