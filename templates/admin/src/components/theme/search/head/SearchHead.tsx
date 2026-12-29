import { PropsWithChildren } from 'react';
import scss from './search-head.module.scss';

export default function SearchHead({ children }: Readonly<PropsWithChildren<{}>>) {
  return <div className={scss.searchHead}>{children}</div>;
}
