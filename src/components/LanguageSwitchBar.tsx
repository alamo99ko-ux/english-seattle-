import React from 'react';
import { Globe } from 'lucide-react';
import { Language } from '../types';
import { LANGUAGE_OPTIONS, UI_TEXT } from '../data/translations';

interface LanguageSwitchBarProps {
  lang: Language;
  onChange: (lang: Language) => void;
  variant?: 'hero' | 'floating';
}

export const LanguageSwitchBar: React.FC<LanguageSwitchBarProps> = ({
  lang,
  onChange,
  variant = 'hero',
}) => {
  if (variant === 'floating') {
    return (
      <div className="space-y-1.5" role="group" aria-label="Language switcher">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
          <Globe className="w-3.5 h-3.5 text-[#9E1B24]" aria-hidden="true" />
          <span className="truncate">{UI_TEXT.languageBar.title[lang]}</span>
        </div>
        <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
          {LANGUAGE_OPTIONS.map((opt) => {
            const active = lang === opt.code;
            return (
              <button
                key={opt.code}
                type="button"
                onClick={() => onChange(opt.code)}
                aria-pressed={active}
                className={`min-h-[38px] px-1.5 py-1.5 text-xs font-bold rounded-md transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E40AF] ${
                  active
                    ? 'bg-[#9E1B24] text-white shadow-sm'
                    : 'text-slate-700 hover:bg-white hover:text-slate-900'
                }`}
              >
                {opt.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 sm:px-5 sm:py-3.5 bg-white border border-slate-200 rounded-xl shadow-sm"
      role="group"
      aria-label="Primary language selection"
    >
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
        <Globe className="w-4 h-4 text-[#9E1B24] shrink-0" aria-hidden="true" />
        <span>{UI_TEXT.languageBar.title[lang]}</span>
      </div>
      <div className="grid grid-cols-3 sm:flex items-center gap-2">
        {LANGUAGE_OPTIONS.map((opt) => {
          const active = lang === opt.code;
          return (
            <button
              key={opt.code}
              type="button"
              onClick={() => onChange(opt.code)}
              aria-pressed={active}
              className={`min-h-[46px] px-5 sm:px-7 py-2.5 text-sm sm:text-base font-bold rounded-lg border transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E40AF] ${
                active
                  ? 'bg-[#9E1B24] text-white border-[#9E1B24] shadow-sm'
                  : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
