import {
  ActionButtonProps,
  ActionContainerProps,
  ActionLinkProps,
  ThemeStyle,
} from '@lib/plume-admin-theme/action/ActionProps';
import LegacyActionStyle from '@lib/plume-admin-theme/action/ActionStyle';
import { ActionColor, ActionStyle } from '@theme/action/ActionTypes';
import Button from '@theme/action/button/Button';
import { ActionsContainer } from '@theme/action/container/ActionContainer';
import Link from '@theme/action/link/Link';
import { ReactNode } from 'react';

function mapLegacyActionColor(style?: LegacyActionStyle): ActionColor {
  switch (style) {
    case LegacyActionStyle.SECONDARY:
      return 'secondary';
    case LegacyActionStyle.DANGER:
      return 'danger';
    case LegacyActionStyle.PRIMARY:
    default:
      return 'primary';
  }
}

function mapLegacyActionStyle(variant?: ThemeStyle): ActionStyle {
  return variant === 'outlined' ? 'outlined' : 'filled';
}

export function LegacyActionsContainer(
  {
    children,
    className,
    position,
    orientation,
  }: Readonly<ActionContainerProps>,
): ReactNode {
  return (
    <ActionsContainer className={className} position={position} orientation={orientation}>
      {children}
    </ActionsContainer>
  );
}

export function LegacyActionButton(
  {
    style,
    variant,
    icon,
    className,
    onClick,
    isLoading,
    children,
    disabled,
    dataTestId,
  }: Readonly<ActionButtonProps>,
): ReactNode {
  return (
    <Button
      className={className}
      color={mapLegacyActionColor(style)}
      style={mapLegacyActionStyle(variant)}
      icon={icon}
      onClick={onClick}
      isLoading={isLoading}
      disabled={disabled}
      dataTestId={dataTestId}
    >
      {children}
    </Button>
  );
}

export function LegacyActionLink(
  {
    style,
    variant,
    icon,
    className,
    disabled,
    children,
    dataTestId,
    linkTo,
    rel,
    target,
  }: Readonly<ActionLinkProps>,
): ReactNode {
  return (
    <Link
      className={className}
      color={mapLegacyActionColor(style)}
      style={mapLegacyActionStyle(variant)}
      icon={icon}
      disabled={disabled}
      dataTestId={dataTestId}
      href={linkTo.href}
      onClick={linkTo.onClick}
      rel={rel}
      target={target}
    >
      {children}
    </Link>
  );
}
