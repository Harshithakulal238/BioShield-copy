import React, { useState } from "react";
import "./Upload.css";

const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5000";

const Upload = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [fileObject, setFileObject] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileObject(file);
      setResults(null);
      setError(null);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!fileObject) {
      setError("Please select an image first.");
      return;
    }

    if (!API_BASE_URL) {
      setError("API base URL is not configured. Set REACT_APP_API_URL.");
      return;
    }

    setIsAnalyzing(true);
    setError(null);

    try {
    const formData = new FormData();
    formData.append("image", fileObject);

      const response = await fetch(`${API_BASE_URL}/analyze`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || "Analysis failed. Please try again.");
      }

      const THRESHOLD = 0.55;
      const processedData = { ...data };
      if (
        typeof processedData.confidence === "number" &&
        processedData.confidence < THRESHOLD
      ) {
        processedData.species = "Unknown / Not Invasive";
        processedData.is_invasive = false;
        processedData.status = "Not Invasive";
        processedData.recommendation =
          "This plant does not match any invasive species in the BioShield database.";
      }

      setResults(processedData);
    } catch (err) {
      console.error("Analysis error:", err);
      setError(err.message || "Analysis failed. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleUploadAnother = () => {
    setSelectedImage(null);
    setResults(null);
    setFileObject(null);
    setError(null);
    // Reset file input
    const fileInput = document.getElementById("file-input");
    if (fileInput) {
      fileInput.value = "";
    }
  };
  return (
    <div className="upload-page">
      <div className="upload-container">
        <div className="upload-header">
          <h1>Upload & Analyze</h1>
        </div>

        <div className="upload-section">
          {!results && (
            <>
              <div className="upload-area">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="file-input"
                  id="file-input"
                />
                <label htmlFor="file-input" className="upload-label">
                  {selectedImage ? (
                    <img src={selectedImage} alt="Selected" className="preview-image" />
                  ) : (
                    <>
                      <div className="upload-icon">📷</div>
                      <p>Click to upload an image</p>
                      <p className="upload-hint">or drag and drop</p>
                    </>
                  )}
                </label>
              </div>

              {error && <p className="error-message">{error}</p>}

              <div className="action-buttons">
                <button
                  onClick={handleAnalyze}
                  disabled={!selectedImage || isAnalyzing}
                  className={`btn-analyze ${isAnalyzing ? "analyzing" : ""}`}
                >
                  {isAnalyzing ? (
                    <>
                      <span className="spinner"></span>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <span>🔍</span>
                      Analyze
                    </>
                  )}
                </button>
              </div>
            </>
          )}

          {results && (
            <div className="results-container">
              <div className="results-header">
                <h2>Analysis Results</h2>
                <span className={`results-status ${results.is_invasive ? "invasive" : "not-invasive"}`}>
                  {results.is_invasive ? "🌿 Invasive" : "✔ Not Invasive"}
                </span>
              </div>

              <div className="result-item">
                <div className="result-label">Scientific Name:</div>
                <div className="result-value">{results.species}</div>
              </div>

              {results.info && (
                <>
                  {results.info.common_name && (
              <div className="result-item">
                      <div className="result-label">Common Name:</div>
                      <div className="result-value">{results.info.common_name}</div>
                    </div>
                  )}

                  {results.info.description && (
                    <div className="result-item full-width">
                      <div className="result-label">Description:</div>
                      <div className="result-value">{results.info.description}</div>
                    </div>
                  )}

                  {results.info.habitat && (
                    <div className="result-item full-width">
                      <div className="result-label">Habitat:</div>
                      <div className="result-value">{results.info.habitat}</div>
                    </div>
                  )}

                  {results.info.removal_methods && results.info.removal_methods.length > 0 && (
                    <div className="result-item full-width">
                      <div className="result-label">Removal Methods:</div>
                      <div className="result-value">
                        <ul className="info-list">
                          {results.info.removal_methods.map((method, index) => (
                            <li key={index}>{method}</li>
                          ))}
                        </ul>
                </div>
              </div>
                  )}
                </>
              )}

              <div className="result-item full-width">
                <div className="result-label">Recommendation:</div>
                <div className="result-value recommendation">
                  {results.recommendation}
                </div>
              </div>

              <button onClick={handleUploadAnother} className="btn-upload-another">
                <span>📤</span>
                Upload Another
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Upload;
