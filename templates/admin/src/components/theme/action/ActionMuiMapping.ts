import { ActionColor, ActionStyle } from '@theme/action/ActionTypes';

export type MuiActionVariant = 'contained' | 'outlined' | 'text';

export type MuiActionColor = 'primary' | 'secondary' | 'success' | 'error' | 'inherit';

const actionStyleToMuiVariantMap: Record<ActionStyle, MuiActionVariant> = {
  filled: 'contained',
  outlined: 'outlined',
  'outlined-transparent': 'outlined',
  'no-border': 'text',
  transparent: 'text',
};

const actionColorToMuiColorMap: Record<ActionColor, MuiActionColor> = {
  primary: 'primary',
  secondary: 'secondary',
  tertiary: 'inherit',
  danger: 'error',
  success: 'success',
  muted: 'inherit',
  dark: 'inherit',
  white: 'inherit',
};

export const actionStyleToMuiVariant = (style: ActionStyle = 'filled'): MuiActionVariant => (
  actionStyleToMuiVariantMap[style]
);

export const actionColorToMuiColor = (color: ActionColor = 'primary'): MuiActionColor => (
  actionColorToMuiColorMap[color]
);
