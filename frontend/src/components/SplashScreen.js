import { useEffect, useState } from "react";
import "./SplashScreen.css";

function SplashScreen() {
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFade(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`splash ${fade ? "fade-out" : ""}`}>
      <div className="splash-content">
        <div className="splash-logo">UI</div>
        <h1 className="splash-title">UNGAL ISHTAM</h1>
        <p className="splash-subtitle">AI Product Description Generator</p>
        <div className="splash-dots">
          <span></span><span></span><span></span>
        </div>
      </div>
    </div>
  );
}

export default SplashScreen;