
import { useState, useRef, useEffect } from 'react';

export default function Home() {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const logRef = useRef(null);

  const toggleChat = () => setChatOpen(prev => !prev);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMessage = { sender: "Tu", text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput("");

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input }),
    });
    const data = await res.json();
    const botMessage = { sender: "JKR", text: data.reply };
    setMessages(prev => [...prev, botMessage]);
  };

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <>
      <button onClick={toggleChat} style={{
        position: "fixed", bottom: "20px", right: "20px",
        width: "60px", height: "60px", borderRadius: "50%",
        backgroundColor: "#ffd700", border: "none", fontSize: "30px",
        boxShadow: "0 4px 16px rgba(0,0,0,0.3)", zIndex: 10000, cursor: "pointer"
      }}>💬</button>

      {chatOpen && (
        <div style={{
          position: "fixed", bottom: "90px", right: "20px",
          width: "350px", height: "500px", backgroundColor: "#fff",
          borderRadius: "12px", boxShadow: "0 4px 16px rgba(0,0,0,0.3)",
          display: "flex", flexDirection: "column", zIndex: 9999
        }}>
          <div ref={logRef} style={{ flex: 1, overflowY: "auto", padding: "10px" }}>
            {messages.map((msg, i) => (
              <div key={i}><strong>{msg.sender}:</strong> {msg.text}</div>
            ))}
          </div>
          <div style={{ display: "flex", borderTop: "1px solid #ccc" }}>
            <input value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              placeholder="Uzdod jautājumu..." style={{
                flex: 1, padding: "10px", border: "none", fontSize: "14px"
              }} />
            <button onClick={sendMessage} style={{
              padding: "10px 15px", backgroundColor: "#ffd700", border: "none", cursor: "pointer"
            }}>Sūtīt</button>
          </div>
        </div>
      )}
    </>
  );
}
