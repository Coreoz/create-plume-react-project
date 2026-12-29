import { Paper } from '@mui/material';
import { PropsWithChildren } from 'react';

import scss from './filter-input-search.module.scss';

export type FilterInputSearchOptionsProps = PropsWithChildren<{}>;

function FilterInputSearchOptions({ children }: Readonly<FilterInputSearchOptionsProps>) {
  return (
    <Paper className={scss.filterInputSearchOptions}>
      {children}
    </Paper>
  );
}

export default FilterInputSearchOptions;
