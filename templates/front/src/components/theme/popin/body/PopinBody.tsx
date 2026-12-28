import classNames from '@lib/class-names/ClassNames';
import { PopinBodyProps } from '@theme/popin/Popin.types';
import scss from './popin-body.module.scss';

export default function PopinBody(
  {
    children,
    className,
  }: Readonly<PopinBodyProps>,
) {
  return (
    <div className={classNames(scss['popin-body'], className)}>
      {children}
    </div>
  );
}
