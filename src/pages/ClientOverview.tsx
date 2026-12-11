import React from 'react';
import {
  AlertCircle,
  ArrowRight,
  Bell,
  CheckCircle2,
  FolderKanban,
  PlusCircle,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ClientOverview: React.FC = () => {
  const {
    user,
    projects,
    activeProject,
    setActiveProjectId,
    setPage,
    activities,
    notifications,
  } = useApp();

  if (!activeProject) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Welcome, {user?.name || 'Founder'}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Start by creating your first project to extract requirements, clarify ambiguities, and generate a validated brief.
          </p>
        </div>
        <div className="glass-card rounded-2xl p-10 text-center max-w-xl space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
            <PlusCircle className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">No Projects Yet</h2>
          <p className="text-sm text-slate-600">
            Use Guided Idea Discovery or submit a Project Request to run AI Requirement Analysis.
          </p>
          <button
            onClick={() => setPage('discover')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-sm font-semibold hover:from-indigo-700 hover:to-violet-700 shadow-sm transition"
          >
            <PlusCircle className="w-4 h-4" />
            Create Your First Project
          </button>
        </div>
      </div>
    );
  }

  const pendingClarifications = activeProject.clarifications.filter((c) => !c.answered).length;
  const confirmedCount = activeProject.requirements.filter((r) => r.status === 'confirmed').length;
  const completeness = Math.round(
    (confirmedCount / Math.max(activeProject.requirements.length, 1)) * 100
  );

  const completedTasks = activeProject.tasks.filter((t) => t.status === 'Completed').length;
  const devProgress = Math.round(
    (completedTasks / Math.max(activeProject.tasks.length, 1)) * 100
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0b2239]">
            Welcome back, {user?.name || 'Founder'}
          </h1>
          <p className="text-sm text-slate-600">
            Track requirement clarity, answer clarifications, and monitor development progress.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setPage('discover')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 shadow-sm transition"
          >
            <PlusCircle className="w-4 h-4" />
            Create New Project
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Total Projects</span>
            <FolderKanban className="w-4 h-4 text-sky-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#0b2239]">{projects.length}</div>
          <div className="mt-1 text-xs text-slate-500">Active workspace</div>
        </div>

        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Development Progress</span>
            <TrendingUp className="w-4 h-4 text-teal-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#0b2239]">{devProgress}%</div>
          <div className="mt-1 text-xs text-teal-700">
            {completedTasks} of {activeProject.tasks.length} tasks completed
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Pending Clarifications</span>
            <AlertCircle className="w-4 h-4 text-amber-500" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#0b2239]">{pendingClarifications}</div>
          <button
            onClick={() => setPage('clarifications')}
            className="mt-1 text-xs font-semibold text-sky-700 hover:underline"
          >
            Answer now →
          </button>
        </div>

        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>AI Requirement Completeness</span>
            <Sparkles className="w-4 h-4 text-sky-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#0b2239]">{completeness}%</div>
          <div className="mt-1 text-xs text-slate-500">Illustrative AI metric</div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Project Cards */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-[#0b2239]">Your Projects</h2>
            <button
              onClick={() => setPage('projects')}
              className="text-xs font-semibold text-sky-700 hover:underline"
            >
              View All
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {projects.map((proj) => {
              const pConfirmed = proj.requirements.filter((r) => r.status === 'confirmed').length;
              const pComp = Math.round(
                (pConfirmed / Math.max(proj.requirements.length, 1)) * 100
              );
              const pTasksDone = proj.tasks.filter((t) => t.status === 'Completed').length;
              const pDev = Math.round((pTasksDone / Math.max(proj.tasks.length, 1)) * 100);

              return (
                <div
                  key={proj.id}
                  onClick={() => setActiveProjectId(proj.id)}
                  className={`glass-card rounded-2xl p-5 cursor-pointer transition ${
                    proj.id === activeProject.id ? 'ring-2 ring-sky-500/60' : 'hover:border-sky-300'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-sky-50 text-sky-700 border border-sky-200 mb-2">
                        {proj.category}
                      </span>
                      <h3 className="text-base font-bold text-[#0b2239]">{proj.title}</h3>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2">{proj.rawRequest}</p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveProjectId(proj.id);
                        setPage('analysis');
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-sky-50 text-sky-700 text-xs font-semibold hover:bg-sky-100"
                    >
                      Open Analysis
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-500">AI Requirement Clarity</span>
                        <span className="font-semibold text-sky-700">{pComp}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div className="h-full bg-sky-500 rounded-full" style={{ width: `${pComp}%` }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-500">Developer Build Progress</span>
                        <span className="font-semibold text-teal-700">{pDev}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div className="h-full bg-teal-500 rounded-full" style={{ width: `${pDev}%` }} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Notifications & Recent Activity */}
        <div className="space-y-6">
          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-sm text-[#0b2239] flex items-center gap-2">
                <Bell className="w-4 h-4 text-sky-600" />
                Notifications
              </h3>
              <button
                onClick={() => setPage('notifications')}
                className="text-xs text-sky-700 font-medium hover:underline"
              >
                See all
              </button>
            </div>
            <div className="space-y-3">
              {notifications.slice(0, 3).map((n) => (
                <div key={n.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="text-xs font-semibold text-[#0b2239]">{n.title}</div>
                  <div className="text-[11px] text-slate-600 mt-0.5">{n.description}</div>
                  <div className="text-[10px] text-slate-400 mt-1">{n.timestamp}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5">
            <h3 className="font-semibold text-sm text-[#0b2239] flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-4 h-4 text-teal-600" />
              Recent Activity
            </h3>
            <div className="space-y-3">
              {activities.slice(0, 4).map((a) => (
                <div key={a.id} className="flex items-start gap-2.5 text-xs">
                  <div className="w-2 h-2 rounded-full bg-sky-500 mt-1.5 shrink-0" />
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
      </div>
    </div>
  );
};
