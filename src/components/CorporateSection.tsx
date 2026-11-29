import React, { useEffect, useState } from 'react';
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  Expand,
  MapPin,
  X,
} from 'lucide-react';
import { CorporateCompany, Language } from '../types';
import { CORPORATE_COMPANIES, UI_TEXT } from '../data/translations';
import { ResilientImage } from './ResilientImage';

interface CorporateSectionProps {
  lang: Language;
}

export const CorporateSection: React.FC<CorporateSectionProps> = ({ lang }) => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | CorporateCompany['id']>('all');
  const [lightbox, setLightbox] = useState<{
    company: CorporateCompany;
    index: number;
  } | null>(null);

  const visibleCompanies =
    selectedFilter === 'all'
      ? CORPORATE_COMPANIES
      : CORPORATE_COMPANIES.filter((c) => c.id === selectedFilter);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightbox(null);
      } else if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index + 1) % prev.company.photos.length,
              }
            : null
        );
      } else if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index:
                  (prev.index - 1 + prev.company.photos.length) %
                  prev.company.photos.length,
              }
            : null
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  return (
    <section
      id="corporate"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8"
    >
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200">
        <div className="max-w-2xl space-y-2.5">
          <div className="text-xs font-bold tracking-wide text-[#9E1B24]">
            02 · {lang === 'ko' ? '글로벌 기업 현장 학습' : lang === 'zh' ? '全球名企实地研学' : 'Global Corporate Field Visits'}
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
            {UI_TEXT.corporate.title[lang]}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {UI_TEXT.corporate.subtitle[lang]}
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 border border-slate-200 rounded-xl"
          role="tablist"
          aria-label="Filter corporate visits"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedFilter === 'all'}
            onClick={() => setSelectedFilter('all')}
            className={`min-h-[40px] px-3.5 py-1.5 text-xs sm:text-sm font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedFilter === 'all'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {lang === 'ko' ? '전체 5개 기업' : lang === 'zh' ? '全部 5 家名企' : 'All 5 Companies'}
          </button>
          {CORPORATE_COMPANIES.map((corp) => (
            <button
              key={corp.id}
              type="button"
              role="tab"
              aria-selected={selectedFilter === corp.id}
              onClick={() => setSelectedFilter(corp.id)}
              className={`min-h-[40px] px-3.5 py-1.5 text-xs sm:text-sm font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedFilter === corp.id
                  ? 'bg-[#9E1B24] text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {corp.name[lang]}
            </button>
          ))}
        </div>
      </div>

      {/* Company Blocks */}
      <div className="space-y-10">
        {visibleCompanies.map((company, companyIdx) => {
          const heroPhoto = company.photos[0];
          const galleryPhotos = company.photos.slice(1);

          return (
            <article
              key={company.id}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm"
            >
              {/* Top Company Header & Main Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Text Column */}
                <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium">
                      <span className="font-mono-num font-bold text-[#9E1B24]">
                        {String(companyIdx + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                        {company.location[lang]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num">
                        {company.photos.length} {UI_TEXT.corporate.photoCountSuffix[lang]}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                        {company.name[lang]}
                      </h3>
                      <p className="text-sm sm:text-base font-semibold text-[#1E40AF] mt-1">
                        {company.subtitle[lang]}
                      </p>
                    </div>

                    <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                      {company.description[lang]}
                    </p>

                    {/* Key Learning Points */}
                    <div className="pt-2 space-y-2">
                      <h4 className="text-xs font-bold text-slate-800 tracking-wide">
                        {UI_TEXT.corporate.keyTakeawaysLabel[lang]}
                      </h4>
                      <ul className="space-y-1.5 text-sm text-slate-700">
                        {company.highlights.map((hl, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="font-mono-num text-xs font-bold text-[#9E1B24] mt-0.5 shrink-0">
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <span>{hl[lang]}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Quantitative Context Metrics Strip */}
                  <div className="pt-4 border-t border-slate-200 grid grid-cols-3 gap-3">
                    {company.metrics.map((m, i) => (
                      <div key={i}>
                        <div className="text-[11px] font-medium text-slate-500">
                          {m.label[lang]}
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Primary Hero Photo Column */}
                <div className="lg:col-span-6 relative bg-slate-100 min-h-[280px] lg:min-h-[380px] group">
                  <ResilientImage
                    src={heroPhoto.src}
                    alt={heroPhoto.caption[lang]}
                    onClick={() => setLightbox({ company, index: 0 })}
                    className="w-full h-full object-cover cursor-pointer transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4 flex items-end justify-between gap-3">
                    <p className="text-xs sm:text-sm font-medium text-white">
                      {heroPhoto.caption[lang]}
                    </p>
                    <button
                      type="button"
                      onClick={() => setLightbox({ company, index: 0 })}
                      aria-label="Enlarge photo"
                      className="pointer-events-auto inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-white bg-black/60 hover:bg-black/80 rounded-lg transition-colors shrink-0 cursor-pointer"
                    >
                      <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{company.photos.length}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Multi-Photo Gallery Strip for Every Company */}
              {galleryPhotos.length > 0 && (
                <div className="border-t border-slate-200 bg-slate-50 p-4 sm:p-6 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
                      <Building2 className="w-3.5 h-3.5 text-[#1E40AF]" aria-hidden="true" />
                      <span>{UI_TEXT.corporate.galleryHint[lang]}</span>
                    </span>
                    <span className="text-xs font-mono-num text-slate-500">
                      {company.photos.length} {UI_TEXT.corporate.photoCountSuffix[lang]}
                    </span>
                  </div>

                  <div
                    className={`grid gap-3 ${
                      galleryPhotos.length === 1
                        ? 'grid-cols-1 sm:grid-cols-2'
                        : galleryPhotos.length <= 3
                        ? 'grid-cols-2 sm:grid-cols-3'
                        : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6'
                    }`}
                  >
                    {galleryPhotos.map((photo, idx) => (
                      <button
                        key={photo.src}
                        type="button"
                        onClick={() =>
                          setLightbox({ company, index: idx + 1 })
                        }
                        className="group text-left bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-slate-400 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E40AF]"
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden bg-slate-200">
                          <ResilientImage
                            src={photo.src}
                            alt={photo.caption[lang]}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="p-2">
                          <p className="text-[11px] font-medium text-slate-700 line-clamp-2 leading-snug">
                            {photo.caption[lang]}
                          </p>
                        </div>
                      </button>
                    ))}

                    {/* For Costco (which has 2 wide real/generated photos), add clean operational strategy card alongside the panorama photo */}
                    {company.id === 'costco' && (
                      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between">
                        <div className="space-y-1.5">
                          <div className="text-[11px] font-bold text-[#9E1B24]">
                            {lang === 'ko'
                              ? '이사콰(Issaquah) 본사 핵심 모델'
                              : lang === 'zh'
                              ? '伊萨夸总部商业飞轮模型'
                              : 'Issaquah HQ Retail Flywheel'}
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {company.quote[lang]}
                          </p>
                        </div>
                        <div className="pt-3 mt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono-num text-slate-500">
                          <span>SKU ~4,000</span>
                          <span>Kirkland PB</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Editorial Summary Footer */}
              <div className="px-6 py-3.5 bg-slate-900 text-slate-100 text-xs sm:text-sm font-medium">
                {company.quote[lang]}
              </div>
            </article>
          );
        })}
      </div>

      {/* Keyboard-Accessible Photo Lightbox Modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.company.name[lang]}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-800 text-white">
              <div className="min-w-0">
                <div className="text-sm font-bold truncate">
                  {lightbox.company.name[lang]} ·{' '}
                  <span className="font-mono-num text-slate-400">
                    {lightbox.index + 1} / {lightbox.company.photos.length}
                  </span>
                </div>
                <div className="text-xs text-slate-300 truncate">
                  {lightbox.company.photos[lightbox.index].caption[lang]}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close photo modal"
                className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center max-h-[72vh] overflow-hidden">
              <ResilientImage
                src={lightbox.company.photos[lightbox.index].src}
                alt={lightbox.company.photos[lightbox.index].caption[lang]}
                className="max-h-[72vh] w-auto object-contain"
              />

              {lightbox.company.photos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index:
                                (prev.index - 1 + prev.company.photos.length) %
                                prev.company.photos.length,
                            }
                          : null
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-black/70 text-white hover:bg-black cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index:
                                (prev.index + 1) % prev.company.photos.length,
                            }
                          : null
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-black/70 text-white hover:bg-black cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
