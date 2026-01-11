
import React, { useState, useEffect } from 'react';
import { globalStore } from '../store';
import { Timer } from 'lucide-react';

export const VigilanceTestOverlay: React.FC = () => {
  const [taps, setTaps] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const target = 50;

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timer);
          if (taps < target) {
            globalStore.failVigilance();
          } else {
            globalStore.completeVigilance();
          }
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [taps]);

  const progress = (taps / target) * 100;

  return (
    <div className="fixed inset-0 bg-[#1CB0F6] z-[101] flex flex-col items-center justify-center p-8 text-white">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Timer className="w-12 h-12" />
          <span className="text-5xl font-black">{timeLeft}s</span>
        </div>
        <h1 className="text-3xl font-black uppercase">Vigilance Test</h1>
        <p className="text-lg opacity-90 mt-2">Tap 50 times to prove you are awake.</p>
      </div>

      <div className="relative w-64 h-64 flex items-center justify-center mb-12">
        <svg className="absolute inset-0 w-full h-full -rotate-90">
          <circle cx="128" cy="128" r="120" stroke="white" strokeWidth="12" fill="transparent" className="opacity-20" />
          <circle 
            cx="128" cy="128" r="120" 
            stroke="white" strokeWidth="12" 
            fill="transparent" 
            strokeDasharray={754} 
            strokeDashoffset={754 - (754 * progress) / 100} 
            className="transition-all duration-300"
          />
        </svg>
        <button
          onClick={() => setTaps(t => t + 1)}
          className="relative w-48 h-48 bg-white text-[#1CB0F6] rounded-full flex items-center justify-center text-5xl font-black active:scale-90 transition-all shadow-2xl hover:bg-slate-50"
        >
          {taps}
        </button>
      </div>

      <div className="text-center">
        <p className="text-xl font-bold">{target - taps > 0 ? `${target - taps} taps remaining` : 'GOAL REACHED! Wait for timer...'}</p>
      </div>
    </div>
  );
};
