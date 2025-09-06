import { useState } from "react";

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  async function sendMessage(e) {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { role: "user", text: input };
    setMessages([...messages, userMsg]);
    setInput("");

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: input }),
    });

    const data = await res.json();
    const botMsg = { role: "bot", text: data.reply || "(error)" };
    setMessages([...messages, userMsg, botMsg]);
  }

  function clearHistory() {
    setMessages([]);
  }

  return (
    <div style={{ maxWidth: 600, margin: "20px auto", fontFamily: "sans-serif" }}>
      <h2>Chatbot</h2>
      <div
        style={{
          border: "1px solid #ccc",
          padding: "10px",
          height: "400px",
          overflowY: "auto",
          whiteSpace: "pre-wrap",
          marginBottom: "10px",
        }}
      >
        {messages.map((m, i) => (
          <div key={i}>
            <b>{m.role === "user" ? "You" : "Bot"}:</b>{" "}
            <span
              dangerouslySetInnerHTML={{
                __html: m.text.replace(/\*\*(.*?)\*\*/g, "<b>$1</b>"),
              }}
            />
          </div>
        ))}
      </div>
      <form onSubmit={sendMessage} style={{ display: "flex", gap: "5px" }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          style={{ flex: 1 }}
        />
        <button type="submit">Send</button>
      </form>
      <button onClick={clearHistory} style={{ marginTop: "5px" }}>
        Clear History
      </button>
    </div>
  );
}

