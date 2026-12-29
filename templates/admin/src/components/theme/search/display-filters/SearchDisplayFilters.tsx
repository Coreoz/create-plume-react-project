import { PropsWithChildren } from 'react';
import scss from './search-display-filters.module.scss';

export default function SearchDisplayFilters({ children }: Readonly<PropsWithChildren<{}>>) {
  return <div className={scss.searchDisplayFilters}>{children}</div>;
}
