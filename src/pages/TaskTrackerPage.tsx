import React, { useState } from 'react';
import { CheckCircle2, Clock, Plus, TrendingUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { TaskStatus } from '../types';

export const TaskTrackerPage: React.FC = () => {
  const { activeProject, role, updateTask, addTask } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newPriority, setNewPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [newDue, setNewDue] = useState('2026-12-28');

  if (!activeProject) return null;

  const completedCount = activeProject.tasks.filter((t) => t.status === 'Completed').length;
  const progressPct = Math.round(
    (completedCount / Math.max(activeProject.tasks.length, 1)) * 100
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    addTask({
      name: newName,
      description: newDesc || 'Development task',
      status: 'Not Started',
      priority: newPriority,
      dueDate: newDue,
      progressNote: 'Added by developer.',
    });
    setNewName('');
    setNewDesc('');
    setShowAdd(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0b2239]">
            {role === 'developer' ? 'Developer Progress Tracker' : 'Project Progress Tracker'}
          </h1>
          <p className="text-sm text-slate-600">
            Actual development progress calculated from developer-updated task statuses (distinct
            from AI requirement readiness).
          </p>
        </div>
        {role === 'developer' && (
          <button
            onClick={() => setShowAdd(!showAdd)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-600 text-white text-xs font-semibold hover:bg-teal-700"
          >
            <Plus className="w-4 h-4" />
            Add New Task
          </button>
        )}
      </div>

      {/* Overall Progress Card */}
      <div className="glass-card rounded-2xl p-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2 text-sm font-bold text-[#0b2239]">
            <TrendingUp className="w-4 h-4 text-teal-600" />
            Overall Development Progress
          </div>
          <span className="text-xl font-bold text-teal-700">{progressPct}%</span>
        </div>
        <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-teal-500 rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <div className="mt-2 text-xs text-slate-500">
          {completedCount} of {activeProject.tasks.length} agreed tasks completed
        </div>
      </div>

      {showAdd && role === 'developer' && (
        <form onSubmit={handleAdd} className="glass-card rounded-2xl p-5 space-y-3">
          <h3 className="font-semibold text-sm text-[#0b2239]">Add Development Task</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Task name *"
              className="px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
            <select
              value={newPriority}
              onChange={(e) => setNewPriority(e.target.value as 'High' | 'Medium' | 'Low')}
              className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
            >
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
            </select>
            <input
              type="date"
              value={newDue}
              onChange={(e) => setNewDue(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 text-sm"
            />
          </div>
          <input
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            placeholder="Task description..."
            className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm"
          />
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-semibold"
          >
            Save Task
          </button>
        </form>
      )}

      {/* Task List */}
      <div className="space-y-3">
        {activeProject.tasks.map((task) => (
          <div key={task.id} className="glass-card rounded-2xl p-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-bold text-sm text-[#0b2239]">{task.name}</h3>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                      task.priority === 'High'
                        ? 'bg-rose-50 text-rose-700'
                        : task.priority === 'Medium'
                        ? 'bg-amber-50 text-amber-800'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {task.priority}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1">{task.description}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {role === 'developer' ? (
                  <select
                    value={task.status}
                    onChange={(e) => updateTask(task.id, { status: e.target.value as TaskStatus })}
                    className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold bg-white"
                  >
                    <option value="Not Started">Not Started</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                ) : (
                  <span
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
                      task.status === 'Completed'
                        ? 'bg-emerald-50 text-emerald-700'
                        : task.status === 'In Progress'
                        ? 'bg-sky-50 text-sky-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {task.status === 'Completed' ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <Clock className="w-3.5 h-3.5" />
                    )}
                    {task.status}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 border-t border-slate-100 text-xs text-slate-500">
              <div className="flex-1">
                <strong>Progress Note:</strong>{' '}
                {role === 'developer' ? (
                  <input
                    value={task.progressNote}
                    onChange={(e) => updateTask(task.id, { progressNote: e.target.value })}
                    className="ml-1 px-2 py-1 rounded-lg border border-slate-200 text-xs w-full sm:w-80 text-slate-700"
                  />
                ) : (
                  task.progressNote
                )}
              </div>
              <div>Due: {task.dueDate}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
