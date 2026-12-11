import React, { useState } from 'react';
import {
  LayoutDashboard,
  FolderKanban,
  Sparkles,
  BrainCircuit,
  HelpCircle,
  Lightbulb,
  FileText,
  TrendingUp,
  MessageCircle,
  Bell,
  Settings,
  CheckSquare,
  LogOut,
  Menu,
  X,
  ArrowLeftRight,
  ChevronRight,
  ShieldCheck,
  Globe,
  UserPlus,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LANGUAGE_LABELS, TRANSLATIONS, type AppLanguage } from '../i18n/translations';
import type { PageId } from '../types';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    language,
    setLanguage,
    user,
    role,
    currentPage,
    setPage,
    switchRole,
    logout,
    unreadCount,
    activeProject,
  } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[language];

  const clientNav: { id: PageId; label: string; icon: React.ElementType }[] = [
    { id: 'overview', label: t.nav.overview, icon: LayoutDashboard },
    { id: 'projects', label: t.nav.projects, icon: FolderKanban },
    { id: 'discover', label: t.nav.discover, icon: Sparkles },
    { id: 'analysis', label: t.nav.analysis, icon: BrainCircuit },
    { id: 'clarifications', label: t.nav.clarifications, icon: HelpCircle },
    { id: 'recommendations', label: t.nav.recommendations, icon: Lightbulb },
    { id: 'brief', label: t.nav.brief, icon: FileText },
    { id: 'progress', label: t.nav.progress, icon: TrendingUp },
    { id: 'messages', label: t.nav.messages, icon: MessageCircle },
    { id: 'connections', label: 'Team & Connect', icon: UserPlus },
    { id: 'notifications', label: t.nav.notifications, icon: Bell },
    { id: 'settings', label: t.nav.settings, icon: Settings },
  ];

  const devNav: { id: PageId; label: string; icon: React.ElementType }[] = [
    { id: 'dev-overview', label: t.nav.overview, icon: LayoutDashboard },
    { id: 'dev-projects', label: t.nav.devProjects, icon: FolderKanban },
    { id: 'dev-requirements', label: t.nav.devRequirements, icon: ShieldCheck },
    { id: 'dev-tasks', label: t.nav.devTasks, icon: CheckSquare },
    { id: 'dev-ask', label: t.nav.devAsk, icon: HelpCircle },
    { id: 'connections', label: 'Team & Invite', icon: UserPlus },
    { id: 'messages', label: t.nav.messages, icon: MessageCircle },
    { id: 'notifications', label: t.nav.notifications, icon: Bell },
    { id: 'settings', label: t.nav.settings, icon: Settings },
  ];

  const navItems = role === 'client' ? clientNav : devNav;
  const currentNav = navItems.find((n) => n.id === currentPage);

  return (
    <div className="min-h-screen flex bg-[#f8fafc] text-slate-900">
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sleek Dark Slate Sidebar */}
      <aside
        className={`no-print fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-[#0f172a] text-slate-300 border-r border-slate-800/80 flex flex-col transition-transform duration-200 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
          <button
            onClick={() => setPage(role === 'client' ? 'overview' : 'dev-overview')}
            className="flex items-center gap-3 text-left"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white flex items-center justify-center font-bold text-lg shadow-md shadow-indigo-500/25">
              B
            </div>
            <div>
              <div className="font-bold text-base text-white leading-tight tracking-tight">
                BriefReady
              </div>
              <div className="text-[11px] text-indigo-300 font-medium">
                {role === 'client' ? 'Client Workspace' : 'Developer Workspace'}
              </div>
            </div>
          </button>
          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setPage(item.id);
                  setMobileOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-950/40'
                    : 'text-slate-400 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${active ? 'text-white' : 'text-slate-400'}`} />
                  {item.label}
                </span>
                {item.id === 'notifications' && unreadCount > 0 && (
                  <span className="px-2 py-0.5 text-[11px] font-semibold rounded-full bg-rose-500 text-white">
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-800/80 space-y-2">
          <button
            onClick={() => switchRole(role === 'client' ? 'developer' : 'client')}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold bg-indigo-500/15 text-indigo-300 hover:bg-indigo-500/25 border border-indigo-500/30 transition active:scale-95"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            {role === 'client' ? t.actions.switchToDev : t.actions.switchToClient}
          </button>
          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-rose-400 hover:bg-rose-500/10 transition active:scale-95"
          >
            <LogOut className="w-3.5 h-3.5" />
            {t.actions.exit}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="no-print sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-slate-200/80 px-4 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-xs text-slate-500 truncate">
              <span className="font-semibold text-slate-700">
                {role === 'client' ? 'Client' : 'Developer'}
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="truncate">{activeProject?.title || 'No Project Selected'}</span>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-semibold text-indigo-600 truncate">
                {currentNav?.label || 'Dashboard'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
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
              onClick={() => setPage('notifications')}
              className="relative p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500" />
              )}
            </button>
            <div className="flex items-center gap-2.5 pl-3 border-l border-slate-200">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-white flex items-center justify-center font-semibold text-xs shadow-xs">
                {(user?.name || role).slice(0, 2).toUpperCase()}
              </div>
              <div className="hidden md:block text-left">
                <div className="text-xs font-semibold text-slate-900">
                  {user?.name || (role === 'client' ? 'Client' : 'Developer')}
                </div>
                <div className="text-[11px] text-slate-500">
                  {role === 'client' ? 'Client Account' : 'Developer Account'}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Body */}
        <main key={currentPage} className="flex-1 p-5 lg:p-9 max-w-7xl w-full mx-auto animate-fade-in-up">
          {children}
        </main>
      </div>
    </div>
  );
};
