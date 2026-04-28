import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, ArrowRight, Zap, Target, Coffee } from 'lucide-react';
import { doc, updateDoc } from 'firebase/firestore';
import { db, auth } from '../lib/firebase';

export default function Onboarding({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(1);
  const [goals, setGoals] = useState<string[]>([]);

  const handleComplete = async () => {
    if (auth.currentUser) {
      await updateDoc(doc(db, 'users', auth.currentUser.uid), {
        onboardingCompleted: true
      });
      onComplete();
    }
  };

  const steps = [
    {
      title: "Welcome to the Shield",
      desc: "Burnout is the #1 killer of entrepreneur productivity in Nigeria. We're here to help you build resilience.",
      icon: Shield,
      bg: "bg-emerald-600"
    },
    {
      title: "Daily Check-In",
      desc: "Spend 30 seconds every day logging your energy and sleep. AI detects risks before you feel them.",
      icon: Zap,
      bg: "bg-amber-500"
    },
    {
      title: "Ready to Start?",
      desc: "Connect your real data. Start managing your energy, not just your time.",
      icon: Target,
      bg: "bg-blue-600"
    }
  ];

  const currentStep = steps[step - 1];

  return (
    <div className="h-screen w-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
      <AnimatePresence mode="wait">
        <motion.div 
          key={step}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-md w-full bg-white rounded-[3.5rem] p-16 text-center shadow-2xl shadow-slate-200 border border-slate-100"
        >
          <div className={`w-24 h-24 ${currentStep.bg} text-white rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 shadow-xl shadow-slate-100`}>
            <currentStep.icon className="w-12 h-12" />
          </div>
          <h1 className="text-4xl font-black text-slate-900 mb-6 tracking-tight">{currentStep.title}</h1>
          <p className="text-slate-500 font-medium leading-relaxed mb-14">{currentStep.desc}</p>
          
          <button 
            onClick={() => step < 3 ? setStep(step + 1) : handleComplete()}
            className="w-full py-6 bg-slate-950 text-white rounded-[2rem] font-black text-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-3 group active:scale-95"
          >
            {step === 3 ? "Launch Dashboard" : "Continue"} <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
          </button>

          <div className="flex justify-center gap-3 mt-12">
            {[1, 2, 3].map(i => (
              <div key={i} className={`h-2 rounded-full transition-all duration-500 ${step === i ? 'w-12 bg-teal-600' : 'w-3 bg-slate-100'}`} />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
