import { useEffect, useRef } from "react";
import "./ChatArea.css";

function ChatArea({ messages, loading }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const copyText = (text) => {
    navigator.clipboard.writeText(text);
    alert("✅ Copied to clipboard!");
  };

  const downloadTxt = (text) => {
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ungal-ishtam-result.txt";
    a.click();
  };

  return (
    <div className="chat-area">
      {messages.map((msg, i) => (
        <div key={i} className={`message ${msg.type}`}>
          {msg.type === "ai" && (
            <div className="msg-avatar ai-avatar">UI</div>
          )}
          <div className="msg-bubble">
            {msg.type === "ai" && (
              <div className="msg-label">UNGAL ISHTAM AI</div>
            )}
            {msg.type === "user" && (
              <div className="msg-label">You</div>
            )}
            <pre className="msg-text">{msg.content}</pre>
            {msg.type === "ai" && (
              <div className="msg-actions">
                <button onClick={() => copyText(msg.content)}>
                  📋 Copy
                </button>
                <button onClick={() => downloadTxt(msg.content)}>
                  ⬇️ Download
                </button>
              </div>
            )}
          </div>
          {msg.type === "user" && (
            <div className="msg-avatar user-avatar">V</div>
          )}
        </div>
      ))}

      {loading && (
        <div className="message ai">
          <div className="msg-avatar ai-avatar">UI</div>
          <div className="msg-bubble">
            <div className="msg-label">UNGAL ISHTAM AI</div>
            <div className="typing">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
}

export default ChatArea;