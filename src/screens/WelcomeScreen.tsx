import React from 'react';
import { useTrans } from '../context/TranslationContext';
import { Droplet, Road, Trash2, UserCheck, History, AlertCircle } from 'lucide-react';

interface WelcomeProps {
  username: string;
  onLaunchPortal: (category: string) => void;
}

export const WelcomeScreen: React.FC<WelcomeProps> = ({ username, onLaunchPortal }) => {
  const { t, lang, setLang } = useTrans();

  return (
    <div className="max-w-md mx-auto min-h-screen flex flex-col px-4 pt-6 relative selection:bg-stone-200">
      <div className="ambient-glow-1" />
      <div className="ambient-glow-2" />

      {/* Header Panel with Dynamic Language Switcher */}
      <header className="flex justify-between items-center mb-6 pb-4 border-b border-stone-200/80">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-600 text-white rounded-xl flex items-center justify-center font-black text-sm tracking-wider shadow-md shadow-blue-500/10">
            {username.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <span className="text-[9px] font-black text-blue-600 uppercase tracking-widest block">Portal Session Active</span>
            <h2 className="text-sm font-black text-slate-800 tracking-tight">@{username}</h2>
          </div>
        </div>

        <div className="flex bg-stone-200/60 p-1 rounded-full border border-stone-300/30">
          <button 
            type="button"
            onClick={() => setLang('en')} 
            className={`px-3 py-1 rounded-full text-[10px] font-black tracking-wider transition-all ${lang === 'en' ? 'bg-slate-900 text-white shadow-sm' : 'text-stone-500'}`}
          >
            EN
          </button>
          <button 
            type="button"
            onClick={() => setLang('hi')} 
            className={`px-3 py-1 rounded-full text-[10px] font-black tracking-wider transition-all ${lang === 'hi' ? 'bg-slate-900 text-white shadow-sm' : 'text-stone-500'}`}
          >
            हिंदी
          </button>
        </div>
      </header>

      {/* SCREEN 1: Category Picker Module Grid */}
      <div className="space-y-5 flex-1">
        <section className="premium-card p-5 rounded-2xl space-y-4">
          <div className="space-y-0.5">
            <h3 className="text-lg font-black text-slate-900 tracking-tight">{t('title') || 'File Local Report'}</h3>
            <p className="text-xs text-slate-400 font-semibold">{t('select_category') || 'Select an infrastructure node to proceed'}</p>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            {[
              { id: 'road', icon: Road, label: t('road') || 'Roadway Defect', activeStyle: 'hover:border-amber-500 hover:bg-amber-50/30' },
              { id: 'water', icon: Droplet, label: t('water') || 'Water Disruption', activeStyle: 'hover:border-blue-500 hover:bg-blue-50/30' },
              { id: 'sanitation', icon: Trash2, label: t('sanitation') || 'Sanitation Failure', activeStyle: 'hover:border-emerald-500 hover:bg-emerald-50/30' }
            ].map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onLaunchPortal(cat.id)}
                  className={`w-full p-4 flex items-center justify-between rounded-xl border-2 border-stone-200/60 text-left bg-stone-50/30 transition-all duration-300 active:scale-[0.99] cursor-pointer group ${cat.activeStyle}`}
                >
                  <div className="flex items-center space-x-4">
                    <div className="p-2.5 rounded-lg border border-stone-200 bg-white text-stone-500 group-hover:text-slate-900 group-hover:border-slate-300 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-bold text-stone-700 group-hover:text-slate-900 transition-colors">{cat.label}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Sync Logging History Card */}
        <div className="premium-card p-5 rounded-2xl space-y-4 bg-white/70">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <h3 className="text-[10px] font-black text-slate-400 tracking-widest uppercase flex items-center gap-2">
              <History className="w-4 h-4 text-blue-500" /> Incident Logging Hub
            </h3>
            <span className="text-[10px] font-bold bg-blue-50 px-3 py-1 rounded-full border border-blue-100 text-blue-600">0 Active</span>
          </div>
          <div className="py-6 text-center flex flex-col items-center space-y-2">
            <div className="p-3 bg-gradient-to-tr from-slate-50 to-blue-50/30 rounded-full border border-blue-100/40 text-blue-400/70">
              <AlertCircle className="w-5 h-5" />
            </div>
            <p className="text-xs text-slate-400 font-semibold max-w-[210px] leading-relaxed">No reports logged to your profile in this sandbox session.</p>
          </div>
        </div>
      </div>
    </div>
  );
};