import AppHeader from '@components/layout/header/AppHeader';
import AppNavigation from '@components/layout/navigation/AppNavigation';
import SecurityBanner from '@components/features/security/SecurityBanner';
import { ReactNode } from 'react';
import scss from './base-layout.module.scss';

type Props = {
  children: ReactNode,
};

export default function BaseLayout({ children }: Readonly<Props>) {
  return (
    <>
      <SecurityBanner />
      <div className={scss.baseLayout}>
        <AppNavigation className={scss.baseLayoutNavigation} />
        <div className={scss.baseLayoutContent}>
          <AppHeader className={scss.baseLayoutHeader} />
          <div className={scss.baseLayoutMain}>
            {children}
          </div>
        </div>
      </div>
    </>
  );
}
