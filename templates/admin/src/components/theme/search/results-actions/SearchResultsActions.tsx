import { ActionsContainer } from '@theme/action/container/ActionContainer';
import { PropsWithChildren } from 'react';
import scss from './search-results-actions.module.scss';

export default function SearchResultsActions({ children }: Readonly<PropsWithChildren<{}>>) {
  return (
    <ActionsContainer className={scss.searchResultsActions}>
      {children}
    </ActionsContainer>
  );
}
