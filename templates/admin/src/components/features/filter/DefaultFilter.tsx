import PlumeMessageResolver from '@lib/plume-messages/MessageResolver';
import PlumeMessageResolverService from '@lib/plume-messages/MessageResolverService';
import useMessagesResolver from '@lib/plume-messages/messagesResolveHook';
import { FilterContainerProps } from '@lib/plume-search/filters/FilterTypes';
import Filter from '@theme/filter/Filter';
import { getGlobalInstance } from 'plume-ts-di';

export default function DefaultFilter(
  {
    messageKey,
    info,
    children,
  }: Readonly<FilterContainerProps>,
) {
  const messages: PlumeMessageResolver = useMessagesResolver(getGlobalInstance(PlumeMessageResolverService));

  return (
    <Filter
      title={messages.t(`filters.${messageKey}.title`)}
      info={info}
    >
      {children}
    </Filter>
  );
}
