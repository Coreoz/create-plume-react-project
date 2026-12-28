import classNames from '@lib/class-names/ClassNames';
import scss from './action.module.scss';
import { ActionDecoration, ActionStyleProps } from './ActionTypes';

export const buildActionClassnames = (
  {
    className,
    shape,
    color = 'primary',
    style = 'filled',
    decorations = [],
    font = 'main-font',
    disabled = false,
    order = 'normal',
  }: Readonly<ActionStyleProps>,
): string => classNames(
  scss.action,
  className,
  scss[`action--${color}`],
  scss[`action--${style}`],
  scss[`action--${font}`],
  scss[`action--${order}`],
  ...decorations.map((decoration: ActionDecoration): string => scss[`action--${decoration}`]),
  shape !== undefined ? scss[`action--${shape}`] : undefined,
  disabled ? scss['action--disabled'] : undefined,
);

export const actionLabelClassnames = (): string => classNames(
  scss.actionLabel,
);

export const actionIconClassnames = (): string => classNames(
  scss.actionIcon,
);
