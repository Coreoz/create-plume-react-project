import scss from './list.module.scss';

type EmptyStateProps = {
  label: string,
};

export default function ListEmptyState({ label }: Readonly<EmptyStateProps>) {
  return (
    <div className={scss.listEmpty}>
      <span>{label}</span>
    </div>
  );
}
