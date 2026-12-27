import ThemeProvider from "../contexts/ThemeProvider";
import ThemedButton from "../components/ThemedButton";

function ToggleTheme() {
  return (
    /**
     * ThemeProviderの中にThemeButtonを配置することで、
     * ThemeProviderがContextに実装した内容(テーマ切替処理の具象)をThemeButtonが参照できるようになる
     */
    <ThemeProvider>
      <div className="app">
        <h1>テーマの切り替え</h1>
        <ThemedButton />
      </div>
    </ThemeProvider>
  );
}

export default ToggleTheme;