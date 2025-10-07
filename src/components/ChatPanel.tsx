"use client";
import { useState, useRef, useEffect } from "react";

export default function ChatPanel() {
  const [messages, setMessages] = useState<{ from: string; text: string }[]>([
    { from: "NVERA", text: "Welcome! Let's begin your interview." },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { from: "Candidate", text: input }]);
    setInput("");

    // Simulated AI response
    setTimeout(() => {
      setMessages((prev) => [...prev, { from: "NVERA", text: "Thank you, noted." }]);
    }, 800);
  };

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        height: "100%",
        backgroundColor: "#1f2937",
        borderRadius: "12px",
        padding: "12px",
      }}
    >
      <h3 style={{ marginBottom: "10px" }}>Chat Panel</h3>

      {/* Messages container */}
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          paddingRight: "5px",
          display: "flex",
          flexDirection: "column",
          gap: "6px",
        }}
      >
        {messages.map((msg, idx) => (
          <div
            key={idx}
            style={{
              textAlign: msg.from === "NVERA" ? "left" : "right",
              padding: "6px 10px",
              borderRadius: "8px",
              backgroundColor: msg.from === "NVERA" ? "#3b82f6" : "#1cc972",
              color: "white",
              maxWidth: "80%",
              alignSelf: msg.from === "NVERA" ? "flex-start" : "flex-end",
            }}
          >
            <strong>{msg.from}:</strong> {msg.text}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div style={{ display: "flex", gap: "6px", marginTop: "10px" }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your answer..."
          style={{
            flex: 1,
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            outline: "none",
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
        />
        <button
          className="primary"
          onClick={sendMessage}
          style={{ flexShrink: 0 }}
        >
          Send
        </button>
      </div>
    </div>
  );
}
