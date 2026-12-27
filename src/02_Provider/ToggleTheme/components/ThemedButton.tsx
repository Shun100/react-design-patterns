import { useContext } from "react";
import ThemeContext from "../contexts/themeContext";

type ButtonStyle = {
  backgroundColor: string;
  color: string;
  padding: string;
  border: string;
  borderRadius: string;
};

function ThemedButton() {
  /**
   * コンテキスト取得
   * toggleThemeはContext内で定義時点ではダミー関数で、ThemeProviderが実際の処理を実装している。
   * そのため、本コンポーネントをThemeProviderの内側に配置することで、実装された処理を参照できるようになる。
   */
  const { theme, toggleTheme } = useContext(ThemeContext);

  // テーマに基づいたスタイルの作成
  const buttonStyle: ButtonStyle = {
    backgroundColor: theme === 'light' ? '#fff' : "#333",
    color: theme === 'light' ? '#333' : '#fff',
    padding: '10px 15px',
    border: `1px solid ${theme === 'light' ? '#333' : '#fff'}`,
    borderRadius: '4px'
  };

  return (
    <button onClick={toggleTheme} style={buttonStyle}>
      {theme === 'light' ? 'ダークモードに切り替え' : 'ライトモードの切り替え'}
    </button>
  );
}

export default ThemedButton;
