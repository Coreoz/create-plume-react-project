import classNames from '@lib/class-names/ClassNames';
import { Icon, List } from '@mui/material';
import { PropsWithChildren } from 'react';
import scss from './navigation.module.scss';

export type NavigationProps = PropsWithChildren<{
  appName: string,
  appLogo: string,
  isDrawerOpened: boolean,
  onToggleDrawer: () => void,
  className?: string,
}>;

export default function Navigation(
  {
    appName,
    appLogo,
    isDrawerOpened,
    onToggleDrawer,
    className,
    children,
  }: Readonly<NavigationProps>,
) {
  return (
    <nav
      className={classNames(
        scss.navigation,
        isDrawerOpened ? undefined : scss.navigationClosed,
        className,
      )}
    >
      <button type="button" className={scss.navigationToggle} onClick={onToggleDrawer}>
        <Icon className={scss.navigationToggleIcon}>
          {isDrawerOpened ? 'arrow_back_ios' : 'arrow_forward_ios'}
        </Icon>
      </button>

      <div className={scss.navigationAppInfo}>
        <img src={appLogo} className={scss.navigationLogo} alt="logo" />
        <span className={scss.navigationAppName}>{appName}</span>
      </div>
      <List className={scss.navigationList}>
        {children}
      </List>
    </nav>
  );
}
