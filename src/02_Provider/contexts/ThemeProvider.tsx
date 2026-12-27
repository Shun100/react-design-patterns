/**
 * # Providerパターン
 *
 * ## 概要
 * コンポーネントツリー全体でグローバルデータを共有するためのパターン。
 *
 * ## 主な用途
 * - props drillingの問題を解決
 * - グローバルな状態管理
 * - テーマや認証情報など、多くのコンポーネントで必要とされるデータの共有
 */

import { useState } from "react";
import type { ReactNode } from "react";
import type { ThemeType, ThemeContextType } from "../types/types";
import ThemeContext from "./themeContext";

type ThemeProviderProps = {
  children: ReactNode;
  initialTheme?: ThemeType;
}

/**
 * この関数の責務
 * - Contextを公開する
 * - 具体的な処理を実装する
 */
function ThemeProvider({ children, initialTheme = 'light' }: ThemeProviderProps) {
  // テーマの状態管理
  const [theme, setTheme] = useState<ThemeType>(initialTheme);

  // テーマ切替処理を実装
  const toggleTheme = (): void => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const contextValue: ThemeContextType = { theme, toggleTheme }

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  )
};

export default ThemeProvider;
