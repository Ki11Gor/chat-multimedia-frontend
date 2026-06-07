import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api.js";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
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
      const response = await api.post("/api/auth/register", formData);

      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
      }

      navigate("/chat");
    } catch (error) {
      setMessage(error.response?.data?.message || "Помилка реєстрації.");
    }
  };

  return (
    <section className="card auth-card">
      <h2>Реєстрація</h2>
      <p className="muted"></p>

      <form onSubmit={handleSubmit}>
        <label>Ім’я користувача</label>
        <input
          type="text"
          name="username"
          placeholder="Наприклад: grigoriy"
          value={formData.username}
          onChange={handleChange}
          required
        />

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

        <button type="submit">Зареєструватися</button>
      </form>

      {message && <p className="message">{message}</p>}

      <p className="muted">
        Вже маєш акаунт? <Link to="/login">Увійти</Link>
      </p>
    </section>
  );
}

export default Register;
