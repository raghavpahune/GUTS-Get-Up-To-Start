
import React from 'react';
import { globalStore } from '../store';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { AlertTriangle, TrendingUp, Zap } from 'lucide-react';

export const InsightsView: React.FC = () => {
  const state = globalStore.getState();

  const mockData = [
    { day: 'Mon', focus: 45, alarms: 1 },
    { day: 'Tue', focus: 30, alarms: 1 },
    { day: 'Wed', focus: 60, alarms: 1 },
    { day: 'Thu', focus: 25, alarms: 0 },
    { day: 'Fri', focus: 50, alarms: 1 },
    { day: 'Sat', focus: 15, alarms: 1 },
    { day: 'Sun', focus: 40, alarms: 1 },
  ];

  return (
    <div className="p-6 space-y-8 animate-in fade-in duration-500">
      <div className="text-center">
        <h1 className="text-3xl font-black text-slate-800 uppercase tracking-tight">Warrior Analytics</h1>
        <p className="text-slate-400 font-bold">Know your enemies. Know your peaks.</p>
      </div>

      {/* Consistency Score */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5">
          <TrendingUp className="w-32 h-32" />
        </div>
        <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Consistency Score</div>
        <div className="text-7xl font-black text-[#1CB0F6] mb-2">84</div>
        <div className="flex items-center justify-center gap-2 text-[#58CC02] font-black uppercase text-sm">
          <TrendingUp className="w-4 h-4" />
          +12% this week
        </div>
      </div>

      {/* Focus Chart */}
      <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
        <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6">Focus Minutes / Week</h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={mockData}>
              <Bar dataKey="focus" radius={[10, 10, 0, 0]}>
                {mockData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.focus > 40 ? '#1CB0F6' : '#dbeafe'} />
                ))}
              </Bar>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 900, fill: '#94a3b8' }} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* AI Prediction */}
      <section className="bg-orange-50 border-2 border-orange-100 p-6 rounded-3xl space-y-4">
        <div className="flex items-center gap-3">
          <AlertTriangle className="w-6 h-6 text-orange-500" />
          <h3 className="text-lg font-black text-orange-700 uppercase tracking-tight">AI Warning</h3>
        </div>
        <p className="text-orange-800/80 font-bold leading-relaxed">
          Based on your recent sleep patterns and Thursday focus dips, you are <span className="text-orange-950 underline">73% likely</span> to struggle with tomorrow's alarm.
        </p>
        <div className="bg-white/50 p-4 rounded-2xl flex items-center gap-3">
          <Zap className="w-5 h-5 text-orange-500 fill-current" />
          <span className="text-[10px] font-black text-orange-800 uppercase leading-tight">Action: Set a "Math" challenge for higher activation.</span>
        </div>
      </section>

      {/* Comparison */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-2">You</div>
          <div className="text-2xl font-black text-slate-800">4.2h</div>
          <div className="text-[8px] font-black text-slate-400 uppercase">Avg Daily Focus</div>
        </div>
        <div className="bg-[#1CB0F6] p-6 rounded-3xl shadow-lg">
          <div className="text-[10px] font-black text-white/60 uppercase tracking-widest leading-none mb-2">Elite Warrior</div>
          <div className="text-2xl font-black text-white">6.5h</div>
          <div className="text-[8px] font-black text-white/60 uppercase">Top 1% benchmark</div>
        </div>
      </div>
    </div>
  );
};
