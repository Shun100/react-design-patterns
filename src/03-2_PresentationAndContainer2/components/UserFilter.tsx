import type { UserStatus } from "../types/User";

type Props = {
  status: UserStatus;
  onStatusChange: (status: UserStatus) => void;
};

function UserFilter({
  status,
  onStatusChange,
}: Props) {
  return (
    <select
      value={status}
      onChange={(e) =>
        onStatusChange(e.target.value as UserStatus)
      }
    >
      <option value="all">すべて</option>
      <option value="active">有効</option>
      <option value="inactive">無効</option>
    </select>
  );
}

export default UserFilter;