import classNames from '@lib/class-names/ClassNames';
import { IconType } from '@theme/IconType';
import { ComponentPropsWithoutRef } from 'react';
import scss from './icon.module.scss';

export type IconSize = 'xxsmall' | 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge' | 'xxlarge' | 'huge';
export type IconColor
  = 'primary'
    | 'secondary'
    | 'tertiary'
    | 'danger'
    | 'success'
    | 'muted'
    | 'dark'
    | 'white'
    | 'inherit';
export type IconStyle = 'filled' | 'outlined';
export type IconWeight = 'normal' | 'semi-bold' | 'bold';

export type IconProps = {
  icon: IconType,
  size?: IconSize,
  style?: IconStyle,
  color?: IconColor,
  weight?: IconWeight,
} & Omit<ComponentPropsWithoutRef<'span'>, 'color' | 'style' | 'children'>;

export default function Icon(
  {
    icon,
    size = 'medium',
    style = 'outlined',
    color = 'primary',
    weight = 'normal',
    className,
    ...rest
  }: Readonly<IconProps>,
) {
  const builtClassName: string = classNames(
    scss.icon,
    className,
    scss[`icon--${size}`],
    scss[`icon--${color}`],
    scss[`icon--${style}`],
    scss[`icon--${weight}`],
  );

  return (
    <span {...rest} className={builtClassName}>
      {icon}
    </span>
  );
}
