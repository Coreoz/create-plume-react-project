import classNames from '@lib/class-names/ClassNames';
import { PanelContentElementColumnProps } from '@lib/plume-admin-theme/panel/PanelProps';
import { Grid } from '@mui/material';
import scss from './panel.module.scss';

/**
 * Layout component that must be inside a {@link PanelContentElement} or itself, handling page disposition
 * @param width the width of the column, it depends on the number of columns available
 * @param children the wrapped component
 * @param className optional additional className
 */
export default function PanelContentElementColumn(
  {
    width,
    children,
    className,
  }: Readonly<PanelContentElementColumnProps>,
) {
  return (
    <Grid
      size={width}
      className={classNames(scss.panelContentElementColumn, className)}
    >
      {children}
    </Grid>
  );
}
