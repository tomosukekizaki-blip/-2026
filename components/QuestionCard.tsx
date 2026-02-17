import React from 'react';
import { motion } from 'framer-motion';
import { QuestionDef, QuestionOption } from '../types';

interface Props {
  question: QuestionDef;
  onSelect: (value: string) => void;
}

export const QuestionCard: React.FC<Props> = ({ question, onSelect }) => {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 h-full flex flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        transition={{ duration: 0.4 }}
      >
        <div className="mb-8">
          <span className="font-display text-cyan-500 text-sm tracking-[0.2em] uppercase block mb-1">
            {question.title}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white drop-shadow-md">
            {question.subtitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {question.options.map((option: QuestionOption, index: number) => (
            <motion.button
              key={option.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.02, 
                backgroundColor: "rgba(8, 145, 178, 0.15)",
                borderColor: "rgba(34, 211, 238, 0.8)"
              }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(option.label)}
              className="flex items-center gap-4 p-5 bg-gray-900/60 border border-gray-700 hover:border-cyan-500 rounded-xl transition-colors text-left group backdrop-blur-sm"
            >
              <div className="p-3 rounded-lg bg-gray-800 text-cyan-400 group-hover:bg-cyan-900/50 group-hover:text-cyan-300 transition-colors">
                {option.icon}
              </div>
              <span className="text-lg font-medium text-gray-200 group-hover:text-white">
                {option.label}
              </span>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};