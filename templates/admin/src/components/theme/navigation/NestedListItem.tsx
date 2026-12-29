import classNames from '@lib/class-names/ClassNames';
import useToggle from '@lib/react-hook-toggle/ReactHookToggle';
import {
  Collapse,
  Icon,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import { IconType } from '@theme/IconType';
import { ReactNode } from 'react';
import scss from './nested-list-item.module.scss';

export type NestedListItemProps = {
  icon?: IconType,
  opened?: boolean,
  label: string,
  drawerOpen: boolean,
  children?: ReactNode,
};

export default function NestedListItem(
  {
    icon,
    label,
    opened,
    children,
    drawerOpen,
  }: Readonly<NestedListItemProps>,
) {
  const [isItemOpened, toggleItemOpening] = useToggle(opened ?? true);

  return (
    <>
      <ListItem
        component="a"
        onClick={toggleItemOpening}
        className={
          classNames(
            scss.nestedListItem,
            drawerOpen ? undefined : scss.nestedListItemClosed,
          )
        }
      >
        {
          icon
          && (
            <ListItemIcon className={scss.nestedListItemIcon}>
              <Icon fontSize="large" className={scss.nestedListItemIconGlyph}>{icon}</Icon>
            </ListItemIcon>
          )
        }
        {
          drawerOpen
          && (
            <>
              <ListItemText
                className={scss.nestedListItemText}
                slotProps={{ primary: { className: scss.nestedListItemTextPrimary } }}
                primary={label}
              />
              <Icon className={scss.nestedListItemExpandIcon}>
                {isItemOpened ? 'expand_less' : 'expand_more'}
              </Icon>
            </>
          )
        }
      </ListItem>
      <Collapse in={drawerOpen && isItemOpened} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
          {children}
        </List>
      </Collapse>
    </>
  );
}
