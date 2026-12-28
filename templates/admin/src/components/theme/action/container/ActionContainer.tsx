import classNames from '@lib/class-names/ClassNames';
import { PropsWithChildren } from 'react';
import scss from './actions-container.module.scss';

export type ActionsPosition = 'start' | 'center' | 'end';
export type ActionsOrientation = 'column' | 'row';
export type ActionsSizing = 'default' | 'fit-content';
export type ActionsAlignment = 'align-stretch';

export type ActionContainerProps = PropsWithChildren<{
  className?: string,
  position?: ActionsPosition,
  orientation?: ActionsOrientation,
  sizing?: ActionsSizing,
  alignment?: ActionsAlignment,
}>;

export function ActionsContainer(
  {
    children,
    className,
    position = 'center',
    orientation = 'row',
    sizing = 'default',
    alignment,
  }: Readonly<ActionContainerProps>,
) {
  return (
    <div className={classNames(scss['actions-container'], className)}>
      <div
        className={
          classNames(
            scss['actions-container__content'],
            scss[`actions-container__content--${position}`],
            scss[`actions-container__content--${orientation}`],
            scss[`actions-container__content--${sizing}`],
            alignment ? scss[`actions-container__content--${alignment}`] : undefined,
          )
        }
      >
        {children}
      </div>
    </div>
  );
}
