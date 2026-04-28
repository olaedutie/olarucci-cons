/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Link, 
  useLocation, 
  Navigate 
} from 'react-router-dom';
import { 
  LayoutDashboard, 
  CheckCircle2, 
  Timer, 
  MessageSquare, 
  BarChart3, 
  Settings, 
  LogOut,
  Menu,
  X,
  Shield,
  CircleUser
} from 'lucide-react';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { motion, AnimatePresence } from 'motion/react';
import { auth, signInWithGoogle, db } from './lib/firebase';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

// Pages
import Dashboard from './components/Dashboard';
import CheckIn from './components/CheckIn';
import Focus from './components/Focus';
import Insights from './components/Insights';
import Coach from './components/Coach';
import Landing from './components/Landing';
import Onboarding from './components/Onboarding';
import SelarProduct from './components/SelarProduct';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [userProfile, setUserProfile] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (userDoc.exists()) {
          setUserProfile(userDoc.data());
        } else {
          // New user
          const newProfile = {
            uid: user.uid,
            displayName: user.displayName,
            email: user.email,
            photoURL: user.photoURL,
            isPremium: false,
            onboardingCompleted: false,
            createdAt: serverTimestamp(),
          };
          await setDoc(doc(db, 'users', user.uid), newProfile);
          setUserProfile(newProfile);
        }
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const handleLogout = () => signOut(auth);

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-slate-50">
        <motion.div 
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <Shield className="w-12 h-12 text-teal-600" />
        </motion.div>
      </div>
    );
  }

  if (!user) {
    return (
      <Router>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/selar" element={<SelarProduct />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    );
  }

  if (userProfile && !userProfile.onboardingCompleted) {
    return <Onboarding onComplete={() => setUserProfile({ ...userProfile, onboardingCompleted: true })} />;
  }

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Check-In', path: '/check-in', icon: CheckCircle2 },
    { name: 'Focus', path: '/focus', icon: Timer },
    { name: 'Insights', path: '/insights', icon: BarChart3 },
    { name: 'AI Coach', path: '/coach', icon: MessageSquare },
  ];

  const Sidebar = () => {
    const location = useLocation();
    return (
      <div className="flex flex-col h-full bg-white border-r border-slate-200 w-64 shadow-sm">
        <div className="p-8 flex items-center gap-3">
          <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center shadow-lg shadow-teal-100/50">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">Burnout Shield</h1>
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-teal-50 text-teal-700 font-semibold shadow-sm shadow-teal-100/50' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <item.icon className={`w-5 h-5 ${isActive ? 'text-teal-600' : ''}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 mx-4 mb-6 bg-slate-900 rounded-2xl">
          <p className="text-slate-400 text-[10px] uppercase font-bold tracking-widest mb-2">Premium Active</p>
          <p className="text-white text-xs leading-relaxed mb-4">AI Coach is currently tracking 14 baseline metrics.</p>
          <button className="w-full py-2.5 bg-teal-500 text-white text-xs font-bold rounded-lg hover:bg-teal-400 transition-colors">View Report</button>
        </div>

        <div className="p-6 border-t border-slate-100">
          <div className="flex items-center gap-3 px-2 py-1 mb-4">
            <img 
              src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}`} 
              className="w-9 h-9 rounded-full border-2 border-white shadow-sm" 
              referrerPolicy="no-referrer"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-900 truncate">{user.displayName}</p>
              <p className="text-[10px] text-slate-500 truncate">{user.email}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-xs font-bold text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>
    );
  };

  return (
    <Router>
      <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
        {/* Desktop Sidebar */}
        <div className="hidden md:block h-full">
          <Sidebar />
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-teal-600" />
            <span className="font-bold text-slate-800 tracking-tight">Burnout Shield</span>
          </div>
          <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-2 bg-slate-50 rounded-xl">
            {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Sidebar Overlay */}
        <AnimatePresence>
          {isSidebarOpen && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSidebarOpen(false)}
                className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 md:hidden"
              />
              <motion.div 
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed top-0 left-0 bottom-0 w-64 z-50 md:hidden"
              >
                <Sidebar />
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto pt-20 md:pt-0">
          <div className="max-w-7xl mx-auto p-6 md:p-12">
            <Routes>
              <Route path="/" element={<Dashboard user={user} />} />
              <Route path="/check-in" element={<CheckIn user={user} />} />
              <Route path="/focus" element={<Focus user={user} />} />
              <Route path="/insights" element={<Insights user={user} />} />
              <Route path="/coach" element={<Coach user={user} />} />
              <Route path="/selar" element={<SelarProduct />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}
