import { ListProps } from '@lib/plume-admin-theme/list/ListProps';
import List from '@theme/list/List';
import scss from './search-results-list.module.scss';

type SearchResultsListProps = Omit<ListProps, 'className' | 'emptyStateLabel'> & {
  emptyStateLabel: string,
};

export default function SearchResultsList(
  {
    children,
    isEmpty,
    isLoading,
    showLoader,
    emptyStateLabel,
  }: Readonly<SearchResultsListProps>,
) {
  return (
    <List
      isEmpty={isEmpty}
      isLoading={isLoading}
      className={scss.searchResultsList}
      showLoader={showLoader}
      emptyStateLabel={emptyStateLabel}
    >
      {children}
    </List>
  );
}
