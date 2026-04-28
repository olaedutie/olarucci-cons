import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RotateCcw, Timer, Shield, CheckCircle2, Zap } from 'lucide-react';
import { User } from 'firebase/auth';
import { db } from '../lib/firebase';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';

export default function Focus({ user }: { user: User }) {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'work' | 'break'>('work');
  const [task, setTask] = useState('');
  const [completedSessions, setCompletedSessions] = useState(0);
  
  const timerRef = useRef<any>(null);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleComplete();
    }
    return () => clearInterval(timerRef.current);
  }, [isActive, timeLeft]);

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(mode === 'work' ? 25 * 60 : 5 * 60);
  };

  const handleComplete = async () => {
    setIsActive(false);
    if (mode === 'work') {
      setCompletedSessions(prev => prev + 1);
      // Log to Firebase
      await addDoc(collection(db, 'focus_sessions'), {
        userId: user.uid,
        duration: 25,
        task: task || 'Focus Session',
        completedAt: serverTimestamp(),
      });
      // Switch to break
      setMode('break');
      setTimeLeft(5 * 60);
    } else {
      setMode('work');
      setTimeLeft(25 * 60);
    }
    
    // Play sound if possible in future
  };

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec.toString().padStart(2, '0')}`;
  };

  const progress = (timeLeft / (mode === 'work' ? 25 * 60 : 5 * 60)) * 100;

  return (
    <div className="max-w-xl mx-auto py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-3">Focus Mode</h1>
        <p className="text-slate-500 font-medium">Protect your time and energy.</p>
      </div>

      <div className="bg-slate-900 p-12 rounded-[3.5rem] shadow-2xl shadow-teal-900/20 flex flex-col items-center relative overflow-hidden group">
        {/* Progress Background Overlay */}
        <div className="absolute inset-x-0 bottom-0 bg-teal-600/10 transition-all duration-1000" style={{ height: `${100 - progress}%` }} />

        <div className="relative z-10 w-full text-white">
          {/* Mode Switcher */}
          <div className="flex bg-white/5 backdrop-blur-md p-1.5 rounded-2xl mb-14 max-w-[200px] mx-auto border border-white/10">
            <button 
              onClick={() => { setMode('work'); setTimeLeft(25 * 60); setIsActive(false); }}
              className={`flex-1 py-2.5 text-xs font-black uppercase tracking-widest rounded-xl transition-all ${mode === 'work' ? 'bg-white shadow-lg text-slate-900' : 'text-slate-400'}`}
            >
              Work
            </button>
            <button 
              onClick={() => { setMode('break'); setTimeLeft(5 * 60); setIsActive(false); }}
              className={`flex-1 py-2.5 text-xs font-black uppercase tracking-widest rounded-xl transition-all ${mode === 'break' ? 'bg-white shadow-lg text-slate-900' : 'text-slate-400'}`}
            >
              Break
            </button>
          </div>

          {/* Timer Display */}
          <div className="text-[120px] font-mono font-light tabular-nums text-white leading-none mb-14 text-center tracking-tighter opacity-90">
            {formatTime(timeLeft)}
          </div>

          {/* Task Input */}
          <div className="mb-14">
             <input 
               type="text" 
               placeholder="What are you working on?" 
               value={task}
               onChange={(e) => setTask(e.target.value)}
               className="w-full bg-transparent border-b-2 border-white/10 py-4 text-center text-xl font-medium focus:border-teal-500 outline-none transition-colors placeholder:text-slate-600"
             />
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-10">
            <button 
              onClick={resetTimer}
              className="p-5 rounded-2xl bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all"
            >
              <RotateCcw className="w-6 h-6" />
            </button>
            <button 
              onClick={toggleTimer}
              className={`w-24 h-24 rounded-[2.5rem] flex items-center justify-center transition-all transform hover:scale-105 active:scale-95 shadow-2xl ${
                isActive ? 'bg-white text-slate-900' : 'bg-teal-500 text-white shadow-teal-500/20'
              }`}
            >
              {isActive ? <Pause className="w-10 h-10" fill="currentColor" /> : <Play className="w-10 h-10 ml-1" fill="currentColor" />}
            </button>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-black text-teal-500">{completedSessions}</span>
              <span className="text-[9px] uppercase font-black tracking-[0.2em] opacity-40">Done</span>
            </div>
          </div>
        </div>
      </div>

      {/* Advice */}
      {mode === 'break' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-12 p-6 bg-blue-50 border border-blue-100 rounded-[2rem] text-blue-900 flex items-center gap-4"
        >
          <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
            <Zap className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="font-bold">Recovery Time</p>
            <p className="text-sm opacity-80">Drink some water and stretch. Avoid your phone for a deep recovery hit.</p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
