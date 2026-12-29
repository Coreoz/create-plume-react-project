import { ReactNode } from 'react';

export type BasePopinProps = {
  isOpen: boolean,
  onClose: () => void,
  children: ReactNode,
  className?: string,
};

export type PopinHeaderProps = {
  title: string,
  subtitle?: string,
  className?: string,
  children?: ReactNode,
};

export type PopinBodyProps = {
  children: ReactNode,
  className?: string,
};

export type PopinFooterProps = {
  children: ReactNode,
  className?: string,
};
