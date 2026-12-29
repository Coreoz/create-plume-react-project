import classNames from '@lib/class-names/ClassNames';
import { PropsWithChildren } from 'react';
import scss from './header.module.scss';

export type HeaderProps = PropsWithChildren<{
  className?: string,
}>;

export default function Header(
  {
    children,
    className,
  }: Readonly<HeaderProps>,
) {
  return (
    <header className={classNames(scss.header, className)}>
      {children}
    </header>
  );
}
