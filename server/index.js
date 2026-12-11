require('dotenv').config();
const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const { readDb, writeDb, hashPassword, getInitialData } = require('./db');
const { analyzeProjectRequest } = require('./aiService');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'BriefReady API', aiConfigured: Boolean(process.env.GEMINI_API_KEY) });
});

// Auth: Signup
app.post('/api/auth/signup', (req, res) => {
  const { name, email, password, role = 'client', company = '' } = req.body || {};
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required.' });
  }
  const db = readDb();
  const exists = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    return res.status(409).json({ error: 'An account with this email already exists.' });
  }
  const newUser = {
    id: `user-${Date.now()}`,
    name,
    email,
    passwordHash: hashPassword(password),
    role: role === 'developer' ? 'developer' : 'client',
    company,
  };
  db.users.push(newUser);
  writeDb(db);
  res.status(201).json({
    user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role },
    token: Buffer.from(`${newUser.id}:${newUser.role}`).toString('base64'),
  });
});

// Auth: Login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }
  const db = readDb();
  const user = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user || user.passwordHash !== hashPassword(password)) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }
  res.json({
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
    token: Buffer.from(`${user.id}:${user.role}`).toString('base64'),
  });
});

// Get full workspace state
app.get('/api/state', (_req, res) => {
  const db = readDb();
  res.json({
    projects: db.projects,
    notifications: db.notifications,
    activities: db.activities,
  });
});

// Reset demo data
app.post('/api/reset-demo', (_req, res) => {
  const fresh = getInitialData();
  writeDb(fresh);
  res.json({
    projects: fresh.projects,
    notifications: fresh.notifications,
    activities: fresh.activities,
  });
});

// Preview AI recommendations without creating a project
app.post('/api/solution-preview', async (req, res) => {
  const { title, category, description, targetAudience, mainObjective } = req.body || {};
  if (!title || !description || !targetAudience || !mainObjective) {
    return res.status(400).json({ error: 'Missing required project fields.' });
  }

  const aiResult = await analyzeProjectRequest({
    title,
    category,
    description,
    targetAudience,
    mainObjective,
  });
  res.json({ recommendations: aiResult.recommendations || [], aiMode: aiResult.aiMode });
});

// Create & AI-analyze a new project
app.post('/api/projects', async (req, res) => {
  const {
    title,
    category,
    description,
    targetAudience,
    mainObjective,
    preferredLanguage = 'English',
    technicalPreferences = '',
  } = req.body || {};

  if (!title || !description || !targetAudience || !mainObjective) {
    return res.status(400).json({ error: 'Missing required project fields.' });
  }

  const aiResult = await analyzeProjectRequest({
    title,
    category,
    description,
    targetAudience,
    mainObjective,
  });

  const newProject = {
    id: `proj-${Date.now()}`,
    ownerId: req.body.ownerId || 'owner',
    projectCode: `BR-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
    deadline: req.body.deadline || '',
    members: req.body.ownerId
      ? [
          {
            userId: req.body.ownerId,
            name: req.body.ownerName || 'Project Owner',
            email: req.body.ownerEmail || '',
            role: 'Project Owner',
            joinedAt: new Date().toISOString(),
          },
        ]
      : [],
    title,
    category,
    rawRequest: description,
    targetAudience,
    mainObjective,
    preferredLanguage,
    technicalPreferences,
    createdAt: new Date().toLocaleString(),
    requirements: aiResult.requirements || [],
    flags: aiResult.flags || [],
    clarifications: aiResult.clarifications || [],
    recommendations: aiResult.recommendations || [],
    conflicts: [],
    dependencies: [],
    tasks: [
      {
        id: `task-${Date.now()}`,
        name: 'Project Setup & Architecture',
        description: 'Initialize repository, UI kit, and core data models.',
        status: 'In Progress',
        priority: 'High',
        dueDate: '2026-12-25',
        progressNote: 'Initial scaffolding started.',
      },
    ],
    messages: [],
    brief: {
      overview: description,
      objectives: mainObjective,
      targetAudience,
      scope: `${category} covering core user workflows.`,
      nonFunctional: 'Responsive design, fast load times, and secure data handling.',
      deliverables: '1. Interactive Prototype\n2. Production Build\n3. Documentation',
      acceptanceCriteria: 'All confirmed requirements pass QA.',
      assumptions: 'Pending items will be finalized during clarification.',
      approvalStatus: 'Draft',
      sharedWithDeveloper: false,
    },
  };

  const db = readDb();
  db.projects.unshift(newProject);
  db.notifications.unshift({
    id: `notif-${Date.now()}`,
    title: 'New Project Analyzed',
    description: `AI (${aiResult.aiMode}) extracted ${newProject.requirements.length} requirements for "${title}".`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    read: false,
    type: 'clarification',
  });
  db.activities.unshift({
    id: `act-${Date.now()}`,
    actor: 'Client',
    role: 'client',
    action: `Created & analyzed "${title}"`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  });
  writeDb(db);

  res.status(201).json({ project: newProject, aiMode: aiResult.aiMode });
});

// Update a project (generic sync endpoint for tasks, requirements, brief, messages, etc.)
app.put('/api/projects/:id', (req, res) => {
  const { id } = req.params;
  const updatedProject = req.body;
  const db = readDb();
  const idx = db.projects.findIndex((p) => p.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Project not found' });
  db.projects[idx] = { ...db.projects[idx], ...updatedProject };
  writeDb(db);
  res.json({ project: db.projects[idx] });
});

// Create Invitation (Link or Email)
app.post('/api/projects/:id/invitations', (req, res) => {
  const { id } = req.params;
  const { invitedBy, invitedByName, invitedEmail, intendedRole = 'Client', method = 'link' } = req.body || {};
  const db = readDb();
  const project = db.projects.find((p) => p.id === id);
  if (!project) return res.status(404).json({ error: 'Project not found' });

  db.invitations = db.invitations || [];
  const token = crypto.randomBytes(20).toString('hex');
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();

  const invitation = {
    id: `inv-${Date.now()}`,
    projectId: project.id,
    projectTitle: project.title,
    invitedBy: invitedBy || project.ownerId || 'owner',
    invitedByName: invitedByName || 'Project Owner',
    invitedEmail: invitedEmail || '',
    intendedRole,
    method,
    token,
    status: 'pending',
    expiresAt,
    createdAt: new Date().toISOString(),
  };

  db.invitations.unshift(invitation);
  writeDb(db);
  res.status(201).json({ invitation });
});

// Safe Lookup by Token or Project Code (never exposes private project data)
app.get('/api/invitations/lookup', (req, res) => {
  const { token, code } = req.query;
  const db = readDb();
  db.invitations = db.invitations || [];

  if (token) {
    const inv = db.invitations.find((i) => i.token === token);
    if (!inv) return res.status(404).json({ error: 'Invalid invitation link.' });
    if (inv.status !== 'pending') return res.status(400).json({ error: `Invitation already ${inv.status}.` });
    if (new Date(inv.expiresAt) < new Date()) return res.status(400).json({ error: 'Invitation has expired.' });
    const proj = db.projects.find((p) => p.id === inv.projectId);
    return res.json({
      preview: {
        invitationId: inv.id,
        projectId: inv.projectId,
        projectTitle: inv.projectTitle,
        category: proj?.category || 'Project',
        invitedByName: inv.invitedByName,
        intendedRole: inv.intendedRole,
        method: inv.method,
      },
    });
  }

  if (code) {
    const proj = db.projects.find((p) => (p.projectCode || '').toUpperCase() === String(code).trim().toUpperCase());
    if (!proj) return res.status(404).json({ error: 'No project found with that code.' });
    const owner = (proj.members || []).find((m) => m.role === 'Project Owner');
    return res.json({
      preview: {
        projectId: proj.id,
        projectTitle: proj.title,
        category: proj.category,
        invitedByName: owner?.name || 'Project Owner',
        intendedRole: 'Client',
        method: 'code',
      },
    });
  }

  res.status(400).json({ error: 'Provide token or code.' });
});

// Accept or Reject Invitation / Join by Code
app.post('/api/invitations/respond', (req, res) => {
  const { invitationId, projectId, userId, name, email, role, action } = req.body || {};
  if (!userId || !projectId || !['accept', 'reject'].includes(action)) {
    return res.status(400).json({ error: 'Invalid request.' });
  }
  const db = readDb();
  const proj = db.projects.find((p) => p.id === projectId);
  if (!proj) return res.status(404).json({ error: 'Project not found.' });

  if (invitationId) {
    const inv = (db.invitations || []).find((i) => i.id === invitationId);
    if (inv) {
      inv.status = action === 'accept' ? 'accepted' : 'rejected';
    }
  }

  if (action === 'accept') {
    proj.members = proj.members || [];
    const alreadyMember = proj.members.some((m) => m.userId === userId);
    if (alreadyMember) {
      return res.status(409).json({ error: 'You are already a member of this project.' });
    }
    proj.members.push({
      userId,
      name: name || 'Member',
      email: email || '',
      role: role === 'Developer' ? 'Developer' : 'Client',
      joinedAt: new Date().toISOString(),
    });
  }

  writeDb(db);
  res.json({ status: action === 'accept' ? 'joined' : 'rejected', project: proj });
});

// Get Pending Email Invitations for a user
app.get('/api/invitations/my', (req, res) => {
  const { email } = req.query;
  const db = readDb();
  const list = (db.invitations || []).filter(
    (i) => i.status === 'pending' && email && (i.invitedEmail || '').toLowerCase() === String(email).toLowerCase()
  );
  res.json({ invitations: list });
});

// Remove a member (Project Owner only)
app.delete('/api/projects/:id/members/:userId', (req, res) => {
  const { id, userId } = req.params;
  const db = readDb();
  const proj = db.projects.find((p) => p.id === id);
  if (!proj) return res.status(404).json({ error: 'Project not found' });
  proj.members = (proj.members || []).filter((m) => m.userId !== userId || m.role === 'Project Owner');
  writeDb(db);
  res.json({ project: proj });
});

app.listen(PORT, () => {
  console.log(`BriefReady Backend API running on http://localhost:${PORT}`);
});
