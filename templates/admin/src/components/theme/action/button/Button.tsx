import { Button as MuiButton, CircularProgress, Icon, Tooltip } from '@mui/material';
import {
  actionLabelClassnames,
  actionLoadingProgressCircleClassnames,
  actionLoadingProgressClassnames,
  buildActionClassnames,
} from '@theme/action/ActionClassnames';
import { actionColorToMuiColor, actionStyleToMuiVariant } from '@theme/action/ActionMuiMapping';
import { ActionProps } from '@theme/action/ActionTypes';
import { ComponentProps, MouseEventHandler, ReactNode } from 'react';

export type ButtonProps = ActionProps & Omit<
  ComponentProps<typeof MuiButton>,
  'color' | 'style' | 'variant' | 'disabled' | 'children' | 'className'
>;

export default function Button(
  {
    label,
    children,
    className,
    disabled,
    icon,
    type,
    onClick,
    isLoading = false,
    decorations,
    shape,
    color,
    font,
    style,
    dataTestId,
    order,
    tooltip,
    ...rest
  }: Readonly<ButtonProps>,
) {
  const builtClassName: string = buildActionClassnames(
    {
      className,
      shape,
      color,
      style,
      decorations,
      disabled,
      isLoading,
      order,
      font,
    },
  );

  const content: ReactNode = label ?? children;
  const buttonType: ComponentProps<'button'>['type'] = type ?? (onClick ? 'button' : 'submit');

  const button: ReactNode = (
    <MuiButton
      {...rest}
      data-testid={dataTestId}
      type={buttonType}
      className={builtClassName}
      variant={actionStyleToMuiVariant(style)}
      color={actionColorToMuiColor(color)}
      disabled={disabled || isLoading}
      onClick={onClick as MouseEventHandler<HTMLButtonElement> | undefined}
      startIcon={icon && <Icon>{icon}</Icon>}
    >
      {
        !!content
        && (
          <span className={actionLabelClassnames(isLoading)}>{content}</span>
        )
      }
      {
        isLoading
        && (
          <span className={actionLoadingProgressClassnames()}>
            <CircularProgress
              className={actionLoadingProgressCircleClassnames()}
              size={20}
              color="inherit"
            />
          </span>
        )
      }
    </MuiButton>
  );

  if (tooltip) {
    return (
      <Tooltip title={tooltip}>
        {button}
      </Tooltip>
    );
  }

  return button;
}
