import React from 'react';
import { motion } from 'motion/react';
import { 
  FileCode, 
  FileText, 
  Layout, 
  Shield, 
  CheckCircle2, 
  Zap, 
  DollarSign, 
  Download, 
  ExternalLink,
  Smartphone,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export default function SelarProduct() {
  const assets = [
    { icon: FileCode, title: "Full Source Code", desc: "React + Firebase + Tailwind code. Clean and modular." },
    { icon: FileText, title: "Setup Documentation", desc: "Step-by-step PDF to get the app running in 10 mins." },
    { icon: Layout, title: "UI Design Files", desc: "Figma structure and brand assets included." },
    { icon: Zap, title: "AI Integration Logic", desc: "Pre-configured Gemini API prompts and flows." }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20 font-sans">
      {/* Header */}
      <div className="bg-slate-950 py-24 text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-10 relative z-10">
          <div className="w-20 h-20 bg-teal-600 rounded-[2rem] flex items-center justify-center text-white mx-auto mb-10 shadow-3xl shadow-teal-500/20">
            <Shield className="w-10 h-10" />
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-6 leading-[0.95] tracking-tight">Launch Your Own <br /> <span className="text-teal-500">Burnout SaaS Today.</span></h1>
          <p className="text-slate-400 text-xl font-medium max-w-2xl mx-auto leading-relaxed">Full white-label SaaS codebase + documentation. Ready to monetize on Selar or Paystack.</p>
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#0d948810,transparent)]" />
      </div>

      <div className="max-w-7xl mx-auto px-10 mt-[-60px] relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-12">
            <section className="bg-white p-12 rounded-[3rem] border border-slate-100 shadow-2xl shadow-slate-200/50">
              <h2 className="text-3xl font-black mb-12 flex items-center gap-4 text-slate-900 tracking-tight">
                <Download className="w-8 h-8 text-teal-600" />
                Bundle Architecture
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {assets.map((asset, i) => (
                  <div key={i} className="p-8 rounded-3xl bg-slate-50 border border-slate-100 group hover:border-teal-300 transition-all duration-300 overflow-hidden relative">
                    <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition-all transform group-hover:-translate-y-1">
                      <asset.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-black mb-2 text-slate-900">{asset.title}</h3>
                    <p className="text-sm text-slate-500 font-medium leading-relaxed">{asset.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-2xl shadow-slate-200/50">
              <h2 className="text-3xl font-black mb-10 text-slate-900 tracking-tight">Sales Description Template</h2>
              <div className="p-10 bg-slate-900 rounded-[2.5rem] border border-slate-800 font-mono text-sm leading-relaxed text-slate-400 relative">
                <div className="absolute top-0 right-0 p-6 opacity-10">
                  <FileText className="w-24 h-24 text-white" />
                </div>
                <p className="font-black text-white mb-6 text-lg tracking-tight">[PRODUCT]: Burnout Shield AI - Elite SaaS Codebase</p>
                <div className="space-y-6">
                  <p className="text-teal-400 font-black underline decoration-2 underline-offset-4 uppercase tracking-wider"># Reclaim Productivity. Empower Your Market.</p>
                  <p>In Nigeria's high-pressure market, burnout is the quietest dream-killer. I'm handing you the keys to the solution. </p>
                  <div>
                    <p className="text-white font-black uppercase text-xs tracking-widest mb-3">🔥 Elite Features:</p>
                    <ul className="grid grid-cols-2 gap-y-2 gap-x-4 opacity-80">
                      <li className="flex items-center gap-2 transition-colors hover:text-teal-300">▹ Bio-Metric Risk Engine</li>
                      <li className="flex items-center gap-2 transition-colors hover:text-teal-300">▹ Dynamic Recovery Plans</li>
                      <li className="flex items-center gap-2 transition-colors hover:text-teal-300">▹ Smart Deep Work Timer</li>
                      <li className="flex items-center gap-2 transition-colors hover:text-teal-300">▹ AI Behavioral Coach</li>
                      <li className="flex items-center gap-2 transition-colors hover:text-teal-300">▹ Advanced Data Visuals</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                    <p className="text-white font-black uppercase text-xs tracking-widest mb-1">Potential Yield:</p>
                    <p>Suggested Retail: ₦35,000 / $45. ROI after 1 sale.</p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Pricing Sidebar */}
          <div className="lg:col-span-4 space-y-10">
            <div className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-2xl shadow-slate-200/50 sticky top-10">
              <div className="text-center mb-12">
                <span className="text-[10px] font-black text-teal-600 uppercase tracking-[0.2em] px-5 py-2 bg-teal-50 rounded-full border border-teal-100">Limited Access</span>
                <p className="text-6xl font-black mt-8 text-slate-950 tracking-tighter">₦25,000</p>
                <p className="text-slate-400 text-xs font-bold line-through mt-2 uppercase tracking-widest">₦75k individual build</p>
              </div>

              <div className="space-y-6 mb-12 bg-slate-50 p-8 rounded-3xl border border-slate-100">
                 {[
                   "Commercial SaaS License",
                   "Lifetime Code Updates",
                   "High-RES UI Assets",
                   "Setup Hotline Access"
                 ].map((feat, i) => (
                   <div key={i} className="flex items-center gap-3 text-sm font-black text-slate-700">
                     <CheckCircle2 className="w-5 h-5 text-teal-500 shrink-0" />
                     {feat}
                   </div>
                 ))}
              </div>

              <button className="w-full py-6 bg-slate-950 text-white rounded-2xl font-black text-xl hover:bg-slate-800 transition-all shadow-3xl shadow-slate-200 flex items-center justify-center gap-3 active:scale-95 group">
                Download Now <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="bg-slate-950 p-10 rounded-[2.5rem] text-white">
              <h4 className="font-black text-lg mb-6 flex items-center gap-2 tracking-tight">
                <Smartphone className="w-5 h-5 text-teal-500" />
                Thumbnail Mock
              </h4>
               <div className="aspect-square bg-gradient-to-tr from-slate-900 to-teal-900 rounded-[2rem] flex items-center justify-center p-8 border border-white/5 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,#fff_1px,transparent_1px)] [background-size:10px_10px]" />
                  <div className="relative z-10 text-center">
                    <Shield className="w-16 h-16 text-teal-400 mx-auto mb-4 drop-shadow-2xl" />
                    <p className="text-3xl font-black leading-none mb-2 tracking-tighter">Burnout Shield</p>
                    <p className="text-[10px] uppercase font-black tracking-[0.3em] text-teal-500 opacity-80">Full SaaS System</p>
                  </div>
               </div>
               <p className="text-[11px] text-slate-500 mt-8 leading-relaxed font-medium">
                 Pro Tip: Use high-contrast thumbnails with professional typography for 4x higher CTR on digital marketplaces.
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
