import { HeadingLevel, PanelTitleProps } from '@lib/plume-admin-theme/panel/PanelProps';
import { Icon, IconButton } from '@mui/material';
import scss from './panel-title.module.scss';

export default function PanelTitle(
  {
    children,
    level = 'h1',
    backRoute,
  }: Readonly<PanelTitleProps>,
) {
  const Level: HeadingLevel = level;
  return (
    <div className={scss.panelTitle}>
      {
        backRoute
        && (
          <IconButton
            className={scss.panelTitleBackButton}
            component="a"
            href={backRoute.href}
            onClick={backRoute.onClick}
          >
            <Icon>arrow_back</Icon>
          </IconButton>
        )
      }
      <Level className={scss.panelTitleHeading}>
        {children}
      </Level>
    </div>
  );
}
