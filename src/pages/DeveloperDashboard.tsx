import React, { useState } from 'react';
import {
  CheckCircle2,
  FolderKanban,
  HelpCircle,
  MessageSquare,
  Send,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEMO_CLIENT, DEMO_DEVELOPER } from '../data/mockData';

export const DeveloperDashboard: React.FC<{ view: 'overview' | 'projects' | 'requirements' | 'ask' }> = ({
  view,
}) => {
  const { activeProject, projects, setPage, createMessageThread, activities } = useApp();
  const [subject, setSubject] = useState('');
  const [reqTitle, setReqTitle] = useState(activeProject?.requirements[0]?.title || 'General');
  const [questionText, setQuestionText] = useState('');
  const [sentSuccess, setSentSuccess] = useState(false);

  if (!activeProject) {
    return (
      <div className="glass-card rounded-2xl p-8 text-center max-w-lg">
        <h2 className="text-lg font-bold text-slate-900">No Assigned Projects Yet</h2>
        <p className="text-sm text-slate-600 mt-1">
          Once a client creates and shares a project brief, it will appear here.
        </p>
      </div>
    );
  }

  const completedTasks = activeProject.tasks.filter((t) => t.status === 'Completed').length;
  const devProgress = Math.round(
    (completedTasks / Math.max(activeProject.tasks.length, 1)) * 100
  );
  const pendingClientResponses = activeProject.messages.filter(
    (m) => m.status === 'pending'
  ).length;

  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !questionText.trim()) return;
    createMessageThread(subject, reqTitle, questionText);
    setSubject('');
    setQuestionText('');
    setSentSuccess(true);
    setTimeout(() => setSentSuccess(false), 3000);
  };

  if (view === 'ask') {
    return (
      <div className="space-y-6 max-w-2xl">
        <div>
          <h1 className="text-2xl font-bold text-[#0b2239]">Ask Client a Question</h1>
          <p className="text-sm text-slate-600">
            Raise a requirement-linked question. The client will be notified and can reply asynchronously.
          </p>
        </div>

        <form onSubmit={handleAskSubmit} className="glass-card rounded-2xl p-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Linked Requirement
            </label>
            <select
              value={reqTitle}
              onChange={(e) => setReqTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
            >
              {activeProject.requirements.map((r) => (
                <option key={r.id} value={r.title}>
                  {r.title} ({r.status})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Subject *</label>
            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g., Delivery partner cancellation rules"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Question *</label>
            <textarea
              rows={3}
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              placeholder="Write your specific question for the client..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          {sentSuccess && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
              ✓ Question sent to {DEMO_CLIENT.name}! View it in Messages.
            </div>
          )}
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700"
          >
            <Send className="w-4 h-4" />
            Send Question to Client
          </button>
        </form>
      </div>
    );
  }

  if (view === 'requirements') {
    const approved = activeProject.requirements.filter((r) => r.status === 'confirmed');
    const pending = activeProject.requirements.filter((r) => r.status !== 'confirmed');

    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-[#0b2239]">Approved & Pending Requirements</h1>
          <p className="text-sm text-slate-600">
            Review validated requirements for <strong>{activeProject.title}</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-card rounded-2xl p-5 space-y-3">
            <h2 className="font-bold text-sm text-emerald-700 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              Approved Requirements ({approved.length})
            </h2>
            {approved.map((r) => (
              <div key={r.id} className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200/70">
                <div className="text-xs font-bold text-[#0b2239]">{r.title}</div>
                <div className="text-xs text-slate-600 mt-0.5">{r.explanation}</div>
              </div>
            ))}
          </div>

          <div className="glass-card rounded-2xl p-5 space-y-3">
            <h2 className="font-bold text-sm text-amber-800 flex items-center gap-2">
              <HelpCircle className="w-4 h-4" />
              Pending / Unconfirmed ({pending.length})
            </h2>
            {pending.map((r) => (
              <div key={r.id} className="p-3 rounded-xl bg-amber-50/60 border border-amber-200/70">
                <div className="text-xs font-bold text-[#0b2239]">{r.title}</div>
                <div className="text-xs text-slate-600 mt-0.5">{r.explanation}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (view === 'projects') {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-[#0b2239]">Assigned Projects</h1>
        <div className="grid grid-cols-1 gap-4">
          {projects.map((p) => (
            <div key={p.id} className="glass-card rounded-2xl p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
                    {p.category}
                  </span>
                  <h2 className="text-lg font-bold text-[#0b2239] mt-1">{p.title}</h2>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setPage('dev-requirements')}
                    className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold hover:bg-slate-50"
                  >
                    View Requirements
                  </button>
                  <button
                    onClick={() => setPage('dev-tasks')}
                    className="px-3 py-1.5 rounded-xl bg-teal-600 text-white text-xs font-semibold hover:bg-teal-700"
                  >
                    Update Tasks
                  </button>
                </div>
              </div>
              <p className="text-xs text-slate-600">{p.brief.overview}</p>
              <div className="text-xs text-slate-500">
                Client: <strong>{DEMO_CLIENT.name}</strong> ({DEMO_CLIENT.company})
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Developer Overview
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0b2239]">
          Welcome, {DEMO_DEVELOPER.name}
        </h1>
        <p className="text-sm text-slate-600">
          {DEMO_DEVELOPER.roleTitle} • Review approved briefs, update tasks, and collaborate with clients.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Assigned Projects</span>
            <FolderKanban className="w-4 h-4 text-teal-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#0b2239]">{projects.length}</div>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Pending Client Responses</span>
            <MessageSquare className="w-4 h-4 text-amber-500" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#0b2239]">{pendingClientResponses}</div>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Completed Tasks</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#0b2239]">
            {completedTasks} / {activeProject.tasks.length}
          </div>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
            <span>Overall Dev Progress</span>
            <TrendingUp className="w-4 h-4 text-teal-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-teal-700">{devProgress}%</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <h2 className="font-bold text-base text-[#0b2239]">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={() => setPage('dev-tasks')}
              className="p-4 rounded-xl bg-teal-50 border border-teal-200 text-left hover:bg-teal-100 transition"
            >
              <div className="text-sm font-bold text-teal-900">Update Task Progress</div>
              <div className="text-xs text-teal-700 mt-1">Syncs live to Client Dashboard</div>
            </button>
            <button
              onClick={() => setPage('dev-ask')}
              className="p-4 rounded-xl bg-sky-50 border border-sky-200 text-left hover:bg-sky-100 transition"
            >
              <div className="text-sm font-bold text-sky-900">Ask Client a Question</div>
              <div className="text-xs text-sky-700 mt-1">Link doubt to a requirement</div>
            </button>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 space-y-3">
          <h2 className="font-bold text-base text-[#0b2239]">Recent Activity</h2>
          {activities.slice(0, 4).map((a) => (
            <div key={a.id} className="text-xs flex items-start gap-2">
              <div className="w-2 h-2 rounded-full bg-teal-500 mt-1.5 shrink-0" />
              <div>
                <span className="font-semibold text-[#0b2239]">{a.actor}</span>{' '}
                <span className="text-slate-600">{a.action}</span>
                <div className="text-[10px] text-slate-400">{a.timestamp}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
