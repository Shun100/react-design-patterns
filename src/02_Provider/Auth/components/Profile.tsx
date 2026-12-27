import { useAuth } from "../contexts/useAuth";

function Profile() {
  const { user, login } = useAuth();

  // 未ログイン
  if (!user) {
    const handleLogin = () => {
      login({ id: 1, name: "Alice", email: "alice123@example.com" });
    };

    return (
      <div>
        <p>ログインしてください。</p>
        <button onClick={handleLogin}>ログイン</button>
      </div>
    );
  }

  // ログイン済み
  return (
    <section>
      <h2>プロフィール</h2>
      <p>ID: {user.id}</p>
      <p>名前: {user.name}</p>
      <p>メールアドレス: {user.email}</p>
    </section>
  );
}

export default Profile;