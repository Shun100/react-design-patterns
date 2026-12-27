import type { ReactNode } from "react";
import useUsers from "../hooks/useUsers";
import UsersList from "../presentation/UsersList";

/**
 * Container Component
 *
 * ユーザー一覧画面の制御を担当するコンポーネント。
 *
 * Custom HookであるuseUsersを利用してユーザー情報と各種状態を取得し、状態に応じた表示の切り替えを行う。
 *
 * 取得したユーザー情報をPresentational ComponentであるUsersListにPropsとして渡すことで、
 * データ取得・状態管理とUIの描画を分離する。
 *
 * ルーティングなど、外部からユーザー一覧画面を利用する際のエントリーポイントとして機能する。
 */
function UserPage(): ReactNode {
  const { users, loading, error } = useUsers();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return <UsersList users={users} />;
}

export default UserPage;