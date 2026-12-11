import React, { useState } from 'react';
import { Check, Edit3, Lightbulb, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const RecommendationsPage: React.FC = () => {
  const { activeProject, updateRecommendation } = useApp();
  const [modifyingId, setModifyingId] = useState<string | null>(null);
  const [modNote, setModNote] = useState('');

  if (!activeProject) return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0b2239]">AI Requirement Recommendations</h1>
        <p className="text-sm text-slate-600">
          Suggested features for <strong>{activeProject.title}</strong>. Suggestions remain separate
          from confirmed requirements until you accept them.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {activeProject.recommendations.map((rec) => (
          <div key={rec.id} className="glass-card rounded-2xl p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0b2239]">
                  <Lightbulb className="w-4 h-4 text-sky-600" />
                  {rec.title}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                    rec.priority === 'Essential'
                      ? 'bg-sky-50 text-sky-700 border-sky-200'
                      : 'bg-slate-100 text-slate-600 border-slate-200'
                  }`}
                >
                  {rec.priority}
                </span>
              </div>
              <p className="text-xs text-slate-700">{rec.description}</p>
              <p className="text-xs text-slate-500 bg-slate-50 p-2.5 rounded-xl">
                <strong>Why it is useful:</strong> {rec.whyUseful}
              </p>
              {rec.modifiedNote && (
                <p className="text-xs text-sky-700 font-medium">Note: {rec.modifiedNote}</p>
              )}
            </div>

            {modifyingId === rec.id ? (
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <input
                  value={modNote}
                  onChange={(e) => setModNote(e.target.value)}
                  placeholder="Specify how you want to modify this feature..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      updateRecommendation(rec.id, 'modified', modNote);
                      setModifyingId(null);
                      setModNote('');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-semibold"
                  >
                    Save & Accept
                  </button>
                  <button
                    onClick={() => setModifyingId(null)}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-600 text-xs font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <span className="text-[11px] font-semibold uppercase text-slate-400">
                  Status: {rec.status}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateRecommendation(rec.id, 'accepted')}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      rec.status === 'accepted'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    Accept
                  </button>
                  <button
                    onClick={() => {
                      setModifyingId(rec.id);
                      setModNote(rec.modifiedNote || '');
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100 text-xs font-semibold"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    Modify
                  </button>
                  <button
                    onClick={() => updateRecommendation(rec.id, 'rejected')}
                    className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      rec.status === 'rejected'
                        ? 'bg-rose-600 text-white'
                        : 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                    }`}
                  >
                    <X className="w-3.5 h-3.5" />
                    Reject
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
