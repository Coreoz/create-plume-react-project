import AppHeader from '@components/layout/header/AppHeader';
import { ReactNode } from 'react';
import scss from './base-layout.module.scss';

type PageBaseLayoutProps = {
  children: ReactNode,
};

export default function BaseLayout({ children }: Readonly<PageBaseLayoutProps>) {
  return (
    <div className={scss.baseLayout}>
      <AppHeader />
      <div className={scss.baseLayoutContent}>
        {children}
      </div>
    </div>
  );
}
