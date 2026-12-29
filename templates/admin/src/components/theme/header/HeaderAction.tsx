import classNames from '@lib/class-names/ClassNames';
import { cloneElement, isValidElement, PropsWithChildren, ReactElement, ReactNode } from 'react';
import scss from './header.module.scss';

type HeaderActionControlProps = {
  className?: string,
};

export type HeaderActionProps = PropsWithChildren<{
  className?: string,
  circle?: boolean,
}>;

export default function HeaderAction(
  {
    children,
    className,
    circle = false,
  }: Readonly<HeaderActionProps>,
) {
  const controlClassName: string = classNames(
    scss.headerActionControl,
    circle ? scss.headerActionControlCircle : undefined,
  );

  const content: ReactNode = isValidElement<HeaderActionControlProps>(children)
    ? cloneElement(
      children as ReactElement<HeaderActionControlProps>,
      {
        className: classNames(children.props.className, controlClassName),
      },
    )
    : children;

  return (
    <div className={classNames(scss.headerAction, className)}>
      {content}
    </div>
  );
}
