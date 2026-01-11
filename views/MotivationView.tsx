
import React, { useState, useEffect } from 'react';
import { globalStore } from '../store';
import { fetchAIInstruction, playCoachVoice } from '../services/geminiService';
import { MessageSquare, Volume2, RefreshCw, Zap, ShieldCheck } from 'lucide-react';

export const MotivationView: React.FC = () => {
  const state = globalStore.getState();
  const [briefing, setBriefing] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const getNewBriefing = async () => {
    setLoading(true);
    const text = await fetchAIInstruction(state.user);
    setBriefing(text);
    setLoading(false);
  };

  useEffect(() => {
    getNewBriefing();
  }, []);

  const handlePlayVoice = () => {
    if (briefing) playCoachVoice(briefing);
  };

  return (
    <div className="p-6 space-y-8 animate-in zoom-in duration-500">
      <div className="text-center">
        <h1 className="text-3xl font-black text-slate-800 uppercase tracking-tight">Coach GUTS</h1>
        <p className="text-slate-400 font-bold tracking-widest text-[10px]">REAL-TIME MISSION COMMAND</p>
      </div>

      {/* Coach Avatar */}
      <div className="flex justify-center">
        <div className="relative">
          <div className="w-48 h-48 bg-[#1CB0F6] rounded-[3rem] rotate-3 flex items-center justify-center shadow-2xl relative z-10">
             <span className="text-8xl -rotate-3 select-none">🦁</span>
          </div>
          <div className="absolute inset-0 bg-yellow-400 rounded-[3rem] -rotate-3 scale-105" />
          <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-[#58CC02] rounded-2xl flex items-center justify-center text-white shadow-lg z-20 animate-bounce">
            <Zap className="w-6 h-6 fill-current" />
          </div>
        </div>
      </div>

      {/* Briefing Card */}
      <section className="bg-white p-8 rounded-[3rem] shadow-xl border-4 border-slate-50 relative">
        <div className="absolute -top-3 left-8 bg-black text-white px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase">
          Priority 1 Intelligence
        </div>
        
        {loading ? (
          <div className="flex flex-col items-center py-12 gap-4">
            <RefreshCw className="w-10 h-10 text-[#1CB0F6] animate-spin" />
            <p className="text-slate-400 font-bold animate-pulse">Analyzing failure patterns...</p>
          </div>
        ) : (
          <div className="space-y-6">
            <p className="text-2xl font-black text-slate-800 leading-tight">
              {briefing || "Stand down is not an option. Move now."}
            </p>
            <div className="flex gap-3">
              <button 
                onClick={handlePlayVoice}
                className="flex-1 bg-slate-900 text-white p-5 rounded-2xl flex items-center justify-center gap-3 font-black text-lg active:scale-95 transition-all"
              >
                <Volume2 className="w-6 h-6" /> LISTEN
              </button>
              <button 
                onClick={getNewBriefing}
                className="p-5 bg-slate-100 text-slate-400 rounded-2xl hover:text-[#1CB0F6] transition-colors"
              >
                <RefreshCw className="w-6 h-6" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Integrity Score */}
      <div className="bg-[#58CC02] p-6 rounded-3xl text-white flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-white/20 rounded-2xl">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] font-black uppercase opacity-70">Integrity Score</div>
            <div className="text-2xl font-black">UNSTOPPABLE</div>
          </div>
        </div>
        <div className="text-3xl font-black">100%</div>
      </div>

      <div className="text-center text-slate-400 font-black text-[10px] uppercase tracking-widest">
        Powered by Gemini 3 Flash Intelligence
      </div>
    </div>
  );
};
