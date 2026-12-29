import classNames from '@lib/class-names/ClassNames';
import { PropsWithChildren } from 'react';
import scss from './header.module.scss';

export type HeaderProps = PropsWithChildren<{
  title: string,
  className?: string,
}>;

export default function Header(
  {
    title,
    children,
    className,
  }: Readonly<HeaderProps>,
) {
  return (
    <header className={classNames(scss.header, className)}>
      <h1 className={scss.headerTitle}>{title}</h1>
      <div className={scss.headerActions}>
        {children}
      </div>
    </header>
  );
}
