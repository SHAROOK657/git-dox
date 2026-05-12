import React, { useRef, useState } from "react";
import BarcodeScannerComponent from "react-qr-barcode-scanner";
import { BrowserMultiFormatReader } from "@zxing/browser";
import "./App.css";

function App() {
  const [data, setData] = useState("Not Found");
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [scanError, setScanError] = useState("");
  const [cameraOn, setCameraOn] = useState(true);
  const [scanHistory, setScanHistory] = useState([]);
  const [previewImage, setPreviewImage] = useState(null);

  const fileInputRef = useRef(null);

  const addToHistory = (barcode) => {
    setScanHistory((prev) => {
      if (!barcode || prev.includes(barcode)) return prev;
      return [barcode, ...prev].slice(0, 8);
    });
  };

  const fetchProduct = async (barcode) => {
    try {
      setLoading(true);
      setScanError("");
      setProduct(null);

      const res = await fetch(`http://localhost:8080/api/products/${barcode}`);

      if (!res.ok) {
        throw new Error("Product not found in database");
      }

      const result = await res.json();
      setProduct(result);
      addToHistory(barcode);
    } catch (error) {
      setProduct(null);
      setScanError(error.message || "Failed to fetch product details");
    } finally {
      setLoading(false);
    }
  };

  const handleScanResult = (barcode) => {
    if (!barcode) return;
    if (barcode === data) return;

    setData(barcode);
    fetchProduct(barcode);
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);
    setPreviewImage(imageUrl);
    setScanError("");
    setProduct(null);
    setData("Processing...");

    try {
      setLoading(true);
      const codeReader = new BrowserMultiFormatReader();
      const result = await codeReader.decodeFromImageUrl(imageUrl);

      if (result && result.getText()) {
        const scannedCode = result.getText();
        setData(scannedCode);
        await fetchProduct(scannedCode);
      } else {
        setData("Not Found");
        setScanError("No barcode detected in uploaded image");
      }
    } catch (error) {
      setData("Not Found");
      setScanError("Could not read barcode from image");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setData("Not Found");
    setProduct(null);
    setScanError("");
    setPreviewImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleUseHistory = (barcode) => {
    setData(barcode);
    fetchProduct(barcode);
  };

  return (
    <div className="app">
      <div className="overlay"></div>

      <div className="container">
        <div className="header">
          <h1>Barcode Scanner System</h1>
          <p>Scan product barcode using camera or upload an image</p>
        </div>

        <div className="main-grid">
          <div className="card scanner-card">
            <div className="card-header">
              <h2>Live Scanner</h2>
              <button
                className={`toggle-btn ${cameraOn ? "stop" : "start"}`}
                onClick={() => setCameraOn(!cameraOn)}
              >
                {cameraOn ? "Stop Camera" : "Start Camera"}
              </button>
            </div>

            <div className="scanner-box">
              {cameraOn ? (
                <BarcodeScannerComponent
                  width={500}
                  height={320}
                  onUpdate={(err, result) => {
                    if (result?.text) {
                      handleScanResult(result.text);
                    }
                  }}
                />
              ) : (
                <div className="camera-off-box">
                  <p>Camera is turned off</p>
                </div>
              )}
            </div>

            <div className="scan-status">
              <span className="label">Scanned Code</span>
              <span className="value">{data}</span>
            </div>
          </div>

          <div className="card upload-card">
            <h2>Upload Barcode Image</h2>
            <label className="upload-box">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
              />
              <span>Choose Image</span>
            </label>

            {previewImage && (
              <div className="preview-section">
                <p className="preview-title">Uploaded Image Preview</p>
                <img src={previewImage} alt="Preview" className="preview-image" />
              </div>
            )}

            <div className="action-buttons">
              <button className="clear-btn" onClick={handleClear}>
                Clear
              </button>
            </div>
          </div>
        </div>

        <div className="bottom-grid">
          <div className="card result-card">
            <h2>Product Details</h2>

            {loading && <div className="info loading">Loading product details...</div>}

            {scanError && !loading && (
              <div className="info error">{scanError}</div>
            )}

            {!loading && !scanError && product && (
              <div className="product-details">
                <div className="product-row">
                  <span>Product ID</span>
                  <strong>{product.id || "-"}</strong>
                </div>
                <div className="product-row">
                  <span>Name</span>
                  <strong>{product.name || product.productName || "-"}</strong>
                </div>
                <div className="product-row">
                  <span>Barcode</span>
                  <strong>{product.barcode || data || "-"}</strong>
                </div>
                <div className="product-row">
                  <span>Category</span>
                  <strong>{product.category || "-"}</strong>
                </div>
                <div className="product-row">
                  <span>Price</span>
                  <strong>{product.price || "-"}</strong>
                </div>
                <div className="product-row">
                  <span>Manufacture Date</span>
                  <strong>{product.manufactureDate || "-"}</strong>
                </div>
                <div className="product-row">
                  <span>Quantity</span>
                  <strong>{product.quantity || "-"}</strong>
                </div>
                <div className="product-row">
                  <span>Description</span>
                  <strong>{product.description || "-"}</strong>
                </div>
              </div>
            )}

            {!loading && !scanError && !product && (
              <div className="empty-state">
                Scan a barcode or upload an image to see product details
              </div>
            )}
          </div>

          <div className="card history-card">
            <h2>Recent Scans</h2>

            {scanHistory.length === 0 ? (
              <div className="empty-state">No scan history yet</div>
            ) : (
              <div className="history-list">
                {scanHistory.map((code, index) => (
                  <div key={index} className="history-item">
                    <span>{code}</span>
                    <button onClick={() => handleUseHistory(code)}>View</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;