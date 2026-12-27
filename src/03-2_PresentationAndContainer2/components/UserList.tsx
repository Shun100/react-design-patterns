import type { User } from "../types/User";

type Props = {
  users: User[];
  onDelete: (id: number) => void;
};

/**
 * Presentational Component
 * 
 * ユーザー一覧の描画「のみ」を担当する。
 * 
 * ここで注目したいのは、削除処理。
 * 本コンポーネント自身は削除APIを呼び出さない。
 * `onDelete`というコールバックをPropsで受け取り、削除処理が発生したことをContainerに通知する。
 */
function UserList({ users, onDelete }: Props) {
  if (users.length === 0) {
    return <p>ユーザーが見つかりません。</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>ユーザー名</th>
          <th>メールアドレス</th>
          <th>ステータス</th>
          <th>操作</th>
        </tr>
      </thead>

      <tbody>
        {users.map((user) => (
          <tr key={user.id}>
            <td>{user.username}</td>
            <td>{user.email}</td>
            <td>
              {user.status === "active" ? "有効" : "無効"}
            </td>
            <td>
              <button onClick={() => onDelete(user.id)}>
                削除
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default UserList;