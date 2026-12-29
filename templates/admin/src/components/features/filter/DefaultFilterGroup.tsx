import PlumeMessageResolver from '@lib/plume-messages/MessageResolver';
import PlumeMessageResolverService from '@lib/plume-messages/MessageResolverService';
import useMessagesResolver from '@lib/plume-messages/messagesResolveHook';
import { FilterGroupProps } from '@lib/plume-search/filters/FilterTypes';
import FilterGroup from '@theme/filter/group/FilterGroup.tsx';
import { getGlobalInstance } from 'plume-ts-di';

export default function DefaultFilterGroup(
  {
    messageKey,
    info,
    onChange,
    disabled,
    selectedValues,
    type,
    possibleValues,
  }: Readonly<FilterGroupProps>,
) {
  const messages: PlumeMessageResolver = useMessagesResolver(getGlobalInstance(PlumeMessageResolverService));

  return (
    <FilterGroup
      title={messages.t(`filters.${messageKey}.title`)}
      info={info}
      onChange={onChange}
      disabled={disabled}
      selectedValues={selectedValues}
      type={type}
      possibleValues={possibleValues}
    />
  );
}
