import type { ReactNode } from "react";
import type { User } from "../../common/types/User";

/**
 * Presentational Component
 *
 * ユーザー一覧の表示を担当するコンポーネント。
 *
 * Container ComponentからPropsとして受け取ったユーザー情報をもとに、UIの描画のみを行う。
 *
 * データ取得や状態管理などのビジネスロジックは持たず、表示に関する責務に専念する。
 */
function UsersList({ users }: { users: User[] }): ReactNode {
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.username}</li>
      ))}
    </ul>
  );
}

export default UsersList;