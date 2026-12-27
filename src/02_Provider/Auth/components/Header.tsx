import { useAuth } from "../contexts/useAuth";

function Header() {
  const { user, logout } = useAuth();

  return (
    <header>
      {user ? (
        <>
          <span>ようこそ、{user.name}さん</span>
          <button onClick={logout}>ログアウト</button>
        </>
      ) : (
        <span>ログインしていません</span>
      )}
    </header>
  );
}

export default Header;