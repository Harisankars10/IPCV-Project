import React, { useRef, useState } from 'react';
import Webcam from 'react-webcam';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCamera, FaRedo, FaCheck, FaTimes } from 'react-icons/fa';

export default function CameraCapture({ onCapture, onClose }) {
  const webcamRef = useRef(null);
  const [capturedImage, setCapturedImage] = useState(null);
  const [facingMode, setFacingMode] = useState('user');

  const capture = () => {
    const imageSrc = webcamRef.current.getScreenshot();
    setCapturedImage(imageSrc);
  };

  const retake = () => setCapturedImage(null);

  const confirm = () => {
    onCapture(capturedImage);
    onClose();
  };

  const toggleCamera = () => {
    setFacingMode((prev) => (prev === 'user' ? 'environment' : 'user'));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="glass rounded-3xl p-6 w-full max-w-lg shadow-2xl shadow-black/50 border border-white/10"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-white font-[Outfit]">📷 Camera Capture</h2>
          <button
            onClick={onClose}
            id="close-camera-btn"
            className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-red-500/30 transition-colors cursor-pointer"
          >
            <FaTimes className="text-slate-300 text-sm" />
          </button>
        </div>

        {/* Camera / Preview */}
        <div className="relative rounded-2xl overflow-hidden bg-black aspect-video mb-5">
          <AnimatePresence mode="wait">
            {capturedImage ? (
              <motion.img
                key="preview"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                src={capturedImage}
                alt="Captured"
                className="w-full h-full object-cover"
              />
            ) : (
              <motion.div key="webcam" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Webcam
                  ref={webcamRef}
                  screenshotFormat="image/jpeg"
                  videoConstraints={{ facingMode }}
                  className="w-full h-full object-cover"
                />
                {/* Overlay crosshair */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-48 h-48 border-2 border-green-400/60 rounded-2xl" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4">
          {capturedImage ? (
            <>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={retake}
                id="retake-btn"
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 text-slate-300 font-medium hover:bg-white/20 transition-all cursor-pointer"
              >
                <FaRedo /> Retake
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={confirm}
                id="confirm-capture-btn"
                className="flex items-center gap-2 px-6 py-3 rounded-xl btn-glow text-white font-semibold cursor-pointer"
              >
                <FaCheck /> Use This Photo
              </motion.button>
            </>
          ) : (
            <>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleCamera}
                id="flip-camera-btn"
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 text-slate-300 font-medium hover:bg-white/20 transition-all cursor-pointer"
              >
                <FaRedo /> Flip
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={capture}
                id="capture-btn"
                className="w-16 h-16 rounded-full btn-glow flex items-center justify-center shadow-xl cursor-pointer"
              >
                <FaCamera className="text-white text-2xl" />
              </motion.button>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
