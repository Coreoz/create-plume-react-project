import BasePopin from '@theme/popin/base/BasePopin';
import PopinHeader from '@theme/popin/header/PopinHeader';
import { PopinProps } from '@theme/popin/Popin.types';

export default function Popin(
  {
    isOpen,
    onClose,
    title,
    subtitle,
    closeLabel,
    children,
    className,
  }: Readonly<PopinProps>,
) {
  return (
    <BasePopin
      isOpen={isOpen}
      onClose={onClose}
      className={className}
    >
      <PopinHeader
        title={title}
        subtitle={subtitle}
        onClose={onClose}
        closeLabel={closeLabel}
      />
      {children}
    </BasePopin>
  );
}
