import React from 'react';
import { motion } from 'framer-motion';
import { FaHistory, FaTrash } from 'react-icons/fa';

export default function HistorySection({ history, onClear }) {
  if (history.length === 0) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mt-14 max-w-5xl mx-auto px-4"
    >
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold font-[Outfit] text-white flex items-center gap-3">
          <FaHistory className="text-green-400" />
          Recent Predictions
          <span className="text-sm font-normal text-slate-500 bg-white/10 px-2 py-0.5 rounded-full">
            {history.length}
          </span>
        </h2>
        <button
          id="clear-history-btn"
          onClick={onClear}
          className="flex items-center gap-1.5 text-xs text-red-400 hover:text-red-300 transition-colors cursor-pointer"
        >
          <FaTrash className="text-xs" /> Clear All
        </button>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {history.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.06 }}
            className="glass rounded-2xl overflow-hidden border border-white/10 hover:border-green-400/30 transition-all group"
          >
            {/* Thumbnail */}
            <div className="relative h-36 overflow-hidden">
              <img
                src={item.imageSrc}
                alt={item.disease}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-2 left-3 right-3">
                <p className="text-white font-semibold text-sm leading-tight truncate">
                  {item.disease}
                </p>
                <p className="text-white/60 text-xs">{item.plant}</p>
              </div>
              {/* Confidence badge */}
              <div
                className={`absolute top-2 right-2 text-xs font-bold px-2 py-0.5 rounded-full ${
                  item.disease === 'Healthy'
                    ? 'bg-green-500/80 text-white'
                    : 'bg-amber-500/80 text-white'
                }`}
              >
                {item.confidence}%
              </div>
            </div>

            {/* Footer */}
            <div className="px-4 py-3 flex items-center justify-between">
              <p className="text-slate-500 text-xs">{item.timestamp}</p>
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  item.disease === 'Healthy'
                    ? 'bg-green-500/15 text-green-400'
                    : 'bg-red-500/15 text-red-400'
                }`}
              >
                {item.disease === 'Healthy' ? 'Healthy' : 'Disease'}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
