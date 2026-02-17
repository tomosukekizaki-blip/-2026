import React from 'react';
import { motion } from 'framer-motion';
import { Network, Database, Cpu } from 'lucide-react';

export const ProcessingScreen: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full relative">
      {/* Background Pulse */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute inset-0 bg-gradient-radial from-cyan-900/20 to-transparent pointer-events-none"
      />

      <div className="relative z-10 flex flex-col items-center">
        <div className="relative w-32 h-32 mb-8">
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-4 border-t-cyan-500 border-r-transparent border-b-blue-500 border-l-transparent"
            />
             <motion.div
                animate={{ rotate: -180 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4 rounded-full border-2 border-t-purple-500 border-r-transparent border-b-transparent border-l-purple-500"
            />
            <div className="absolute inset-0 flex items-center justify-center">
                <Cpu className="w-10 h-10 text-cyan-300 animate-pulse" />
            </div>
        </div>

        <h2 className="text-2xl font-display text-white mb-2 tracking-widest">
          CONNECTING NODES...
        </h2>
        
        <div className="flex gap-2 text-cyan-400 font-mono text-sm">
            <Typewriter text={["業界データを分析中...", "シナジーを探索中...", "共創プランを作成中...", "CX戦略を最適化中..."]} />
        </div>
      </div>
    </div>
  );
};

// Simple typewriter effect component
const Typewriter = ({ text }: { text: string[] }) => {
    const [index, setIndex] = React.useState(0);
    const [displayed, setDisplayed] = React.useState("");

    React.useEffect(() => {
        let i = 0;
        const currentText = text[index];
        const timer = setInterval(() => {
            setDisplayed(currentText.substring(0, i + 1));
            i++;
            if (i > currentText.length + 10) { // Wait a bit at end
                clearInterval(timer);
                setIndex((prev) => (prev + 1) % text.length);
            }
        }, 100);
        return () => clearInterval(timer);
    }, [index, text]);

    return <span>{displayed}_</span>;
}