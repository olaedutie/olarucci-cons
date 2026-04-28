import React from 'react';
import { motion } from 'motion/react';
import { Shield, Sparkles, Zap, Moon, Clock, ArrowRight } from 'lucide-react';
import { signInWithGoogle } from '../lib/firebase';
import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Nav */}
      <nav className="max-w-7xl mx-auto px-10 py-10 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-teal-100/50">
            <Shield className="w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-800">Burnout Shield</span>
        </div>
        <button 
          onClick={() => signInWithGoogle()}
          className="px-6 py-3 rounded-2xl bg-white border border-slate-200 text-slate-900 font-bold hover:bg-slate-50 transition-all shadow-sm"
        >
          Sign In
        </button>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-10 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-teal-50 text-teal-700 text-[10px] font-black uppercase tracking-[0.2em] mb-10 border border-teal-100">
            <Sparkles className="w-3 h-3" />
            Built for Nigeria's Hustle Culture
          </div>
          <h1 className="text-7xl md:text-8xl font-black leading-[0.95] tracking-tighter text-slate-950 mb-10">
            Sustain your drive <br />
            <span className="text-teal-600 underline decoration-indigo-200 decoration-8 underline-offset-8">without burning out.</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-14 font-medium leading-relaxed">
            The AI recovery assistant that predicts burnout levels using 14 bio-productivity metrics. Scale your business, keep your health.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <button 
              onClick={() => signInWithGoogle()}
              className="px-10 py-5 rounded-[2rem] bg-slate-950 text-white text-lg font-black hover:bg-slate-800 transition-all flex items-center justify-center gap-3 shadow-2xl shadow-slate-200"
            >
              Start Your Free Trial <ArrowRight className="w-6 h-6" />
            </button>
            <Link 
              to="/selar"
              className="px-10 py-5 rounded-[2rem] bg-white border border-slate-200 text-slate-900 text-lg font-black hover:bg-slate-50 transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              Buy Source Code
            </Link>
          </div>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-3 gap-10 mt-32">
          {[
            { icon: Sparkles, title: "AI Recovery Flows", desc: "Automated daily recovery plans triggered by low baseline metrics.", bg: "bg-teal-50", text: "text-teal-600" },
            { icon: Zap, title: "Drift Mode Detection", desc: "Our algorithm detects when your work-recovery ratio begins to drift into high risk.", bg: "bg-blue-50", text: "text-blue-600" },
            { icon: Clock, title: "Precision Focus", desc: "Pomodoro timers that learn when you actually need a break, not just when 25 mins are up.", bg: "bg-amber-50", text: "text-amber-600" }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="p-10 rounded-[3rem] bg-white border border-slate-100 text-left hover:shadow-xl transition-all duration-500 group"
            >
              <div className={`w-16 h-16 rounded-3xl ${feature.bg} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                <feature.icon className={`w-8 h-8 ${feature.text}`} />
              </div>
              <h3 className="text-2xl font-black mb-4 text-slate-900 tracking-tight">{feature.title}</h3>
              <p className="text-slate-500 leading-relaxed font-medium">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Social Proof */}
      <section className="bg-slate-950 py-32 text-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-10 relative z-10 text-center">
          <h2 className="text-5xl font-black mb-16 tracking-tight">Fueling 2,000+ Africa-based businesses.</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
             <div className="text-3xl font-black tracking-tighter uppercase italic">Paystack</div>
             <div className="text-3xl font-black tracking-tighter uppercase italic">Flutterwave</div>
             <div className="text-3xl font-black tracking-tighter uppercase italic">Andela</div>
             <div className="text-3xl font-black tracking-tighter uppercase italic">Bento</div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-600/10 rounded-full blur-[120px] -mr-48 -mt-48" />
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-slate-100 text-center">
        <div className="flex flex-col items-center gap-8">
          <div className="flex gap-10 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
            <Link to="/selar" className="hover:text-teal-600 transition-colors">Digital Product Bundle</Link>
            <a href="#" className="hover:text-teal-600 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-teal-600 transition-colors">Security</a>
          </div>
          <p className="text-xs text-slate-300 font-bold tracking-widest">&copy; 2026 BURNOUT SHIELD. MADE FOR THE BUILDERS.</p>
        </div>
      </footer>
    </div>
  );
}
