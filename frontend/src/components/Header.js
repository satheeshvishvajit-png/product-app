import "./Header.css";

function Header({ onToggleSidebar, sidebarOpen }) {
  return (
    <div className="header">
      <div className="header-left">
        <button className="menu-btn" onClick={onToggleSidebar}>☰</button>
        {!sidebarOpen && (
          <button className="new-chat-icon" title="New Generation">✏️</button>
        )}
      </div>
      <div className="header-center">
        <div className="model-selector">
          <span>Ungal Ishtam</span>
          <span className="dropdown-arrow">▾</span>
        </div>
      </div>
      <div className="header-right">
        <button className="icon-btn" title="Share">⊕</button>
      </div>
    </div>
  );
}

export default Header;