import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, SkipForward } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ClarificationsPage: React.FC = () => {
  const { activeProject, answerClarification, skipClarification, setPage } = useApp();
  const [customText, setCustomText] = useState('');

  if (!activeProject) return null;

  const total = activeProject.clarifications.length;
  const answeredList = activeProject.clarifications.filter((c) => c.answered);
  const current = activeProject.clarifications.find((c) => !c.answered && !c.skipped);

  const handleAnswer = (answer: string) => {
    if (!current || !answer.trim()) return;
    answerClarification(current.id, answer.trim());
    setCustomText('');
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#0b2239]">Adaptive AI Clarification Assistant</h1>
          <p className="text-sm text-slate-600">
            Answer one focused question at a time to turn unclear or missing items into confirmed requirements.
          </p>
        </div>
        <div className="text-xs font-semibold px-3 py-1.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
          {answeredList.length} / {total} Resolved
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
        <div
          className="h-full bg-sky-600 transition-all duration-300"
          style={{ width: `${Math.round((answeredList.length / Math.max(total, 1)) * 100)}%` }}
        />
      </div>

      {/* Active Question */}
      {current ? (
        <div className="glass-card rounded-2xl p-6 space-y-5">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-semibold text-sky-700 uppercase">AI Assistant</div>
              <h2 className="text-lg font-bold text-[#0b2239] mt-0.5">{current.question}</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {current.options.map((opt) => (
              <button
                key={opt}
                onClick={() => handleAnswer(opt)}
                className="text-left px-4 py-3 rounded-xl border border-slate-200 bg-white hover:border-sky-400 hover:bg-sky-50/60 text-sm font-medium text-[#0b2239] transition"
              >
                {opt}
              </button>
            ))}
          </div>

          <div className="flex gap-2 pt-2 border-t border-slate-100">
            <input
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="Or type a custom answer..."
              className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <button
              onClick={() => handleAnswer(customText)}
              disabled={!customText.trim()}
              className="px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-semibold disabled:opacity-50 hover:bg-sky-700"
            >
              Submit
            </button>
            <button
              onClick={() => skipClarification(current.id)}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 text-slate-600 text-xs font-semibold hover:bg-slate-200"
            >
              <SkipForward className="w-3.5 h-3.5" />
              Skip
            </button>
          </div>
        </div>
      ) : (
        <div className="glass-card rounded-2xl p-8 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
          <h2 className="text-lg font-bold text-[#0b2239]">All Clarifications Completed!</h2>
          <p className="text-sm text-slate-600">
            Your answers have been synced to the Requirement Intelligence Dashboard and Project Brief.
          </p>
          <button
            onClick={() => setPage('analysis')}
            className="px-5 py-2.5 rounded-xl bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700"
          >
            View Updated Requirements
          </button>
        </div>
      )}

      {/* Previous Question History */}
      {answeredList.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-slate-700">Previous Question History</h3>
          {answeredList.map((item) => (
            <div key={item.id} className="p-4 rounded-xl bg-white border border-slate-200/80 text-xs">
              <div className="font-semibold text-[#0b2239]">{item.question}</div>
              <div className="mt-1 text-emerald-700 font-medium">
                Answered: {item.selectedAnswer}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
