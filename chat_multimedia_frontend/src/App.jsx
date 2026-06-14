import { useState } from "react";
import { Routes, Route, Navigate, Link, useNavigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Chat from "./pages/Chat.jsx";

function App() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [darkMode, setDarkMode] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <header className="navbar">
        <div>
          <h1>Chat Multimedia</h1>
          <p></p>
        </div>

        <nav>
            {!token && <Link to="/login">Вхід</Link>}
            {!token && <Link to="/register">Реєстрація</Link>}
            {token && <Link to="/chat">Чат</Link>}

          <button
            className="theme-button"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀️ Світла" : "🌙 Темна"}
          </button>

          {token && (
            <button className="small-button" onClick={logout}>
             Вийти
            </button>
          )}
          </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Navigate to={token ? "/chat" : "/login"} />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/chat" element={token ? <Chat /> : <Navigate to="/login" />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
