import { ComponentPropsWithoutRef, ReactNode } from 'react';
import { ActionProps } from '@theme/action/ActionTypes';
import {
  actionIconClassnames,
  actionLabelClassnames,
  buildActionClassnames,
} from '@theme/action/ActionClassnames';
import Icon from '@theme/icons/Icon';

export type ButtonProps = ActionProps & Omit<ComponentPropsWithoutRef<'button'>, 'color' | 'style'>;

export default function Button(
  {
    label,
    children,
    className,
    disabled,
    icon,
    type,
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
      order,
      font,
    },
  );

  const computeButtonType = (): 'button' | 'submit' | 'reset' => {
    if (type) {
      return type;
    }
    return rest.onClick ? 'button' : 'submit';
  };

  const content: ReactNode = label ?? children;

  return (
    <button
      {...rest}
      data-testid={dataTestId}
      title={tooltip}
      type={computeButtonType()}
      className={builtClassName}
      disabled={disabled}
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
    </button>
  );
}
