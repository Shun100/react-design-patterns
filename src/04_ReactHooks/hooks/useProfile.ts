import { useState, useEffect } from 'react';
import type { User } from '../../common/types/User';
import { getById } from '../../common/api/UserApi';

// カスタムフック
function useProfile(userId: string): {
  user: User | undefined,
  loading: boolean,
  error: string | null
} {
  const [user, setUser] = useState<User | undefined>(undefined);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadUser = async (): Promise<void> => {
      try {
        setLoading(true);

        // 初期化
        setUser(undefined);
        setError(null);

        const res = await getById(userId);
        const user = await res.json();
        setUser(user);
        setError(user ? null : 'ユーザーが存在しません');
      } catch (error) {
        setError(error instanceof Error ? error.message : 'Unknown error occurred');
        setUser(undefined);
      } finally {
        setLoading(false);
      }
    }

    loadUser();

    // クリーンアップ関数
    return () => {
      // コンポーネントアンマウント時の処理
    }
  }, [userId]);

  return { user, loading, error };
}

export default useProfile;