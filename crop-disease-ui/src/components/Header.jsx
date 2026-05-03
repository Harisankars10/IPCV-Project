import React from 'react';
import { motion } from 'framer-motion';
import { FaLeaf, FaMoon, FaSun } from 'react-icons/fa';

export default function Header({ darkMode, toggleDarkMode }) {
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="sticky top-0 z-50 w-full glass border-b border-white/10"
    >
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-500/30">
            <FaLeaf className="text-white text-lg" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold tracking-tight gradient-text font-[Outfit]">
              CropGuard AI
            </h1>
            <p className="text-xs text-slate-400">Disease Detection</p>
          </div>
        </div>

        {/* Dark Mode Toggle */}
        <button
          onClick={toggleDarkMode}
          className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 text-sm font-medium transition-all hover:border-green-400/40 hover:shadow-lg hover:shadow-green-500/10 cursor-pointer"
        >
          <motion.div
            key={darkMode ? 'moon' : 'sun'}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {darkMode ? (
              <FaMoon className="text-indigo-400" />
            ) : (
              <FaSun className="text-amber-400" />
            )}
          </motion.div>
          <span className="text-slate-300">{darkMode ? 'Dark' : 'Light'}</span>
        </button>
      </div>
    </motion.header>
  );
}
