import classNames from '@lib/class-names/ClassNames';
import {
  Icon,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import { IconType } from '@theme/IconType';
import { Link } from 'type-route';
import scss from './link-list-item.module.scss';

export type LinkListItemProps = {
  icon: IconType,
  label: string,
  link: Link,
  active?: boolean,
  drawerOpen: boolean,
  nested?: boolean,
};

export default function LinkListItem(
  {
    icon,
    label,
    link,
    active = false,
    drawerOpen,
    nested = false,
  }: Readonly<LinkListItemProps>,
) {
  return (
    <ListItemButton
      component="a"
      href={link.href}
      onClick={link.onClick}
      className={
        classNames(
          scss.linkListItem,
          drawerOpen ? undefined : scss.linkListItemClosed,
          nested ? scss.linkListItemNested : undefined,
          active ? scss.linkListItemActive : undefined,
        )
      }
    >
      <ListItemIcon className={scss.linkListItemIcon}>
        <Icon fontSize="large" className={scss.linkListItemIconGlyph}>{icon}</Icon>
      </ListItemIcon>
      {
        drawerOpen
        && (
          <ListItemText
            className={scss.linkListItemText}
            slotProps={{ primary: { className: scss.linkListItemTextPrimary } }}
            primary={label}
          />
        )
      }
    </ListItemButton>
  );
}
