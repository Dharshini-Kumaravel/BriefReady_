import React, { useState } from 'react';
import { Check, Edit3, Eye, Printer, Share2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ProjectBriefPage: React.FC = () => {
  const { activeProject, updateBrief } = useApp();
  const [editing, setEditing] = useState(false);
  if (!activeProject) return null;
  const [draft, setDraft] = useState(activeProject.brief);
  const [sharedBanner, setSharedBanner] = useState(false);

  const confirmedReqs = activeProject.requirements.filter((r) => r.status === 'confirmed');
  const pendingReqs = activeProject.requirements.filter((r) => r.status !== 'confirmed');
  const acceptedRecs = activeProject.recommendations.filter(
    (r) => r.status === 'accepted' || r.status === 'modified'
  );

  const handleSave = () => {
    updateBrief(draft);
    setEditing(false);
  };

  const handleShare = () => {
    updateBrief({ sharedWithDeveloper: true, approvalStatus: 'Approved' });
    setSharedBanner(true);
    setTimeout(() => setSharedBanner(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0b2239]">Project Brief Generator</h1>
          <p className="text-sm text-slate-600">
            Editable, structured 12-section brief. Unconfirmed items are marked{' '}
            <strong>"To Be Confirmed"</strong>.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {editing ? (
            <button
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700"
            >
              <Check className="w-3.5 h-3.5" />
              Save Changes
            </button>
          ) : (
            <button
              onClick={() => {
                setDraft(activeProject.brief);
                setEditing(true);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50"
            >
              <Edit3 className="w-3.5 h-3.5" />
              Edit Brief
            </button>
          )}
          <button
            onClick={() => setEditing(false)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50"
          >
            <Eye className="w-3.5 h-3.5" />
            Preview
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50"
          >
            <Printer className="w-3.5 h-3.5" />
            Print / Save as PDF
          </button>
          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700"
          >
            <Share2 className="w-3.5 h-3.5" />
            Share with Developer
          </button>
        </div>
      </div>

      {sharedBanner && (
        <div className="no-print p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
          ✓ Project Brief approved and shared with Developer workspace!
        </div>
      )}

      <div className="glass-card print-only-full rounded-2xl p-6 sm:p-8 space-y-6 bg-white">
        <div className="border-b border-slate-200 pb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-semibold uppercase text-sky-700">Official Project Brief</div>
            <h2 className="text-2xl font-bold text-[#0b2239]">{activeProject.title}</h2>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200">
            Status: {activeProject.brief.approvalStatus}
          </span>
        </div>

        {/* Editable / Preview Sections */}
        <div className="grid grid-cols-1 gap-5 text-sm">
          {(
            [
              { key: 'overview', label: '1. Project Overview' },
              { key: 'objectives', label: '2. Project Objectives' },
              { key: 'targetAudience', label: '3. Target Audience' },
              { key: 'scope', label: '4. Project Scope' },
            ] as const
          ).map((sec) => (
            <div key={sec.key}>
              <h3 className="font-bold text-[#0b2239] mb-1">{sec.label}</h3>
              {editing ? (
                <textarea
                  rows={2}
                  value={draft[sec.key]}
                  onChange={(e) => setDraft({ ...draft, [sec.key]: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
                />
              ) : (
                <p className="text-slate-600">{activeProject.brief[sec.key]}</p>
              )}
            </div>
          ))}

          <div>
            <h3 className="font-bold text-[#0b2239] mb-1.5">5. Functional Requirements</h3>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              {confirmedReqs.map((r) => (
                <li key={r.id}>
                  <span className="font-medium text-[#0b2239]">{r.title}</span> — {r.explanation}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-[#0b2239] mb-1">6. Non-Functional Requirements</h3>
            {editing ? (
              <textarea
                rows={2}
                value={draft.nonFunctional}
                onChange={(e) => setDraft({ ...draft, nonFunctional: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
              />
            ) : (
              <p className="text-slate-600">{activeProject.brief.nonFunctional}</p>
            )}
          </div>

          <div>
            <h3 className="font-bold text-[#0b2239] mb-1.5">7. Recommended Features</h3>
            {acceptedRecs.length === 0 ? (
              <p className="text-slate-500 italic">
                No AI recommendations accepted yet. Visit Recommendations to accept features.
              </p>
            ) : (
              <ul className="list-disc pl-5 space-y-1 text-slate-600">
                {acceptedRecs.map((r) => (
                  <li key={r.id}>
                    {r.title} {r.modifiedNote ? `(${r.modifiedNote})` : ''}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <h3 className="font-bold text-[#0b2239] mb-1">8. Deliverables</h3>
            <p className="text-slate-600 whitespace-pre-line">{activeProject.brief.deliverables}</p>
          </div>

          <div>
            <h3 className="font-bold text-[#0b2239] mb-1">
              9. Acceptance Criteria / Definition of Done
            </h3>
            <p className="text-slate-600">{activeProject.brief.acceptanceCriteria}</p>
          </div>

          <div>
            <h3 className="font-bold text-[#0b2239] mb-1.5">10. Pending Requirements</h3>
            {pendingReqs.length === 0 ? (
              <p className="text-emerald-700 font-medium">All requirements confirmed.</p>
            ) : (
              <ul className="space-y-1">
                {pendingReqs.map((r) => (
                  <li key={r.id} className="text-amber-800 bg-amber-50 px-3 py-1.5 rounded-lg text-xs">
                    <strong>To Be Confirmed:</strong> {r.title}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <h3 className="font-bold text-[#0b2239] mb-1">11. Assumptions Requiring Confirmation</h3>
            <p className="text-slate-600">{activeProject.brief.assumptions}</p>
          </div>

          <div>
            <h3 className="font-bold text-[#0b2239] mb-1">12. Requirement Approval Status</h3>
            <p className="text-slate-600">
              Current Status: <strong>{activeProject.brief.approvalStatus}</strong> • Shared with
              Developer: <strong>{activeProject.brief.sharedWithDeveloper ? 'Yes' : 'No'}</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
