import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Plus, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle2, 
  Calendar,
  Zap,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { User } from 'firebase/auth';
import { collection, query, where, orderBy, limit, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { format, subDays } from 'date-fns';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { parseISO } from 'date-fns';

export default function Dashboard({ user }: { user: User }) {
  const [recentCheckins, setRecentCheckins] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [riskLevel, setRiskLevel] = useState('low');

  useEffect(() => {
    async function fetchData() {
      const q = query(
        collection(db, 'checkins'),
        where('userId', '==', user.uid),
        orderBy('date', 'desc'),
        limit(7)
      );
      
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setRecentCheckins(data.reverse());
      
      if (data.length > 0) {
        // Simple logic for the demo: last check-in's risk
        setRiskLevel(data[data.length - 1].burnoutRisk);
      }
      setLoading(false);
    }
    fetchData();
  }, [user.uid]);

  const stats = [
    { label: 'Avg. Sleep', value: recentCheckins.length > 0 ? (recentCheckins.reduce((acc, c) => acc + c.sleepHours, 0) / recentCheckins.length).toFixed(1) + 'h' : '0h' },
    { label: 'Avg. Work', value: recentCheckins.length > 0 ? (recentCheckins.reduce((acc, c) => acc + c.workHours, 0) / recentCheckins.length).toFixed(1) + 'h' : '0h' },
    { label: 'Energy', value: recentCheckins.length > 0 ? recentCheckins[recentCheckins.length - 1].energy + '/10' : '0/10' },
  ];

  if (loading) return <div className="animate-pulse space-y-4">
    <div className="h-64 bg-gray-200 rounded-3xl" />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="h-32 bg-gray-200 rounded-2xl" />
      <div className="h-32 bg-gray-200 rounded-2xl" />
      <div className="h-32 bg-gray-200 rounded-2xl" />
    </div>
  </div>;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-10"
    >
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Welcome back, {user.displayName?.split(' ')[0]}</h1>
          <p className="text-slate-500 mt-2 font-medium">Lagos, Nigeria • {format(new Date(), 'EEEE, dd MMM')}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="px-4 py-2 bg-white border border-slate-200 rounded-full flex items-center gap-2 shadow-sm">
            <div className="w-2 h-2 rounded-full bg-green-500 shadow-sm shadow-green-200 animate-pulse"></div>
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">Shield Active</span>
          </div>
          <Link 
            to="/check-in" 
            className="bg-teal-600 text-white px-8 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-teal-700 transition-all shadow-lg shadow-teal-100 active:scale-95"
          >
            <Plus className="w-5 h-5" />
            Check-In
          </Link>
        </div>
      </header>

      {/* Hero Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Risk Card */}
        <div className={`col-span-1 lg:col-span-2 bg-white rounded-[2.5rem] p-10 border border-slate-200 shadow-sm relative overflow-hidden group`}>
          <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-12">
            <div className="relative shrink-0 flex items-center justify-center">
              <svg className="w-48 h-48 transform -rotate-90">
                <circle cx="96" cy="96" r="88" stroke="#f1f5f9" strokeWidth="14" fill="transparent" />
                <circle 
                  cx="96" cy="96" r="88" 
                  stroke={riskLevel === 'high' ? '#f43f5e' : riskLevel === 'medium' ? '#f59e0b' : '#0d9488'} 
                  strokeWidth="14" 
                  fill="transparent" 
                  strokeDasharray="552.92" 
                  strokeDashoffset={552.92 * (1 - (riskLevel === 'high' ? 0.85 : riskLevel === 'medium' ? 0.6 : 0.32))} 
                  strokeLinecap="round" 
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-black capitalize text-slate-900 tracking-tight">{riskLevel}</span>
                <span className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">
                  {riskLevel === 'high' ? 'Critical' : riskLevel === 'medium' ? 'Warning' : 'Healthy'}
                </span>
              </div>
            </div>
            
            <div className="flex-1 space-y-6">
              <div className={`p-6 rounded-2xl border ${
                riskLevel === 'high' ? 'bg-red-50 border-red-100 text-red-900' :
                riskLevel === 'medium' ? 'bg-amber-50 border-amber-100 text-amber-900' :
                'bg-teal-50 border-teal-100 text-teal-900'
              }`}>
                <p className="text-sm font-medium leading-relaxed">
                  <span className="block font-bold mb-2 underline decoration-2 underline-offset-4">AI Insight</span>
                  {riskLevel === 'high' ? "Warning: Your workload is unsustainable. You need a dedicated recovery day immediately." :
                   riskLevel === 'medium' ? "Caution: You're approaching your limit. Try cutting down non-essential tasks today." :
                   "Your recovery patterns look strong. You're in a prime state for deep work sessions today."}
                </p>
              </div>
              
              <div className="flex justify-between items-center text-center px-4">
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-2">Sleep</p>
                  <p className="text-2xl font-black text-slate-800">{stats[0].value}</p>
                </div>
                <div className="h-10 w-px bg-slate-100" />
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-2">Work</p>
                  <p className="text-2xl font-black text-slate-800">{stats[1].value}</p>
                </div>
                <div className="h-10 w-px bg-slate-100" />
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest mb-2">Energy</p>
                  <p className="text-2xl font-black text-slate-800">{stats[2].value}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Focus Mode Quick Actions */}
        <div className="bg-slate-900 rounded-[2.5rem] p-10 flex flex-col items-center justify-center text-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-500">
            <Timer className="w-32 h-32" />
          </div>
          <h3 className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-4">Deep Work Session</h3>
          <div className="text-7xl font-mono font-light mb-10 tabular-nums tracking-tighter">25:00</div>
          <Link 
            to="/focus" 
            className="w-full py-4 bg-white text-slate-900 rounded-2xl font-bold text-center hover:bg-slate-50 transition-all shadow-xl shadow-teal-900/40 active:scale-95"
          >
            Open Timer
          </Link>
          <p className="mt-8 text-xs text-slate-500 font-medium">Shield remains active in background</p>
        </div>
      </div>

      {/* Weekly Trends Chart */}
      <div className="bg-white rounded-[2.5rem] p-10 border border-slate-200 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <h3 className="text-xl font-bold text-slate-900 tracking-tight">Productivity Trends</h3>
          <div className="flex gap-2 p-1 bg-slate-50 rounded-xl">
            <button className="px-5 py-2 bg-white rounded-lg text-xs font-black shadow-sm text-teal-600">7D</button>
            <button className="px-5 py-2 text-slate-400 text-xs font-black hover:text-slate-600">30D</button>
          </div>
        </div>
        
        <div className="h-[300px] w-full">
          {recentCheckins.length > 1 ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={recentCheckins}>
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0d9488" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="date" 
                  tickFormatter={(val) => format(parseISO(val), 'EEE')}
                  fontSize={10}
                  fontWeight="bold"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: '#94a3b8' }}
                />
                <YAxis hide domain={[0, 10]} />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '20px', 
                    border: '1px solid #f1f5f9', 
                    boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)',
                    padding: '12px 16px'
                  }}
                  labelStyle={{ fontWeight: '900', color: '#0f172a', marginBottom: '4px' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="energy" 
                  stroke="#0d9488" 
                  strokeWidth={4} 
                  fillOpacity={1} 
                  fill="url(#chartGradient)" 
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex flex-col items-center justify-center gap-4 border-2 border-dashed border-slate-100 rounded-3xl">
              <Calendar className="w-12 h-12 text-slate-200" />
              <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Awaiting more data logs</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
