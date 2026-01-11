
import React, { useState, useEffect } from 'react';
import { globalStore } from '../store';
import { Timer, Power, Lock, Zap } from 'lucide-react';

export const FocusView: React.FC = () => {
  const state = globalStore.getState();
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    const ticker = setInterval(() => {
      if (state.focus.isActive && state.focus.startTime) {
        const elapsed = Math.floor((Date.now() - state.focus.startTime) / 1000);
        const total = state.focus.duration * 60;
        const remaining = Math.max(0, total - elapsed);
        setTimeLeft(remaining);
        
        if (remaining === 0) {
          globalStore.endFocus();
        }
      }
    }, 1000);
    return () => clearInterval(ticker);
  }, [state.focus]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const progress = state.focus.isActive 
    ? (timeLeft / (state.focus.duration * 60)) * 100 
    : 100;

  return (
    <div className="p-6 space-y-8 flex flex-col items-center">
      <div className="text-center">
        <h1 className="text-3xl font-black text-slate-800 uppercase tracking-tight">Focus Zone</h1>
        <p className="text-slate-400 font-bold">Plant a tree, grow your empire.</p>
      </div>

      <div className="relative w-72 h-72 flex items-center justify-center">
        <svg className="absolute inset-0 w-full h-full -rotate-90">
          <circle cx="144" cy="144" r="130" stroke="white" strokeWidth="12" fill="transparent" className="shadow-inner" />
          <circle 
            cx="144" cy="144" r="130" 
            stroke={state.focus.isActive ? '#58CC02' : '#1CB0F6'} 
            strokeWidth="12" 
            fill="transparent" 
            strokeDasharray={816} 
            strokeDashoffset={816 - (816 * progress) / 100} 
            strokeLinecap="round"
            className="transition-all duration-1000"
          />
        </svg>
        
        <div className="flex flex-col items-center">
          <div className="text-6xl mb-2">{state.focus.isActive ? (timeLeft > (state.focus.duration * 60) / 2 ? '🌱' : '🌳') : '🌰'}</div>
          <span className="text-6xl font-black text-slate-800 tracking-tighter">
            {state.focus.isActive ? formatTime(timeLeft) : `${state.focus.duration}:00`}
          </span>
        </div>
      </div>

      <div className="w-full space-y-6">
        {!state.focus.isActive ? (
          <>
            <div className="grid grid-cols-2 gap-4">
              {[25, 50].map((m) => (
                <button
                  key={m}
                  onClick={() => globalStore.startFocus(m)}
                  className={`p-6 rounded-3xl border-2 flex flex-col items-center gap-2 transition-all ${
                    state.focus.duration === m ? 'border-[#1CB0F6] bg-blue-50 text-[#1CB0F6]' : 'border-slate-100 text-slate-400'
                  }`}
                >
                  <span className="text-2xl font-black">{m}m</span>
                  <span className="text-[10px] font-black uppercase tracking-widest">Warp Session</span>
                </button>
              ))}
            </div>
            <button 
              onClick={() => globalStore.startFocus(state.focus.duration)}
              className="w-full bg-[#1CB0F6] text-white p-6 rounded-3xl font-black text-2xl shadow-xl hover:bg-[#1999d9] active:scale-95 transition-all"
            >
              START SESSION
            </button>
          </>
        ) : (
          <div className="space-y-4">
            <div className="bg-red-50 p-6 rounded-3xl border border-red-100 text-center">
              <Lock className="w-8 h-8 text-red-500 mx-auto mb-2" />
              <p className="text-red-600 font-bold uppercase text-xs tracking-widest">Distraction Apps Blocked</p>
              <div className="flex justify-center gap-2 mt-2">
                {state.focus.blockedApps.map(a => <span key={a} className="bg-white/50 px-2 py-1 rounded text-[8px] font-black text-red-800 uppercase">{a}</span>)}
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => globalStore.cancelFocus()}
                className="flex-1 bg-slate-200 text-slate-600 p-6 rounded-3xl font-black text-xl active:scale-95 transition-all"
              >
                KILL TREE
              </button>
              {state.focus.isEmergencyActive ? (
                <div className="flex-1 bg-red-600 text-white p-6 rounded-3xl font-black text-xl text-center">
                  EMERGENCY: {60 - Math.floor((Date.now() - (state.focus.emergencyStartTime || 0)) / 1000)}s
                </div>
              ) : (
                <button 
                  onClick={() => globalStore.requestEmergency()}
                  className="flex-1 bg-orange-500 text-white p-6 rounded-3xl font-black text-xl shadow-lg active:scale-95 transition-all"
                >
                  EMERGENCY
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="pt-8 w-full border-t flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-yellow-50 rounded-xl flex items-center justify-center text-yellow-600">
            <Zap className="w-5 h-5 fill-current" />
          </div>
          <span className="text-sm font-bold text-slate-500">Reward: +{Math.round(20 * (state.focus.duration / 60))} XP</span>
        </div>
        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-100 px-3 py-1.5 rounded-full">
          Hardcore Mode Active
        </div>
      </div>
    </div>
  );
};
