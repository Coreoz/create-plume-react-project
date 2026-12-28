import classNames from '@lib/class-names/ClassNames';
import { PanelContentElementProps } from '@lib/plume-admin-theme/panel/PanelProps';
import { Grid } from '@mui/material';
import scss from './panel.module.scss';

/**
 * Layout component that wraps a child, handling page disposition
 * @param children the wrapped component
 * @param columns number of columns displayed
 * @param className optional additional className
 */
export default function PanelContentElement(
  {
    children,
    columns,
    className,
  }: Readonly<PanelContentElementProps>,
) {
  return (
    <Grid
      className={classNames(scss.panelContentElement, className)}
      container
      columns={columns}
    >
      {children}
    </Grid>
  );
}
