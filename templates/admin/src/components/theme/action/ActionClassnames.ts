import classNames from '@lib/class-names/ClassNames';
import { ActionDecoration, ActionStyleProps } from '@theme/action/ActionTypes';
import scss from './action.module.scss';

export const buildActionClassnames = (
  {
    className,
    shape,
    color = 'primary',
    style = 'filled',
    decorations = [],
    font = 'main-font',
    disabled = false,
    isLoading = false,
    order = 'normal',
  }: Readonly<ActionStyleProps>,
): string => classNames(
  scss.action,
  className,
  scss[`action--${color}`],
  scss[`action--${style}`],
  scss[`action--${font}`],
  scss[`action--${order}`],
  ...decorations.map((decoration: ActionDecoration) => scss[`action--${decoration}`]),
  shape ? scss[`action--${shape}`] : undefined,
  {
    [scss['action--disabled']]: disabled,
    [scss['action--loading']]: isLoading,
  },
);

export const actionLabelClassnames = (isLoading: boolean = false): string => classNames(
  scss['action__label'],
  {
    [scss['action__label--loading']]: isLoading,
  },
);

export const actionLoadingProgressClassnames = (): string => classNames(
  scss['action__loading-progress'],
);

export const actionLoadingProgressCircleClassnames = (): string => classNames(
  scss['action__loading-progress-circle'],
);
