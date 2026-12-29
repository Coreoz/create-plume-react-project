import { PopinProps } from '@lib/plume-admin-theme/popin/PopinProps';
import BasePopin from '@theme/popin/base/BasePopin';
import PopinHeader from '@theme/popin/header/PopinHeader';

export default function Popin(
  {
    children,
    isOpen,
    onClose,
    className,
    title,
  }: Readonly<PopinProps>,
) {
  return (
    <BasePopin
      isOpen={isOpen}
      onClose={onClose}
      className={className}
    >
      <PopinHeader title={title} />
      {children}
    </BasePopin>
  );
}
