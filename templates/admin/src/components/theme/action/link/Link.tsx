import { Button as MuiButton, Icon, Tooltip } from '@mui/material';
import { actionLabelClassnames, buildActionClassnames } from '@theme/action/ActionClassnames';
import { actionColorToMuiColor, actionStyleToMuiVariant } from '@theme/action/ActionMuiMapping';
import { ActionProps } from '@theme/action/ActionTypes';
import { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';

export type LinkProps<C extends ElementType = 'a'> = {
  component?: C,
} & Omit<ActionProps, 'isLoading'> & Omit<ComponentPropsWithoutRef<C>, 'color' | 'style'>;

export default function Link<C extends ElementType = 'a'>(
  {
    component,
    label,
    children,
    className,
    disabled,
    color,
    style,
    shape,
    decorations,
    font,
    order,
    icon,
    dataTestId,
    tooltip,
    ...rest
  }: Readonly<LinkProps<C>>,
) {
  const Component: ElementType = component ?? 'a';
  const builtClassName: string = buildActionClassnames(
    {
      className,
      shape,
      color,
      style,
      decorations,
      disabled,
      order,
      font,
    },
  );

  const content: ReactNode = label ?? children;

  const link: ReactNode = (
    <MuiButton
      {...rest}
      component={Component}
      data-testid={dataTestId}
      className={builtClassName}
      variant={actionStyleToMuiVariant(style)}
      color={actionColorToMuiColor(color)}
      disabled={disabled}
      startIcon={icon && <Icon>{icon}</Icon>}
    >
      {
        !!content
        && (
          <span className={actionLabelClassnames()}>{content}</span>
        )
      }
    </MuiButton>
  );

  if (tooltip) {
    return (
      <Tooltip title={tooltip}>
        {link}
      </Tooltip>
    );
  }

  return link;
}
