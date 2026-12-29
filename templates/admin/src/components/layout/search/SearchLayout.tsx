import { ActionsContainer } from '@theme/action/container/ActionContainer';
import DefaultListHead from '@components/features/list/DefaultListHead.tsx';
import DefaultList from '@components/features/list/DefaultList.tsx';
import { ListHeadProps, ListProps } from '@lib/plume-admin-theme/list/ListProps';
import PanelContent from '@theme/panel/PanelContent';
import { PropsWithChildren } from 'react';
import scss from './search-layout.module.scss';

export function SearchLayout({ children }: PropsWithChildren<{}>) {
  return <PanelContent className={scss.searchLayout}>{children}</PanelContent>;
}

export function SearchHead({ children }: PropsWithChildren<{}>) {
  return <div className={scss.searchHead}>{children}</div>;
}

export function SearchInput({ children }: PropsWithChildren<{}>) {
  return <div className={scss.searchInput}>{children}</div>;
}

export function SearchActions({ children }: PropsWithChildren<{}>) {
  return <ActionsContainer className={scss.searchActions} position="end">{children}</ActionsContainer>;
}

export function SearchDisplay({ children }: PropsWithChildren<{}>) {
  return <div className={scss.searchDisplay}>{children}</div>;
}

export function SearchDisplayFilters({ children }: PropsWithChildren<{}>) {
  return <div className={scss.searchFilters}>{children}</div>;
}

export function SearchResults({ children }: PropsWithChildren<{}>) {
  return <div className={scss.searchResults}>{children}</div>;
}

export function SearchResultsHead({
  title,
  children,
  isLoading,
}: Omit<ListHeadProps, 'className'>) {
  return (
    <DefaultListHead title={title} isLoading={isLoading} className={scss.searchResultsHead}>
      {children}
    </DefaultListHead>
  );
}

export function SearchResultsList({
  children,
  isEmpty,
  isLoading,
  showLoader,
  emptyStateLabel,
}: Omit<ListProps, 'className'>) {
  return (
    <DefaultList
      isEmpty={isEmpty}
      isLoading={isLoading}
      className={scss.searchResultsResults}
      showLoader={showLoader}
      emptyStateLabel={emptyStateLabel}
    >
      {children}
    </DefaultList>
  );
}

export function SearchResultsActions({ children }: PropsWithChildren<{}>) {
  return (
    <ActionsContainer className={scss.searchResultsActions}>
      {children}
    </ActionsContainer>
  );
}
