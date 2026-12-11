import type { User } from './types';

interface Props {
  user: User;
  onSelect: (id: number) => Promise<void>;
}

export function UserCard({ user, onSelect }: Props): JSX.Element {
  return (
    <button type="button" onClick={() => onSelect(user.id)}>
      {user.name}
    </button>
  );
}
