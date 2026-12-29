import classNames from '@lib/class-names/ClassNames';
import { ListHeadProps } from '@lib/plume-admin-theme/list/ListProps';

import scss from './list-head.module.scss';

export type ListHeadComponentProps = ListHeadProps & {
  loadingLabel?: string,
};

export default function ListHead(
  {
    title,
    isLoading,
    loadingLabel,
    className,
    children,
  }: Readonly<ListHeadComponentProps>,
) {
  const displayedTitle: string = isLoading ? (loadingLabel ?? title) : title;

  return (
    <header className={classNames(scss.listHead, className)}>
      <div className={scss.listHeadTitle}>
        <h2 className={scss.listHeadTitleHeading}>{displayedTitle}</h2>
      </div>
      {
        children
        && (
          <div className={scss.listHeadActions}>
            {children}
          </div>
        )
      }
    </header>
  );
}
