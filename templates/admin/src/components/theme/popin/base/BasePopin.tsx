import classNames from '@lib/class-names/ClassNames';
import { Dialog } from '@mui/material';
import { BasePopinProps } from '@theme/popin/Popin.types';
import scss from './base-popin.module.scss';

export default function BasePopin(
  {
    isOpen,
    onClose,
    children,
    className,
  }: Readonly<BasePopinProps>,
) {
  return (
    <Dialog
      className={classNames(scss.basePopin, className)}
      open={isOpen}
      onClose={onClose}
    >
      <div className={scss.basePopinContainer}>
        {children}
      </div>
    </Dialog>
  );
}
