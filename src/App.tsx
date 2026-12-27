import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./Home"
import ToggleTheme from "./02_Provider/pages/ToggleTheme"
import UserPage from "./03_PresentationAndContainer/container/UsersPage"
import UserManagementPage from "./03-2_PresentationAndContainer2/UserManagementPage"
import Profile from "./04_ReactHooks/Profile"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/02-provider" element={<ToggleTheme />} />
        <Route path="/03-presentation-and-container" element={<UserPage />} />
        <Route path="/03-presentation-and-container-02" element={<UserManagementPage />} />
        <Route path="/04-react-hooks" element={<Profile userId='U002' />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App