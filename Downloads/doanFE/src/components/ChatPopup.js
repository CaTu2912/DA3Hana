import React, { useState, useEffect } from "react";
import { FaBars, FaMoon, FaSun } from "react-icons/fa";
import axios from "axios";
import "../assets/css/chatPopup.css";

const ChatApp = () => {
  const [messages, setMessages] = useState([
    { text: "Chào bạn! Tôi có thể giúp gì?", sender: "bot" },
  ]);
  const [input, setInput] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [conversations, setConversations] = useState([]);
  const [currentSessionId, setCurrentSessionId] = useState(null);
  const [isLoading, setIsLoading] = useState(false); // <-- thêm loading

  const suggestions = [
    "Lịch làm việc của bác sĩ",
    "Đặt lịch khám bệnh",
    "Chi phí khám bệnh",
    "Giờ làm việc cuối tuần",
  ];

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/chat")
      .then((res) => {
        if (Array.isArray(res.data)) {
          const chats = res.data.map((item, idx) => ({
            id: item.id || idx,
            title: item.title || `Cuộc trò chuyện #${idx + 1}`,
          }));
          setConversations(chats);
        }
      })
      .catch((err) => console.error("Lỗi tải lịch sử:", err));
  }, []);

  const handleSend = async (text) => {
    const content = text || input;
    if (!content.trim()) return;

    const newMessages = [...messages, { text: content, sender: "user" }];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true); // bắt đầu loading

    try {
      const res = await axios.post("http://localhost:3000/api/chat", {
        message: content,
      });

      const { reply, intent, diagnosis, specialty, doctors } = res.data;
      let botReply = reply || "Xin lỗi, tôi chưa hiểu câu hỏi của bạn.";

      if (diagnosis || specialty || doctors?.length) {
        botReply += `\n\n🔍 Chẩn đoán: ${diagnosis || "Không rõ"}\n🏥 Chuyên khoa: ${
          specialty || "Không rõ"
        }`;
        if (doctors?.length > 0) {
          const doctorList = doctors
            .map(
              (doc) =>
                `👨‍⚕️ ${doc.name} (${doc.specialty}) - ${doc.hospital}\nKinh nghiệm: ${doc.experience}`
            )
            .join("\n\n");
          botReply += `\n\n👩‍⚕️ Bác sĩ gợi ý:\n${doctorList}`;
        }
      }

      setMessages((prev) => [...prev, { text: botReply, sender: "bot" }]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        { text: "❌ Đã xảy ra lỗi khi gửi câu hỏi.", sender: "bot" },
      ]);
    } finally {
      setIsLoading(false); // kết thúc loading
    }
  };

  const loadConversationMessages = async (idSession) => {
    try {
      setCurrentSessionId(idSession);
      const res = await axios.get(
        `http://localhost:3000/api/conversations/${idSession}/messages`
      );
      if (Array.isArray(res.data)) {
        const formatted = res.data.map((msg) => ({
          text: msg.text || "",
          sender: msg.sender || "bot",
        }));
        setMessages(formatted);
      }
    } catch (err) {
      console.error("Lỗi tải tin nhắn:", err);
    }
  };

  return (
    <div className={`main-container ${isDarkMode ? "dark" : ""}`}>
      <div className="chat-area">
        <div className="chat-box">
          {messages.map((msg, index) => (
            <div key={index} className={`chat-message ${msg.sender}`}>
              {msg.text}
            </div>
          ))}
          {isLoading && (
            <div className="chat-message bot loading">
              Đang soạn phản hồi<span className="dot">.</span>
              <span className="dot">.</span>
              <span className="dot">.</span>
            </div>
          )}
        </div>

        <div className="suggestions">
          {suggestions.map((s, idx) => (
            <button key={idx} onClick={() => handleSend(s)}>
              {s}
            </button>
          ))}
        </div>

        <div className="chat-input">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Nhập tin nhắn..."
          />
          <button onClick={() => handleSend()}>Gửi</button>
        </div>
      </div>

      <div className={`sidebarr ${isSidebarCollapsed ? "collapsed" : ""}`}>
        <div className="sidebarr-header">
          {!isSidebarCollapsed && <h3>Lịch sử</h3>}
          <div className="sidebarr-buttons">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              style={{
                color: isDarkMode ? "white" : "black",
                background: "transparent",
                border: "none",
                fontSize: "18px",
                cursor: "pointer",
              }}
            >
              {isDarkMode ? <FaSun /> : <FaMoon />}
            </button>

            <button
              onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              style={{
                color: isDarkMode ? "white" : "black",
                background: "transparent",
                border: "none",
              }}
            >
              <FaBars />
            </button>
          </div>
        </div>

        {!isSidebarCollapsed && (
          <div className="conversation-list">
            {conversations.map((c) => (
              <div
                key={c.id}
                className={`conversation-item ${
                  currentSessionId === c.id ? "active" : ""
                }`}
                onClick={() => loadConversationMessages(c.id)}
              >
                {c.title}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatApp;
