import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import axios from "axios";
import SplashScreen from "./components/SplashScreen";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import ChatArea from "./components/ChatArea";
import InputBox from "./components/InputBox";
import WelcomeScreen from "./components/WelcomeScreen";
import "./App.css";

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(false);
  const [activeId, setActiveId] = useState(null);
  const [conversations, setConversations] = useState(() => {
    const saved = localStorage.getItem("ungal-ishtam-conversations");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem("ungal-ishtam-conversations", JSON.stringify(conversations));
  }, [conversations]);

  const activeConversation = conversations.find((c) => c.id === activeId);

  const handleNewChat = () => setActiveId(null);

  const handleGenerate = async (productName, features) => {
    let convId = activeId;

    if (!convId) {
      convId = uuidv4();
      const newConv = {
        id: convId,
        title: productName,
        timestamp: new Date().toISOString(),
        messages: [],
      };
      setConversations((prev) => [newConv, ...prev]);
      setActiveId(convId);
    }

    const userMsg = {
      type: "user",
      content: `Product: ${productName}\n\nFeatures:\n${features}`,
      timestamp: new Date().toISOString(),
    };

    setConversations((prev) =>
      prev.map((c) =>
        c.id === convId
          ? { ...c, messages: [...c.messages, userMsg] }
          : c
      )
    );

    setLoading(true);

    try {
      const response = await axios.post("http://localhost:8000/generate", {
        product_name: productName,
        features: features,
      });

      const aiMsg = {
        type: "ai",
        content: response.data.result,
        timestamp: new Date().toISOString(),
      };

      setConversations((prev) =>
        prev.map((c) =>
          c.id === convId
            ? { ...c, messages: [...c.messages, aiMsg] }
            : c
        )
      );
    } catch {
      const errMsg = {
        type: "ai",
        content: "❌ Error! Make sure backend is running on port 8000.",
        timestamp: new Date().toISOString(),
      };
      setConversations((prev) =>
        prev.map((c) =>
          c.id === convId
            ? { ...c, messages: [...c.messages, errMsg] }
            : c
        )
      );
    }

    setLoading(false);
  };

  const handleDelete = (id) => {
    setConversations((prev) => prev.filter((c) => c.id !== id));
    if (activeId === id) setActiveId(null);
  };

  const handleRename = (id, newTitle) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, title: newTitle } : c))
    );
  };

  if (showSplash) return <SplashScreen />;

  return (
    <div className={`app ${sidebarOpen ? "sidebar-open" : "sidebar-closed"}`}>
      <Sidebar
        conversations={conversations}
        activeId={activeId}
        onSelect={setActiveId}
        onNewChat={handleNewChat}
        onDelete={handleDelete}
        onRename={handleRename}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />
      <div className="main">
        <Header
          sidebarOpen={sidebarOpen}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />
        <div className="content">
          {!activeConversation ? (
            <WelcomeScreen />
          ) : (
            <ChatArea
              messages={activeConversation.messages}
              loading={loading}
            />
          )}
        </div>
        <InputBox onGenerate={handleGenerate} loading={loading} />
      </div>
    </div>
  );
}

export default App;