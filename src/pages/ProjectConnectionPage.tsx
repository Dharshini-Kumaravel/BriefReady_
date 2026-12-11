import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  KeyRound,
  Link2,
  Mail,
  Share2,
  Trash2,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { ProjectInvitation } from '../types';

const API_URL = 'http://localhost:4000/api';

interface InvitePreview {
  invitationId?: string;
  projectId: string;
  projectTitle: string;
  category: string;
  invitedByName: string;
  intendedRole: 'Developer' | 'Client';
  method: string;
}

export const ProjectConnectionPage: React.FC = () => {
  const { activeProject, user, role, addProject, setActiveProjectId, setPage } = useApp();

  // Developer Invite State
  const [inviteRole, setInviteRole] = useState<'Client' | 'Developer'>('Client');
  const [inviteEmail, setInviteEmail] = useState('');
  const [generatedLink, setGeneratedLink] = useState('');
  const [copied, setCopied] = useState<'code' | 'link' | null>(null);
  const [statusMsg, setStatusMsg] = useState('');

  // Client Join by Code State
  const [joinCode, setJoinCode] = useState('');
  const [preview, setPreview] = useState<InvitePreview | null>(null);
  const [joinError, setJoinError] = useState('');
  const [pendingInvites, setPendingInvites] = useState<ProjectInvitation[]>([]);

  useEffect(() => {
    if (user?.email) {
      fetch(`${API_URL}/invitations/my?email=${encodeURIComponent(user.email)}`)
        .then((r) => (r.ok ? r.json() : { invitations: [] }))
        .then((d) => setPendingInvites(d.invitations || []))
        .catch(() => {});
    }
  }, [user?.email]);

  const copyText = (text: string, type: 'code' | 'link') => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleGenerateLink = async () => {
    if (!activeProject) return;
    setStatusMsg('');
    try {
      const res = await fetch(`${API_URL}/projects/${activeProject.id}/invitations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          invitedBy: user?.id,
          invitedByName: user?.name || 'Project Owner',
          intendedRole: inviteRole,
          method: 'link',
        }),
      });
      const data = await res.json();
      if (res.ok) {
        const link = `${window.location.origin}/?invite=${data.invitation.token}`;
        setGeneratedLink(link);
        setStatusMsg('Secure invitation link generated (expires in 7 days).');
      }
    } catch {
      setStatusMsg('Could not reach backend server.');
    }
  };

  const handleSendEmailInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeProject || !inviteEmail.trim()) return;
    setStatusMsg('');
    try {
      const res = await fetch(`${API_URL}/projects/${activeProject.id}/invitations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          invitedBy: user?.id,
          invitedByName: user?.name || 'Project Owner',
          invitedEmail: inviteEmail.trim(),
          intendedRole: inviteRole,
          method: 'email',
        }),
      });
      if (res.ok) {
        setStatusMsg(`Email invitation sent to ${inviteEmail} as ${inviteRole}.`);
        setInviteEmail('');
      }
    } catch {
      setStatusMsg('Could not reach backend server.');
    }
  };

  const handleLookupCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setJoinError('');
    setPreview(null);
    if (!joinCode.trim()) return;
    try {
      const res = await fetch(
        `${API_URL}/invitations/lookup?code=${encodeURIComponent(joinCode.trim())}`
      );
      const data = await res.json();
      if (!res.ok) {
        setJoinError(data.error || 'Invalid project code.');
        return;
      }
      setPreview(data.preview);
    } catch {
      setJoinError('Cannot reach backend server.');
    }
  };

  const handleRespond = async (
    target: { invitationId?: string; projectId: string; role: 'Developer' | 'Client' },
    action: 'accept' | 'reject'
  ) => {
    try {
      const res = await fetch(`${API_URL}/invitations/respond`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          invitationId: target.invitationId,
          projectId: target.projectId,
          userId: user?.id || `user-${Date.now()}`,
          name: user?.name || 'Member',
          email: user?.email || '',
          role: target.role,
          action,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setJoinError(data.error || 'Could not process invitation.');
        return;
      }
      if (action === 'accept' && data.project) {
        addProject(data.project);
        setActiveProjectId(data.project.id);
        setPreview(null);
        setJoinCode('');
        setPage(role === 'client' ? 'overview' : 'dev-overview');
      }
      setPendingInvites((prev) => prev.filter((i) => i.id !== target.invitationId));
    } catch {
      setJoinError('Cannot reach backend server.');
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Team & Project Connections</h1>
        <p className="text-sm text-slate-600 mt-1">
          Connect Clients and Developers securely using Invitation Links, Project Codes, or Email Invitations.
        </p>
      </div>

      {/* CLIENT: Join Project by Code & Pending Invitations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-base font-bold text-slate-900">
            <KeyRound className="w-5 h-5 text-indigo-600" />
            Join Project with Code
          </div>
          <p className="text-xs text-slate-600">
            Enter the unique project code shared by your developer. You will preview the project before confirming.
          </p>
          <form onSubmit={handleLookupCode} className="flex gap-2">
            <input
              value={joinCode}
              onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
              placeholder="e.g., BR-7F3A9C"
              className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-mono uppercase"
            />
            <button
              type="submit"
              className="btn-primary px-4 py-2.5 rounded-xl text-white text-xs font-semibold"
            >
              Preview Project
            </button>
          </form>

          {joinError && <p className="text-xs text-rose-600 font-medium">{joinError}</p>}

          {preview && (
            <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-3">
              <div>
                <div className="text-xs font-semibold text-indigo-700 uppercase">
                  Project Preview ({preview.category})
                </div>
                <div className="text-base font-bold text-slate-900 mt-0.5">
                  {preview.projectTitle}
                </div>
                <div className="text-xs text-slate-600 mt-1">
                  Invited by: <strong>{preview.invitedByName}</strong> • Role:{' '}
                  <strong>{preview.intendedRole}</strong>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() =>
                    handleRespond(
                      { projectId: preview.projectId, role: preview.intendedRole },
                      'accept'
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700"
                >
                  <Check className="w-3.5 h-3.5" />
                  Confirm & Join Project
                </button>
                <button
                  onClick={() => setPreview(null)}
                  className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-600 text-xs font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Pending Email Invitations */}
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Mail className="w-5 h-5 text-cyan-600" />
            Pending Invitations ({pendingInvites.length})
          </div>
          {pendingInvites.length === 0 ? (
            <p className="text-xs text-slate-500 py-4">
              No pending email invitations for {user?.email || 'your account'}.
            </p>
          ) : (
            <div className="space-y-3">
              {pendingInvites.map((inv) => (
                <div
                  key={inv.id}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-sm font-bold text-slate-900">{inv.projectTitle}</div>
                    <div className="text-xs text-slate-600">
                      From {inv.invitedByName} • Role: {inv.intendedRole}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() =>
                        handleRespond(
                          {
                            invitationId: inv.id,
                            projectId: inv.projectId,
                            role: inv.intendedRole,
                          },
                          'accept'
                        )
                      }
                      className="p-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700"
                      title="Accept"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() =>
                        handleRespond(
                          {
                            invitationId: inv.id,
                            projectId: inv.projectId,
                            role: inv.intendedRole,
                          },
                          'reject'
                        )
                      }
                      className="p-2 rounded-lg bg-rose-100 text-rose-700 hover:bg-rose-200"
                      title="Reject"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* DEVELOPER / PROJECT OWNER: 3 Invitation Methods + Team Members */}
      {activeProject && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-card rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-base font-bold text-slate-900">
                <UserPlus className="w-5 h-5 text-indigo-600" />
                Invite Members to {activeProject.title}
              </div>
              <select
                value={inviteRole}
                onChange={(e) => setInviteRole(e.target.value as 'Client' | 'Developer')}
                className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold bg-white"
              >
                <option value="Client">Role: Client</option>
                <option value="Developer">Role: Developer</option>
              </select>
            </div>

            {/* Method B: Project Code */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
              <div>
                <div className="text-[11px] font-semibold uppercase text-slate-400">
                  Method 1: Unique Project Code
                </div>
                <div className="text-lg font-bold font-mono text-indigo-700 mt-0.5">
                  {activeProject.projectCode || 'BR-NEW01'}
                </div>
              </div>
              <button
                onClick={() => copyText(activeProject.projectCode || 'BR-NEW01', 'code')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold hover:bg-slate-100"
              >
                <Copy className="w-3.5 h-3.5" />
                {copied === 'code' ? 'Copied!' : 'Copy Code'}
              </button>
            </div>

            {/* Method A: Invitation Link */}
            <div className="space-y-2">
              <div className="text-[11px] font-semibold uppercase text-slate-400">
                Method 2: Secure Invitation Link
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={handleGenerateLink}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700"
                >
                  <Link2 className="w-3.5 h-3.5" />
                  Generate Invite Link
                </button>
                {generatedLink && (
                  <>
                    <button
                      onClick={() => copyText(generatedLink, 'link')}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      {copied === 'link' ? 'Copied!' : 'Copy Link'}
                    </button>
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(
                        `Join my BriefReady project "${activeProject.title}": ${generatedLink}`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      WhatsApp
                    </a>
                  </>
                )}
              </div>
              {generatedLink && (
                <div className="p-2.5 rounded-lg bg-slate-100 text-[11px] font-mono text-slate-600 break-all">
                  {generatedLink}
                </div>
              )}
            </div>

            {/* Method C: Email Invitation */}
            <form onSubmit={handleSendEmailInvite} className="space-y-2 pt-2 border-t border-slate-100">
              <div className="text-[11px] font-semibold uppercase text-slate-400">
                Method 3: Email Invitation
              </div>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="client@company.com"
                  className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800"
                >
                  Send Invite
                </button>
              </div>
            </form>

            {statusMsg && <p className="text-xs text-emerald-700 font-semibold">{statusMsg}</p>}
          </div>

          {/* Team Members */}
          <div className="glass-card rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-base font-bold text-slate-900">
              <Users className="w-5 h-5 text-emerald-600" />
              Project Team Members ({activeProject.members?.length || 1})
            </div>
            <div className="space-y-2.5">
              {(activeProject.members && activeProject.members.length > 0
                ? activeProject.members
                : [
                    {
                      userId: user?.id || 'owner',
                      name: user?.name || 'Project Owner',
                      email: user?.email || '',
                      role: 'Project Owner' as const,
                      joinedAt: new Date().toISOString(),
                    },
                  ]
              ).map((m) => (
                <div
                  key={m.userId}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between"
                >
                  <div>
                    <div className="text-sm font-bold text-slate-900">{m.name}</div>
                    <div className="text-xs text-slate-500">{m.email || 'Workspace Member'}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
                      {m.role}
                    </span>
                    {m.role !== 'Project Owner' && (
                      <button
                        className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg"
                        title="Remove member"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
