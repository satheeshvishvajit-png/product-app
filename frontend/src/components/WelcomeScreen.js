import "./WelcomeScreen.css";

function WelcomeScreen() {
  return (
    <div className="welcome">
      <div className="welcome-content">
        <h1 className="welcome-title">Where should we begin?</h1>
        <div className="suggestion-grid">
          <div className="suggestion-card">
            <span className="suggestion-icon">✨</span>
            <span>Generate a product title</span>
          </div>
          <div className="suggestion-card">
            <span className="suggestion-icon">💬</span>
            <span>Write a marketing tagline</span>
          </div>
          <div className="suggestion-card">
            <span className="suggestion-icon">📝</span>
            <span>Create a product description</span>
          </div>
          <div className="suggestion-card">
            <span className="suggestion-icon">🔍</span>
            <span>Find SEO keywords</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WelcomeScreen;