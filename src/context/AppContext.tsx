import React, { createContext, useContext, useEffect, useState } from 'react';
import type { AppLanguage } from '../i18n/translations';
import type {
  ActivityItem,
  DevTask,
  NotificationItem,
  PageId,
  Project,
  ProjectBriefData,
  RecommendationItem,
  RequirementStatus,
  UserRole,
} from '../types';

const STORAGE_KEY = 'briefready_app_state_v2';
const API_URL = 'http://localhost:4000/api';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

interface StoredState {
  language: AppLanguage;
  user: AuthUser | null;
  role: UserRole;
  isAuthenticated: boolean;
  currentPage: PageId;
  projects: Project[];
  activeProjectId: string | null;
  notifications: NotificationItem[];
  activities: ActivityItem[];
}

interface AppContextType {
  language: AppLanguage;
  setLanguage: (lang: AppLanguage) => void;
  user: AuthUser | null;
  role: UserRole;
  isAuthenticated: boolean;
  currentPage: PageId;
  projects: Project[];
  activeProject: Project | null;
  notifications: NotificationItem[];
  activities: ActivityItem[];
  unreadCount: number;
  setPage: (page: PageId) => void;
  loginUser: (user: AuthUser) => void;
  loginAs: (role: UserRole) => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  setActiveProjectId: (id: string) => void;
  addProject: (project: Project) => void;
  createProjectViaApi: (input: {
    title: string;
    category: string;
    description: string;
    targetAudience: string;
    mainObjective: string;
    preferredLanguage: string;
    technicalPreferences?: string;
  }) => Promise<void>;
  loadDemoProject: () => void;
  updateRequirementStatus: (reqId: string, status: RequirementStatus) => void;
  editRequirement: (reqId: string, title: string, explanation: string) => void;
  resolveFlag: (flagId: string, note: string) => void;
  answerClarification: (clarId: string, answer: string) => void;
  skipClarification: (clarId: string) => void;
  updateRecommendation: (
    recId: string,
    status: RecommendationItem['status'],
    modifiedNote?: string
  ) => void;
  resolveConflict: (conflictId: string, resolution: string) => void;
  updateTask: (taskId: string, updates: Partial<DevTask>) => void;
  addTask: (task: Omit<DevTask, 'id'>) => void;
  addMessageReply: (threadId: string, text: string) => void;
  createMessageThread: (subject: string, requirementTitle: string, text: string) => void;
  confirmAnswerInBrief: (threadId: string) => void;
  updateBrief: (updates: Partial<ProjectBriefData>) => void;
  markAllNotificationsRead: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const getDefaultState = (): StoredState => ({
  language: 'en',
  user: null,
  role: 'client',
  isAuthenticated: false,
  currentPage: 'landing',
  projects: [],
  activeProjectId: null,
  notifications: [],
  activities: [],
});

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<StoredState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as StoredState;
      }
    } catch {
      // ignore storage errors
    }
    return getDefaultState();
  });

  // Sync from backend on mount
  useEffect(() => {
    fetch(`${API_URL}/state`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.projects)) {
          setState((prev) => ({
            ...prev,
            projects: data.projects,
            activeProjectId: prev.activeProjectId || data.projects[0]?.id || null,
            notifications: data.notifications || prev.notifications,
            activities: data.activities || prev.activities,
          }));
        }
      })
      .catch(() => {
        // Backend offline; continue with local state
      });
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  const activeProject =
    state.projects.find((p) => p.id === state.activeProjectId) || state.projects[0] || null;

  const unreadCount = state.notifications.filter((n) => !n.read).length;

  const syncProjectToBackend = (proj: Project) => {
    fetch(`${API_URL}/projects/${proj.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(proj),
    }).catch(() => {});
  };

  const pushActivity = (
    prev: StoredState,
    actor: string,
    role: UserRole | 'AI',
    action: string
  ): ActivityItem[] => [
    {
      id: `act-${Date.now()}`,
      actor,
      role,
      action,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
    ...prev.activities,
  ];

  const pushNotification = (
    prev: StoredState,
    title: string,
    description: string,
    type: NotificationItem['type']
  ): NotificationItem[] => [
    {
      id: `notif-${Date.now()}`,
      title,
      description,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false,
      type,
    },
    ...prev.notifications,
  ];

  const updateActiveProject = (
    prev: StoredState,
    updater: (proj: Project) => Project
  ): Project[] => {
    if (!activeProject) return prev.projects;
    return prev.projects.map((p) => {
      if (p.id === activeProject.id) {
        const updated = updater(p);
        syncProjectToBackend(updated);
        return updated;
      }
      return p;
    });
  };

  const setPage = (page: PageId) => setState((prev) => ({ ...prev, currentPage: page }));
  const setLanguage = (language: AppLanguage) => setState((prev) => ({ ...prev, language }));

  const loginUser = (user: AuthUser) =>
    setState((prev) => ({
      ...prev,
      user,
      role: user.role,
      isAuthenticated: true,
      currentPage: user.role === 'client' ? 'overview' : 'dev-overview',
    }));

  const loginAs = (role: UserRole) =>
    setState((prev) => ({
      ...prev,
      role,
      isAuthenticated: true,
      currentPage: role === 'client' ? 'overview' : 'dev-overview',
    }));

  const logout = () => {
    localStorage.removeItem('briefready_token');
    setState((prev) => ({
      ...prev,
      user: null,
      isAuthenticated: false,
      currentPage: 'landing',
    }));
  };

  const switchRole = (role: UserRole) =>
    setState((prev) => ({
      ...prev,
      role,
      isAuthenticated: true,
      currentPage: role === 'client' ? 'overview' : 'dev-overview',
    }));

  const setActiveProjectId = (id: string) =>
    setState((prev) => ({ ...prev, activeProjectId: id }));

  const addProject = (project: Project) =>
    setState((prev) => ({
      ...prev,
      projects: [project, ...prev.projects],
      activeProjectId: project.id,
      currentPage: 'analysis',
      activities: pushActivity(
        prev,
        prev.user?.name || 'Client',
        'client',
        `Created new project "${project.title}"`
      ),
      notifications: pushNotification(
        prev,
        'New Project Analyzed',
        `AI extracted requirements for "${project.title}".`,
        'clarification'
      ),
    }));

  const createProjectViaApi = async (input: {
    title: string;
    category: string;
    description: string;
    targetAudience: string;
    mainObjective: string;
    preferredLanguage: string;
    technicalPreferences?: string;
  }) => {
    const res = await fetch(`${API_URL}/projects`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    if (!res.ok) throw new Error('Failed to create project');
    const data = await res.json();
    addProject(data.project);
  };

  const loadDemoProject = () => {
    fetch(`${API_URL}/reset-demo`, { method: 'POST' }).catch(() => {});
    setState((prev) => ({
      ...getDefaultState(),
      user: prev.user,
      isAuthenticated: prev.isAuthenticated,
      role: prev.role,
      currentPage: prev.isAuthenticated
        ? prev.role === 'client'
          ? 'overview'
          : 'dev-overview'
        : 'landing',
    }));
  };

  const updateRequirementStatus = (reqId: string, status: RequirementStatus) =>
    setState((prev) => ({
      ...prev,
      projects: updateActiveProject(prev, (proj) => ({
        ...proj,
        requirements: proj.requirements.map((r) => (r.id === reqId ? { ...r, status } : r)),
      })),
      activities: pushActivity(
        prev,
        prev.user?.name || prev.role,
        prev.role,
        `Updated requirement status to ${status.toUpperCase()}`
      ),
    }));

  const editRequirement = (reqId: string, title: string, explanation: string) =>
    setState((prev) => ({
      ...prev,
      projects: updateActiveProject(prev, (proj) => ({
        ...proj,
        requirements: proj.requirements.map((r) =>
          r.id === reqId ? { ...r, title, explanation } : r
        ),
      })),
    }));

  const resolveFlag = (flagId: string, note: string) =>
    setState((prev) => ({
      ...prev,
      projects: updateActiveProject(prev, (proj) => ({
        ...proj,
        flags: proj.flags.map((f) =>
          f.id === flagId ? { ...f, resolved: true, resolutionNote: note } : f
        ),
      })),
      activities: pushActivity(prev, prev.user?.name || 'Client', 'client', 'Resolved flagged requirement'),
    }));

  const answerClarification = (clarId: string, answer: string) =>
    setState((prev) => {
      if (!activeProject) return prev;
      const clar = activeProject.clarifications.find((c) => c.id === clarId);
      const reqId = clar?.requirementId;
      return {
        ...prev,
        projects: updateActiveProject(prev, (proj) => ({
          ...proj,
          clarifications: proj.clarifications.map((c) =>
            c.id === clarId ? { ...c, answered: true, selectedAnswer: answer } : c
          ),
          requirements: proj.requirements.map((r) =>
            r.id === reqId
              ? {
                  ...r,
                  status: 'confirmed',
                  explanation: `Clarified by client: ${answer}`,
                  statement: answer,
                }
              : r
          ),
        })),
        notifications: pushNotification(
          prev,
          'Client answered a clarification',
          `Clarification resolved: "${answer}"`,
          'clarification'
        ),
        activities: pushActivity(
          prev,
          prev.user?.name || 'Client',
          'client',
          `Answered clarification: "${answer}"`
        ),
      };
    });

  const skipClarification = (clarId: string) =>
    setState((prev) => ({
      ...prev,
      projects: updateActiveProject(prev, (proj) => ({
        ...proj,
        clarifications: proj.clarifications.map((c) =>
          c.id === clarId ? { ...c, skipped: true } : c
        ),
      })),
    }));

  const updateRecommendation = (
    recId: string,
    status: RecommendationItem['status'],
    modifiedNote?: string
  ) =>
    setState((prev) => {
      if (!activeProject) return prev;
      const rec = activeProject.recommendations.find((r) => r.id === recId);
      return {
        ...prev,
        projects: updateActiveProject(prev, (proj) => {
          const updatedRecs = proj.recommendations.map((r) =>
            r.id === recId ? { ...r, status, modifiedNote } : r
          );
          let updatedReqs = proj.requirements;
          if ((status === 'accepted' || status === 'modified') && rec) {
            const exists = proj.requirements.some((r) => r.id === `rec-req-${rec.id}`);
            if (!exists) {
              updatedReqs = [
                ...proj.requirements,
                {
                  id: `rec-req-${rec.id}`,
                  title: modifiedNote ? `${rec.title} (${modifiedNote})` : rec.title,
                  statement: rec.description,
                  status: 'confirmed',
                  explanation: 'Accepted from AI Recommendation Assistant.',
                  category: 'Recommended',
                },
              ];
            }
          }
          return {
            ...proj,
            recommendations: updatedRecs,
            requirements: updatedReqs,
          };
        }),
        activities: pushActivity(
          prev,
          prev.user?.name || 'Client',
          'client',
          `${status.toUpperCase()} AI recommendation "${rec?.title ?? ''}"`
        ),
      };
    });

  const resolveConflict = (conflictId: string, resolution: string) =>
    setState((prev) => ({
      ...prev,
      projects: updateActiveProject(prev, (proj) => ({
        ...proj,
        conflicts: proj.conflicts.map((c) =>
          c.id === conflictId ? { ...c, resolved: true, resolution } : c
        ),
      })),
      activities: pushActivity(
        prev,
        prev.user?.name || 'Client',
        'client',
        `Resolved requirement conflict: ${resolution}`
      ),
    }));

  const updateTask = (taskId: string, updates: Partial<DevTask>) =>
    setState((prev) => {
      if (!activeProject) return prev;
      const task = activeProject.tasks.find((t) => t.id === taskId);
      const statusChanged = updates.status && updates.status !== task?.status;
      return {
        ...prev,
        projects: updateActiveProject(prev, (proj) => ({
          ...proj,
          tasks: proj.tasks.map((t) => (t.id === taskId ? { ...t, ...updates } : t)),
        })),
        notifications: statusChanged
          ? pushNotification(
              prev,
              updates.status === 'Completed'
                ? 'Developer completed a task'
                : 'Project progress changed',
              `"${task?.name}" is now ${updates.status}.`,
              'task'
            )
          : prev.notifications,
        activities: pushActivity(
          prev,
          prev.user?.name || 'Developer',
          'developer',
          `Updated task "${task?.name}"${updates.status ? ` to ${updates.status}` : ''}`
        ),
      };
    });

  const addTask = (task: Omit<DevTask, 'id'>) =>
    setState((prev) => ({
      ...prev,
      projects: updateActiveProject(prev, (proj) => ({
        ...proj,
        tasks: [...proj.tasks, { ...task, id: `task-${Date.now()}` }],
      })),
      activities: pushActivity(
        prev,
        prev.user?.name || 'Developer',
        'developer',
        `Added new development task "${task.name}"`
      ),
    }));

  const addMessageReply = (threadId: string, text: string) =>
    setState((prev) => {
      const sender = prev.role;
      const senderName = prev.user?.name || (sender === 'client' ? 'Client' : 'Developer');
      return {
        ...prev,
        projects: updateActiveProject(prev, (proj) => ({
          ...proj,
          messages: proj.messages.map((m) =>
            m.id === threadId
              ? {
                  ...m,
                  status: sender === 'client' ? 'answered' : m.status,
                  messages: [
                    ...m.messages,
                    {
                      id: `m-${Date.now()}`,
                      sender,
                      senderName,
                      text,
                      timestamp: new Date().toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      }),
                    },
                  ],
                }
              : m
          ),
        })),
        notifications: pushNotification(
          prev,
          sender === 'developer' ? 'Developer raised a new question' : 'Client replied to a question',
          `${senderName}: "${text}"`,
          'question'
        ),
        activities: pushActivity(prev, senderName, sender, `Replied: "${text}"`),
      };
    });

  const createMessageThread = (subject: string, requirementTitle: string, text: string) =>
    setState((prev) => {
      const senderName = prev.user?.name || (prev.role === 'client' ? 'Client' : 'Developer');
      return {
        ...prev,
        projects: updateActiveProject(prev, (proj) => ({
          ...proj,
          messages: [
            {
              id: `msg-${Date.now()}`,
              subject,
              requirementTitle,
              status: 'pending',
              messages: [
                {
                  id: `m-${Date.now()}`,
                  sender: prev.role,
                  senderName,
                  text,
                  timestamp: new Date().toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  }),
                },
              ],
            },
            ...proj.messages,
          ],
        })),
        notifications: pushNotification(
          prev,
          'New requirement question',
          `${senderName}: "${text}"`,
          'question'
        ),
        activities: pushActivity(prev, senderName, prev.role, `Asked: "${subject}"`),
      };
    });

  const confirmAnswerInBrief = (threadId: string) =>
    setState((prev) => ({
      ...prev,
      projects: updateActiveProject(prev, (proj) => ({
        ...proj,
        messages: proj.messages.map((m) =>
          m.id === threadId ? { ...m, status: 'confirmed_in_brief' } : m
        ),
      })),
      notifications: pushNotification(
        prev,
        'Project brief updated',
        'Client confirmed requirement answer and updated the official Project Brief.',
        'brief'
      ),
      activities: pushActivity(
        prev,
        prev.user?.name || 'Client',
        'client',
        'Confirmed developer Q&A into official Project Brief'
      ),
    }));

  const updateBrief = (updates: Partial<ProjectBriefData>) =>
    setState((prev) => ({
      ...prev,
      projects: updateActiveProject(prev, (proj) => ({
        ...proj,
        brief: { ...proj.brief, ...updates },
      })),
      notifications: updates.sharedWithDeveloper
        ? pushNotification(
            prev,
            'Project brief shared',
            'Project Brief has been shared with the developer.',
            'brief'
          )
        : prev.notifications,
      activities: pushActivity(prev, prev.user?.name || 'Client', 'client', 'Updated Project Brief'),
    }));

  const markAllNotificationsRead = () =>
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));

  return (
    <AppContext.Provider
      value={{
        language: state.language || 'en',
        setLanguage,
        user: state.user,
        role: state.role,
        isAuthenticated: state.isAuthenticated,
        currentPage: state.currentPage,
        projects: state.projects,
        activeProject,
        notifications: state.notifications,
        activities: state.activities,
        unreadCount,
        setPage,
        loginUser,
        loginAs,
        logout,
        switchRole,
        setActiveProjectId,
        addProject,
        createProjectViaApi,
        loadDemoProject,
        updateRequirementStatus,
        editRequirement,
        resolveFlag,
        answerClarification,
        skipClarification,
        updateRecommendation,
        resolveConflict,
        updateTask,
        addTask,
        addMessageReply,
        createMessageThread,
        confirmAnswerInBrief,
        updateBrief,
        markAllNotificationsRead,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
