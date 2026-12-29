import { ListHeadProps } from '@lib/plume-admin-theme/list/ListProps';
import ListHead from '@theme/list/head/ListHead';
import scss from './search-results-head.module.scss';

type SearchResultsHeadProps = Omit<ListHeadProps, 'className'> & {
  loadingLabel: string,
};

export default function SearchResultsHead(
  {
    title,
    children,
    isLoading,
    loadingLabel,
  }: Readonly<SearchResultsHeadProps>,
) {
  return (
    <ListHead
      title={title}
      isLoading={isLoading}
      loadingLabel={loadingLabel}
      className={scss.searchResultsHead}
    >
      {children}
    </ListHead>
  );
}
