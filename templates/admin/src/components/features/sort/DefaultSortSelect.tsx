import PlumeMessageResolver from '@lib/plume-messages/MessageResolver';
import PlumeMessageResolverService from '@lib/plume-messages/MessageResolverService';
import useMessagesResolver from '@lib/plume-messages/messagesResolveHook';
import { SortOption, SortSelectProps } from '@lib/plume-search/sorts/SortTypes';
import SortSelect, { makeKey } from '@theme/sort/SortSelect';
import { getGlobalInstance } from 'plume-ts-di';

export default function DefaultSortSelect<S extends string>(
  {
    messageKey,
    sortOptions,
    sort,
    onSort,
  }: Readonly<SortSelectProps<S>>,
) {
  const messages: PlumeMessageResolver = useMessagesResolver(getGlobalInstance(PlumeMessageResolverService));

  return (
    <SortSelect<S>
      sortOptions={sortOptions}
      sort={sort}
      onSort={onSort}
      getSortLabel={(sortOption: SortOption<S>) => messages.t(`sorts.${messageKey}.${makeKey(sortOption)}`)}
    />
  );
}
