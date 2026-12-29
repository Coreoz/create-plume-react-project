import { Icon, Tooltip } from '@mui/material';
import { PropsWithChildren } from 'react';

import scss from './filter.module.scss';

export type FilterComponentProps = PropsWithChildren<{
  title: string,
  info?: string,
}>;

export default function Filter(
  {
    title,
    info,
    children,
  }: Readonly<FilterComponentProps>,
) {
  return (
    <div className={scss.filter}>
      <span className={scss.filterTitle}>
        {title}
        {
          info && (
            <Tooltip title={info} placement="top">
              <Icon>info</Icon>
            </Tooltip>
          )
        }
      </span>
      {children}
    </div>
  );
}
