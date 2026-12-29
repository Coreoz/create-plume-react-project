import classNames from '@lib/class-names/ClassNames';
import { ListItemAction, ListItemProps } from '@lib/plume-admin-theme/list/ListProps';
import { ActionsContainer } from '@theme/action/container/ActionContainer';
import { Icon, IconButton } from '@mui/material';

import scss from './list-item.module.scss';

function ListItem(
  {
    className,
    onClick,
    actions = [],
    children,
  }: Readonly<ListItemProps>,
) {
  return (
    <div
      aria-hidden="true"
      className={classNames(scss.listItem, className, { [scss.listItemClickable]: !!onClick })}
      onClick={() => onClick?.()}
      role={onClick ? 'button' : 'presentation'}
    >
      {children}
      {
        (actions?.length > 0)
        && (
          <ActionsContainer className={scss.listItemActions} position="end">
            {
              actions.map((action: ListItemAction) => (
                <IconButton
                  key={action.label}
                  title={action.label}
                  onClick={(event: React.MouseEvent<HTMLButtonElement> | undefined) => {
                    event?.stopPropagation();
                    action.onClick();
                  }}
                >
                  <Icon>{action.icon}</Icon>
                </IconButton>
              ))
            }
          </ActionsContainer>
        )
      }
    </div>
  );
}

export default ListItem;
