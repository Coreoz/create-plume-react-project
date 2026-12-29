import useMessages, { Messages } from '@i18n/hooks/messagesHook';
import { ListHeadProps } from '@lib/plume-admin-theme/list/ListProps';
import ListHead from '@theme/list/head/ListHead';

export default function DefaultListHead(
  {
    title,
    isLoading,
    className,
    children,
  }: Readonly<ListHeadProps>,
) {
  const { messages }: Messages = useMessages();

  return (
    <ListHead
      title={title}
      isLoading={isLoading}
      loadingLabel={messages.label.loading}
      className={className}
    >
      {children}
    </ListHead>
  );
}
