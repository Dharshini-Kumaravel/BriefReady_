export type UserRole = 'client' | 'developer';

export type PageId =
  | 'landing'
  | 'auth'
  | 'overview'
  | 'projects'
  | 'discover'
  | 'analysis'
  | 'clarifications'
  | 'recommendations'
  | 'brief'
  | 'progress'
  | 'messages'
  | 'notifications'
  | 'settings'
  | 'dev-overview'
  | 'dev-projects'
  | 'dev-requirements'
  | 'dev-tasks'
  | 'dev-ask'
  | 'connections'
  | 'blueprint';

export type RequirementStatus = 'confirmed' | 'unclear' | 'missing';

export interface RequirementItem {
  id: string;
  title: string;
  statement?: string;
  status: RequirementStatus;
  explanation: string;
  category?: string;
}

export interface FlagItem {
  id: string;
  type: 'green' | 'red' | 'missing';
  label: string;
  sentence: string;
  reason: string;
  question: string;
  resolved: boolean;
  resolutionNote?: string;
}

export interface ClarificationQuestion {
  id: string;
  requirementId: string;
  question: string;
  options: string[];
  selectedAnswer?: string;
  customAnswer?: string;
  answered: boolean;
  skipped?: boolean;
}

export interface RecommendationItem {
  id: string;
  title: string;
  description: string;
  whyUseful: string;
  priority: 'Essential' | 'Optional';
  status: 'pending' | 'accepted' | 'rejected' | 'modified';
  modifiedNote?: string;
}

export interface ConflictItem {
  id: string;
  reqAId: string;
  reqAText: string;
  reqBId: string;
  reqBText: string;
  explanation: string;
  aiQuestion: string;
  resolved: boolean;
  resolution?: string;
}

export interface DependencyItem {
  id: string;
  title: string;
  dependsOn: string[];
  description: string;
  scopeImpact: string;
}

export type TaskStatus = 'Completed' | 'In Progress' | 'Not Started';

export interface DevTask {
  id: string;
  name: string;
  description: string;
  status: TaskStatus;
  priority: 'High' | 'Medium' | 'Low';
  dueDate: string;
  progressNote: string;
}

export interface MessageReply {
  id: string;
  sender: UserRole;
  senderName: string;
  text: string;
  timestamp: string;
}

export interface MessageThread {
  id: string;
  requirementId?: string;
  requirementTitle?: string;
  subject: string;
  status: 'pending' | 'answered' | 'confirmed_in_brief';
  messages: MessageReply[];
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  type: 'question' | 'clarification' | 'approval' | 'brief' | 'task' | 'progress';
}

export interface ActivityItem {
  id: string;
  actor: string;
  role: UserRole | 'AI';
  action: string;
  timestamp: string;
}

export interface ProjectBriefData {
  overview: string;
  objectives: string;
  targetAudience: string;
  scope: string;
  nonFunctional: string;
  deliverables: string;
  acceptanceCriteria: string;
  assumptions: string;
  approvalStatus: 'Draft' | 'Pending Client Approval' | 'Approved';
  sharedWithDeveloper: boolean;
}

export type MembershipRole = 'Project Owner' | 'Developer' | 'Client';

export interface ProjectMember {
  userId: string;
  name: string;
  email: string;
  role: MembershipRole;
  joinedAt: string;
}

export interface ProjectInvitation {
  id: string;
  projectId: string;
  projectTitle: string;
  invitedBy: string;
  invitedByName: string;
  invitedEmail?: string;
  intendedRole: 'Developer' | 'Client';
  method: 'link' | 'code' | 'email';
  token: string;
  status: 'pending' | 'accepted' | 'rejected' | 'expired';
  expiresAt: string;
  createdAt: string;
}

export interface Project {
  id: string;
  ownerId?: string;
  projectCode?: string;
  deadline?: string;
  members?: ProjectMember[];
  title: string;
  category: string;
  rawRequest: string;
  targetAudience: string;
  mainObjective: string;
  preferredLanguage: string;
  technicalPreferences?: string;
  createdAt: string;
  requirements: RequirementItem[];
  flags: FlagItem[];
  clarifications: ClarificationQuestion[];
  recommendations: RecommendationItem[];
  conflicts: ConflictItem[];
  dependencies: DependencyItem[];
  tasks: DevTask[];
  messages: MessageThread[];
  brief: ProjectBriefData;
}
