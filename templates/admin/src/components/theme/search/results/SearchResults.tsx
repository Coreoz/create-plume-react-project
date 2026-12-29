import { PropsWithChildren } from 'react';
import scss from './search-results.module.scss';

export default function SearchResults({ children }: Readonly<PropsWithChildren<{}>>) {
  return <div className={scss.searchResults}>{children}</div>;
}
