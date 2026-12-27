import Header from "./components/Header";
import Profile from "./components/Profile";
import { AuthProvider } from "./contexts/AuthProvider";

function AuthPage() {
  return (
    <AuthProvider>
      <div>
        <Header />
        <main>
          <Profile />
        </main>
      </div>
    </AuthProvider>
  );
}

export default AuthPage;