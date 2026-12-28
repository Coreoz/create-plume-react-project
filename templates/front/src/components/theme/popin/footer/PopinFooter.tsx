import classNames from '@lib/class-names/ClassNames';
import { PopinFooterProps } from '@theme/popin/Popin.types';
import scss from './popin-footer.module.scss';

export default function PopinFooter(
  {
    children,
    className,
  }: Readonly<PopinFooterProps>,
) {
  return (
    <div className={classNames(scss['popin-footer'], className)}>
      {children}
    </div>
  );
}
