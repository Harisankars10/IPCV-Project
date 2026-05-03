import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

import Header from './components/Header';
import Hero from './components/Hero';
import ImageUploader from './components/ImageUploader';
import CameraCapture from './components/CameraCapture';
import ImagePreview from './components/ImagePreview';
import PredictionResult from './components/PredictionResult';
import HistorySection from './components/HistorySection';
import Footer from './components/Footer';

import { analyzeImage } from './services/api';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  // Apply dark/light class on body
  useEffect(() => {
    if (darkMode) {
      document.body.classList.remove('light');
      document.body.style.backgroundColor = '#020617'; // slate-950
      document.body.style.color = '#f1f5f9';
    } else {
      document.body.classList.add('light');
      document.body.style.backgroundColor = '#f8fafc'; // slate-50
      document.body.style.color = '#0f172a';
    }
  }, [darkMode]);

  const handleImageSelected = (url, file) => {
    setSelectedImage(url);
    setSelectedFile(file || null);
    setResult(null);
  };

  const handleCameraCapture = (dataUrl) => {
    // Convert base64 data URL to a File object
    fetch(dataUrl)
      .then((res) => res.blob())
      .then((blob) => {
        const file = new File([blob], 'camera-capture.jpg', { type: 'image/jpeg' });
        setSelectedFile(file);
      });
    setSelectedImage(dataUrl);
    setResult(null);
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);
    setSelectedFile(null);
    setResult(null);
  };

  const handleDetect = async () => {
    if (!selectedImage) return;
    setIsLoading(true);
    setResult(null);
    try {
      const prediction = await analyzeImage(selectedFile);
      setResult(prediction);

      // Add to history
      const timestamp = new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
      });
      setHistory((prev) => [
        {
          id: Date.now(),
          imageSrc: selectedImage,
          disease: prediction.disease,
          plant: prediction.plant,
          confidence: prediction.confidence,
          timestamp,
        },
        ...prev.slice(0, 11), // keep last 12
      ]);
    } catch (err) {
      console.error('Detection failed:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark' : ''}`}>
      {/* Sticky Header */}
      <Header darkMode={darkMode} toggleDarkMode={() => setDarkMode((d) => !d)} />

      {/* Hero */}
      <Hero />

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel — Upload / Preview */}
          <div>
            <h2
              className={`text-lg font-bold mb-4 font-[Outfit] ${
                darkMode ? 'text-slate-200' : 'text-slate-800'
              }`}
            >
              🌿 Select Leaf Image
            </h2>
            <div
              className={`rounded-3xl p-6 shadow-xl border ${
                darkMode
                  ? 'glass border-white/10'
                  : 'bg-white border-slate-200 shadow-slate-200/60'
              }`}
            >
              <AnimatePresence mode="wait">
                {selectedImage ? (
                  <ImagePreview
                    key="preview"
                    imageSrc={selectedImage}
                    onRemove={handleRemoveImage}
                    onDetect={handleDetect}
                    isLoading={isLoading}
                  />
                ) : (
                  <ImageUploader
                    key="uploader"
                    onImageSelected={handleImageSelected}
                    onOpenCamera={() => setIsCameraOpen(true)}
                  />
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Panel — Result */}
          <div>
            <h2
              className={`text-lg font-bold mb-4 font-[Outfit] ${
                darkMode ? 'text-slate-200' : 'text-slate-800'
              }`}
            >
              🔬 Detection Result
            </h2>

            <AnimatePresence mode="wait">
              {result ? (
                <PredictionResult key="result" result={result} />
              ) : (
                <div
                  key="placeholder"
                  className={`rounded-3xl border-2 border-dashed flex flex-col items-center justify-center py-24 gap-4 ${
                    darkMode
                      ? 'border-white/10 text-slate-600'
                      : 'border-slate-200 text-slate-400'
                  }`}
                >
                  <span className="text-5xl">🌱</span>
                  <p className="text-sm font-medium text-center max-w-xs">
                    {isLoading
                      ? 'AI is analyzing your leaf...'
                      : 'Upload or capture a leaf image, then click Detect Disease to see results here.'}
                  </p>
                  {isLoading && (
                    <div className="flex gap-1.5 mt-2">
                      {[0, 1, 2].map((i) => (
                        <div
                          key={i}
                          className="w-2 h-2 rounded-full bg-green-500 animate-bounce"
                          style={{ animationDelay: `${i * 0.15}s` }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      {/* History */}
      <HistorySection history={history} onClear={() => setHistory([])} />

      {/* Footer */}
      <Footer />

      {/* Camera Modal */}
      <AnimatePresence>
        {isCameraOpen && (
          <CameraCapture
            onCapture={handleCameraCapture}
            onClose={() => setIsCameraOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
