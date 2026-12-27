// テーマの型定義
export type ThemeType = 'light' | 'dark';

// コンテキスト値の型定義
export type ThemeContextType = {
  theme: ThemeType;
  toggleTheme: () => void;
};