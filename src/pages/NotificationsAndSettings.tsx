import React from 'react';
import { Bell, CheckCheck, Clock, RotateCcw, ArrowLeftRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const NotificationsPage: React.FC = () => {
  const { notifications, activities, markAllNotificationsRead } = useApp();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#0b2239]">Notifications & Activity History</h1>
          <p className="text-sm text-slate-600">
            Stay updated on requirement clarifications, brief approvals, and developer task updates.
          </p>
        </div>
        <button
          onClick={markAllNotificationsRead}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <CheckCheck className="w-4 h-4 text-sky-600" />
          Mark all read
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card rounded-2xl p-6 space-y-3">
          <h2 className="font-bold text-sm text-[#0b2239] flex items-center gap-2">
            <Bell className="w-4 h-4 text-sky-600" />
            Notifications
          </h2>
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`p-3.5 rounded-xl border text-xs ${
                n.read ? 'bg-white border-slate-100' : 'bg-sky-50/70 border-sky-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#0b2239]">{n.title}</span>
                <span className="text-[10px] text-slate-400">{n.timestamp}</span>
              </div>
              <p className="text-slate-600 mt-1">{n.description}</p>
            </div>
          ))}
        </div>

        <div className="glass-card rounded-2xl p-6 space-y-3">
          <h2 className="font-bold text-sm text-[#0b2239] flex items-center gap-2">
            <Clock className="w-4 h-4 text-teal-600" />
            Activity Timeline
          </h2>
          {activities.map((a) => (
            <div key={a.id} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 text-xs">
              <div className="w-2 h-2 rounded-full bg-sky-500 mt-1.5 shrink-0" />
              <div>
                <span className="font-bold text-[#0b2239]">{a.actor}</span>{' '}
                <span className="text-slate-600">{a.action}</span>
                <div className="text-[10px] text-slate-400 mt-0.5">{a.timestamp}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const SettingsPage: React.FC = () => {
  const { role, switchRole, loadDemoProject } = useApp();

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-[#0b2239]">Prototype Settings</h1>
        <p className="text-sm text-slate-600">
          Manage demo persistence, switch roles, or reset the sample Food Delivery App project.
        </p>
      </div>

      <div className="glass-card rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-bold text-sm text-[#0b2239]">Current Role: {role.toUpperCase()}</div>
            <div className="text-xs text-slate-500">
              Switch between Client and Developer views to test the full collaboration lifecycle.
            </div>
          </div>
          <button
            onClick={() => switchRole(role === 'client' ? 'developer' : 'client')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" />
            Switch to {role === 'client' ? 'Developer' : 'Client'}
          </button>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <div>
            <div className="font-bold text-sm text-[#0b2239]">Reset Demo Data</div>
            <div className="text-xs text-slate-500">
              Clears localStorage changes and reloads the preloaded Food Delivery App project.
            </div>
          </div>
          <button
            onClick={loadDemoProject}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Load Demo Project
          </button>
        </div>
      </div>
    </div>
  );
};
