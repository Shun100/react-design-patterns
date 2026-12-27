import { createContext } from "react";
import type { ThemeContextType } from "../types/types";

/**
 * コンポーネントを超えてグローバルに共有したい情報
 * - テーマ情報
 * - テーマ切替処理
 */
const ThemeContext = createContext<ThemeContextType>({
  theme: 'light',
  toggleTheme: () => console.error('処理が実装されていません'), // ダミー関数
});

export default ThemeContext;