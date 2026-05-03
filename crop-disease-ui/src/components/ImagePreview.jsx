import React from 'react';
import { motion } from 'framer-motion';
import { FaTrash, FaMicroscope } from 'react-icons/fa';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';

export default function ImagePreview({ imageSrc, onRemove, onDetect, isLoading }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="space-y-5"
    >
      {/* Image Card */}
      <div className="relative rounded-2xl overflow-hidden glass border border-white/10 shadow-xl shadow-black/30">
        {/* Image */}
        <img
          src={imageSrc}
          alt="Selected Leaf"
          className="w-full h-72 object-cover"
        />

        {/* Overlay gradient at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/70 to-transparent" />

        {/* Remove button */}
        <motion.button
          id="remove-image-btn"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onRemove}
          className="absolute top-3 right-3 w-10 h-10 rounded-full bg-red-500/80 backdrop-blur-sm flex items-center justify-center text-white shadow-lg hover:bg-red-500 transition-colors cursor-pointer"
        >
          <FaTrash className="text-sm" />
        </motion.button>

        {/* Label */}
        <div className="absolute bottom-3 left-4 text-xs text-white/70 font-medium">
          🌿 Leaf Image Ready for Analysis
        </div>
      </div>

      {/* Detect Button */}
      <motion.button
        id="detect-disease-btn"
        whileHover={!isLoading ? { scale: 1.03 } : {}}
        whileTap={!isLoading ? { scale: 0.97 } : {}}
        onClick={onDetect}
        disabled={isLoading}
        className="w-full py-5 rounded-2xl btn-glow text-white text-lg font-bold font-[Outfit] flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
      >
        {isLoading ? (
          <>
            <AiOutlineLoading3Quarters className="text-2xl animate-spin" />
            Analyzing Disease...
          </>
        ) : (
          <>
            <FaMicroscope className="text-2xl" />
            Detect Disease
          </>
        )}
      </motion.button>
    </motion.div>
  );
}
