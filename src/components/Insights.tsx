import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { BarChart3, TrendingUp, Zap, Moon, Clock, Calendar } from 'lucide-react';
import { User } from 'firebase/auth';
import { db } from '../lib/firebase';
import { collection, query, where, orderBy, limit, getDocs } from 'firebase/firestore';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend,
  AreaChart,
  Area
} from 'recharts';
import { format, parseISO } from 'date-fns';

export default function Insights({ user }: { user: User }) {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const q = query(
        collection(db, 'checkins'),
        where('userId', '==', user.uid),
        orderBy('date', 'desc'),
        limit(30)
      );
      
      const snapshot = await getDocs(q);
      const docs = snapshot.docs.map(doc => ({ ...doc.data() }));
      setData(docs.reverse());
      setLoading(false);
    }
    fetchData();
  }, [user.uid]);

  if (loading) return <div>Loading insights...</div>;

  const chartData = data.map(d => ({
    name: format(parseISO(d.date), 'MMM dd'),
    Energy: d.energy,
    Work: d.workHours,
    Sleep: d.sleepHours,
  }));

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-white rounded-2xl border border-slate-100 flex items-center justify-center shadow-sm">
          <BarChart3 className="w-6 h-6 text-teal-600" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Health Insights</h1>
          <p className="text-slate-500 font-medium">Analyze your patterns to prevent chronic burnout.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Energy vs Work Chart */}
        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm relative overflow-hidden group">
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-10 text-slate-900 tracking-tight">Work vs. Energy</h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorWork" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0d9488" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" fontSize={10} fontWeight="bold" tickLine={false} axisLine={false} tick={{ fill: '#94a3b8' }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }} 
                  />
                  <Area type="monotone" dataKey="Work" stroke="#0d9488" fillOpacity={1} fill="url(#colorWork)" strokeWidth={4} />
                  <Area type="monotone" dataKey="Energy" stroke="#3b82f6" fillOpacity={0} strokeWidth={4} strokeDasharray="5 5" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Sleep Patterns */}
        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 shadow-sm relative overflow-hidden">
          <h3 className="text-xl font-bold mb-10 text-slate-900 tracking-tight">Sleep Consistency</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" fontSize={10} fontWeight="bold" tickLine={false} axisLine={false} tick={{ fill: '#94a3b8' }} />
                <Tooltip contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="Sleep" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-teal-50 p-8 rounded-[2.5rem] border border-teal-100 shadow-sm shadow-teal-100/50">
          <TrendingUp className="w-8 h-8 text-teal-600 mb-6" />
          <p className="text-[10px] text-teal-900 font-black opacity-60 uppercase tracking-[0.2em]">Consistency</p>
          <p className="text-4xl font-black text-teal-900 mt-2">{data.length}/30</p>
          <p className="text-xs text-teal-700 font-bold mt-2 opacity-80">Days logged this month</p>
        </div>
        <div className="bg-blue-50 p-8 rounded-[2.5rem] border border-blue-100 shadow-sm shadow-blue-100/50">
          <Moon className="w-8 h-8 text-blue-600 mb-6" />
          <p className="text-[10px] text-blue-900 font-black opacity-60 uppercase tracking-[0.2em]">Efficiency</p>
          <p className="text-4xl font-black text-blue-900 mt-2">84%</p>
          <p className="text-xs text-blue-700 font-bold mt-2 opacity-80">Work/Sleep ratio</p>
        </div>
        <div className="bg-amber-50 p-8 rounded-[2.5rem] border border-amber-100 shadow-sm shadow-amber-100/50">
          <Zap className="w-8 h-8 text-amber-600 mb-6" />
          <p className="text-[10px] text-amber-900 font-black opacity-60 uppercase tracking-[0.2em]">Peak Mood</p>
          <p className="text-4xl font-black text-amber-900 mt-2">72%</p>
          <p className="text-xs text-amber-700 font-bold mt-2 opacity-80">High energy days</p>
        </div>
      </div>
    </div>
  );
}
