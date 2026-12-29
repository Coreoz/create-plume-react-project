import { ActionsContainer } from '@theme/action/container/ActionContainer';
import { PropsWithChildren } from 'react';
import scss from './search-actions.module.scss';

export default function SearchActions({ children }: Readonly<PropsWithChildren<{}>>) {
  return (
    <ActionsContainer className={scss.searchActions} position="end">
      {children}
    </ActionsContainer>
  );
}
