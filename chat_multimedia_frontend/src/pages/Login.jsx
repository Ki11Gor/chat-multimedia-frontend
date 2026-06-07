import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api.js";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    try {
      const response = await api.post("/api/auth/login", formData);

      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
        navigate("/chat");
      } else {
        setMessage("Токен не отримано від сервера.");
      }
    } catch (error) {
      setMessage(error.response?.data?.message || "Помилка авторизації.");
    }
  };

  return (
    <section className="card auth-card">
      <h2>Авторизація</h2>
      <p className="muted"></p>

      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="example@gmail.com"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label>Пароль</label>
        <input
          type="password"
          name="password"
          placeholder="123456"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="submit">Увійти</button>
      </form>

      {message && <p className="message">{message}</p>}

      <p className="muted">
        Немає акаунта? <Link to="/register">Зареєструватися</Link>
      </p>
    </section>
  );
}

export default Login;
