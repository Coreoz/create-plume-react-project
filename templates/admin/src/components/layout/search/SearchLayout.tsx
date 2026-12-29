import PanelContent from '@theme/panel/PanelContent';
import { PropsWithChildren } from 'react';
import scss from './search-layout.module.scss';

export default function SearchLayout({ children }: Readonly<PropsWithChildren<{}>>) {
  return <PanelContent className={scss.searchLayout}>{children}</PanelContent>;
}
