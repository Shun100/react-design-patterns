import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./Home"
import ToggleTheme from "./02_Provider/ToggleTheme"
import AuthPage from "./02_Provider/Auth"
import UserPage from "./03_PresentationAndContainer/container/UsersPage"
import UserManagementPage from "./03-2_PresentationAndContainer2/UserManagementPage"
import Profile from "./04_ReactHooks/Profile"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/02-provider">
          <Route path="toggle-theme" element={<ToggleTheme />} />
          <Route path="auth" element={<AuthPage />} />
        </Route>
        <Route path="/03-presentation-and-container" element={<UserPage />} />
        <Route path="/03-presentation-and-container-02" element={<UserManagementPage />} />
        <Route path="/04-react-hooks" element={<Profile userId='U002' />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App