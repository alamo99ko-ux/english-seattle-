import React from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { Language, SectionId } from '../types';
import { SECTION_ORDER, UI_TEXT } from '../data/translations';

interface SectionStepBarProps {
  lang: Language;
  prevSection?: SectionId;
  nextSection?: SectionId;
  onJump: (id: SectionId) => void;
}

export const SectionStepBar: React.FC<SectionStepBarProps> = ({
  lang,
  prevSection,
  nextSection,
  onJump,
}) => {
  const prevMeta = prevSection
    ? SECTION_ORDER.find((s) => s.id === prevSection)
    : undefined;
  const nextMeta = nextSection
    ? SECTION_ORDER.find((s) => s.id === nextSection)
    : undefined;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <div className="flex flex-wrap items-center justify-between gap-3 py-2.5 px-4 bg-white border border-slate-200 rounded-xl">
        <div className="flex items-center gap-2">
          {prevMeta && (
            <button
              type="button"
              onClick={() => onJump(prevMeta.id)}
              className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E40AF]"
            >
              <ArrowUp className="w-4 h-4 text-[#9E1B24]" aria-hidden="true" />
              <span>
                {UI_TEXT.stepNav.prev[lang]} · {prevMeta.label[lang]}
              </span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 ml-auto">
          {nextMeta && (
            <button
              type="button"
              onClick={() => onJump(nextMeta.id)}
              className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E40AF]"
            >
              <span>
                {UI_TEXT.stepNav.next[lang]} · {nextMeta.label[lang]}
              </span>
              <ArrowDown className="w-4 h-4 text-[#1E40AF]" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
