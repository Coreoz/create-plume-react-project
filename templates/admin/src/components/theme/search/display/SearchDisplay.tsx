import { PropsWithChildren } from 'react';
import scss from './search-display.module.scss';

export default function SearchDisplay({ children }: Readonly<PropsWithChildren<{}>>) {
  return <div className={scss.searchDisplay}>{children}</div>;
}
