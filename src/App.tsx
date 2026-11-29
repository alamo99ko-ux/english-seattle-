import React, { useCallback, useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, MessageSquare } from 'lucide-react';
import { GoogleFormConfig, Language, SectionId } from './types';
import { SECTION_ORDER, UI_TEXT } from './data/translations';
import { MEDIA } from './data/media';
import {
  loadGoogleFormConfig,
  saveGoogleFormConfig,
  SMS_NUMBERS,
} from './config/googleForm';
import { LanguageSwitchBar } from './components/LanguageSwitchBar';
import { FloatingSidebar } from './components/FloatingSidebar';
import { SectionStepBar } from './components/SectionStepBar';
import { ConsultationForm } from './components/ConsultationForm';
import { OverviewSection, CultureSection } from './components/OverviewAndCulture';
import { CorporateSection } from './components/CorporateSection';
import {
  CurriculumSection,
  ScheduleAndComparisonSection,
} from './components/CurriculumAndSchedule';
import { LeadershipSection, Footer } from './components/LeadershipAndFooter';
import { ResilientImage } from './components/ResilientImage';

export default function App() {
  const [lang, setLang] = useState<Language>('ko');
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const [googleFormConfig, setGoogleFormConfig] = useState<GoogleFormConfig>(() =>
    loadGoogleFormConfig()
  );

  const handleUpdateGoogleFormConfig = (next: GoogleFormConfig) => {
    setGoogleFormConfig(next);
    saveGoogleFormConfig(next);
  };

  const handleLanguageChange = (nextLang: Language) => {
    setLang(nextLang);
    document.documentElement.lang = nextLang;
  };

  const scrollToSection = useCallback((id: SectionId) => {
    const el = document.getElementById(id);
    if (!el) return;
    const headerOffset = 72;
    const y = el.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const sectionIds = SECTION_ORDER.map((s) => s.id);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id as SectionId;
          if (sectionIds.includes(id)) {
            setActiveSection(id);
          }
        }
      },
      {
        rootMargin: '-18% 0px -55% 0px',
        threshold: [0.05, 0.2, 0.5],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-slate-900">
      {/* Strict 3-Zone Sticky Top Navigation Bar */}
      <header className="sticky top-0 z-40 h-15 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('hero');
            }}
            className="font-display text-base sm:text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            {UI_TEXT.brandWordmark}
          </a>

          {/* Zone 2: 5 Single-Line Text Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => scrollToSection('overview')}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {UI_TEXT.nav.overview[lang]}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('corporate')}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {UI_TEXT.nav.corporate[lang]}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('culture')}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {UI_TEXT.nav.culture[lang]}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('curriculum')}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {UI_TEXT.nav.curriculum[lang]}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('schedule')}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {UI_TEXT.nav.schedule[lang]}
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action Button */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('apply-top')}
              className="min-h-[40px] px-4 py-2 text-xs sm:text-sm font-bold text-white bg-[#9E1B24] hover:bg-[#82151D] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {UI_TEXT.nav.applyCta[lang]}
            </button>
          </div>
        </div>
      </header>

      {/* Floating Sidebar (Desktop Dock + Mobile Compact Bottom Bar) */}
      <FloatingSidebar
        lang={lang}
        onChangeLang={handleLanguageChange}
        activeSection={activeSection}
        onJump={scrollToSection}
      />

      {/* Main Content Area (padded right on lg+ so FloatingSidebar never overlaps content) */}
      <main className="lg:pr-64">
        {/* HERO SECTION */}
        <section
          id="hero"
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 space-y-6"
        >
          {/* Prominent Large Trilingual Language Bar (Korean / English / Chinese) */}
          <LanguageSwitchBar
            lang={lang}
            onChange={handleLanguageChange}
            variant="hero"
          />

          {/* Hero Split Layout */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <p className="text-xs sm:text-sm font-bold text-[#9E1B24] tracking-wide">
                    {UI_TEXT.hero.kicker[lang]}
                  </p>
                  <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.14] text-balance">
                    {UI_TEXT.hero.headline[lang]}
                  </h1>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                    {UI_TEXT.hero.subheadline[lang]}
                  </p>
                </div>

                {/* Primary Hero Action + Quick SMS Desk */}
                <div className="space-y-4 pt-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => scrollToSection('apply-top')}
                      className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 text-sm sm:text-base font-bold text-white bg-[#9E1B24] hover:bg-[#82151D] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>{UI_TEXT.hero.primaryCta[lang]}</span>
                      <ArrowDown className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSection('corporate')}
                      className="inline-flex items-center gap-2 min-h-[48px] px-5 py-3 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>{UI_TEXT.hero.secondaryCta[lang]}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Direct SMS Consultation Bar */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-3 border-t border-slate-200 text-xs sm:text-sm">
                    <span className="inline-flex items-center gap-1.5 font-bold text-slate-700">
                      <MessageSquare className="w-4 h-4 text-[#1E40AF]" aria-hidden="true" />
                      <span>
                        {lang === 'ko'
                          ? '문자 상담:'
                          : lang === 'zh'
                          ? '短信咨询:'
                          : 'SMS Desk:'}
                      </span>
                    </span>
                    {SMS_NUMBERS.map((item) => (
                      <a
                        key={item.raw}
                        href={`sms:${item.raw}`}
                        className="font-mono-num font-bold text-[#1E40AF] hover:underline"
                      >
                        {item.display}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Hero Right Visual Column */}
              <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-[440px] bg-slate-900">
                <ResilientImage
                  src={MEDIA.heroSeattle}
                  alt="Seattle Skyline, Space Needle and Mount Rainier"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-5 flex items-end justify-between gap-4">
                  <div className="text-white space-y-0.5">
                    <div className="text-xs font-semibold text-slate-200">
                      Seattle, Washington · 4-Week Global Immersion
                    </div>
                    <div className="text-sm font-bold">
                      Microsoft · Boeing · Starbucks · Costco · Amazon
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column KPI Strip Below Hero Split */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {UI_TEXT.hero.stats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-1"
              >
                <div className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-600 leading-snug">
                  {stat.label[lang]}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONSULTATION FORM #1 — BEGINNING */}
        <section
          id="apply-top"
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6"
        >
          <ConsultationForm
            lang={lang}
            placement="beginning"
            googleFormConfig={googleFormConfig}
            onUpdateGoogleFormConfig={handleUpdateGoogleFormConfig}
          />
        </section>

        <SectionStepBar
          lang={lang}
          prevSection="hero"
          nextSection="overview"
          onJump={scrollToSection}
        />

        {/* SECTION 01: OVERVIEW */}
        <OverviewSection lang={lang} />

        <SectionStepBar
          lang={lang}
          prevSection="apply-top"
          nextSection="corporate"
          onJump={scrollToSection}
        />

        {/* SECTION 02: GLOBAL CORPORATE BENCHMARKING (MS, BOEING, STARBUCKS, COSTCO, AMAZON) */}
        <CorporateSection lang={lang} />

        <SectionStepBar
          lang={lang}
          prevSection="overview"
          nextSection="culture"
          onJump={scrollToSection}
        />

        {/* SECTION 03: SEATTLE CULTURAL EXPERIENCES */}
        <CultureSection lang={lang} />

        <SectionStepBar
          lang={lang}
          prevSection="corporate"
          nextSection="apply-mid"
          onJump={scrollToSection}
        />

        {/* CONSULTATION FORM #2 — MIDDLE */}
        <section
          id="apply-mid"
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
        >
          <ConsultationForm
            lang={lang}
            placement="middle"
            googleFormConfig={googleFormConfig}
            onUpdateGoogleFormConfig={handleUpdateGoogleFormConfig}
          />
        </section>

        <SectionStepBar
          lang={lang}
          prevSection="culture"
          nextSection="curriculum"
          onJump={scrollToSection}
        />

        {/* SECTION 04: CURRICULUM & FACULTY */}
        <CurriculumSection lang={lang} />

        <SectionStepBar
          lang={lang}
          prevSection="apply-mid"
          nextSection="schedule"
          onJump={scrollToSection}
        />

        {/* SECTION 05 & 06: SCHEDULE, MEALS & COMPARISON */}
        <ScheduleAndComparisonSection lang={lang} />

        <SectionStepBar
          lang={lang}
          prevSection="comparison"
          nextSection="leadership"
          onJump={scrollToSection}
        />

        {/* SECTION 07: LEADERSHIP & CORPORATE PROFILE */}
        <LeadershipSection lang={lang} />

        <SectionStepBar
          lang={lang}
          prevSection="leadership"
          nextSection="apply-end"
          onJump={scrollToSection}
        />

        {/* CONSULTATION FORM #3 — END */}
        <section
          id="apply-end"
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
        >
          <ConsultationForm
            lang={lang}
            placement="end"
            googleFormConfig={googleFormConfig}
            onUpdateGoogleFormConfig={handleUpdateGoogleFormConfig}
          />
        </section>

        {/* FOOTER */}
        <Footer lang={lang} onJump={scrollToSection} />
      </main>
    </div>
  );
}
