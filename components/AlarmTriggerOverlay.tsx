
import React, { useState, useEffect, useRef } from 'react';
import { globalStore } from '../store';
import { ChallengeType } from '../types';
import { Camera, ShieldAlert, CheckCircle, RefreshCw, XCircle } from 'lucide-react';
import { verifyImageChallenge } from '../services/geminiService';

export const AlarmTriggerOverlay: React.FC = () => {
  const state = globalStore.getState();
  const activeAlarm = state.alarms.find(a => a.id === state.activeAlarmId);
  const challengeType = activeAlarm?.challengeType || ChallengeType.TYPING;

  const [input, setInput] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationError, setVerificationError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const typingTarget = "I AM THE MASTER OF MY FATE";

  useEffect(() => {
    const interval = setInterval(() => {
      if (window.navigator.vibrate) window.navigator.vibrate([300, 100, 300]);
    }, 1000);

    if (challengeType === ChallengeType.PHOTO) {
      navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } })
        .then(stream => {
          if (videoRef.current) videoRef.current.srcObject = stream;
        })
        .catch(err => console.error("Camera access denied", err));
    }

    return () => {
      clearInterval(interval);
      if (videoRef.current?.srcObject) {
        (videoRef.current.srcObject as MediaStream).getTracks().forEach(track => track.stop());
      }
    };
  }, [challengeType]);

  const handleTypingDismiss = () => {
    if (input.toUpperCase().trim() === typingTarget) {
      globalStore.dismissAlarm();
    }
  };

  const handlePhotoCapture = async () => {
    if (!videoRef.current || !canvasRef.current) return;
    
    setIsVerifying(true);
    setVerificationError(null);

    const canvas = canvasRef.current;
    const video = videoRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx?.drawImage(video, 0, 0);
    
    const imageData = canvas.toDataURL('image/jpeg');
    
    // We expect a face or toothbrush for the demo
    const isValid = await verifyImageChallenge(imageData, 'face');
    
    if (isValid) {
      globalStore.dismissAlarm();
    } else {
      setVerificationError("Verification failed. Mission requires a clear face/object.");
      setIsVerifying(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-red-600 z-[100] flex flex-col items-center justify-center p-8 text-white overflow-y-auto">
      <div className="mb-6 flex flex-col items-center text-center">
        <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center animate-ping mb-4">
          <ShieldAlert className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-3xl font-black mb-1">MISSION REQUIRED</h1>
        <p className="text-lg text-white/90">
          {challengeType === ChallengeType.PHOTO 
            ? "Live verification required: FACE SCAN" 
            : "Type the oath to silence the alarm:"}
        </p>
      </div>

      <div className="w-full max-w-md bg-black/30 p-6 rounded-3xl backdrop-blur-xl border border-white/10">
        {challengeType === ChallengeType.TYPING ? (
          <div className="space-y-6">
            <div className="text-center">
              <span className="text-xl font-mono tracking-widest text-yellow-400 font-bold">{typingTarget}</span>
            </div>
            <input
              autoFocus
              className="w-full p-5 rounded-2xl bg-white text-slate-900 text-xl font-bold uppercase outline-none focus:ring-4 focus:ring-yellow-400"
              placeholder="TYPE HERE..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleTypingDismiss()}
            />
            <button
              disabled={input.toUpperCase().trim() !== typingTarget}
              onClick={handleTypingDismiss}
              className="w-full bg-yellow-400 text-slate-900 p-5 rounded-2xl font-black text-xl disabled:opacity-50 transition-all shadow-xl active:scale-95"
            >
              SILENCE ALARM
            </button>
          </div>
        ) : (
          <div className="space-y-6 flex flex-col items-center">
            <div className="relative w-full aspect-square bg-black rounded-2xl overflow-hidden border-2 border-white/20">
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                muted 
                className="w-full h-full object-cover scale-x-[-1]"
              />
              <canvas ref={canvasRef} className="hidden" />
              {isVerifying && (
                <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center">
                  <RefreshCw className="w-12 h-12 text-yellow-400 animate-spin mb-2" />
                  <span className="text-xs font-black uppercase tracking-widest">Gemini Verifying...</span>
                </div>
              )}
            </div>

            {verificationError && (
              <div className="bg-red-500/50 p-3 rounded-xl flex items-center gap-2 text-xs font-bold border border-red-400">
                <XCircle className="w-4 h-4" /> {verificationError}
              </div>
            )}

            <button
              disabled={isVerifying}
              onClick={handlePhotoCapture}
              className="w-full bg-white text-slate-900 p-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 active:scale-95 transition-all shadow-xl disabled:opacity-50"
            >
              <Camera className="w-6 h-6" /> CAPTURE & SCAN
            </button>
          </div>
        )}
      </div>

      <div className="mt-8 text-center text-white/60 space-y-1">
        <p className="text-sm font-bold uppercase tracking-tighter">Vigilance Test begins in 10 minutes</p>
        <p className="text-[10px] uppercase opacity-50">Closing the app will re-trigger the alarm</p>
      </div>
    </div>
  );
};
