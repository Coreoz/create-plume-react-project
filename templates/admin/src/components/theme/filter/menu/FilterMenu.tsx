import { Icon, IconButton, Tooltip } from '@mui/material';
import { PropsWithChildren } from 'react';

import scss from './filter-menu.module.scss';

export type FilterMenuComponentProps = PropsWithChildren<{
  title: string,
  onResetFilters?: () => void,
  resetLabel: string,
}>;

type FilterResetButtonProps = {
  onReset: () => void,
  resetLabel: string,
};

function FilterResetButton(
  {
    onReset,
    resetLabel,
  }: Readonly<FilterResetButtonProps>,
) {
  return (
    <div className={scss.filterMenuResetButton}>
      <Tooltip title={resetLabel} placement="right">
        <IconButton className={scss.filterMenuResetButtonIcon} onClick={onReset}>
          <Icon>restart_alt</Icon>
        </IconButton>
      </Tooltip>
    </div>
  );
}

export function FilterMenuHead(
  { title, onResetFilters, resetLabel }: Readonly<Omit<FilterMenuComponentProps, 'children'>>,
) {
  return (
    <header className={scss.filterMenuHeader}>
      <h2 className={scss.filterMenuTitle}>{title}</h2>
      {
        onResetFilters
        && (
          <FilterResetButton onReset={onResetFilters} resetLabel={resetLabel} />
        )
      }
    </header>
  );
}

export default function FilterMenu(
  {
    title,
    onResetFilters,
    resetLabel,
    children,
  }: Readonly<FilterMenuComponentProps>,
) {
  return (
    <div className={scss.filterMenu}>
      <FilterMenuHead
        title={title}
        onResetFilters={onResetFilters}
        resetLabel={resetLabel}
      />
      <div className={scss.filterMenuFilters}>
        {children}
      </div>
    </div>
  );
}
