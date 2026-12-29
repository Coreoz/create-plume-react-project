import classNames from '@lib/class-names/ClassNames';
import { BasePopinProps } from '@theme/popin/Popin.types';
import { MouseEvent } from 'react';
import scss from './base-popin.module.scss';

export default function BasePopin(
  {
    isOpen,
    onClose,
    children,
    className,
  }: Readonly<BasePopinProps>,
) {
  if (!isOpen) {
    return null;
  }

  const handleOverlayClick = (event: MouseEvent<HTMLDivElement>): void => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className={classNames(scss.basePopin, className)}
      onClick={handleOverlayClick}
      role="presentation"
    >
      <div
        className={scss.basePopinContainer}
        role="dialog"
        aria-modal="true"
      >
        {children}
      </div>
    </div>
  );
}
