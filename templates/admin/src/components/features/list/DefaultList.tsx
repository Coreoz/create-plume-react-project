import useMessages, { Messages } from '@i18n/hooks/messagesHook';
import { ListProps } from '@lib/plume-admin-theme/list/ListProps';
import List from '@theme/list/List';

export default function DefaultList(
  {
    ...listProps
  }: Readonly<ListProps>,
) {
  const { messages }: Messages = useMessages();

  return (
    <List
      {...listProps}
      emptyStateLabel={messages.label.empty}
    />
  );
}
