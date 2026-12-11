import React, { useState } from 'react';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const MessagesPage: React.FC = () => {
  const { activeProject, role, addMessageReply, confirmAnswerInBrief } = useApp();
  const [replyText, setReplyText] = useState<Record<string, string>>({});

  if (!activeProject) return null;

  const handleReply = (threadId: string) => {
    const text = replyText[threadId]?.trim();
    if (!text) return;
    addMessageReply(threadId, text);
    setReplyText({ ...replyText, [threadId]: '' });
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-[#0b2239]">Smart Doubt & Communication</h1>
        <p className="text-sm text-slate-600">
          Asynchronous, requirement-linked Q&A between developers and clients.
        </p>
      </div>

      {activeProject.messages.length === 0 ? (
        <div className="glass-card rounded-2xl p-8 text-center text-sm text-slate-500">
          No messages yet. Developers can raise requirement-linked questions from the Ask Client page.
        </div>
      ) : (
        <div className="space-y-4">
          {activeProject.messages.map((thread) => (
            <div key={thread.id} className="glass-card rounded-2xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-sky-600" />
                    <h3 className="font-bold text-sm text-[#0b2239]">{thread.subject}</h3>
                  </div>
                  {thread.requirementTitle && (
                    <div className="text-xs text-sky-700 mt-0.5">
                      Linked Requirement: {thread.requirementTitle}
                    </div>
                  )}
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                    thread.status === 'confirmed_in_brief'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : thread.status === 'answered'
                      ? 'bg-sky-50 text-sky-700 border-sky-200'
                      : 'bg-amber-50 text-amber-800 border-amber-200'
                  }`}
                >
                  {thread.status === 'confirmed_in_brief'
                    ? 'Confirmed in Brief'
                    : thread.status === 'answered'
                    ? 'Answered'
                    : 'Pending Client Response'}
                </span>
              </div>

              {/* Conversation History */}
              <div className="space-y-2.5">
                {thread.messages.map((m) => (
                  <div
                    key={m.id}
                    className={`p-3 rounded-xl text-xs ${
                      m.sender === 'developer'
                        ? 'bg-teal-50/70 border border-teal-200/70'
                        : 'bg-sky-50/70 border border-sky-200/70'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-[#0b2239]">
                        {m.senderName} ({m.sender === 'developer' ? 'Developer' : 'Client'})
                      </span>
                      <span className="text-[10px] text-slate-400">{m.timestamp}</span>
                    </div>
                    <p className="text-slate-700">{m.text}</p>
                  </div>
                ))}
              </div>

              {/* Quick sample reply for client */}
              {role === 'client' && thread.status === 'pending' && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] text-slate-500">Quick demo reply:</span>
                  <button
                    onClick={() =>
                      addMessageReply(thread.id, 'Yes, but only before picking up the order.')
                    }
                    className="px-3 py-1 rounded-lg bg-sky-50 text-sky-700 border border-sky-200 text-xs font-medium hover:bg-sky-100"
                  >
                    "Yes, but only before picking up the order."
                  </button>
                </div>
              )}

              {/* Reply Input */}
              <div className="flex gap-2 pt-2">
                <input
                  value={replyText[thread.id] || ''}
                  onChange={(e) => setReplyText({ ...replyText, [thread.id]: e.target.value })}
                  placeholder="Write a reply..."
                  className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
                <button
                  onClick={() => handleReply(thread.id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700"
                >
                  <Send className="w-3.5 h-3.5" />
                  Send
                </button>
                {role === 'client' && thread.status === 'answered' && (
                  <button
                    onClick={() => confirmAnswerInBrief(thread.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Confirm in Brief
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
