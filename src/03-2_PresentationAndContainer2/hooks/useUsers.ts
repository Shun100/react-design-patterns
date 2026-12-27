import { useCallback, useEffect, useState } from "react";
import type { User } from "../types/User";
import * as UserApi from "../api/UserApi";

function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ユーザー一覧取得
  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await UserApi.getAll();
      setUsers(data);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  // ユーザー削除
  const deleteUser = useCallback(async (id: number) => {
    try {
      await UserApi.deleteById(id);

      // 削除完了後、ローカルのStateを更新
      setUsers(prev => prev.filter(user => user.id !== id));

      return true;
    } catch (error) {
      setError(error instanceof Error ? error.message : "Unknown error");

      return false;
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return { users, loading, error, fetchUsers, deleteUser };
}

export default useUsers;