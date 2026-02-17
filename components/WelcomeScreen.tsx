import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

interface Props {
  onStart: () => void;
}

export const WelcomeScreen: React.FC<Props> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-8"
      >
        <span className="font-display text-cyan-400 tracking-widest text-sm md:text-base uppercase mb-2 block">
          Marketing & Technology Fair 2026
        </span>
        <h1 className="text-5xl md:text-7xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 mb-6 drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]">
          NODE<br />GENOME
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
          「自社の強み」×「未知のパートナー」<br />
          次世代の共創モデルを、AIが導き出す。
        </p>
      </motion.div>

      <motion.button
        whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(6,182,212,0.6)" }}
        whileTap={{ scale: 0.95 }}
        onClick={onStart}
        className="group relative px-8 py-4 bg-cyan-950 border border-cyan-500 rounded-full overflow-hidden flex items-center gap-3"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 opacity-20 group-hover:opacity-40 transition-opacity" />
        <Sparkles className="w-6 h-6 text-cyan-400" />
        <span className="text-xl font-bold text-cyan-100 tracking-wider">START ANALYSIS</span>
        <ArrowRight className="w-6 h-6 text-cyan-400 group-hover:translate-x-1 transition-transform" />
      </motion.button>

      <div className="absolute bottom-10 text-xs text-gray-500">
        Powered by Gemini 3.0 • Designed by NODE
      </div>
    </div>
  );
};