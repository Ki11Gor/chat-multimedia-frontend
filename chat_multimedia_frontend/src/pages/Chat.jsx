import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import api, { API_URL } from "../services/api.js";

const socket = io(API_URL);

function Chat() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [status, setStatus] = useState("");

  const loadMessages = async () => {
    try {
      const response = await api.get("/api/messages");
      setMessages(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      setStatus(error.response?.data?.message || "Не вдалося отримати повідомлення.");
    }
  };

  useEffect(() => {
    loadMessages();

    socket.on("receiveMessage", (message) => {
      setMessages((prevMessages) => [...prevMessages, message]);
    });

    return () => {
      socket.off("receiveMessage");
    };
  }, []);

 const sendMessage = async (event) => {
  event.preventDefault();

  if (!text.trim()) {
    return;
  }

  try {
    const response = await api.post("/api/messages", { text });

    setMessages((prevMessages) => [...prevMessages, response.data]);

    setText("");
    setStatus("Повідомлення надіслано.");
  } catch (error) {
    setStatus(error.response?.data?.message || "Не вдалося надіслати повідомлення.");
  }
};

  const uploadFile = async (event) => {
    event.preventDefault();

    if (!file) {
      setStatus("Оберіть файл для завантаження.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await api.post("/api/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setStatus(`Файл завантажено: ${response.data.filePath || response.data.path || "успішно"}`);
      setFile(null);
    } catch (error) {
      setStatus(error.response?.data?.message || "Не вдалося завантажити файл.");
    }
  };

  return (
    <section className="chat-layout">
      <div className="card chat-panel">
        <div className="chat-header">
          <div>
            <h2>Чат</h2>
            <p className="muted"></p>
          </div>

          <button className="secondary-button" onClick={loadMessages}>
            Оновити
          </button>
        </div>

        <div className="messages">
          {messages.length === 0 && <p className="empty">Повідомлень поки немає.</p>}

          {messages.map((message, index) => (
            <div className="message-bubble" key={message._id || index}>
              <div className="message-meta">
                {message.user?.username || message.sender?.username || "Користувач"}
              </div>
              <p>{message.text || message.message || "Без тексту"}</p>
            </div>
          ))}
        </div>

        <form className="message-form" onSubmit={sendMessage}>
          <input
            type="text"
            placeholder="Введіть повідомлення..."
            value={text}
            onChange={(event) => setText(event.target.value)}
          />

          <button type="submit">Надіслати</button>
        </form>
      </div>

      <aside className="card side-panel">
        <h3>Завантаження файлу</h3>
        <p className="muted">
        </p>

        <form onSubmit={uploadFile}>
          <input
            type="file"
              onChange={(event) => {
              const selectedFile = event.target.files[0];

              setFile(selectedFile);

              if (selectedFile && selectedFile.type.startsWith("image/")) {
               setPreview(URL.createObjectURL(selectedFile));
               } else {
                setPreview(null);
              }
              }}
          />

          <button type="submit">Завантажити</button>
            {preview && (
            <div className="image-preview">
            <img src={preview} alt="Попередній перегляд" />
            </div>
          )}
        </form>

        {status && <p className="message">{status}</p>}

        <div className="info-box">
          <h4></h4>
          <p></p>
          <p></p>
          <p></p>
          <p></p>
        </div>
      </aside>
    </section>
  );
}

export default Chat;
