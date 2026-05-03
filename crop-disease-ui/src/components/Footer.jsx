import React from 'react';
import { FaLeaf, FaGithub, FaHeart } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 py-10 px-4">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-slate-500 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center">
            <FaLeaf className="text-white text-xs" />
          </div>
          <span className="text-slate-400 font-medium">CropGuard AI</span>
        </div>

        <p className="flex items-center gap-1.5">
          Powered by{' '}
          <span className="text-green-400 font-semibold mx-1">Machine Learning</span>
          &amp; made with <FaHeart className="text-red-400 text-xs" /> for farmers
        </p>

        <p className="text-slate-600 text-xs">
          Ready to connect with Flask / Django backend
        </p>
      </div>
    </footer>
  );
}
