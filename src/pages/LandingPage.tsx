import React from 'react';
import { ArrowRight, BrainCircuit, Globe, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LANGUAGE_LABELS, TRANSLATIONS, type AppLanguage } from '../i18n/translations';

export const LandingPage: React.FC = () => {
  const { setPage, language, setLanguage } = useApp();
  const t = TRANSLATIONS[language];

  return (
    <div className="min-h-screen bg-[#fafafc] text-[#090d16] flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/75 backdrop-blur-xl border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-500 text-white flex items-center justify-center font-bold text-lg shadow-md shadow-indigo-500/20">
              B
            </div>
            <span className="font-bold text-lg text-[#090d16] tracking-tight">BriefReady</span>
          </div>

          <div className="flex items-center gap-3">
            {/* Global Language Selector */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-100/80 border border-slate-200/80">
              <Globe className="w-3.5 h-3.5 text-indigo-600" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as AppLanguage)}
                className="bg-transparent text-xs font-semibold text-slate-700 focus:outline-none cursor-pointer"
              >
                {(Object.keys(LANGUAGE_LABELS) as AppLanguage[]).map((lang) => (
                  <option key={lang} value={lang}>
                    {LANGUAGE_LABELS[lang]}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={() => setPage('auth')}
              className="hidden sm:inline-flex px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 transition active:scale-95"
            >
              {t.signIn}
            </button>
            <button
              onClick={() => setPage('auth')}
              className="btn-primary px-4 py-2 rounded-xl text-sm font-semibold text-white shadow-sm"
            >
              {t.getStarted}
            </button>
          </div>
        </div>
      </header>

      {/* Minimal Aesthetic Hero */}
      <main className="flex-1 bg-dot-grid flex flex-col justify-center px-5 sm:px-8 py-20">
        <div className="max-w-5xl mx-auto w-full">
          <div className="text-center max-w-3xl mx-auto animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-indigo-200/80 text-indigo-700 text-xs font-semibold mb-7 shadow-xs animate-float-slow">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              {t.tagline}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#090d16] leading-[1.12]">
              {t.heroTitle1}{' '}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">
                {t.heroTitle2}
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              {t.heroDesc}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => setPage('auth')}
                className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-white font-semibold text-sm"
              >
                {t.getStarted}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setPage('auth')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-slate-900 font-semibold text-sm border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40 shadow-xs transition active:scale-95"
              >
                {t.signIn}
              </button>
            </div>
          </div>

          {/* 3 Clean Bento Pillars */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in-up">
            {[
              {
                icon: BrainCircuit,
                title: t.understand,
                desc: t.understandDesc,
                color: 'bg-indigo-50 text-indigo-600 border-indigo-100',
              },
              {
                icon: ShieldCheck,
                title: t.validate,
                desc: t.validateDesc,
                color: 'bg-cyan-50 text-cyan-600 border-cyan-100',
              },
              {
                icon: Users,
                title: t.collaborate,
                desc: t.collaborateDesc,
                color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
              },
            ].map((item) => (
              <div key={item.title} className="glass-card rounded-2xl p-7">
                <div
                  className={`w-11 h-11 rounded-xl border ${item.color} flex items-center justify-center mb-4`}
                >
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-[#090d16]">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="py-6 px-5 sm:px-8 border-t border-slate-200/80 bg-white/60">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span className="font-semibold text-slate-800">BriefReady</span>
          <span>{t.tagline}</span>
        </div>
      </footer>
    </div>
  );
};
