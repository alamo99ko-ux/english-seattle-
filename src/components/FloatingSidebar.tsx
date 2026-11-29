import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronRight,
  Copy,
  Check,
  MessageSquare,
  PanelRightClose,
  PanelRightOpen,
} from 'lucide-react';
import { Language, SectionId } from '../types';
import { SECTION_ORDER, UI_TEXT } from '../data/translations';
import { SMS_NUMBERS } from '../config/googleForm';
import { LanguageSwitchBar } from './LanguageSwitchBar';

interface FloatingSidebarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  activeSection: SectionId;
  onJump: (id: SectionId) => void;
}

export const FloatingSidebar: React.FC<FloatingSidebarProps> = ({
  lang,
  onChangeLang,
  activeSection,
  onJump,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const activeIndex = Math.max(
    0,
    SECTION_ORDER.findIndex((s) => s.id === activeSection)
  );
  const prevSection = activeIndex > 0 ? SECTION_ORDER[activeIndex - 1] : null;
  const nextSection =
    activeIndex < SECTION_ORDER.length - 1 ? SECTION_ORDER[activeIndex + 1] : null;

  const handleCopy = (num: string) => {
    navigator.clipboard?.writeText(num);
    setCopiedPhone(num);
    window.setTimeout(() => setCopiedPhone(null), 1800);
  };

  return (
    <>
      {/* Desktop Floating Sidebar */}
      <aside
        aria-label="Floating navigation and language controls"
        className="hidden lg:block fixed right-4 top-1/2 -translate-y-1/2 z-40"
      >
        {collapsed ? (
          <div className="flex flex-col items-end gap-2">
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              className="flex items-center gap-2 min-h-[44px] px-3.5 py-2 bg-white border border-slate-300 rounded-xl shadow-md text-xs font-bold text-slate-900 hover:bg-slate-50 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E40AF]"
            >
              <PanelRightOpen className="w-4 h-4 text-[#9E1B24]" aria-hidden="true" />
              <span>{UI_TEXT.floating.expand[lang]}</span>
            </button>
            <div className="flex flex-col gap-1 bg-white border border-slate-200 rounded-xl p-1 shadow-md">
              <button
                type="button"
                disabled={!prevSection}
                onClick={() => prevSection && onJump(prevSection.id)}
                title={UI_TEXT.stepNav.prev[lang]}
                className="w-10 h-10 flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={!nextSection}
                onClick={() => nextSection && onJump(nextSection.id)}
                title={UI_TEXT.stepNav.next[lang]}
                className="w-10 h-10 flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 disabled:opacity-30 cursor-pointer"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="w-60 bg-white/96 backdrop-blur-md border border-slate-200 rounded-2xl shadow-lg p-3.5 space-y-3.5 max-h-[88vh] overflow-y-auto">
            {/* Collapse Header */}
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200">
              <span className="text-xs font-bold text-slate-900 tracking-tight truncate">
                {UI_TEXT.floating.sectionsTitle[lang]}
              </span>
              <button
                type="button"
                onClick={() => setCollapsed(true)}
                aria-label={UI_TEXT.floating.collapse[lang]}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                <PanelRightClose className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Always-Visible Trilingual Switcher */}
            <LanguageSwitchBar
              lang={lang}
              onChange={onChangeLang}
              variant="floating"
            />

            {/* Up / Down Section Navigation */}
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                disabled={!prevSection}
                onClick={() => prevSection && onJump(prevSection.id)}
                className="inline-flex items-center justify-center gap-1 min-h-[38px] px-2 py-1.5 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5 text-[#9E1B24]" aria-hidden="true" />
                <span>{UI_TEXT.stepNav.prev[lang]}</span>
              </button>
              <button
                type="button"
                disabled={!nextSection}
                onClick={() => nextSection && onJump(nextSection.id)}
                className="inline-flex items-center justify-center gap-1 min-h-[38px] px-2 py-1.5 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{UI_TEXT.stepNav.next[lang]}</span>
                <ArrowDown className="w-3.5 h-3.5 text-[#1E40AF]" aria-hidden="true" />
              </button>
            </div>

            {/* Section Anchor Links */}
            <nav aria-label="Section anchors" className="space-y-0.5">
              {SECTION_ORDER.map((sec, idx) => {
                const isActive = sec.id === activeSection;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => onJump(sec.id)}
                    className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-left text-xs transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#9E1B24]/10 text-[#9E1B24] font-bold'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-medium'
                    }`}
                  >
                    <span className="truncate">
                      <span className="font-mono-num text-[11px] opacity-60 mr-1.5">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      {sec.label[lang]}
                    </span>
                    {isActive && (
                      <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Quick SMS Consultation Desk */}
            <div className="pt-2.5 border-t border-slate-200 space-y-2">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-700">
                <MessageSquare className="w-3.5 h-3.5 text-[#1E40AF]" aria-hidden="true" />
                <span>{UI_TEXT.floating.smsTitle[lang]}</span>
              </div>
              <div className="space-y-1.5">
                {SMS_NUMBERS.map((item) => (
                  <div
                    key={item.raw}
                    className="flex items-center justify-between gap-1 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg"
                  >
                    <a
                      href={`sms:${item.raw}`}
                      className="font-mono-num text-xs font-bold text-slate-900 hover:text-[#1E40AF]"
                    >
                      {item.display}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(item.display)}
                      aria-label={`Copy ${item.display}`}
                      className="p-1 text-slate-500 hover:text-slate-900 cursor-pointer"
                    >
                      {copiedPhone === item.display ? (
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onJump('apply-end')}
                className="w-full min-h-[40px] px-3 py-2 text-xs font-bold text-white bg-[#9E1B24] hover:bg-[#82151D] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                {UI_TEXT.floating.applyBtn[lang]}
              </button>
            </div>
          </div>
        )}
      </aside>

      {/* Mobile Compact Floating Bottom Bar (<= 54px height, respecting 15% mobile sticky cap) */}
      <div
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2.5 py-1.5 shadow-[0_-4px_16px_rgba(15,23,42,0.08)]"
        role="region"
        aria-label="Mobile quick controls"
      >
        <div className="flex items-center justify-between gap-1.5 max-w-xl mx-auto">
          {/* Quick Language Buttons */}
          <div className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-lg border border-slate-200">
            {(['ko', 'en', 'zh'] as Language[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onChangeLang(code)}
                className={`min-h-[36px] px-2.5 text-xs font-bold rounded-md whitespace-nowrap cursor-pointer ${
                  lang === code
                    ? 'bg-[#9E1B24] text-white'
                    : 'text-slate-700'
                }`}
              >
                {code === 'ko' ? '한국어' : code === 'en' ? 'ENG' : '中文'}
              </button>
            ))}
          </div>

          {/* Up / Down Section Buttons */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={!prevSection}
              onClick={() => prevSection && onJump(prevSection.id)}
              aria-label={UI_TEXT.stepNav.prev[lang]}
              className="min-w-[38px] min-h-[38px] flex items-center justify-center bg-slate-100 border border-slate-200 rounded-lg text-slate-800 disabled:opacity-35"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={!nextSection}
              onClick={() => nextSection && onJump(nextSection.id)}
              aria-label={UI_TEXT.stepNav.next[lang]}
              className="min-w-[38px] min-h-[38px] flex items-center justify-center bg-slate-100 border border-slate-200 rounded-lg text-slate-800 disabled:opacity-35"
            >
              <ArrowDown className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Apply Button */}
          <button
            type="button"
            onClick={() => onJump('apply-mid')}
            className="min-h-[38px] px-3 text-xs font-bold text-white bg-[#1E40AF] rounded-lg whitespace-nowrap shrink-0"
          >
            {UI_TEXT.nav.applyCta[lang]}
          </button>
        </div>
      </div>
    </>
  );
};
