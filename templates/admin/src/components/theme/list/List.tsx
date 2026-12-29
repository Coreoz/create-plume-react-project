import classNames from '@lib/class-names/ClassNames';
import { ListProps } from '@lib/plume-admin-theme/list/ListProps';
import ListEmptyState from './ListEmptyState.tsx';
import ListItemLoader from './item/ListItemLoader.tsx';

import scss from './list.module.scss';

export type ListComponentProps = ListProps & {
  emptyStateLabel: string,
};

/**
 * This component handles the display of a loading list
 * - A loader is displayed when the elements are loading
 * - An empty state is displayed when no elements were found
 * - Otherwise, the elements are displayed through the {@param children}
 */
export default function List(
  {
    isEmpty,
    isLoading = false,
    showLoader = true,
    emptyStateLabel,
    className,
    children,
  }: Readonly<ListComponentProps>,
) {
  if (isLoading && showLoader) {
    return (
      <div className={classNames(scss.list, className)}>
        <ListItemLoader />
      </div>
    );
  }
  if (!isLoading && isEmpty) {
    return (
      <div className={classNames(scss.list, className)}>
        <ListEmptyState label={emptyStateLabel} />
      </div>
    );
  }
  return (
    <div className={classNames(scss.list, className)}>
      {children}
    </div>
  );
}
