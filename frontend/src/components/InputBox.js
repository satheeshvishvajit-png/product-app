import { useState, useRef } from "react";
import "./InputBox.css";

function InputBox({ onGenerate, loading }) {
  const [productName, setProductName] = useState("");
  const [features, setFeatures] = useState("");
  const [step, setStep] = useState(1);
  const featuresRef = useRef(null);

  const handleSubmit = () => {
    if (!productName.trim() || !features.trim()) {
      alert("Please fill both fields!");
      return;
    }
    onGenerate(productName, features);
    setProductName("");
    setFeatures("");
    setStep(1);
  };

  const handleProductKeyDown = (e) => {
    if (e.key === "Enter" && productName.trim()) {
      e.preventDefault();
      setStep(2);
      setTimeout(() => featuresRef.current?.focus(), 100);
    }
    if (e.key === "Escape") setProductName("");
  };

  const handleFeaturesKeyDown = (e) => {
    if (e.key === "Enter" && e.ctrlKey) {
      e.preventDefault();
      handleSubmit();
    }
    if (e.key === "Escape") {
      setFeatures("");
      setStep(1);
    }
  };

  return (
    <div className="input-area">
      <div className="input-wrapper">
        <div className="input-box">
          <div className="input-field-wrap">
            <span className="input-add-btn">+</span>
            {step === 1 ? (
              <input
                type="text"
                placeholder="Enter product name..."
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                onKeyDown={handleProductKeyDown}
                className="main-input"
                disabled={loading}
                autoFocus
              />
            ) : (
              <textarea
                ref={featuresRef}
                placeholder="Enter features (one per line), then Ctrl+Enter to generate..."
                value={features}
                onChange={(e) => setFeatures(e.target.value)}
                onKeyDown={handleFeaturesKeyDown}
                rows="3"
                className="main-input textarea"
                disabled={loading}
              />
            )}
          </div>
          <div className="input-bottom">
            <div className="input-tools">
              {step === 2 && (
                <button
                  className="back-btn"
                  onClick={() => { setStep(1); setFeatures(""); }}
                >
                  ← Back
                </button>
              )}
              <span className="step-indicator">
                {step === 1 ? "Step 1: Product Name" : `Step 2: Features for "${productName}"`}
              </span>
            </div>
            <button
              className="send-btn"
              onClick={step === 1 ? () => {
                if (productName.trim()) {
                  setStep(2);
                  setTimeout(() => featuresRef.current?.focus(), 100);
                }
              } : handleSubmit}
              disabled={loading || (step === 1 ? !productName.trim() : !features.trim())}
            >
              {loading ? <div className="spinner"></div> : "▲"}
            </button>
          </div>
        </div>
        <p className="disclaimer">
          UNGAL ISHTAM can make mistakes. Powered by Gemma AI via Ollama.
        </p>
      </div>
    </div>
  );
}

export default InputBox;