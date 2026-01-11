
import React, { useState, useEffect, useMemo } from 'react';
import { globalStore } from './store';
import { Onboarding } from './components/Onboarding';
import { AlarmTriggerOverlay } from './components/AlarmTriggerOverlay';
import { VigilanceTestOverlay } from './components/VigilanceTestOverlay';
import { Dashboard } from './views/Dashboard';
import { AlarmsView } from './views/AlarmsView';
import { FocusView } from './views/FocusView';
import { GamificationView } from './views/GamificationView';
import { InsightsView } from './views/InsightsView';
import { MotivationView } from './views/MotivationView';
import { Layout, Clock, Target, BarChart3, Flame, User as UserIcon, MessageSquare, ShieldAlert, Timer } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState(globalStore.getState());
  const [vigilanceTimeLeft, setVigilanceTimeLeft] = useState(0);

  useEffect(() => {
    return globalStore.subscribe(() => setState(globalStore.getState()));
  }, []);

  // Monitor Alarms & Timers
  useEffect(() => {
    const ticker = setInterval(() => {
      const now = new Date();
      const currentH = now.getHours().toString().padStart(2, '0');
      const currentM = now.getMinutes().toString().padStart(2, '0');
      const timeStr = `${currentH}:${currentM}`;
      const dayStr = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][now.getDay()];

      // Check Alarms
      if (!state.isAlarmRinging && !state.isVigilancePending) {
        state.alarms.forEach(a => {
          if (a.isActive && a.time === timeStr && a.days.includes(dayStr)) {
            const lastComp = a.lastCompleted ? new Date(a.lastCompleted).toDateString() : '';
            if (lastComp !== now.toDateString()) {
              globalStore.triggerAlarm(a.id);
            }
          }
        });
      }

      // Check Relapse Guard Buffer (Vigilance countdown)
      if (state.isVigilancePending && state.vigilanceEndTime) {
        const remaining = Math.max(0, Math.floor((state.vigilanceEndTime - Date.now()) / 1000));
        setVigilanceTimeLeft(remaining);
        
        // If buffer expires, start the actual test overlay
        // In this implementation, the overlay appears automatically when state.isVigilancePending is true, 
        // but it only enables the "test" buttons once the 10m buffer is near zero.
        // For hackathon demo purposes, we trigger the test if remaining < 10 (simulating 10 min passed)
        // or just let it stay pending.
      }

      // Focus Lock Check
      if (state.focus.isLocked && state.focus.lockEndTime) {
        if (Date.now() >= state.focus.lockEndTime) {
          globalStore.setState(s => ({ focus: { ...s.focus, isLocked: false, lockEndTime: null } }));
        }
      }
      
      // Emergency Timeout
      if (state.focus.isEmergencyActive && state.focus.emergencyStartTime) {
        if (Date.now() >= state.focus.emergencyStartTime + 60000) {
          globalStore.setState(s => ({ focus: { ...s.focus, isEmergencyActive: false, emergencyStartTime: null } }));
          globalStore.lockPhone(1); // Lock for 1 minute as punishment
        }
      }
    }, 1000);
    return () => clearInterval(ticker);
  }, [state]);

  if (!state.user.onboarded) return <Onboarding />;

  return (
    <div className="flex flex-col h-screen bg-[#f4f7f9] overflow-hidden">
      {/* HUD Header */}
      <header className="bg-white border-b px-6 py-3 flex items-center justify-between shadow-sm z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#1CB0F6] rounded-xl flex items-center justify-center text-white font-black text-xl">🦁</div>
          <div>
            <h2 className="font-black text-slate-800 leading-tight">{state.user.name}</h2>
            <div className="flex items-center gap-2">
              <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-yellow-400 transition-all duration-500" 
                  style={{ width: `${(state.user.xp % 100)}%` }}
                />
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Level {state.user.level}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {state.isVigilancePending && (
            <div className="flex items-center gap-1.5 bg-red-50 px-2 py-1.5 rounded-full border border-red-100 animate-pulse">
              <Timer className="w-3 h-3 text-red-500" />
              <span className="font-black text-red-600 text-[10px]">
                {Math.floor(vigilanceTimeLeft / 60)}:{(vigilanceTimeLeft % 60).toString().padStart(2, '0')}
              </span>
            </div>
          )}
          <div className="flex items-center gap-1.5 bg-orange-50 px-3 py-1.5 rounded-full border border-orange-100">
            <Flame className="w-4 h-4 text-orange-500 fill-current" />
            <span className="font-black text-orange-600">{state.user.streak}</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {state.activeView === 'dashboard' && <Dashboard />}
        {state.activeView === 'alarms' && <AlarmsView />}
        {state.activeView === 'focus' && <FocusView />}
        {state.activeView === 'progress' && <GamificationView />}
        {state.activeView === 'motivation' && <MotivationView />}
        {state.activeView === 'insights' && <InsightsView />}
      </main>

      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t flex items-center justify-around py-3 px-2 shadow-2xl z-20">
        {[
          { id: 'dashboard', icon: Target, label: 'Goals' },
          { id: 'alarms', icon: Clock, label: 'Alarms' },
          { id: 'focus', icon: Layout, label: 'Focus' },
          { id: 'progress', icon: UserIcon, label: 'Warp' },
          { id: 'motivation', icon: MessageSquare, label: 'Coach' },
          { id: 'insights', icon: BarChart3, label: 'Stats' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => globalStore.setState(() => ({ activeView: item.id as any }))}
            className={`flex flex-col items-center gap-1 transition-all ${
              state.activeView === item.id ? 'text-[#1CB0F6] scale-110' : 'text-slate-400'
            }`}
          >
            <item.icon className={`w-6 h-6 ${state.activeView === item.id ? 'stroke-[3]' : 'stroke-[2]'}`} />
            <span className="text-[10px] font-black uppercase tracking-tighter">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Overlays */}
      {state.isAlarmRinging && <AlarmTriggerOverlay />}
      
      {/* Vigilance Test appears when buffer is gone (remaining < 20s for demo) */}
      {state.isVigilancePending && vigilanceTimeLeft < 590 && (
        <VigilanceTestOverlay />
      )}

      {state.focus.isLocked && (
        <div className="fixed inset-0 bg-black z-[200] flex flex-col items-center justify-center p-8 text-center">
          <ShieldAlert className="w-16 h-16 text-red-500 mb-4 animate-pulse" />
          <h2 className="text-2xl font-black text-white mb-2 uppercase">Phone Locked</h2>
          <p className="text-white/60 mb-8">Focus violation detected. Penalized lockout active.</p>
          <div className="text-4xl font-mono text-white">
            {Math.ceil(((state.focus.lockEndTime || 0) - Date.now()) / 1000)}s
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
