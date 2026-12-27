import { useMemo, useState } from "react";

import useUsers from "../hooks/useUsers";

import UserSearch from "../components/UserSearch";
import UserFilter from "../components/UserFilter";
import UserList from "../components/UserList";
import Pagination from "../components/Pagination";

import type { UserStatus, SortOrder } from "../types/User";

const PAGE_SIZE = 5;

/**
 * Container Component
 * 
 * 今回の中心となるコンポーネント。
 * 
 * 複数のPresentational Componentを組み合わせて、データや状態を受け渡す。
 * - Custom Hookからユーザーデータを取得する。
 * - 検索・絞り込み・ソートの状態を管理する。
 * - ページネーションを計算する。
 * - 削除処理を制御する。
 * - Presentational Componentに必要なデータとイベントハンドラーを渡す。
 */
function UserManagementContainer() {
  // API通信・ユーザーデータの管理
  const {
    users,
    loading,
    error,
    deleteUser,
  } = useUsers();

  // 検索条件
  const [keyword, setKeyword] = useState("");

  // 絞り込み条件
  const [status, setStatus] = useState<UserStatus>("all");

  // ソート条件
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");

  // ページ番号
  const [currentPage, setCurrentPage] = useState(1);

  // 検索・絞り込み・ソート
  const filteredUsers = useMemo(() => {
    return users
      .filter((user) => {
        const searchTarget =
          `${user.username} ${user.email}`.toLowerCase();

        return searchTarget.includes(keyword.toLowerCase());
      })
      .filter((user) => {
        return status === "all" || user.status === status;
      })
      .sort((a, b) => {
        const result = a.username.localeCompare(b.username);

        return sortOrder === "asc" ? result : -result;
      });
  }, [users, keyword, status, sortOrder]);

  // ページネーション
  const totalPages = Math.max(
    1,
    Math.ceil(filteredUsers.length / PAGE_SIZE)
  );

  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  // 検索条件が変わったら1ページ目に戻す
  const handleKeywordChange = (value: string) => {
    setKeyword(value);
    setCurrentPage(1);
  };

  const handleStatusChange = (value: UserStatus) => {
    setStatus(value);
    setCurrentPage(1);
  };

  // 削除
  const handleDelete = async (id: number) => {
    if (!window.confirm("このユーザーを削除しますか？")) {
      return;
    }

    const success = await deleteUser(id);

    if (success && currentPage > 1) {
      // 削除によって現在のページが空になる場合に備える
      const remainingCount = filteredUsers.length - 1;

      if ((currentPage - 1) * PAGE_SIZE >= remainingCount) {
        setCurrentPage(currentPage - 1);
      }
    }
  };

  // ローディング・エラー表示
  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div>
      <h1>ユーザー管理</h1>

      <UserSearch
        keyword={keyword}
        onKeywordChange={handleKeywordChange}
      />

      <UserFilter
        status={status}
        onStatusChange={handleStatusChange}
      />

      <button
        onClick={() =>
          setSortOrder((prev) =>
            prev === "asc" ? "desc" : "asc"
          )
        }
      >
        ユーザー名でソート：
        {sortOrder === "asc" ? "昇順" : "降順"}
      </button>

      <UserList
        users={paginatedUsers}
        onDelete={handleDelete}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}

export default UserManagementContainer;