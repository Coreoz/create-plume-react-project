import classNames from '@lib/class-names/ClassNames';
import { PopinHeaderProps } from '@theme/popin/Popin.types';
import scss from './popin-header.module.scss';

export default function PopinHeader(
  {
    title,
    subtitle,
    className,
    children,
  }: Readonly<PopinHeaderProps>,
) {
  return (
    <div className={classNames(scss.popinHeader, className)}>
      <div className={scss.popinHeaderTitle}>{title}</div>
      {
        subtitle
        && <p className={scss.popinHeaderSubtitle}>{subtitle}</p>
      }
      {children}
    </div>
  );
}
