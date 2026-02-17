import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { QUESTIONS } from './constants';
import { Step, SurveyData, ProposalResult } from './types';
import { WelcomeScreen } from './components/WelcomeScreen';
import { QuestionCard } from './components/QuestionCard';
import { ProcessingScreen } from './components/ProcessingScreen';
import { ResultScreen } from './components/ResultScreen';
import { generateProposal } from './services/geminiService';

const initialData: SurveyData = {
  industry: '',
  department: '',
  kpi: '',
  challenge: '',
  strength: '',
  idealPartner: '',
};

export default function App() {
  const [step, setStep] = useState<Step>('welcome');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [data, setData] = useState<SurveyData>(initialData);
  const [result, setResult] = useState<ProposalResult | null>(null);

  const handleStart = () => {
    setStep('survey');
  };

  const handleAnswer = async (answer: string) => {
    const currentQuestion = QUESTIONS[currentQuestionIndex];
    const newData = { ...data, [currentQuestion.key]: answer };
    setData(newData);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setTimeout(() => setCurrentQuestionIndex(prev => prev + 1), 250);
    } else {
      setStep('processing');
      // Process with Gemini
      const aiResult = await generateProposal(newData);
      setResult(aiResult);
      setStep('result');
    }
  };

  const handleReset = () => {
    setData(initialData);
    setCurrentQuestionIndex(0);
    setResult(null);
    setStep('welcome');
  };

  // Calculate Progress
  const progress = ((currentQuestionIndex) / QUESTIONS.length) * 100;

  return (
    <div className="relative w-full h-screen bg-[#030712] text-white overflow-hidden flex flex-col">
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0">
         {/* Grid Line Overlay */}
         <div className="absolute inset-0 bg-[linear-gradient(rgba(17,24,39,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(17,24,39,0.5)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20"></div>
         {/* Glowing Orbs */}
         <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-cyan-900/20 rounded-full blur-[100px] animate-pulse"></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-purple-900/20 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Header / Nav */}
      <header className="relative z-20 px-6 py-4 flex justify-between items-center border-b border-gray-800/50 backdrop-blur-md">
        <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-cyan-500 rounded-full shadow-[0_0_8px_rgba(6,182,212,0.8)]"></div>
            <span className="font-display font-bold text-lg tracking-wider text-gray-100">NODE</span>
        </div>
        
        {step === 'survey' && (
             <div className="flex flex-col items-end gap-1 w-48">
                <div className="text-xs text-cyan-400 font-mono">
                    MODULE {currentQuestionIndex + 1}/{QUESTIONS.length}
                </div>
                <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        className="h-full bg-cyan-500"
                    />
                </div>
             </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-grow relative z-10 w-full overflow-hidden">
        <AnimatePresence mode="wait">
          {step === 'welcome' && (
            <motion.div key="welcome" className="h-full" exit={{ opacity: 0 }}>
              <WelcomeScreen onStart={handleStart} />
            </motion.div>
          )}

          {step === 'survey' && (
            <motion.div key="survey" className="h-full">
              <QuestionCard 
                question={QUESTIONS[currentQuestionIndex]} 
                onSelect={handleAnswer} 
              />
            </motion.div>
          )}

          {step === 'processing' && (
            <motion.div key="processing" className="h-full" exit={{ opacity: 0 }}>
               <ProcessingScreen />
            </motion.div>
          )}

          {step === 'result' && result && (
            <motion.div key="result" className="h-full">
              <ResultScreen result={result} onReset={handleReset} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}