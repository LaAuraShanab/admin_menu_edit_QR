import { useState, useEffect } from "react";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";

export default function App() {
  const [authed, setAuthed] = useState(!!localStorage.getItem("token"));

  function handleLogin() {
    setAuthed(true);
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setAuthed(false);
  }

  return authed
    ? <DashboardPage onLogout={handleLogout} />
    : <LoginPage onLogin={handleLogin} />;
}
