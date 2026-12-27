import { createContext } from 'react';
import type { AuthContextType } from './types';

// アプリ全体に共有するデータ 初期値はundefined
export const AuthContext = createContext<AuthContextType | undefined>(undefined);
