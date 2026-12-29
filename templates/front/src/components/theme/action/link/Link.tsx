import { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';
import { ActionProps } from '@theme/action/ActionTypes';
import {
  actionIconClassnames,
  actionLabelClassnames,
  buildActionClassnames,
} from '@theme/action/ActionClassnames';
import Icon from '@theme/icons/Icon';

export type LinkProps<C extends ElementType = 'a'> = { component?: C }
  & ActionProps
  & Omit<ComponentPropsWithoutRef<C>, 'color' | 'style'>;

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
    icon,
    font,
    order,
    tooltip,
    dataTestId,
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

  return (
    <Component
      {...rest}
      data-testid={dataTestId}
      title={tooltip}
      className={builtClassName}
    >
      {
        icon !== undefined && icon !== null
        && (
          <Icon
            icon={icon}
            color="inherit"
            className={actionIconClassnames()}
            aria-hidden="true"
          />
        )
      }
      {
        content !== undefined && content !== null
        && <span className={actionLabelClassnames()}>{content}</span>
      }
    </Component>
  );
}
