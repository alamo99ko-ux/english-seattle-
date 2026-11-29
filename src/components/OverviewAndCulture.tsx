import React from 'react';
import { Language } from '../types';
import { CULTURAL_SPOTS, UI_TEXT } from '../data/translations';
import { MEDIA } from '../data/media';
import { ResilientImage } from './ResilientImage';

interface OverviewAndCultureProps {
  lang: Language;
}

export const OverviewSection: React.FC<OverviewAndCultureProps> = ({ lang }) => {
  const campusPhotos = [
    {
      src: MEDIA.campus.computerLab,
      caption: {
        ko: 'OHC 어학 캠퍼스 멀티미디어 랩',
        en: 'OHC Campus Multimedia Lab',
        zh: 'OHC 校园多媒体教室',
      },
    },
    {
      src: MEDIA.campus.studyHall,
      caption: {
        ko: '학생 라운지 및 커뮤니티 공간',
        en: 'Student Lounge & Commons',
        zh: '学生休息交流空间',
      },
    },
    {
      src: MEDIA.effects.classroom,
      caption: {
        ko: '참여형 영어 정규 수업 교실',
        en: 'Interactive ESL Classroom',
        zh: '互动式全英文核心课堂',
      },
    },
    {
      src: MEDIA.campus.cycling,
      caption: {
        ko: '시애틀 야외 사이클링 액티비티',
        en: 'Seattle Waterfront Cycling',
        zh: '西雅图海滨骑行户外活动',
      },
    },
    {
      src: MEDIA.campus.snowJump,
      caption: {
        ko: '겨울 액티비티 · 설산 탐방',
        en: 'Pacific Northwest Winter Excursion',
        zh: '太平洋西北冬季户外体验',
      },
    },
  ];

  return (
    <section
      id="overview"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10"
    >
      {/* Header & Clean Metadata */}
      <div className="space-y-4 pb-6 border-b border-slate-200">
        <div className="text-xs font-bold tracking-wide text-[#9E1B24]">
          01 · {lang === 'ko' ? '기관 및 캠프 소개' : lang === 'zh' ? '机构与营地简介' : 'Institution & Overview'}
        </div>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2.5">
            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
              {UI_TEXT.overview.title[lang]}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {UI_TEXT.overview.subtitle[lang]}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
            {UI_TEXT.overview.meta.map((m, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <span aria-hidden="true">·</span>}
                <span>
                  <strong className="text-slate-700 font-semibold">
                    {m.label[lang]}:
                  </strong>{' '}
                  {typeof m.value === 'string' ? m.value : m.value[lang]}
                </span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* 6 Pillars Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {UI_TEXT.overview.pillars.map((pillar) => (
          <div
            key={pillar.num}
            className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3"
          >
            <div className="font-mono-num text-sm font-bold text-[#9E1B24]">
              {pillar.num}
            </div>
            <h3 className="text-lg font-bold text-slate-900 tracking-tight">
              {pillar.title[lang]}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {pillar.body[lang]}
            </p>
          </div>
        ))}
      </div>

      {/* Campus & Activity Proof Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        {campusPhotos.map((item) => (
          <figure
            key={item.src}
            className="bg-white border border-slate-200 rounded-xl overflow-hidden"
          >
            <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
              <ResilientImage
                src={item.src}
                alt={item.caption[lang]}
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="p-2.5 text-xs font-medium text-slate-700 leading-snug">
              {item.caption[lang]}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export const CultureSection: React.FC<OverviewAndCultureProps> = ({ lang }) => {
  return (
    <section
      id="culture"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8"
    >
      <div className="max-w-2xl space-y-2.5 pb-6 border-b border-slate-200">
        <div className="text-xs font-bold tracking-wide text-[#9E1B24]">
          03 · {lang === 'ko' ? '미국 대표 명소 & 체험 학습' : lang === 'zh' ? '西雅图城市地标探索' : 'Seattle Cultural Excursions'}
        </div>
        <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
          {UI_TEXT.culture.title[lang]}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {UI_TEXT.culture.subtitle[lang]}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {CULTURAL_SPOTS.map((spot) => (
          <article
            key={spot.id}
            className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col"
          >
            <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
              <ResilientImage
                src={spot.image}
                alt={spot.name[lang]}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5 space-y-2 flex-1 flex flex-col">
              <div className="text-xs font-medium text-slate-500">
                {spot.category[lang]}
              </div>
              <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                {spot.name[lang]}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed flex-1">
                {spot.description[lang]}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
