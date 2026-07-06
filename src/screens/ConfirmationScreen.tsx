import React from 'react';
import { useTrans } from '../context/TranslationContext';
import { CheckCircle2, ShieldAlert, ArrowLeft } from 'lucide-react';

interface ConfirmationProps {
  refId: string;
  onReset: () => void;
}

export const ConfirmationScreen: React.FC<ConfirmationProps> = ({ refId, onReset }) => {
  const { t } = useTrans();

  return (
    <div className="max-w-md mx-auto min-h-screen flex flex-col justify-center px-4 py-8 relative">
      <div className="ambient-glow-1" />
      <div className="ambient-glow-2" />

      <div className="premium-card rounded-3xl p-8 space-y-6 text-center border border-white/60 bg-white/80 backdrop-blur-xl shadow-xl">
        
        {/* Animated Success Seal */}
        <div className="flex flex-col items-center justify-center space-y-3">
          <div className="w-16 h-16 bg-gradient-to-tr from-emerald-500 to-teal-400 text-white rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/20 scale-105 transition-transform animate-bounce">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900 uppercase">
            {t('success_title') || 'REPORT DISPATCHED'}
          </h1>
          <p className="text-xs font-semibold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
            Logged to Local Node
          </p>
        </div>

        <hr className="border-slate-100" />

        {/* Reference Identification Token */}
        <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-4 space-y-1">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
            {t('reference_id') || 'TICKET REFERENCE ID'}
          </span>
          <code className="text-base font-black text-blue-600 tracking-wider block font-mono bg-white border border-slate-100 py-1.5 rounded-lg shadow-inner">
            {refId}
          </code>
        </div>

        {/* Timeline View Mock Tracker (Stretch Goal) */}
        <div className="space-y-3 text-left pt-2">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block pl-1">Live Status Matrix</span>
          <div className="relative border-l-2 border-emerald-500 pl-4 space-y-4 ml-2.5">
            <div className="relative">
              <div className="absolute -left-[21px] top-1 w-2 h-2 rounded-full bg-emerald-500 ring-4 ring-emerald-100" />
              <p className="text-xs font-black text-slate-800">Report Transmitted</p>
              <p className="text-[10px] text-slate-400 font-medium">Synced with local sandbox instance successfully</p>
            </div>
            <div className="relative">
              <div className="absolute -left-[21px] top-1 w-2 h-2 rounded-full bg-slate-300" />
              <p className="text-xs font-bold text-slate-400">Queue Triage Assignee</p>
            </div>
          </div>
        </div>

        {/* Back Navigation Action Link */}
        <button
          type="button"
          onClick={onReset}
          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black py-4 px-4 rounded-xl text-xs tracking-widest uppercase flex items-center justify-center gap-2 group transition-all mt-4 cursor-pointer shadow-md active:scale-[0.99]"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          {t('back_to_home') || 'RETURN TO CONTROL HUB'}
        </button>

      </div>
    </div>
  );
};