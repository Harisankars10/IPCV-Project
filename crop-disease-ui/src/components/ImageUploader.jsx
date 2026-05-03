import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import { FaCloudUploadAlt, FaCamera } from 'react-icons/fa';
import { MdImage } from 'react-icons/md';

export default function ImageUploader({ onImageSelected, onOpenCamera }) {
  const onDrop = useCallback(
    (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];
        const url = URL.createObjectURL(file);
        onImageSelected(url, file);
      }
    },
    [onImageSelected]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpg', '.jpeg', '.png', '.webp'] },
    multiple: false,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-4"
    >
      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={`upload-border rounded-2xl p-10 flex flex-col items-center justify-center gap-4 cursor-pointer transition-all duration-300 ${
          isDragActive ? 'active' : ''
        }`}
      >
        <input {...getInputProps()} id="file-upload" />

        <motion.div
          animate={{ scale: isDragActive ? 1.15 : 1 }}
          transition={{ duration: 0.2 }}
          className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500/20 to-emerald-600/20 flex items-center justify-center border border-green-400/30"
        >
          {isDragActive ? (
            <MdImage className="text-green-400 text-4xl" />
          ) : (
            <FaCloudUploadAlt className="text-green-400 text-4xl" />
          )}
        </motion.div>

        <div className="text-center">
          <p className="text-slate-200 text-lg font-semibold">
            {isDragActive ? '✨ Drop the image here!' : 'Drag & Drop leaf image here'}
          </p>
          <p className="text-slate-500 text-sm mt-1">
            or <span className="text-green-400 font-medium underline underline-offset-2">Click to Browse</span>
          </p>
          <p className="text-slate-600 text-xs mt-3">Supports JPG, JPEG, PNG, WEBP</p>
        </div>
      </div>

      {/* Divider */}
      <div className="flex items-center gap-4">
        <div className="flex-1 h-px bg-white/10" />
        <span className="text-slate-500 text-sm font-medium">OR</span>
        <div className="flex-1 h-px bg-white/10" />
      </div>

      {/* Camera Button */}
      <motion.button
        id="open-camera-btn"
        whileHover={{ scale: 1.02, y: -2 }}
        whileTap={{ scale: 0.97 }}
        onClick={onOpenCamera}
        className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/30 text-cyan-300 font-semibold hover:border-cyan-400/60 hover:from-cyan-500/30 hover:to-blue-500/30 transition-all duration-300 cursor-pointer"
      >
        <FaCamera className="text-xl" />
        Open Camera to Capture
      </motion.button>
    </motion.div>
  );
}
