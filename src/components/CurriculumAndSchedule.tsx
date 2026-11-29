import React, { useState } from 'react';
import { Language } from '../types';
import {
  AFTER_SCHOOL_MODULES,
  FACULTY_MEMBERS,
  FOUR_WEEK_SCHEDULE,
  MEAL_CATEGORIES,
  UI_TEXT,
} from '../data/translations';
import { ResilientImage } from './ResilientImage';

interface CurriculumAndScheduleProps {
  lang: Language;
}

export const CurriculumSection: React.FC<CurriculumAndScheduleProps> = ({
  lang,
}) => {
  return (
    <section
      id="curriculum"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12"
    >
      {/* Header */}
      <div className="max-w-2xl space-y-2.5 pb-6 border-b border-slate-200">
        <div className="text-xs font-bold tracking-wide text-[#9E1B24]">
          04 · {lang === 'ko' ? '어학 커리큘럼 & 강사진' : lang === 'zh' ? '英语课程体系与师资' : 'Academic Program & Faculty'}
        </div>
        <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
          {UI_TEXT.curriculum.title[lang]}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {UI_TEXT.curriculum.subtitle[lang]}
        </p>
      </div>

      {/* General & Elective Tracks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {UI_TEXT.curriculum.tracks.map((track, idx) => (
          <div
            key={idx}
            className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-4"
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900">
                {track.title[lang]}
              </h3>
              <span className="font-mono-num text-xs font-bold text-[#1E40AF] whitespace-nowrap shrink-0">
                {track.hours[lang]}
              </span>
            </div>
            <ul className="space-y-2 text-sm text-slate-700">
              {track.bullets[lang].map((b, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="font-mono-num text-xs font-bold text-[#9E1B24] mt-0.5">
                    0{i + 1}
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* 5 Core Learning Domains Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900 text-white text-xs sm:text-sm">
                <th className="py-3.5 px-5 font-semibold w-44">
                  {lang === 'ko' ? '학습 분야' : lang === 'zh' ? '学习领域' : 'Learning Domain'}
                </th>
                <th className="py-3.5 px-5 font-semibold">
                  {lang === 'ko' ? '집중 강의 내용' : lang === 'zh' ? '课程核心内容' : 'Instructional Focus'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {UI_TEXT.curriculum.domains.map((d, i) => (
                <tr key={i} className="hover:bg-slate-50">
                  <td className="py-3.5 px-5 font-bold text-slate-900 whitespace-nowrap">
                    {d.area[lang]}
                  </td>
                  <td className="py-3.5 px-5 text-slate-600 leading-relaxed">
                    {d.desc[lang]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* OHC 3-Step Pathway */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {UI_TEXT.curriculum.steps.map((s) => (
          <div
            key={s.step}
            className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4"
          >
            <div>
              <div className="font-mono-num text-xs font-bold text-[#9E1B24]">
                {s.step}
              </div>
              <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                {s.title}
              </h3>
            </div>
            <ul className="grid grid-cols-1 gap-1.5 text-sm text-slate-700">
              {s.items[lang].map((item, idx) => (
                <li
                  key={idx}
                  className="py-1.5 px-3 bg-slate-50 border border-slate-200 rounded-lg text-xs sm:text-sm font-medium"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Certified Faculty */}
      <div className="space-y-5">
        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          {UI_TEXT.curriculum.facultyTitle[lang]}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FACULTY_MEMBERS.map((member) => (
            <div
              key={member.name}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/4.2] bg-slate-100 overflow-hidden">
                <ResilientImage
                  src={member.photo}
                  alt={member.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-4 space-y-2 flex-1">
                <div>
                  <h4 className="text-base font-bold text-slate-900">
                    {member.name}
                  </h4>
                  <div className="text-xs text-slate-500">
                    {member.nationality[lang]} · {member.qualifications}
                  </div>
                </div>
                <p className="text-xs font-semibold text-[#1E40AF]">
                  {member.education[lang]}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {member.experience[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const ScheduleAndComparisonSection: React.FC<
  CurriculumAndScheduleProps
> = ({ lang }) => {
  const [selectedWeek, setSelectedWeek] = useState<number>(0);
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const currentWeek = FOUR_WEEK_SCHEDULE[selectedWeek];

  return (
    <>
      <section
        id="schedule"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12"
      >
        <div className="max-w-2xl space-y-2.5 pb-6 border-b border-slate-200">
          <div className="text-xs font-bold tracking-wide text-[#9E1B24]">
            05 · {lang === 'ko' ? '일정 및 생활 관리' : lang === 'zh' ? '日程安排与餐饮管理' : 'Schedule & Student Care'}
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
            {UI_TEXT.schedule.title[lang]}
          </h2>
        </div>

        {/* Daily Timetable */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 font-bold text-slate-900">
              {UI_TEXT.schedule.dailyTitle[lang]}
            </div>
            <div className="divide-y divide-slate-200">
              {UI_TEXT.schedule.dailyRows.map((row, idx) => (
                <div key={idx} className="p-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                  <span className="font-mono-num text-xs font-bold text-[#9E1B24] w-28 shrink-0">
                    {row.time}
                  </span>
                  <span className="text-sm text-slate-700">{row.desc[lang]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 4-Week Calendar with Interactive Week Selector */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-bold text-slate-900">
                {UI_TEXT.schedule.weekCalendarTitle[lang]}
              </h3>
              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
                {FOUR_WEEK_SCHEDULE.map((w, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedWeek(idx)}
                    className={`min-h-[34px] px-3 py-1 text-xs font-bold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      selectedWeek === idx
                        ? 'bg-[#9E1B24] text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {w.week[lang]}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                    <th className="py-3 px-4 font-bold w-24">
                      {lang === 'ko' ? '구분' : lang === 'zh' ? '时段' : 'Slot'}
                    </th>
                    {days.map((d) => (
                      <th key={d} className="py-3 px-3 font-mono-num font-bold">
                        {d}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  <tr>
                    <td className="py-3.5 px-4 font-bold text-slate-900 bg-slate-50">
                      {lang === 'ko' ? '오전' : lang === 'zh' ? '上午' : 'AM'}
                    </td>
                    {currentWeek.morning.map((cell, i) => (
                      <td key={i} className="py-3.5 px-3 text-slate-700 min-w-[100px]">
                        {cell[lang]}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3.5 px-4 font-bold text-slate-900 bg-slate-50">
                      {lang === 'ko' ? '오후' : lang === 'zh' ? '下午' : 'PM'}
                    </td>
                    {currentWeek.afternoon.map((cell, i) => (
                      <td key={i} className="py-3.5 px-3 text-slate-700 min-w-[100px]">
                        {cell[lang]}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* After-school Roleplay & Meals */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">
              {UI_TEXT.schedule.afterSchoolTitle[lang]}
            </h3>
            <div className="grid grid-cols-1 gap-2">
              {AFTER_SCHOOL_MODULES.map((mod, idx) => (
                <div
                  key={idx}
                  className="px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs sm:text-sm text-slate-700"
                >
                  {mod[lang]}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900">
                {UI_TEXT.schedule.mealsTitle[lang]}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {UI_TEXT.schedule.mealsNote[lang]}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {MEAL_CATEGORIES.map((cat, idx) => (
                <div
                  key={idx}
                  className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1"
                >
                  <div className="text-xs font-bold text-[#9E1B24]">
                    {cat.title[lang]}
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {cat.items[lang]}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-200">
              <div className="text-xs font-bold text-slate-800 mb-2">
                {lang === 'ko'
                  ? '시애틀 현지 특화 음식 (학생 협의 제공)'
                  : lang === 'zh'
                  ? '西雅图本地特色美食体验'
                  : 'Seattle Specialty Dining'}
              </div>
              <div className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {UI_TEXT.schedule.seattleDishes[lang].join(' · ')}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section
        id="comparison"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8"
      >
        <div className="max-w-2xl space-y-2.5 pb-6 border-b border-slate-200">
          <div className="text-xs font-bold tracking-wide text-[#9E1B24]">
            06 · {lang === 'ko' ? '투명한 조건 비교' : lang === 'zh' ? '透明项目对比' : 'Value Comparison'}
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
            {UI_TEXT.comparison.title[lang]}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {UI_TEXT.comparison.subtitle[lang]}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white text-xs sm:text-sm">
                  <th className="py-4 px-5 font-semibold">
                    {UI_TEXT.comparison.headers.item[lang]}
                  </th>
                  <th className="py-4 px-5 font-bold bg-[#9E1B24]">
                    {UI_TEXT.comparison.headers.channel[lang]}
                  </th>
                  <th className="py-4 px-5 font-semibold text-slate-300">
                    {UI_TEXT.comparison.headers.mbc[lang]}
                  </th>
                  <th className="py-4 px-5 font-semibold text-slate-300">
                    {UI_TEXT.comparison.headers.agency[lang]}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {UI_TEXT.comparison.rows.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50">
                    <td className="py-3.5 px-5 font-semibold text-slate-900 whitespace-nowrap">
                      {row.label[lang]}
                    </td>
                    <td className="py-3.5 px-5 font-bold text-[#9E1B24] bg-[#9E1B24]/5 font-mono-num">
                      {row.channel[lang]}
                    </td>
                    <td className="py-3.5 px-5 text-slate-600 font-mono-num">
                      {row.mbc[lang]}
                    </td>
                    <td className="py-3.5 px-5 text-slate-600 font-mono-num">
                      {row.agency[lang]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
};
