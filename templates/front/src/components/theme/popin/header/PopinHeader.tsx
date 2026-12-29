import classNames from '@lib/class-names/ClassNames';
import Button from '@theme/action/button/Button';
import { PopinHeaderProps } from '@theme/popin/Popin.types';
import scss from './popin-header.module.scss';

export default function PopinHeader(
  {
    title,
    subtitle,
    onClose,
    closeLabel,
    className,
    children,
  }: Readonly<PopinHeaderProps>,
) {
  return (
    <div className={classNames(scss.popinHeader, className)}>
      {
        onClose
        && (
          <div className={scss.popinHeaderClose}>
            <Button
              icon="close"
              style="no-border"
              color="dark"
              aria-label={closeLabel}
              onClick={onClose}
            />
          </div>
        )
      }
      <h1 className={scss.popinHeaderTitle}>{title}</h1>
      {
        subtitle
        && <p className={scss.popinHeaderSubtitle}>{subtitle}</p>
      }
      {children}
    </div>
  );
}
