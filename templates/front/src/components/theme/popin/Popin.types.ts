import { ButtonProps } from '@theme/action/button/Button';
import { ReactNode } from 'react';

export type BasePopinProps = {
  isOpen: boolean,
  onClose: () => void,
  children?: ReactNode,
  className?: string,
};

export type PopinProps = BasePopinProps & {
  title: string,
  subtitle?: string,
  closeLabel?: string,
};

export type PopinHeaderProps = {
  title: string,
  subtitle?: string,
  onClose?: () => void,
  closeLabel?: string,
  className?: string,
  children?: ReactNode,
};

export type PopinBodyProps = {
  children?: ReactNode,
  className?: string,
};

export type PopinFooterProps = {
  children?: ReactNode,
  className?: string,
};

export type PopinAction = {
  title: string,
  action: () => void,
  buttonProps?: Omit<ButtonProps, 'onClick' | 'children' | 'label'>,
};

export type ConfirmationPopInProps = {
  isOpen: boolean,
  title: string,
  message: ReactNode,
  onConfirm: PopinAction,
  onCancel: PopinAction,
};
