import { PropsWithChildren } from 'react';
import scss from './search-input.module.scss';

export default function SearchInput({ children }: Readonly<PropsWithChildren<{}>>) {
  return <div className={scss.searchInput}>{children}</div>;
}
