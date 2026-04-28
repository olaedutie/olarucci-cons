import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Sparkles, Send, CheckCircle2, Moon, Clock, Zap, Smile, Meh, Frown, Coffee, Ghost, ArrowRight } from 'lucide-react';
import { User } from 'firebase/auth';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { format } from 'date-fns';
import { getAIRecommendations } from '../lib/gemini';
import { RiskLevel, Mood } from '../types';

export default function CheckIn({ user }: { user: User }) {
  const [mood, setMood] = useState<Mood>('okay');
  const [energy, setEnergy] = useState<number>(5);
  const [sleep, setSleep] = useState<number>(7);
  const [work, setWork] = useState<number>(8);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [recommendation, setRecommendation] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const calculateRisk = (): RiskLevel => {
    if (work > 12 || sleep < 4 || mood === 'burned_out') return 'high';
    if (work > 10 || sleep < 6 || mood === 'tired' || energy < 4) return 'medium';
    return 'low';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const risk = calculateRisk();
    const dateStr = format(new Date(), 'yyyy-MM-dd');
    const path = `checkins/${dateStr}_${user.uid}`;
    
    const checkinData = {
      userId: user.uid,
      date: dateStr,
      mood,
      energy,
      sleepHours: sleep,
      workHours: work,
      burnoutRisk: risk,
      createdAt: serverTimestamp(),
    };

    try {
      await setDoc(doc(db, 'checkins', `${dateStr}_${user.uid}`), checkinData);
      
      // Get AI Advice
      const advice = await getAIRecommendations(checkinData);
      setRecommendation(advice);
      setSubmitted(true);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    } finally {
      setIsSubmitting(false);
    }
  };

  const moodItems: { type: Mood, icon: any, label: string }[] = [
    { type: 'great', icon: Smile, label: 'Great' },
    { type: 'good', icon: Coffee, label: 'Good' },
    { type: 'okay', icon: Meh, label: 'Okay' },
    { type: 'tired', icon: Moon, label: 'Tired' },
    { type: 'burned_out', icon: Ghost, label: 'Burned Out' },
  ];

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto py-12">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-[3rem] border border-emerald-100 text-center shadow-xl shadow-emerald-50"
        >
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-8 text-emerald-600">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-bold mb-4">Check-in Complete!</h2>
          <p className="text-gray-500 mb-10">Your energy levels have been updated. Here is your AI-powered recovery advice:</p>
          
          <div className="p-8 bg-teal-50 rounded-[2rem] text-left border border-teal-100 relative overflow-hidden group">
            <Sparkles className="absolute top-4 right-4 w-6 h-6 text-teal-600 opacity-20 group-hover:opacity-100 transition-opacity" />
            <div className="prose prose-teal max-w-none text-teal-900 leading-relaxed font-medium">
              {recommendation?.split('\n').map((line, i) => (
                <p key={i} className="mb-2 last:mb-0">{line}</p>
              ))}
            </div>
          </div>

          <button 
            onClick={() => window.location.href = '/'}
            className="mt-10 px-8 py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-gray-800 transition-all"
          >
            Go to Dashboard
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto py-8">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Daily Check-In</h1>
        <p className="text-gray-500 mt-2">How are you feeling today, {user.displayName?.split(' ')[0]}?</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-12">
        {/* Mood Selection */}
        <section>
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-8 block text-center">Current Mood</label>
          <div className="flex flex-wrap justify-center gap-4">
            {moodItems.map((item) => (
              <button
                key={item.type}
                type="button"
                onClick={() => setMood(item.type)}
                className={`flex flex-col items-center gap-3 p-6 rounded-[2rem] transition-all duration-300 border-2 w-28 group ${
                  mood === item.type 
                    ? 'border-teal-600 bg-white text-teal-700 shadow-lg shadow-teal-100/50 scale-105' 
                    : 'border-transparent bg-white text-slate-400 hover:bg-slate-50'
                }`}
              >
                <item.icon className={`w-10 h-10 transition-transform ${mood === item.type ? 'scale-110' : 'group-hover:scale-105'}`} />
                <span className="text-[10px] font-black uppercase tracking-wider">{item.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Sliders */}
        <div className="bg-white p-12 rounded-[3rem] border border-slate-100 space-y-12 shadow-sm">
          <section>
            <div className="flex justify-between mb-6">
              <label className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-500" />
                Energy Level
              </label>
              <span className="text-teal-600 font-black text-xl">{energy}/10</span>
            </div>
            <input 
              type="range" min="1" max="10" 
              value={energy} onChange={(e) => setEnergy(parseInt(e.target.value))}
              className="w-full h-2.5 bg-slate-100 rounded-full appearance-none cursor-pointer accent-teal-600"
            />
          </section>

          <section>
            <div className="flex justify-between mb-6">
              <label className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                <Moon className="w-4 h-4 text-blue-500" />
                Sleep Hours
              </label>
              <span className="text-blue-600 font-black text-xl">{sleep}h</span>
            </div>
            <input 
              type="range" min="0" max="16" step="0.5"
              value={sleep} onChange={(e) => setSleep(parseFloat(e.target.value))}
              className="w-full h-2.5 bg-slate-100 rounded-full appearance-none cursor-pointer accent-blue-600"
            />
          </section>

          <section>
            <div className="flex justify-between mb-6">
              <label className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
                <Clock className="w-4 h-4 text-teal-500" />
                Work Hours
              </label>
              <span className="text-teal-600 font-black text-xl">{work}h</span>
            </div>
            <input 
              type="range" min="0" max="18" step="0.5"
              value={work} onChange={(e) => setWork(parseFloat(e.target.value))}
              className="w-full h-2.5 bg-slate-100 rounded-full appearance-none cursor-pointer accent-teal-600"
            />
          </section>
        </div>

        <button 
          type="submit"
          disabled={isSubmitting}
          className="w-full py-6 bg-slate-900 text-white rounded-[2rem] font-black text-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-3 disabled:opacity-50 shadow-2xl shadow-slate-200 active:scale-[0.98]"
        >
          {isSubmitting ? (
            <>Analyzing with AI...</>
          ) : (
            <>Complete Check-In <ArrowRight className="w-6 h-6" /></>
          )}
        </button>
      </form>
    </div>
  );
}
