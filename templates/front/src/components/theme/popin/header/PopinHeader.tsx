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
    <div className={classNames(scss['popin-header'], className)}>
      {
        onClose
        && (
          <div className={scss['popin-header__close']}>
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
      <h1 className={scss['popin-header__title']}>{title}</h1>
      {
        subtitle
        && <p className={scss['popin-header__subtitle']}>{subtitle}</p>
      }
      {children}
    </div>
  );
}
