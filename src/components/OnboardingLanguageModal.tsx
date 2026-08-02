import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ALL_LANGUAGES } from '../data/languages';
import { t } from '../data/translations';
import { Globe, Check, Sparkles } from 'lucide-react';
import { LanguageCode } from '../types';

export const OnboardingLanguageModal: React.FC = () => {
  const { setLanguage } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<LanguageCode>('en');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const hasChosen = localStorage.getItem('aarozhil_language_chosen');
      if (!hasChosen) {
        setIsOpen(true);
      }
    }
  }, []);

  if (!isOpen) return null;

  const handleConfirm = () => {
    setLanguage(selected);
    if (typeof window !== 'undefined') {
      localStorage.setItem('aarozhil_language_chosen', 'true');
    }
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-xl p-6 md:p-8 shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]">
        <div className="text-center mb-6 space-y-2">
          <div className="inline-flex p-3 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-600/30 mb-2">
            <Globe className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Which language would you like to use?
          </h2>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            Choose from all 22 constitutionally recognized Indian languages + English. You can change this anytime.
          </p>
        </div>

        <div className="flex-1 overflow-y-auto pr-1 grid grid-cols-2 sm:grid-cols-3 gap-2.5 my-2">
          {ALL_LANGUAGES.map((lang) => {
            const isSelected = selected === lang.code;
            return (
              <button
                key={lang.code}
                onClick={() => setSelected(lang.code)}
                className={`p-3 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-1 ${
                  isSelected
                    ? 'bg-gradient-to-tr from-purple-600 to-indigo-600 border-purple-400 text-white font-bold shadow-lg shadow-purple-600/30 scale-102'
                    : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-800 hover:border-slate-700'
                }`}
              >
                <span className="text-base font-bold leading-tight">{lang.nativeName}</span>
                <span className="text-[11px] opacity-80">{lang.name}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 pt-4 border-t border-slate-800 flex justify-end">
          <button
            onClick={handleConfirm}
            className="w-full sm:w-auto px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-sm shadow-xl shadow-purple-600/30 flex items-center justify-center gap-2 transition-all active:scale-98"
          >
            <Sparkles className="w-4 h-4" />
            <span>Continue in {ALL_LANGUAGES.find((l) => l.code === selected)?.nativeName || 'English'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
