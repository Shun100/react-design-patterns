import { useState, type ReactNode } from 'react';
import type { User, AuthContextType } from './types';
import { AuthContext } from './AuthContext';

type AuthProviderProps = { children: ReactNode };

/**
 * ログインユーザー情報、ログイン処理、ログアウト処理のContextを作成し、子コンポーネントに共有する。
 * @param children: { ReactNode } - 子コンポーネント
 * @returns { ReactNode } - AuthContextProvider
 */
export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);

  const login = (user: User): void => setUser(user);
  const logout = (): void => setUser(null);

  const value: AuthContextType = { user, login, logout };

  return (
    <AuthContext value={value}>
      {children}
    </AuthContext>
  );
}