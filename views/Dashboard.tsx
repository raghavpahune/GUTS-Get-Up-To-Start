
import React, { useState } from 'react';
import { globalStore } from '../store';
import { Gift, Plus, CheckCircle2, Circle, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Dashboard: React.FC = () => {
  const state = globalStore.getState();
  const [taskInput, setTaskInput] = useState('');

  const handleAddTask = () => {
    if (taskInput.trim()) {
      globalStore.addTask(taskInput);
      setTaskInput('');
    }
  };

  const claimGift = () => {
    const xp = globalStore.claimMysteryBox();
    alert(`WARRIOR REWARD: +${xp} XP Added!`);
  };

  return (
    <div className="p-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Goal Quote Card */}
      <section className="bg-gradient-to-br from-[#1CB0F6] to-[#1999d9] rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
        <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full blur-xl" />
        <h3 className="text-sm font-black uppercase tracking-widest opacity-80 mb-2">Daily Briefing</h3>
        <p className="text-xl font-extrabold italic leading-snug">
          "{state.user.goal === 'Build my Startup' ? 'Founders do not hit snooze. They build empires while others dream.' : 'Every effort today is a brick in your future wall. Build it high.'}"
        </p>
        <div className="mt-4 text-xs font-bold uppercase tracking-widest bg-white/20 inline-block px-3 py-1 rounded-full">
          Mission: {state.user.goal}
        </div>
      </section>

      {/* XP & Mystery Box */}
      <section className="flex items-center gap-4">
        <div className="flex-1 bg-white p-4 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="p-3 bg-yellow-50 text-yellow-600 rounded-2xl">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Total XP</div>
            <div className="text-2xl font-black text-slate-800">{state.user.xp}</div>
          </div>
        </div>
        
        {state.user.mysteryBoxAvailable && (
          <button 
            onClick={claimGift}
            className="w-20 bg-yellow-400 p-4 rounded-3xl shadow-lg border-b-4 border-yellow-600 flex flex-col items-center animate-bounce transition-transform active:scale-90"
          >
            <Gift className="w-8 h-8 text-slate-900" />
            <span className="text-[8px] font-black text-slate-900 mt-1 uppercase">CLAIM</span>
          </button>
        )}
      </section>

      {/* Boss Task System */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-slate-800 uppercase tracking-tight">Today's Boss Task</h2>
          <span className="text-[10px] font-black text-[#58CC02] bg-green-50 px-2 py-1 rounded-full uppercase">+30 XP</span>
        </div>

        <div className="relative group">
          <input 
            className="w-full bg-white p-5 pr-16 rounded-3xl border-2 border-slate-100 shadow-sm text-slate-800 font-bold placeholder:text-slate-300 focus:border-[#1CB0F6] outline-none transition-all"
            placeholder="What's the #1 priority today?"
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
          />
          <button 
            onClick={handleAddTask}
            className="absolute right-3 top-3 w-10 h-10 bg-[#1CB0F6] text-white rounded-2xl flex items-center justify-center hover:bg-[#1999d9] active:scale-90 transition-all shadow-md"
          >
            <Plus className="w-6 h-6 stroke-[3]" />
          </button>
        </div>

        <div className="space-y-3">
          <AnimatePresence>
            {state.tasks.map((task) => (
              <motion.div 
                key={task.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`flex items-center gap-4 p-5 rounded-3xl border transition-all ${
                  task.completed ? 'bg-slate-50 border-slate-100' : 'bg-white border-slate-100 shadow-sm'
                }`}
              >
                <button onClick={() => globalStore.toggleTask(task.id)}>
                  {task.completed ? (
                    <CheckCircle2 className="w-8 h-8 text-[#58CC02] fill-green-50" />
                  ) : (
                    <Circle className="w-8 h-8 text-slate-200" />
                  )}
                </button>
                <span className={`flex-1 font-bold text-lg ${task.completed ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                  {task.title}
                </span>
                {!task.completed && (
                  <div className="text-[10px] font-black text-slate-300">🔥 1</div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Forest Teaser */}
      <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-black text-slate-800 uppercase tracking-tight">Your Forest</h2>
          <span className="text-sm font-black text-slate-400">{state.user.trees} Trees</span>
        </div>
        <div className="grid grid-cols-6 gap-2">
          {Array.from({ length: 18 }).map((_, i) => (
            <div key={i} className={`aspect-square rounded-xl flex items-center justify-center text-lg ${i < state.user.trees ? 'bg-green-50 grayscale-0 animate-pulse' : 'bg-slate-50 grayscale'}`}>
              {i < state.user.trees ? '🌳' : '🌱'}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
