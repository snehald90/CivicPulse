import React, { useState } from 'react';
import { ShieldCheck, ArrowRight, UserPlus, LogIn } from 'lucide-react';

export const AuthScreen: React.FC<{ onAuthSuccess: (username: string) => void }> = ({ onAuthSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple verification check to make sure fields aren't blank strings
    if (isLogin) {
      if (email.trim() && password.trim()) {
        onAuthSuccess(email.split('@')[0] || 'User');
      }
    } else {
      if (name.trim() && email.trim() && password.trim()) {
        onAuthSuccess(name || 'User');
      }
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen flex flex-col justify-center px-4 py-8 relative">
      {/* Immersive Organic Ambient Color Lights */}
      <div className="ambient-glow-1" />
      <div className="ambient-glow-2" />

      <div className="premium-card rounded-3xl p-6 space-y-6 border border-white/60 bg-white/80 backdrop-blur-xl shadow-xl shadow-slate-900/5">
        
        {/* Colorful Animated Identity Header */}
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="w-12 h-12 bg-gradient-to-tr from-blue-600 via-indigo-600 to-orange-500 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900">CIVIC PORTAL</h1>
          <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100">
            Secure Citizen Verification
          </p>
        </div>

        {/* Custom Tab Switcher Controller Nodes */}
        <div className="grid grid-cols-2 bg-slate-100 p-1 rounded-xl border border-slate-200/60">
          <button
            type="button"
            onClick={() => setIsLogin(true)}
            className={`py-2.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
              isLogin 
                ? 'bg-white text-blue-600 shadow-md shadow-slate-900/5' 
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <LogIn className="w-3.5 h-3.5" /> Sign In
          </button>
          <button
            type="button"
            onClick={() => setIsLogin(false)}
            className={`py-2.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
              !isLogin 
                ? 'bg-white text-blue-600 shadow-md shadow-slate-900/5' 
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" /> Register
          </button>
        </div>

        {/* Input Form Fields Framework */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider pl-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full p-3.5 bg-slate-50/50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white outline-none transition-all placeholder:text-slate-400"
              />
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider pl-1">Citizen Identity Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@domain.com"
              className="w-full p-3.5 bg-slate-50/50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white outline-none transition-all placeholder:text-slate-400"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider pl-1">Access Credential Token</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full p-3.5 bg-slate-50/50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 focus:bg-white outline-none transition-all placeholder:text-slate-400"
            />
          </div>

          {/* Premium Creative Gradient Dispatch Trigger */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-orange-500 hover:from-blue-500 hover:to-orange-400 text-white font-black py-4 px-4 rounded-xl text-xs tracking-widest uppercase flex items-center justify-center gap-2 group transition-all mt-4 cursor-pointer shadow-lg shadow-blue-500/20 hover:shadow-orange-500/10 active:scale-[0.99]"
          >
            {isLogin ? 'Authenticate Workspace' : 'Initialize Account'}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </form>
      </div>
    </div>
  );
};