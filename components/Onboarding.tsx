
import React, { useState } from 'react';
import { globalStore } from '../store';
import { GoalType } from '../types';
import { Flame, Target, Rocket, Shield, HeartPulse } from 'lucide-react';

export const Onboarding: React.FC = () => {
  const [name, setName] = useState('');
  const [goal, setGoal] = useState<GoalType | null>(null);
  const [step, setStep] = useState(1);

  const goals = [
    { type: GoalType.ACADEMIC, icon: <Target className="w-6 h-6" />, desc: "Ace my exams" },
    { type: GoalType.STARTUP, icon: <Rocket className="w-6 h-6" />, desc: "Launch my business" },
    { type: GoalType.FITNESS, icon: <HeartPulse className="w-6 h-6" />, desc: "Get in peak shape" },
    { type: GoalType.PERSONAL, icon: <Shield className="w-6 h-6" />, desc: "Master my time" }
  ];

  if (step === 1) {
    return (
      <div className="fixed inset-0 bg-[#1CB0F6] flex flex-col items-center justify-center p-8 text-white z-50">
        <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mb-8 shadow-2xl animate-bounce">
          <span className="text-6xl">🦁</span>
        </div>
        <h1 className="text-4xl font-extrabold mb-4 text-center">I AM READY.</h1>
        <p className="text-lg opacity-90 mb-12 text-center">Procrastination ends today. What's your name, warrior?</p>
        
        <input
          autoFocus
          className="w-full max-w-sm p-4 rounded-2xl border-none text-slate-800 text-xl font-bold focus:ring-4 focus:ring-blue-300 outline-none"
          placeholder="Enter name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && name.trim() && setStep(2)}
        />
        
        {name.trim() && (
          <button 
            onClick={() => setStep(2)}
            className="mt-8 bg-white text-[#1CB0F6] px-12 py-4 rounded-2xl font-black text-xl hover:bg-slate-50 active:scale-95 transition-all shadow-xl"
          >
            CONTINUE
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-white flex flex-col items-center p-8 z-50 overflow-y-auto no-scrollbar">
      <div className="flex items-center gap-2 text-[#1CB0F6] mb-8 mt-12">
        <Flame className="w-8 h-8 fill-current" />
        <span className="text-2xl font-black">CHOOSE YOUR MISSION</span>
      </div>
      
      <p className="text-slate-500 mb-8 text-center text-lg">Why are you using GUTS? We'll tailor your motivation to this goal.</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-md">
        {goals.map((g) => (
          <button
            key={g.type}
            onClick={() => setGoal(g.type)}
            className={`flex flex-col items-center p-6 rounded-3xl border-2 transition-all ${
              goal === g.type ? 'border-[#1CB0F6] bg-blue-50' : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className={`p-4 rounded-2xl mb-4 ${goal === g.type ? 'bg-[#1CB0F6] text-white' : 'bg-slate-100 text-slate-400'}`}>
              {g.icon}
            </div>
            <span className="font-bold text-slate-700">{g.type}</span>
            <span className="text-sm text-slate-400 mt-1">{g.desc}</span>
          </button>
        ))}
      </div>

      {goal && (
        <button 
          onClick={() => globalStore.completeOnboarding(name, goal)}
          className="mt-12 bg-[#58CC02] text-white px-12 py-5 rounded-2xl font-black text-2xl hover:bg-green-600 active:scale-95 transition-all shadow-xl"
        >
          WARRIOR MODE
        </button>
      )}
      
      <button onClick={() => setStep(1)} className="mt-6 text-slate-400 font-bold underline">BACK</button>
    </div>
  );
};
