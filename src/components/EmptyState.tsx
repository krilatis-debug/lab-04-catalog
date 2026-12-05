interface EmptyStateProps {
  message?: string;
}

export function EmptyState({ message = 'Нічого не знайдено' }: EmptyStateProps) {
  return <p role="status" className="empty">{message}</p>;
}