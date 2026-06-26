import { useState } from "react";
import "./Sidebar.css";
import ProfileModal from "./ProfileModal";

function Sidebar({ conversations, activeId, onSelect, onNewChat, onDelete, onRename, isOpen, onToggle }) {
  const [renamingId, setRenamingId] = useState(null);
  const [renameVal, setRenameVal] = useState("");
  const [showProfile, setShowProfile] = useState(false);

  const startRename = (conv) => {
    setRenamingId(conv.id);
    setRenameVal(conv.title);
  };

  const submitRename = (id) => {
    if (renameVal.trim()) onRename(id, renameVal.trim());
    setRenamingId(null);
  };

  return (
    <>
      <div className={`sidebar ${isOpen ? "open" : "closed"}`}>
        <div className="sidebar-header">
          <div className="brand">
            <div className="brand-logo">UI</div>
            {isOpen && <span className="brand-name">Ungal Ishtam</span>}
          </div>
          <button className="toggle-btn" onClick={onToggle} title="Close sidebar">
            ☰
          </button>
        </div>

        <button className="new-chat-btn" onClick={onNewChat}>
          <span>✏️</span>
          {isOpen && <span>New Generation</span>}
        </button>

        <div className="sidebar-nav">
          {isOpen && (
            <>
              <div className="nav-item">🔍 Search generations</div>
              <div className="nav-item">📚 Library</div>
              <div className="nav-item">📁 Projects</div>
            </>
          )}
        </div>

        <div className="sidebar-history">
          {isOpen && conversations.length > 0 && (
            <p className="history-label">Recents</p>
          )}
          {conversations.map((conv) => (
            <div
              key={conv.id}
              className={`history-item ${activeId === conv.id ? "active" : ""}`}
              onClick={() => onSelect(conv.id)}
            >
              {renamingId === conv.id ? (
                <input
                  className="rename-input"
                  value={renameVal}
                  onChange={(e) => setRenameVal(e.target.value)}
                  onBlur={() => submitRename(conv.id)}
                  onKeyDown={(e) => e.key === "Enter" && submitRename(conv.id)}
                  autoFocus
                  onClick={(e) => e.stopPropagation()}
                />
              ) : (
                <>
                  {isOpen && (
                    <>
                      <span className="history-title">{conv.title}</span>
                      <div className="history-actions">
                        <button title="Rename" onClick={(e) => { e.stopPropagation(); startRename(conv); }}>✏️</button>
                        <button title="Delete" onClick={(e) => { e.stopPropagation(); onDelete(conv.id); }}>🗑️</button>
                      </div>
                    </>
                  )}
                </>
              )}
            </div>
          ))}
        </div>

        <div className="sidebar-footer">
          <div className="user-profile" onClick={() => setShowProfile(true)}>
            <div className="user-avatar">V</div>
            {isOpen && (
              <div className="user-info">
                <span className="user-name">Vishvajit S</span>
                <span className="user-plan">Go →</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {showProfile && <ProfileModal onClose={() => setShowProfile(false)} />}
    </>
  );
}

export default Sidebar;