import React, { useState } from 'react';
import { useTrans } from '../context/TranslationContext';
import { useSpeechToText } from '../hooks/useSpeechToText';
import { Droplet, Road, Trash2, Mic, Camera } from 'lucide-react';

// Define the precise prop interfaces so it syncs perfectly with App.tsx
interface IssueFormProps {
  onSubmit: (data: any) => void;
  initialCategory?: string;
}

export const IssueFormScreen: React.FC<IssueFormProps> = ({ onSubmit, initialCategory = '' }) => {
  const { t, lang, setLang } = useTrans();
  
  // Initialize state using the category selected from Screen 1
  const [category, setCategory] = useState(initialCategory);
  const [description, setDescription] = useState('');
  const [photo, setPhoto] = useState<string | null>(null);

  const { isListening, startListening, stopListening } = useSpeechToText((text) => {
    setDescription((prev) => `${prev} ${text}`.trim());
  });

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPhoto(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  // Live validation gate
  const isFormValid = category.trim() !== '' && description.trim() !== '';

  return (
    <div className="max-w-md mx-auto min-h-screen pb-28 flex flex-col px-4 pt-6 selection:bg-stone-200">
      
      {/* Editorial Header */}
      <header className="flex justify-between items-end mb-6 pb-4 border-b border-stone-200/80">
        <div>
          <span className="text-[10px] font-black text-orange-500 uppercase tracking-widest block mb-1">CIVIC DESK // REPORTING</span>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">{t('title')}</h1>
        </div>
        
        {/* Language Controller */}
        <div className="flex bg-stone-200/60 p-1 rounded-full border border-stone-300/30">
          <button 
            type="button"
            onClick={() => setLang('en')} 
            className={`px-3.5 py-1.5 rounded-full text-[11px] font-black tracking-wider transition-all duration-300 ${lang === 'en' ? 'bg-slate-900 text-white shadow-sm' : 'text-stone-500 hover:text-stone-800'}`}
          >
            EN
          </button>
          <button 
            type="button"
            onClick={() => setLang('hi')} 
            className={`px-3.5 py-1.5 rounded-full text-[11px] font-black tracking-wider transition-all duration-300 ${lang === 'hi' ? 'bg-slate-900 text-white shadow-sm' : 'text-stone-500 hover:text-stone-800'}`}
          >
            हिंदी
          </button>
        </div>
      </header>

      {/* Form Content */}
      <div className="space-y-5 flex-1">
        
        {/* Category Component Blocks */}
        <section className="premium-card p-5 rounded-2xl space-y-3.5">
          <h2 className="text-[10px] font-black text-slate-400 tracking-widest uppercase">{t('select_category')}</h2>
          
          <div className="space-y-2">
            {[
              { id: 'road', icon: Road, label: t('road'), activeClass: 'active-road' },
              { id: 'water', icon: Droplet, label: t('water'), activeClass: 'active-water' },
              { id: 'sanitation', icon: Trash2, label: t('sanitation'), activeClass: 'active-sanitation' }
            ].map((cat) => {
              const Icon = cat.icon;
              const isSelected = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`w-full p-4 flex items-center justify-between rounded-xl border-2 border-stone-200/60 text-left bg-stone-50/50 transition-all duration-300 active:scale-[0.99] cursor-pointer group ${
                    isSelected ? cat.activeClass : 'hover:bg-white hover:border-stone-300'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`p-2.5 rounded-lg border bg-white transition-colors duration-300 ${isSelected ? 'border-current shadow-sm' : 'border-stone-200 text-stone-500 group-hover:text-stone-800'}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`text-sm font-bold tracking-tight ${isSelected ? 'text-slate-900' : 'text-slate-600 group-hover:text-slate-900'}`}>{cat.label}</span>
                  </div>
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${isSelected ? 'border-slate-900 bg-slate-900' : 'border-slate-300 bg-white'}`}>
                    {isSelected && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Input Details Block */}
        <section className="premium-card p-5 rounded-2xl space-y-4">
          <h2 className="text-[10px] font-black text-slate-400 tracking-widest uppercase">{t('description')}</h2>
          
          <div className="relative">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value.slice(0, 200))}
              placeholder={t('placeholder')}
              className="w-full h-32 p-4 bg-stone-50/50 border border-stone-200 rounded-xl focus:ring-4 focus:ring-blue-500/5 focus:border-blue-500 focus:bg-white outline-none resize-none text-sm font-medium text-slate-800 transition-all placeholder:text-slate-400"
            />
            <span className="absolute bottom-3 right-3 text-[10px] font-bold text-slate-400 bg-stone-200/80 px-2 py-0.5 rounded-md">
              {description.length}/200
            </span>
          </div>

          {/* Microphone Row */}
          <div className="bg-stone-50 border border-stone-200 rounded-xl p-3.5 flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-xs font-bold text-slate-800">{t('hold_to_speak')}</span>
              <p className="text-[10px] font-medium text-slate-400">Speak naturally to dictate text</p>
            </div>
            <button
              type="button"
              onMouseDown={startListening}
              onMouseUp={stopListening}
              onTouchStart={startListening}
              onTouchEnd={stopListening}
              className={`p-3.5 rounded-xl transition-all duration-300 outline-none border cursor-pointer ${
                isListening 
                  ? 'bg-red-500 border-red-600 text-white scale-95 ring-8 ring-red-500/10' 
                  : 'bg-white border-stone-200 text-stone-700 shadow-sm hover:border-stone-400 active:scale-95'
              }`}
            >
              <Mic className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Photo Intake Section */}
        <section className="premium-card p-5 rounded-2xl space-y-3.5">
          <h2 className="text-[10px] font-black text-slate-400 tracking-widest uppercase">{t('add_photo')}</h2>
          
          <label className="flex flex-col items-center justify-center border-2 border-dashed border-stone-200 bg-stone-50/50 rounded-xl p-5 cursor-pointer hover:bg-white hover:border-stone-300 transition-all duration-200">
            <input type="file" accept="image/*" capture="environment" className="hidden" onChange={handlePhotoUpload} />
            {photo ? (
              <img src={photo} alt="Preview" className="h-36 object-contain rounded-xl border border-stone-200 shadow-sm" />
            ) : (
              <div className="flex items-center space-x-3 py-1.5">
                <div className="p-2.5 bg-white rounded-lg border border-stone-200 text-stone-400">
                  <Camera className="w-4 h-4" />
                </div>
                <span className="text-xs text-stone-500 font-bold tracking-tight">{t('upload_text')}</span>
              </div>
            )}
          </label>
        </section>
      </div>

      {/* Fixed Action Button */}
      <footer className="fixed bottom-4 left-4 right-4 max-w-md mx-auto z-50">
        <div className="bg-white/70 backdrop-blur-md p-2 rounded-2xl border border-stone-200/80 shadow-xl">
          <button
            type="button"
            disabled={!isFormValid}
            onClick={() => {
              if (isFormValid) {
                onSubmit({ category, description, photo });
              }
            }}
            className={`w-full font-bold py-4 px-4 rounded-xl transition-all duration-300 text-[11px] tracking-widest uppercase cursor-pointer text-center block ${
              isFormValid
                ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-orange-500 text-white shadow-lg shadow-blue-500/20 active:scale-[0.99]'
                : 'bg-stone-200/60 text-stone-400 cursor-not-allowed opacity-50'
            }`}
          >
            {isFormValid ? t('submit') || 'SUBMIT ISSUE' : 'Complete Form Options to Submit'}
          </button>
        </div>
      </footer>
    </div>
  );
};