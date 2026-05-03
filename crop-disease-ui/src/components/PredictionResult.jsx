import React from 'react';
import { motion } from 'framer-motion';
import {
  FaCheckCircle,
  FaExclamationTriangle,
  FaLeaf,
  FaFlask,
  FaLightbulb,
} from 'react-icons/fa';

export default function PredictionResult({ result }) {
  const isHealthy = result.disease === 'Healthy';

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, type: 'spring', stiffness: 100 }}
      className="rounded-3xl glass border border-white/10 overflow-hidden shadow-2xl shadow-black/40"
    >
      {/* Header Banner */}
      <div
        className={`px-6 py-5 flex items-center gap-4 ${
          isHealthy
            ? 'bg-gradient-to-r from-green-600/40 to-emerald-600/30'
            : 'bg-gradient-to-r from-amber-600/30 to-red-600/20'
        }`}
      >
        <div
          className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-lg ${
            isHealthy
              ? 'bg-green-500/30 text-green-300 shadow-green-500/20'
              : 'bg-amber-500/30 text-amber-300 shadow-amber-500/20'
          }`}
        >
          {isHealthy ? <FaCheckCircle /> : <FaExclamationTriangle />}
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest text-white/50 font-semibold mb-1">
            Detection Result
          </p>
          <h2 className="text-2xl font-extrabold font-[Outfit] text-white">
            {result.disease}
          </h2>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 space-y-6">
        {/* Confidence */}
        <div>
          <div className="flex justify-between text-sm font-medium mb-2">
            <span className="text-slate-400">Confidence Score</span>
            <span className="text-green-400 font-bold">{result.confidence}%</span>
          </div>
          <div className="h-3 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${result.confidence}%` }}
              transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
              className="h-full confidence-bar rounded-full"
            />
          </div>
        </div>

        {/* Plant & Disease Tags */}
        <div className="flex flex-wrap gap-2">
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-500/15 border border-green-500/30 text-green-300 text-xs font-medium">
            <FaLeaf /> {result.plant}
          </span>
          <span
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${
              isHealthy
                ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-300'
                : 'bg-red-500/15 border border-red-500/30 text-red-300'
            }`}
          >
            {isHealthy ? '✅ No Disease Found' : `⚠️ ${result.disease}`}
          </span>
        </div>

        {/* Remedy */}
        <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-3">
          <p className="text-sm font-semibold text-slate-300 flex items-center gap-2">
            <FaFlask className="text-amber-400" /> Suggested Treatment
          </p>
          <p className="text-slate-400 text-sm leading-relaxed">{result.remedy}</p>
        </div>

        {/* Tip */}
        <div className="flex items-start gap-3 rounded-2xl bg-green-500/10 border border-green-500/20 p-4">
          <FaLightbulb className="text-green-400 mt-0.5 shrink-0" />
          <p className="text-slate-300 text-xs leading-relaxed">{result.tip}</p>
        </div>
      </div>
    </motion.div>
  );
}
