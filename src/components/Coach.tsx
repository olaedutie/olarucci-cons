import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, User as UserIcon, Shield, Sparkles, Loader2, Info } from 'lucide-react';
import { User } from 'firebase/auth';
import { db } from '../lib/firebase';
import { collection, addDoc, query, where, orderBy, limit, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { getCoachChatResponse } from '../lib/gemini';
import ReactMarkdown from 'react-markdown';

export default function Coach({ user }: { user: User }) {
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = query(
      collection(db, 'chat_messages'),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'asc'),
      limit(50)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setMessages(msgs);
    });

    return unsubscribe;
  }, [user.uid]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg = input;
    setInput('');
    setIsTyping(true);

    try {
      // 1. Save user message
      await addDoc(collection(db, 'chat_messages'), {
        userId: user.uid,
        role: 'user',
        content: userMsg,
        createdAt: serverTimestamp(),
      });

      // 2. Get AI response
      const history = messages.map(m => ({ role: m.role, content: m.content }));
      const aiResponse = await getCoachChatResponse(history, userMsg);

      // 3. Save AI message
      await addDoc(collection(db, 'chat_messages'), {
        userId: user.uid,
        role: 'assistant',
        content: aiResponse,
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      console.error(error);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-w-4xl mx-auto bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-slate-200/50 overflow-hidden mt-4">
      {/* Header */}
      <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-teal-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-teal-100">
            <Shield className="w-7 h-7" />
          </div>
          <div>
            <h2 className="font-black text-slate-900 leading-none text-lg">AI Recovery Coach</h2>
            <p className="text-[10px] text-teal-600 font-black mt-1.5 uppercase tracking-[0.2em]">Live Support Active</p>
          </div>
        </div>
        <div className="p-3 bg-white rounded-xl border border-slate-100 text-teal-600 shadow-sm">
          <Sparkles className="w-5 h-5" />
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-8 space-y-8 bg-[radial-gradient(#f1f5f9_1px,transparent_1px)] [background-size:20px_20px]">
        {messages.length === 0 && !isTyping && (
          <div className="h-full flex flex-col items-center justify-center text-center px-8">
            <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center mb-6 border border-slate-100">
              <MessageSquare className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2 tracking-tight">How can I help you today?</h3>
            <p className="text-slate-400 text-sm max-w-xs mx-auto leading-relaxed">Ask about stress optimization, recovery blocks, or your current workload.</p>
          </div>
        )}
        
        {messages.map((msg, i) => (
          <motion.div
            key={msg.id || i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[85%] p-6 rounded-[2rem] shadow-sm ${
              msg.role === 'user' 
                ? 'bg-slate-900 text-white rounded-tr-none' 
                : 'bg-white text-slate-900 border border-slate-100 rounded-tl-none'
            }`}>
              <div className="markdown-body">
                <ReactMarkdown>{msg.content}</ReactMarkdown>
              </div>
            </div>
          </motion.div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-50 p-4 rounded-3xl rounded-tl-none border border-gray-100">
              <Loader2 className="w-5 h-5 animate-spin text-gray-400" />
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSend} className="p-6 bg-slate-50 border-t border-slate-100 flex gap-4">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          disabled={isTyping}
          className="flex-1 px-8 py-5 bg-white rounded-2xl border border-slate-200 focus:border-teal-500 outline-none transition-all shadow-sm placeholder:text-slate-400 font-medium"
        />
        <button 
          type="submit"
          disabled={!input.trim() || isTyping}
          className="w-16 h-16 bg-teal-600 text-white rounded-2xl flex items-center justify-center hover:bg-teal-700 disabled:opacity-50 transition-all shadow-xl shadow-teal-100 active:scale-95"
        >
          <Send className="w-7 h-7" />
        </button>
      </form>
    </div>
  );
}

function MessageSquare({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m3 21 1.9-1.9a9 9 0 1 1 3.8 3.8z"/><path d="M9 10h6"/><path d="M9 14h3"/></svg>
  );
}
