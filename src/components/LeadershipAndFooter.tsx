import React from 'react';
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import { Language, SectionId } from '../types';
import { UI_TEXT } from '../data/translations';
import { MEDIA } from '../data/media';
import { SMS_NUMBERS } from '../config/googleForm';
import { ResilientImage } from './ResilientImage';

interface LeadershipAndFooterProps {
  lang: Language;
  onJump: (id: SectionId) => void;
}

export const LeadershipSection: React.FC<{ lang: Language }> = ({ lang }) => {
  return (
    <section
      id="leadership"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10"
    >
      <div className="max-w-2xl space-y-2.5 pb-6 border-b border-slate-200">
        <div className="text-xs font-bold tracking-wide text-[#9E1B24]">
          07 · {lang === 'ko' ? '현지 총괄 및 운영 법인' : lang === 'zh' ? '当地总代表与主办机构' : 'Field Leadership & Corporate Profile'}
        </div>
        <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
          {UI_TEXT.leadership.title[lang]}
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Seattle Director Profile */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="w-24 h-28 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
              <ResilientImage
                src={MEDIA.directorKim}
                alt={UI_TEXT.leadership.directorName[lang]}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-xl font-bold text-slate-900">
                {UI_TEXT.leadership.directorName[lang]}
              </h3>
              <p className="text-xs font-semibold text-[#1E40AF]">
                {UI_TEXT.leadership.directorRole[lang]}
              </p>
              <div className="text-xs font-mono-num text-slate-500 space-y-0.5">
                <div>KR +82 10-9129-5073 · US +1 425-531-3870</div>
                <div>taeyupk@gmail.com</div>
              </div>
            </div>
          </div>

          <ul className="space-y-2 text-sm text-slate-700 pt-2 border-t border-slate-100">
            {UI_TEXT.leadership.directorBio[lang].map((line, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="font-mono-num text-xs font-bold text-[#9E1B24] mt-0.5 shrink-0">
                  0{idx + 1}
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Channel & Global HQ & Track Record */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-slate-900">
              {UI_TEXT.leadership.companyTitle[lang]}
            </h3>
            <div className="divide-y divide-slate-100 text-xs sm:text-sm">
              {UI_TEXT.leadership.companyMeta.map((row, idx) => (
                <div
                  key={idx}
                  className="py-2 flex flex-col sm:flex-row sm:justify-between gap-1"
                >
                  <span className="font-semibold text-slate-500 shrink-0">
                    {row.label[lang]}
                  </span>
                  <span className="text-slate-900 sm:text-right font-mono-num">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 space-y-3">
            <h4 className="text-xs font-bold text-slate-800">
              {lang === 'ko'
                ? '주요 연혁 (2013–2026)'
                : lang === 'zh'
                ? '核心发展历程（2013–2026）'
                : 'Track Record (2013–2026)'}
            </h4>
            <div className="space-y-2.5">
              {UI_TEXT.leadership.milestones.map((m) => (
                <div key={m.year} className="flex items-start gap-3 text-xs">
                  <span className="font-mono-num font-bold text-[#9E1B24] w-20 shrink-0">
                    {m.year}
                  </span>
                  <span className="text-slate-600 leading-relaxed">
                    {m.text[lang]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Footer: React.FC<LeadershipAndFooterProps> = ({ lang, onJump }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pb-20 lg:pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2.5">
            <div className="text-base font-bold text-white tracking-tight">
              {UI_TEXT.brandWordmark}
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {lang === 'ko'
                ? '2013년 설립 · 글로벌 인재양성 전문기관 채널앤글로벌 주식회사'
                : lang === 'zh'
                ? '2013年创立 · 全球人才培养专业机构 Channel & Global 股份有限公司'
                : 'Established 2013 · Channel & Global Co., Ltd. International Education'}
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <div className="font-bold text-white">
              {lang === 'ko'
                ? '상담 문자 전용 번호'
                : lang === 'zh'
                ? '短信咨询专线'
                : 'SMS Consultation Desks'}
            </div>
            {SMS_NUMBERS.map((item) => (
              <div key={item.raw} className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                <a
                  href={`sms:${item.raw}`}
                  className="font-mono-num text-white hover:underline"
                >
                  {item.display}
                </a>
                <span className="text-slate-400">({item.label[lang]})</span>
              </div>
            ))}
          </div>

          <div className="space-y-2 text-xs text-slate-400">
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0" aria-hidden="true" />
              <span>
                서울특별시 종로구 사직로8길 34, 1431호 (경희궁의아침 3단지)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="font-mono-num">
                02-720-5467 · www.om-korea.com
              </span>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <span>
            © 2013–2026 Channel & Global Co., Ltd. × OHC English. All rights reserved.
          </span>
          <button
            type="button"
            onClick={() => onJump('hero')}
            className="inline-flex items-center gap-1.5 text-white hover:text-slate-200 font-semibold cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{UI_TEXT.stepNav.top[lang]}</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
