import { useEffect, useState } from 'react';
import type { User } from '../../common/types/User';
import { getAll } from '../../common/api/UserApi';

/**
 * Custom Hook
 *
 * ユーザー情報の取得と状態管理を担当するカスタムフック。
 *
 * APIとの通信を行い、取得したユーザー情報、ローディング状態、エラー状態を管理する。
 *
 * データ取得や状態管理のロジックをコンポーネントから分離することで、UIとロジックの関心事を分離する。
 *
 * Container Componentから呼び出して利用する。
 */
function useUsers(): {
  users: User[],
  loading: boolean,
  error: string | null
} {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async (): Promise<void> => {
      try {
        const response = await getAll();
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setUsers(data);
        setLoading(false);
      } catch (error) {
        setError(error instanceof Error ? error.message : 'Unknown error');
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return { users, loading, error };
};

export default useUsers;