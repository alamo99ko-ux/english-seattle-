import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageSquare,
  Send,
  Settings2,
} from 'lucide-react';
import { GoogleFormConfig, Language } from '../types';
import { UI_TEXT } from '../data/translations';
import {
  normalizeGoogleFormUrls,
  SMS_NUMBERS,
} from '../config/googleForm';

interface ConsultationFormProps {
  lang: Language;
  placement: 'beginning' | 'middle' | 'end';
  googleFormConfig: GoogleFormConfig;
  onUpdateGoogleFormConfig: (next: GoogleFormConfig) => void;
}

export const ConsultationForm: React.FC<ConsultationFormProps> = ({
  lang,
  placement,
  googleFormConfig,
  onUpdateGoogleFormConfig,
}) => {
  const [parentName, setParentName] = useState('');
  const [studentName, setStudentName] = useState('');
  const [studentGrade, setStudentGrade] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [track, setTrack] = useState(UI_TEXT.form.trackOptions[lang][0]);
  const [message, setMessage] = useState('');

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const [showConfig, setShowConfig] = useState(false);
  const [formUrlDraft, setFormUrlDraft] = useState(
    googleFormConfig.viewUrl || ''
  );

  const handleCopy = (num: string) => {
    navigator.clipboard?.writeText(num);
    setCopiedPhone(num);
    window.setTimeout(() => setCopiedPhone(null), 1800);
  };

  const buildPrefilledGoogleFormUrl = () => {
    const baseUrl = googleFormConfig.viewUrl.trim();
    if (!baseUrl) return '';
    const params = new URLSearchParams();
    params.set('usp', 'pp_url');
    if (parentName) params.set(googleFormConfig.entries.parentName, parentName);
    if (studentName)
      params.set(googleFormConfig.entries.studentName, studentName);
    if (studentGrade)
      params.set(googleFormConfig.entries.studentGrade, studentGrade);
    if (phone) params.set(googleFormConfig.entries.phone, phone);
    if (email) params.set(googleFormConfig.entries.email, email);
    if (track) params.set(googleFormConfig.entries.preferredTrack, track);
    if (message) params.set(googleFormConfig.entries.message, message);
    const separator = baseUrl.includes('?') ? '&' : '?';
    return `${baseUrl}${separator}${params.toString()}`;
  };

  const buildSmsHref = (rawNumber: string) => {
    const summary = `[OHC 시애틀캠프 상담] 학부모:${parentName || '미입력'} / 학생:${studentName || '미입력'}(${studentGrade || '학년미입력'}) / 연락처:${phone || '미입력'} / 문의:${track}`;
    return `sms:${rawNumber}?body=${encodeURIComponent(summary)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanedPhone = phone.replace(/[^0-9+]/g, '');
    if (!parentName.trim() || !studentGrade.trim() || cleanedPhone.length < 8) {
      setError(UI_TEXT.form.validationError[lang]);
      return;
    }

    setSubmitting(true);
    try {
      if (googleFormConfig.formResponseUrl) {
        const body = new URLSearchParams();
        body.append(googleFormConfig.entries.parentName, parentName.trim());
        body.append(googleFormConfig.entries.studentName, studentName.trim());
        body.append(googleFormConfig.entries.studentGrade, studentGrade.trim());
        body.append(googleFormConfig.entries.phone, phone.trim());
        body.append(googleFormConfig.entries.email, email.trim());
        body.append(googleFormConfig.entries.preferredTrack, track);
        body.append(googleFormConfig.entries.message, message.trim());

        await fetch(googleFormConfig.formResponseUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: body.toString(),
        });
      }
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSaveGoogleUrl = () => {
    const normalized = normalizeGoogleFormUrls(formUrlDraft);
    onUpdateGoogleFormConfig({
      ...googleFormConfig,
      viewUrl: normalized.viewUrl,
      formResponseUrl: normalized.formResponseUrl,
    });
    setShowConfig(false);
  };

  const prefilledLink = buildPrefilledGoogleFormUrl();

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Info & SMS Quick Desk */}
        <div className="lg:col-span-5 space-y-5">
          <div className="space-y-2">
            <p className="text-xs font-bold tracking-wide text-[#9E1B24]">
              {UI_TEXT.form.badges[placement][lang]}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance">
              {UI_TEXT.form.title[lang]}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              {UI_TEXT.form.subtitle[lang]}
            </p>
          </div>

          {/* Direct SMS Numbers */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
              <MessageSquare className="w-4 h-4 text-[#1E40AF]" aria-hidden="true" />
              <span>{UI_TEXT.form.smsHeader[lang]}</span>
            </div>

            <div className="space-y-2.5">
              {SMS_NUMBERS.map((item) => (
                <div
                  key={item.raw}
                  className="flex flex-wrap items-center justify-between gap-2 p-3 bg-white border border-slate-200 rounded-lg"
                >
                  <div>
                    <div className="text-[11px] font-medium text-slate-500">
                      {item.label[lang]}
                    </div>
                    <div className="font-mono-num text-base font-bold text-slate-900">
                      {item.display}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <a
                      href={buildSmsHref(item.raw)}
                      className="inline-flex items-center gap-1 min-h-[38px] px-3 py-1.5 text-xs font-bold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{UI_TEXT.form.smsSendBtn[lang]}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(item.display)}
                      className="inline-flex items-center gap-1 min-h-[38px] px-2.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {copiedPhone === item.display ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" />
                          <span>{UI_TEXT.form.copiedText[lang]}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{UI_TEXT.form.copyBtn[lang]}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Google Forms Connection Bar */}
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-700">
                Google Forms
                {googleFormConfig.viewUrl
                  ? lang === 'ko'
                    ? ' · 연결됨'
                    : lang === 'zh'
                    ? ' · 已连接'
                    : ' · Connected'
                  : lang === 'ko'
                  ? ' · 링크 연결 대기'
                  : lang === 'zh'
                  ? ' · 待配置链接'
                  : ' · Ready to Link'}
              </span>
              <button
                type="button"
                onClick={() => {
                  setFormUrlDraft(googleFormConfig.viewUrl);
                  setShowConfig((prev) => !prev);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF] hover:underline cursor-pointer"
              >
                <Settings2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{UI_TEXT.form.googleFormConfigureBtn[lang]}</span>
              </button>
            </div>

            {googleFormConfig.viewUrl && (
              <a
                href={prefilledLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 text-xs sm:text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors"
              >
                <span>{UI_TEXT.form.googleFormBtn[lang]}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            )}

            {showConfig && (
              <div className="pt-2 space-y-2 border-t border-slate-200">
                <label className="block text-[11px] font-medium text-slate-600">
                  Google Form URL (https://docs.google.com/forms/d/e/.../viewform)
                </label>
                <input
                  type="url"
                  value={formUrlDraft}
                  onChange={(e) => setFormUrlDraft(e.target.value)}
                  placeholder="https://docs.google.com/forms/d/e/.../viewform"
                  className="w-full px-3 py-2 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF]"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSaveGoogleUrl}
                    className="px-3 py-1.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer"
                  >
                    {lang === 'ko' ? '저장 적용' : lang === 'zh' ? '保存链接' : 'Save URL'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowConfig(false)}
                    className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                  >
                    {lang === 'ko' ? '닫기' : lang === 'zh' ? '关闭' : 'Cancel'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Form Fields */}
        <div className="lg:col-span-7">
          {submitted ? (
            <div className="p-6 sm:p-8 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-slate-900">
                    {UI_TEXT.form.successTitle[lang]}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {UI_TEXT.form.successBody[lang]}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-2">
                {googleFormConfig.viewUrl && (
                  <a
                    href={prefilledLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 text-xs sm:text-sm font-bold text-white bg-[#1E40AF] rounded-lg hover:bg-[#1E3A8A]"
                  >
                    <span>{UI_TEXT.form.googleFormBtn[lang]}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 cursor-pointer"
                >
                  {lang === 'ko'
                    ? '추가 문의 작성하기'
                    : lang === 'zh'
                    ? '提交另一条咨询'
                    : 'Submit Another Inquiry'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error && (
                <div
                  role="alert"
                  className="p-3 text-xs sm:text-sm font-medium text-[#9E1B24] bg-[#9E1B24]/5 border border-[#9E1B24]/25 rounded-lg"
                >
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-slate-700">
                    {UI_TEXT.form.fields.parentName[lang]}
                  </span>
                  <input
                    type="text"
                    required
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder={
                      lang === 'ko' ? '홍길동' : lang === 'zh' ? '王先生 / 张女士' : 'Jane Kim'
                    }
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-slate-700">
                    {UI_TEXT.form.fields.studentName[lang]}
                  </span>
                  <input
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder={
                      lang === 'ko' ? '홍지민' : lang === 'zh' ? '学生姓名' : 'Alex Kim'
                    }
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-slate-700">
                    {UI_TEXT.form.fields.studentGrade[lang]}
                  </span>
                  <input
                    type="text"
                    required
                    value={studentGrade}
                    onChange={(e) => setStudentGrade(e.target.value)}
                    placeholder={
                      lang === 'ko'
                        ? '예: 중학교 1학년 (만 13세)'
                        : lang === 'zh'
                        ? '例：初一 / 13岁'
                        : 'e.g. Grade 7 (Age 13)'
                    }
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-slate-700">
                    {UI_TEXT.form.fields.phone[lang]}
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="010-0000-0000"
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm font-mono-num bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF]"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-slate-700">
                    {UI_TEXT.form.fields.email[lang]}
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="parent@example.com"
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-slate-700">
                    {UI_TEXT.form.fields.track[lang]}
                  </span>
                  <select
                    value={track}
                    onChange={(e) => setTrack(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF]"
                  >
                    {UI_TEXT.form.trackOptions[lang].map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-slate-700">
                  {UI_TEXT.form.fields.message[lang]}
                </span>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === 'ko'
                      ? '희망 참가 시기, 영어 학습 수준, 궁금한 점을 편하게 적어주세요.'
                      : lang === 'zh'
                      ? '请填写期望参营时间、英语基础及其他想了解的问题。'
                      : 'Preferred camp dates, English background, or specific questions.'
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1E40AF]"
                />
              </label>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 text-sm font-bold text-white bg-[#9E1B24] hover:bg-[#82151D] rounded-lg transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{UI_TEXT.form.submitBtn[lang]}</span>
                </button>

                {googleFormConfig.viewUrl && (
                  <a
                    href={prefilledLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>{UI_TEXT.form.googleFormBtn[lang]}</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
