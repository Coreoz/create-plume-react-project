import { IconType } from '@theme/IconType';
import { ReactNode } from 'react';

export type ActionColor
  = 'primary'
    | 'secondary'
    | 'tertiary'
    | 'danger'
    | 'success'
    | 'muted'
    | 'dark'
    | 'white';

export type ActionStyle
  = 'filled'
    | 'outlined'
    | 'outlined-transparent'
    | 'no-border'
    | 'transparent';

export type ActionShape
  = 'roundish'
    | 'squarish'
    | 'square'
    | 'circle';

export type ActionDecoration = 'underlined' | 'italic';

export type ActionFont = 'main-font' | 'secondary-font';

export type ActionOrder = 'inverted' | 'normal';

export type ActionStyleProps = {
  className?: string,
  shape?: ActionShape,
  color?: ActionColor,
  style?: ActionStyle,
  decorations?: ActionDecoration[],
  font?: ActionFont,
  disabled?: boolean,
  isLoading?: boolean,
  order?: ActionOrder,
};

export type ActionProps = ActionStyleProps & {
  dataTestId?: string,
  label?: ReactNode,
  children?: ReactNode,
  icon?: IconType,
  tooltip?: string,
};
