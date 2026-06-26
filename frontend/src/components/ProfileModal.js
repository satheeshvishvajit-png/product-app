import { useState } from "react";
import "./ProfileModal.css";

function ProfileModal({ onClose }) {
  const [showDropdown, setShowDropdown] = useState(false);

  const user = {
    name: "VISHVAJIT",
    email: "ulagaazhagan@world.com",
    age: 20,
    membership: "Premium",
    status: "Active",
    model: "Gemma 4",
    app: "UNGAL ISHTAM",
    since: "June 2025",
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>

        {/* Close Button */}
        <button className="modal-close" onClick={onClose}>✕</button>

        {/* Profile Header */}
        <div className="profile-header">
          <div className="profile-avatar-large">V</div>
          <div className="profile-badge">⭐ Premium</div>
          <h2 className="profile-name">{user.name}</h2>
          <p className="profile-email">{user.email}</p>
          <div className="profile-status">
            <span className="status-dot-green"></span>
            <span>Active</span>
          </div>
        </div>

        {/* Info Cards */}
        <div className="profile-info-grid">
          <div className="info-card">
            <span className="info-label">Age</span>
            <span className="info-value">{user.age}</span>
          </div>
          <div className="info-card">
            <span className="info-label">Membership</span>
            <span className="info-value gold">{user.membership}</span>
          </div>
          <div className="info-card">
            <span className="info-label">AI Model</span>
            <span className="info-value">{user.model}</span>
          </div>
          <div className="info-card">
            <span className="info-label">Member Since</span>
            <span className="info-value">{user.since}</span>
          </div>
        </div>

        {/* App Info */}
        <div className="app-info">
          <span className="app-info-label">Application</span>
          <span className="app-info-value">{user.app}</span>
        </div>

        {/* Action Buttons */}
        <div className="profile-actions">
          <button className="action-btn settings">⚙️ Settings</button>
          <button className="action-btn subscription">👑 Subscription</button>
          <button className="action-btn help">❓ Help & Support</button>
          <button className="action-btn logout" onClick={onClose}>🚪 Logout</button>
        </div>

      </div>
    </div>
  );
}

export default ProfileModal;