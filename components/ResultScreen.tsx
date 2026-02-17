import React from 'react';
import { motion } from 'framer-motion';
import { ProposalResult } from '../types';
import { Share2, RefreshCw, Briefcase, Zap, Lightbulb, User } from 'lucide-react';

interface Props {
  result: ProposalResult;
  onReset: () => void;
}

export const ResultScreen: React.FC<Props> = ({ result, onReset }) => {
  return (
    <div className="h-full w-full overflow-y-auto px-4 py-8 md:px-8 custom-scrollbar">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header Section with Image */}
        <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col-reverse md:flex-row items-center gap-8 mb-10"
        >
            {/* Text Content */}
            <div className="flex-1 text-center md:text-left">
                <span className="inline-block py-1 px-4 rounded-full bg-cyan-900/50 border border-cyan-500/50 text-cyan-300 text-base md:text-lg font-bold mb-4 tracking-wider shadow-[0_0_10px_rgba(6,182,212,0.3)]">
                    {result.conceptPrefix}
                </span>
                
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
                    {result.conceptTitle}
                </h1>

                <div className="flex flex-col md:flex-row items-center md:items-start gap-2 text-gray-300">
                    <div className="flex items-center gap-2 bg-gray-800/50 px-4 py-2 rounded-lg border border-gray-700">
                        <User className="w-4 h-4 text-cyan-400" />
                        <span className="text-xs uppercase tracking-widest text-gray-500">PARTNER</span>
                        <span className="text-cyan-400 font-bold text-lg ml-2">{result.partnerExample}</span>
                    </div>
                </div>
            </div>

            {/* Generated Image - Approx 1/8 screen visual weight */}
            {result.imageUrl && (
                <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className="w-48 h-48 md:w-64 md:h-64 flex-shrink-0 relative group"
                >
                    <div className="absolute inset-0 bg-cyan-500 rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                    <img 
                        src={result.imageUrl} 
                        alt="Concept Art" 
                        className="w-full h-full object-cover rounded-2xl border-2 border-cyan-500/30 shadow-2xl relative z-10"
                    />
                    <div className="absolute bottom-2 right-2 z-20 bg-black/70 px-2 py-1 rounded text-[10px] text-gray-400">
                        AI Generated Image
                    </div>
                </motion.div>
            )}
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Col: Concept & Synergy */}
            <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="lg:col-span-2 space-y-6"
            >
                <div className="bg-gray-900/60 backdrop-blur-md border border-gray-700 rounded-2xl p-6 md:p-8 hover:border-purple-500/50 transition-colors">
                    <div className="flex items-center gap-3 mb-4 text-purple-400">
                        <Lightbulb className="w-6 h-6" />
                        <h3 className="font-display text-lg tracking-wider font-bold">プロジェクト概要</h3>
                    </div>
                    <p className="text-gray-200 text-lg leading-relaxed font-light">
                        {result.conceptDescription}
                    </p>
                </div>

                <div className="bg-gray-900/60 backdrop-blur-md border border-gray-700 rounded-2xl p-6 md:p-8 hover:border-blue-500/50 transition-colors">
                    <div className="flex items-center gap-3 mb-4 text-blue-400">
                        <Zap className="w-6 h-6" />
                        <h3 className="font-display text-lg tracking-wider font-bold">シナジーのポイント</h3>
                    </div>
                    <p className="text-gray-300 font-light">
                        {result.synergyLogic}
                    </p>
                </div>
            </motion.div>

            {/* Right Col: NODE Role */}
            <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-gradient-to-br from-cyan-950/80 to-blue-950/80 border border-cyan-500/50 rounded-2xl p-6 md:p-8 flex flex-col h-full shadow-[0_0_30px_rgba(8,145,178,0.15)]"
            >
                <div className="flex items-center gap-3 mb-6 text-cyan-400">
                    <Briefcase className="w-6 h-6" />
                    <h3 className="font-display text-lg tracking-wider font-bold">NODEの支援領域</h3>
                </div>
                <div className="flex-grow">
                    <p className="text-cyan-50 font-medium leading-relaxed mb-6">
                        {result.nodeRole}
                    </p>
                    <div className="text-sm text-cyan-300/60 border-t border-cyan-500/20 pt-4 mt-4">
                        <ul className="space-y-3">
                            <li className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"/> CXコンサルティング
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"/> 共創マーケティング戦略
                            </li>
                            <li className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full"/> パートナーシップ実行支援
                            </li>
                        </ul>
                    </div>
                </div>
            </motion.div>
        </div>

        {/* Footer Actions */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col md:flex-row justify-center items-center gap-4 mt-8 pb-8"
        >
            <button 
                onClick={onReset}
                className="flex items-center gap-2 px-6 py-3 rounded-full border border-gray-600 hover:border-white text-gray-300 hover:text-white transition-colors"
            >
                <RefreshCw className="w-4 h-4" />
                <span>最初に戻る</span>
            </button>
            <button className="flex items-center gap-2 px-8 py-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded-full font-bold shadow-[0_0_20px_rgba(8,145,178,0.4)] transition-all transform hover:scale-105">
                <Share2 className="w-5 h-5" />
                <span>NODEに相談する</span>
            </button>
        </motion.div>

      </div>
    </div>
  );
};