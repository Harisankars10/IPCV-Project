import React from 'react';
import { motion } from 'framer-motion';
import { FaLeaf, FaShieldAlt, FaBrain } from 'react-icons/fa';
import { GiPlantRoots } from 'react-icons/gi';

const floatingVariants = {
  animate: {
    y: [0, -18, 0],
    rotate: [0, 5, -5, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

const stats = [
  { icon: <FaLeaf />, value: '38+', label: 'Disease Classes' },
  { icon: <FaBrain />, value: 'ML', label: 'Powered Detection' },
  { icon: <FaShieldAlt />, value: '95%', label: 'Accuracy' },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-20 px-4">
      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-1/4 w-80 h-80 rounded-full bg-green-500/10 blur-3xl" />
        <div className="absolute bottom-10 right-1/4 w-96 h-96 rounded-full bg-emerald-400/8 blur-3xl" />
        <div className="absolute top-1/2 left-10 w-48 h-48 rounded-full bg-cyan-500/8 blur-2xl" />
      </div>

      <div className="relative max-w-5xl mx-auto text-center">
        {/* Floating leaf icon */}
        <motion.div
          variants={floatingVariants}
          animate="animate"
          className="inline-flex mb-6"
        >
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-2xl shadow-green-500/30">
            <GiPlantRoots className="text-white text-4xl" />
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold font-[Outfit] mb-4 leading-tight"
        >
          Crop{' '}
          <span className="gradient-text">Disease</span>
          <br />Detection
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10"
        >
          Upload or capture a <strong className="text-green-400">leaf image</strong> to instantly
          detect plant diseases using AI-powered machine learning analysis.
        </motion.p>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="glass rounded-2xl px-6 py-4 flex items-center gap-3 min-w-[140px]"
            >
              <span className="text-green-400 text-xl">{stat.icon}</span>
              <div className="text-left">
                <p className="text-xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-slate-400">{stat.label}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
