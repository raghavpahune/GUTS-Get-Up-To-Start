
import React, { useState } from 'react';
import { globalStore } from '../store';
import { ChallengeType } from '../types';
import { Plus, Trash2, Camera, Brain, Type as TypeIcon, BellRing, Clock } from 'lucide-react';

export const AlarmsView: React.FC = () => {
  const state = globalStore.getState();
  const [showModal, setShowModal] = useState(false);
  const [newTime, setNewTime] = useState('06:00');
  const [newType, setNewType] = useState<ChallengeType>(ChallengeType.PHOTO);
  const [selectedDays, setSelectedDays] = useState(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']);

  const toggleDay = (day: string) => {
    setSelectedDays(prev => prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]);
  };

  const handleAdd = () => {
    globalStore.addAlarm(newTime, newType, selectedDays);
    setShowModal(false);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-slate-800 uppercase tracking-tight">Alarms</h1>
          <p className="text-slate-400 font-bold">Hardcore activation mode only.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="w-14 h-14 bg-[#1CB0F6] text-white rounded-2xl flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all"
        >
          <Plus className="w-8 h-8 stroke-[3]" />
        </button>
      </div>

      <div className="space-y-4">
        {state.alarms.length === 0 ? (
          <div className="bg-slate-100 rounded-3xl p-12 text-center text-slate-400 font-bold border-2 border-dashed border-slate-200">
            <BellRing className="w-12 h-12 mx-auto mb-4 opacity-30" />
            NO ALARMS SET
          </div>
        ) : (
          state.alarms.map((alarm) => (
            <div key={alarm.id} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-4xl font-black text-slate-800 leading-none">{alarm.time}</span>
                  <div className={`p-1.5 rounded-lg ${alarm.isActive ? 'bg-blue-50 text-[#1CB0F6]' : 'bg-slate-50 text-slate-300'}`}>
                    {alarm.challengeType === ChallengeType.PHOTO ? <Camera className="w-4 h-4" /> : <Brain className="w-4 h-4" />}
                  </div>
                </div>
                <div className="flex gap-1">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
                    <span key={d} className={`text-[10px] font-black uppercase ${alarm.days.includes(d) ? 'text-[#1CB0F6]' : 'text-slate-200'}`}>
                      {d.charAt(0)}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => globalStore.toggleAlarm(alarm.id)}
                  className={`w-14 h-8 rounded-full transition-all relative ${alarm.isActive ? 'bg-[#58CC02]' : 'bg-slate-200'}`}
                >
                  <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all shadow-sm ${alarm.isActive ? 'right-1' : 'left-1'}`} />
                </button>
                <button onClick={() => globalStore.deleteAlarm(alarm.id)} className="p-2 text-slate-300 hover:text-red-500">
                  <Trash2 className="w-6 h-6" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center">
          <div className="bg-white w-full max-w-lg rounded-t-[3rem] p-8 space-y-8 animate-in slide-in-from-bottom-full duration-300">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-black text-slate-800">ADD ALARM</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 font-black">CLOSE</button>
            </div>

            <div className="flex items-center justify-center p-6 bg-slate-50 rounded-3xl">
              <input 
                type="time" 
                value={newTime} 
                onChange={(e) => setNewTime(e.target.value)}
                className="bg-transparent text-6xl font-black text-[#1CB0F6] outline-none"
              />
            </div>

            <div className="space-y-4">
              <span className="text-sm font-black text-slate-400 uppercase tracking-widest">Challenge Mission</span>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { type: ChallengeType.PHOTO, icon: <Camera />, label: 'Photo' },
                  { type: ChallengeType.TYPING, icon: <TypeIcon />, label: 'Typing' }
                ].map((t) => (
                  <button
                    key={t.type}
                    onClick={() => setNewType(t.type)}
                    className={`flex items-center justify-center gap-3 p-4 rounded-2xl border-2 font-bold transition-all ${
                      newType === t.type ? 'border-[#1CB0F6] bg-blue-50 text-[#1CB0F6]' : 'border-slate-100 text-slate-400'
                    }`}
                  >
                    {t.icon} {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-between">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
                <button
                  key={d}
                  onClick={() => toggleDay(d)}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-xs transition-all ${
                    selectedDays.includes(d) ? 'bg-[#1CB0F6] text-white' : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {d.charAt(0)}
                </button>
              ))}
            </div>

            <button 
              onClick={handleAdd}
              className="w-full bg-[#58CC02] text-white p-6 rounded-2xl font-black text-xl shadow-lg hover:bg-green-600 active:scale-95 transition-all"
            >
              SET ALARM
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
