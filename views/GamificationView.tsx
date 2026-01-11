
import React from 'react';
import { globalStore } from '../store';
import { Trophy, Award, Target, Flame, ChevronRight } from 'lucide-react';

export const GamificationView: React.FC = () => {
  const state = globalStore.getState();

  const ALL_BADGES = [
    { id: 'early-bird', label: '🔥 Early Riser', desc: '7 consecutive 6 AM alarms', icon: '⏰' },
    { id: 'vigilant', label: '🛡️ Vigilant Warrior', desc: '10 vigilance tests passed', icon: '⚔️' },
    { id: 'focus-master', label: '🌳 Forest Master', desc: '10 trees planted', icon: '🌳' },
    { id: 'century', label: '🏅 Century Club', desc: '100 day streak', icon: '💯' }
  ];

  return (
    <div className="p-6 space-y-8 animate-in fade-in duration-500">
      <div className="text-center">
        <h1 className="text-3xl font-black text-slate-800 uppercase tracking-tight">Warrior Progress</h1>
        <p className="text-slate-400 font-bold">You are {100 - (state.user.xp % 100)} XP from Level {state.user.level + 1}.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        {[
          { label: 'Longest Streak', value: state.user.streak, icon: <Flame />, color: 'text-orange-500 bg-orange-50' },
          { label: 'Trees Grown', value: state.user.trees, icon: <Award />, color: 'text-green-500 bg-green-50' },
          { label: 'Alarms Passed', value: Math.floor(state.user.xp / 50), icon: <Target />, color: 'text-blue-500 bg-blue-50' },
          { label: 'Current Level', value: state.user.level, icon: <Trophy />, color: 'text-yellow-500 bg-yellow-50' }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center text-center">
            <div className={`p-3 rounded-2xl mb-2 ${stat.color}`}>{stat.icon}</div>
            <span className="text-2xl font-black text-slate-800">{stat.value}</span>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</span>
          </div>
        ))}
      </div>

      {/* Badges */}
      <section className="space-y-4">
        <h2 className="text-xl font-black text-slate-800 uppercase tracking-tight">Badge Gallery</h2>
        <div className="grid grid-cols-2 gap-4">
          {ALL_BADGES.map((badge) => {
            const unlocked = state.user.badges.includes(badge.label);
            return (
              <div key={badge.id} className={`p-5 rounded-3xl border-2 transition-all relative overflow-hidden ${
                unlocked ? 'border-yellow-400 bg-yellow-50/30' : 'border-slate-100 bg-white opacity-40 grayscale'
              }`}>
                {unlocked && (
                  <div className="absolute top-0 right-0 w-8 h-8 bg-yellow-400 flex items-center justify-center rounded-bl-xl">
                    <Check className="w-4 h-4 text-white stroke-[4]" />
                  </div>
                )}
                <div className="text-4xl mb-3">{badge.icon}</div>
                <h3 className="font-black text-slate-800 leading-none">{badge.label}</h3>
                <p className="text-[10px] text-slate-500 mt-2 font-bold leading-tight uppercase">{badge.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Rewards Path */}
      <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-black text-slate-800 uppercase tracking-tight">Warrior Path</h2>
          <span className="text-xs font-black text-[#1CB0F6]">VIEW ALL</span>
        </div>
        <div className="space-y-6 relative">
          <div className="absolute left-[23px] top-6 bottom-6 w-1 bg-slate-100" />
          {[
            { level: 5, reward: 'Custom Alarm Sounds', completed: state.user.level >= 5 },
            { level: 10, reward: 'Warrior Avatar Kit', completed: state.user.level >= 10 },
            { level: 20, reward: 'Zen Master Theme', completed: state.user.level >= 20 }
          ].map((step, i) => (
            <div key={i} className="flex items-center gap-4 relative z-10">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black transition-all ${
                step.completed ? 'bg-[#58CC02] text-white' : 'bg-slate-100 text-slate-400'
              }`}>
                {step.level}
              </div>
              <div className="flex-1">
                <div className={`font-black uppercase tracking-tight ${step.completed ? 'text-slate-800' : 'text-slate-300'}`}>
                  {step.reward}
                </div>
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Unlock at Level {step.level}</div>
              </div>
              <ChevronRight className={`w-6 h-6 ${step.completed ? 'text-slate-400' : 'text-slate-200'}`} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const Check = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);
