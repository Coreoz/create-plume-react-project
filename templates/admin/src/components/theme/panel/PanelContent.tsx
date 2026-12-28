import classNames from '@lib/class-names/ClassNames';
import { PanelProps } from '@lib/plume-admin-theme/panel/PanelProps';
import scss from './panel.module.scss';

export default function PanelContent({ children, className }: Readonly<PanelProps>) {
  return (
    <div className={classNames(scss.panelContent, className)}>
      {children}
    </div>
  );
}
