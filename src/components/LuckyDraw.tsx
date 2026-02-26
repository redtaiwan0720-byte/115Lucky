import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RotateCcw, Settings2, Sparkles } from 'lucide-react';

interface LuckyDrawProps {
  names: string[];
}

export default function LuckyDraw({ names }: LuckyDrawProps) {
  const [isDrawing, setIsDrawing] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);
  const [allowRepeat, setAllowRepeat] = useState(false);
  const [remainingNames, setRemainingNames] = useState<string[]>([]);
  const [winnersHistory, setWinnersHistory] = useState<string[]>([]);
  const [displayingName, setDisplayingName] = useState<string>('???');
  
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setRemainingNames(names);
  }, [names]);

  const startDraw = () => {
    if (isDrawing) return;
    
    const pool = allowRepeat ? names : remainingNames;
    if (pool.length === 0) {
      alert('名單已抽完！');
      return;
    }

    setIsDrawing(true);
    setWinner(null);

    let counter = 0;
    const duration = 3000; // 3 seconds
    const interval = 50;
    const totalSteps = duration / interval;

    timerRef.current = window.setInterval(() => {
      const randomIndex = Math.floor(Math.random() * pool.length);
      setDisplayingName(pool[randomIndex]);
      
      counter++;
      if (counter >= totalSteps) {
        if (timerRef.current) clearInterval(timerRef.current);
        
        const finalWinnerIndex = Math.floor(Math.random() * pool.length);
        const finalWinner = pool[finalWinnerIndex];
        
        setWinner(finalWinner);
        setDisplayingName(finalWinner);
        setIsDrawing(false);
        setWinnersHistory(prev => [finalWinner, ...prev]);
        
        if (!allowRepeat) {
          setRemainingNames(prev => prev.filter((_, i) => i !== finalWinnerIndex));
        }
      }
    }, interval);
  };

  const reset = () => {
    setRemainingNames(names);
    setWinnersHistory([]);
    setWinner(null);
    setDisplayingName('???');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Settings */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-black/5 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Settings2 className="w-5 h-5 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">抽籤設定:</span>
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={allowRepeat}
              onChange={(e) => setAllowRepeat(e.target.checked)}
              className="w-4 h-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
            />
            <span className="text-sm text-gray-600">允許重複中獎</span>
          </label>
        </div>
        <button
          onClick={reset}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-indigo-600 transition-colors"
        >
          <RotateCcw className="w-4 h-4" /> 重設抽籤
        </button>
      </div>

      {/* Main Draw Area */}
      <div className="relative bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl p-12 text-center shadow-xl overflow-hidden min-h-[400px] flex flex-col items-center justify-center">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-48 h-48 bg-white rounded-full blur-3xl" />
        </div>

        <AnimatePresence mode="wait">
          {!winner ? (
            <motion.div
              key="drawing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="space-y-8"
            >
              <div className="text-7xl font-bold text-white tracking-wider drop-shadow-lg">
                {displayingName}
              </div>
              <button
                onClick={startDraw}
                disabled={isDrawing || names.length === 0}
                className="px-12 py-4 bg-white text-indigo-600 rounded-2xl font-bold text-xl shadow-lg hover:shadow-2xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3 mx-auto"
              >
                {isDrawing ? (
                  <>
                    <Sparkles className="w-6 h-6 animate-spin" />
                    抽籤中...
                  </>
                ) : (
                  <>
                    <Trophy className="w-6 h-6" />
                    開始抽籤
                  </>
                )}
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="winner"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              <motion.div
                animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Trophy className="w-24 h-24 text-yellow-400 mx-auto drop-shadow-[0_0_15px_rgba(250,204,21,0.5)]" />
              </motion.div>
              <div className="space-y-2">
                <p className="text-indigo-100 font-medium uppercase tracking-widest text-sm">恭喜中獎者</p>
                <h2 className="text-6xl font-black text-white drop-shadow-lg">{winner}</h2>
              </div>
              <button
                onClick={() => setWinner(null)}
                className="px-8 py-3 bg-white/20 hover:bg-white/30 text-white rounded-xl font-medium backdrop-blur-sm transition-all"
              >
                繼續抽籤
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* History */}
      {winnersHistory.length > 0 && (
        <div className="bg-white rounded-2xl border border-black/5 shadow-sm overflow-hidden">
          <div className="p-4 border-bottom border-gray-100 bg-gray-50/50 flex items-center gap-2">
            <Trophy className="w-4 h-4 text-yellow-500" />
            <h3 className="font-semibold text-gray-900">中獎紀錄</h3>
          </div>
          <div className="p-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {winnersHistory.map((name, i) => (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={`${name}-${i}`}
                  className="px-4 py-2 bg-yellow-50 text-yellow-800 rounded-xl text-sm font-medium border border-yellow-100 flex items-center justify-between"
                >
                  <span>{name}</span>
                  <span className="text-[10px] opacity-50">#{winnersHistory.length - i}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
