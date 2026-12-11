import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Edit3,
  Flag,
  Gauge,
  GitBranch,
  Globe,
  ShieldAlert,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { MULTILINGUAL_SAMPLES } from '../data/mockData';
import type { RequirementStatus } from '../types';

type TabId = 'requirements' | 'flags' | 'validation' | 'scoreboard' | 'multilingual';

export const RequirementAnalysis: React.FC = () => {
  const {
    activeProject,
    updateRequirementStatus,
    editRequirement,
    resolveFlag,
    resolveConflict,
    setPage,
  } = useApp();

  const [tab, setTab] = useState<TabId>('requirements');
  const [filter, setFilter] = useState<'all' | RequirementStatus>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editExp, setEditExp] = useState('');
  const [selectedLang, setSelectedLang] = useState<'English' | 'Tamil' | 'Hindi' | 'Telugu' | 'Malayalam'>('Tamil');

  if (!activeProject) return null;

  const filteredReqs =
    filter === 'all'
      ? activeProject.requirements
      : activeProject.requirements.filter((r) => r.status === filter);

  const confirmedCount = activeProject.requirements.filter((r) => r.status === 'confirmed').length;
  const unclearCount = activeProject.requirements.filter((r) => r.status === 'unclear').length;
  const missingCount = activeProject.requirements.filter((r) => r.status === 'missing').length;
  const pendingClarifications = activeProject.clarifications.filter((c) => !c.answered).length;
  const unresolvedConflicts = activeProject.conflicts.filter((c) => !c.resolved).length;

  const langSample =
    MULTILINGUAL_SAMPLES.find((s) => s.language === selectedLang) || MULTILINGUAL_SAMPLES[0];

  const statusBadge = (status: RequirementStatus) => {
    if (status === 'confirmed')
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    if (status === 'unclear')
      return 'bg-amber-50 text-amber-800 border-amber-200';
    return 'bg-rose-50 text-rose-700 border-rose-200';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0b2239]">AI Requirement Intelligence</h1>
          <p className="text-sm text-slate-600">
            Simulated AI analysis of: <span className="italic">"{activeProject.rawRequest}"</span>
          </p>
        </div>
        <button
          onClick={() => setPage('clarifications')}
          className="px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 transition"
        >
          Open Clarification Assistant ({pendingClarifications})
        </button>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {[
          { id: 'requirements', label: 'Extracted Requirements', icon: CheckCircle2 },
          { id: 'flags', label: 'Green & Red Flag Analyzer', icon: Flag },
          { id: 'validation', label: 'Conflicts & Dependencies', icon: GitBranch },
          { id: 'scoreboard', label: 'Readiness Scoreboard', icon: Gauge },
          { id: 'multilingual', label: 'Multilingual Input', icon: Globe },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id as TabId)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${
                tab === t.id
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: Extracted Requirements */}
      {tab === 'requirements' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: `All (${activeProject.requirements.length})` },
                { id: 'confirmed', label: `Confirmed (${confirmedCount})` },
                { id: 'unclear', label: `Unclear (${unclearCount})` },
                { id: 'missing', label: `Missing (${missingCount})` },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                  filter === f.id
                    ? 'bg-sky-50 text-sky-700 border-sky-300'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3">
            {filteredReqs.map((req) => (
              <div key={req.id} className="glass-card rounded-2xl p-5">
                {editingId === req.id ? (
                  <div className="space-y-3">
                    <input
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold"
                    />
                    <textarea
                      value={editExp}
                      onChange={(e) => setEditExp(e.target.value)}
                      rows={2}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          editRequirement(req.id, editTitle, editExp);
                          setEditingId(null);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-semibold"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-600 text-xs font-semibold"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border uppercase ${statusBadge(
                            req.status
                          )}`}
                        >
                          {req.status}
                        </span>
                        <h3 className="font-semibold text-sm text-[#0b2239]">{req.title}</h3>
                      </div>
                      {req.statement && (
                        <p className="text-xs text-slate-500">
                          Supporting statement: <span className="italic">"{req.statement}"</span>
                        </p>
                      )}
                      <p className="text-xs text-slate-600">{req.explanation}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => {
                          setEditingId(req.id);
                          setEditTitle(req.title);
                          setEditExp(req.explanation);
                        }}
                        className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
                        title="Edit requirement"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      {req.status !== 'confirmed' && (
                        <button
                          onClick={() => updateRequirementStatus(req.id, 'confirmed')}
                          className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700"
                        >
                          Approve
                        </button>
                      )}
                      {req.status === 'confirmed' && (
                        <button
                          onClick={() => updateRequirementStatus(req.id, 'unclear')}
                          className="px-3 py-1.5 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 text-xs font-semibold hover:bg-amber-100"
                        >
                          Mark Unclear
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: Green & Red Flag Analyzer */}
      {tab === 'flags' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 text-xs text-sky-900">
            Flags describe the <strong>clarity of the explanation</strong>, not a judgment of the client.
          </div>
          {activeProject.flags.map((flag) => (
            <div key={flag.id} className="glass-card rounded-2xl p-5 space-y-2.5">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                    flag.type === 'green'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : flag.type === 'red'
                      ? 'bg-amber-50 text-amber-800 border-amber-200'
                      : 'bg-rose-50 text-rose-700 border-rose-200'
                  }`}
                >
                  {flag.label}
                </span>
                {flag.resolved ? (
                  <span className="text-xs font-semibold text-emerald-700">✓ Resolved</span>
                ) : (
                  <button
                    onClick={() => resolveFlag(flag.id, 'Clarified by client')}
                    className="px-3 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700"
                  >
                    Resolve Flag
                  </button>
                )}
              </div>
              <div className="text-sm font-semibold text-[#0b2239]">"{flag.sentence}"</div>
              <p className="text-xs text-slate-600">
                <strong>Why flagged:</strong> {flag.reason}
              </p>
              <p className="text-xs text-sky-800 bg-sky-50/70 p-2.5 rounded-lg">
                <strong>Recommended question:</strong> {flag.question}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: Validation & Conflicts */}
      {tab === 'validation' && (
        <div className="space-y-6">
          <div className="space-y-3">
            <h2 className="text-base font-bold text-[#0b2239] flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-600" />
              Contradiction Detection
            </h2>
            {activeProject.conflicts.length === 0 ? (
              <div className="glass-card rounded-2xl p-5 text-sm text-slate-500">
                No requirement contradictions detected.
              </div>
            ) : (
              activeProject.conflicts.map((c) => (
                <div key={c.id} className="glass-card rounded-2xl p-5 space-y-3 border-l-4 border-l-rose-500">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-rose-700 uppercase">
                      {c.resolved ? 'Conflict Resolved' : 'Contradiction Detected'}
                    </span>
                    {!c.resolved && (
                      <button
                        onClick={() =>
                          resolveConflict(c.id, 'Login mandatory before checkout; guest browsing allowed.')
                        }
                        className="px-3 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700"
                      >
                        Resolve Conflict
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">{c.reqAText}</div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">{c.reqBText}</div>
                  </div>
                  <p className="text-xs text-slate-600">{c.explanation}</p>
                  <p className="text-xs text-sky-800 bg-sky-50 p-2.5 rounded-lg">
                    <strong>AI Clarification:</strong> {c.aiQuestion}
                  </p>
                  {c.resolved && c.resolution && (
                    <p className="text-xs text-emerald-700 font-semibold">
                      Resolution: {c.resolution}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>

          <div className="space-y-3">
            <h2 className="text-base font-bold text-[#0b2239] flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-sky-600" />
              Dependency & Scope Impact Detection
            </h2>
            {activeProject.dependencies.map((d) => (
              <div key={d.id} className="glass-card rounded-2xl p-5 space-y-2">
                <h3 className="font-semibold text-sm text-[#0b2239]">{d.title}</h3>
                <p className="text-xs text-slate-600">{d.description}</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {d.dependsOn.map((dep) => (
                    <span
                      key={dep}
                      className="px-2.5 py-1 rounded-lg bg-sky-50 text-sky-700 text-xs font-medium border border-sky-200"
                    >
                      Depends on: {dep}
                    </span>
                  ))}
                </div>
                <div className="mt-2 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                  <strong>Scope Change Example:</strong> {d.scopeImpact}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: Readiness Scoreboard */}
      {tab === 'scoreboard' && (
        <div className="space-y-5">
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
            <strong>Illustrative Demo Data:</strong> These AI-estimated requirement readiness scores
            are distinct from actual developer task progress.
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="glass-card rounded-2xl p-5">
              <div className="text-xs text-slate-500 font-medium">Requirement Clarity</div>
              <div className="mt-2 text-3xl font-bold text-sky-700">85%</div>
              <div className="mt-2 h-2 rounded-full bg-slate-100">
                <div className="h-full bg-sky-600 rounded-full w-[85%]" />
              </div>
            </div>
            <div className="glass-card rounded-2xl p-5">
              <div className="text-xs text-slate-500 font-medium">Requirement Completeness</div>
              <div className="mt-2 text-3xl font-bold text-teal-700">78%</div>
              <div className="mt-2 h-2 rounded-full bg-slate-100">
                <div className="h-full bg-teal-600 rounded-full w-[78%]" />
              </div>
            </div>
            <div className="glass-card rounded-2xl p-5">
              <div className="text-xs text-slate-500 font-medium">Pending Clarifications</div>
              <div className="mt-2 text-3xl font-bold text-amber-600">{pendingClarifications}</div>
              <div className="mt-1 text-xs text-slate-500">Questions awaiting client</div>
            </div>
            <div className="glass-card rounded-2xl p-5">
              <div className="text-xs text-slate-500 font-medium">Unresolved Conflicts</div>
              <div className="mt-2 text-3xl font-bold text-rose-600">{unresolvedConflicts}</div>
              <div className="mt-1 text-xs text-slate-500">Contradictions to resolve</div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold uppercase text-slate-400">Project Readiness Status</div>
              <div className="mt-1 text-xl font-bold text-amber-700 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                {pendingClarifications === 0 && unresolvedConflicts === 0
                  ? 'Ready'
                  : 'Needs Clarification'}
              </div>
              <p className="text-xs text-slate-600 mt-1">
                Resolve pending clarifications and conflicts to move status to <strong>Ready</strong>.
              </p>
            </div>
            <button
              onClick={() => setPage('clarifications')}
              className="px-4 py-2.5 rounded-xl bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700"
            >
              Resolve Pending Items
            </button>
          </div>
        </div>
      )}

      {/* TAB 5: Multilingual Translator */}
      {tab === 'multilingual' && (
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[#0b2239]">Multilingual Requirement Translator (Demo)</h2>
              <p className="text-xs text-slate-500">
                Demonstrates sample translations into structured English requirements.
              </p>
            </div>
            <select
              value={selectedLang}
              onChange={(e) => setSelectedLang(e.target.value as typeof selectedLang)}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white"
            >
              {MULTILINGUAL_SAMPLES.map((s) => (
                <option key={s.language} value={s.language}>
                  {s.language}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[11px] font-semibold uppercase text-slate-400 mb-1">
                Original Client Input ({langSample.language})
              </div>
              <p className="text-sm font-medium text-[#0b2239]">{langSample.original}</p>
            </div>
            <div className="p-4 rounded-xl bg-sky-50 border border-sky-200">
              <div className="text-[11px] font-semibold uppercase text-sky-700 mb-1">
                Translated Structured Requirement (English)
              </div>
              <p className="text-sm font-semibold text-[#0b2239]">{langSample.translated}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
