/**
 * AI Requirement Intelligence Service
 * Uses Google Gemini API when GEMINI_API_KEY is configured in server/.env,
 * and falls back to a smart heuristic NLP analyzer when running without an API key.
 */

async function analyzeProjectRequest({ title, category, description, targetAudience, mainObjective }) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey) {
    try {
      const prompt = `Analyze this software project request and return ONLY valid JSON with keys:
"requirements" (array of {id, title, statement, status: "confirmed"|"unclear"|"missing", explanation, category}),
"flags" (array of {id, type: "green"|"red"|"missing", label, sentence, reason, question, resolved: false}),
"clarifications" (array of {id, requirementId, question, options: string[], answered: false}),
"recommendations" (array of {id, title, description, whyUseful, priority: "Essential"|"Optional", status: "pending"}).
Project: ${title} (${category})
Description: ${description}
Target Audience: ${targetAudience}
Objective: ${mainObjective}`;

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json' },
          }),
        }
      );

      if (res.ok) {
        const json = await res.json();
        const text = json?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          return { ...JSON.parse(text), aiMode: 'gemini-live' };
        }
      }
    } catch (err) {
      console.warn('Gemini API fallback triggered:', err.message);
    }
  }

  // Smart heuristic NLP analyzer fallback
  const idPrefix = `ai-${Date.now()}`;
  const lower = description.toLowerCase();

  const requirements = [
    {
      id: `${idPrefix}-req-1`,
      title: `Core ${category} workflow`,
      statement: description.slice(0, 100),
      status: 'confirmed',
      explanation: 'Primary product capability is clearly stated in the client request.',
      category: 'Core',
    },
    {
      id: `${idPrefix}-req-2`,
      title: `Target audience: ${targetAudience}`,
      statement: targetAudience,
      status: 'confirmed',
      explanation: 'Target user group is explicitly defined.',
      category: 'Users',
    },
    {
      id: `${idPrefix}-req-3`,
      title: 'Performance & scale expectations',
      statement: mainObjective,
      status: 'unclear',
      explanation: 'Expected response time, concurrency, and SLA targets are not quantified.',
      category: 'Performance',
    },
  ];

  if (!lower.includes('payment') && !lower.includes('upi') && !lower.includes('stripe')) {
    requirements.push({
      id: `${idPrefix}-req-4`,
      title: 'Payment & monetization flow',
      status: 'missing',
      explanation: 'No payment gateway, pricing model, or checkout method was mentioned.',
      category: 'Payments',
    });
  }

  if (!lower.includes('login') && !lower.includes('auth') && !lower.includes('signup')) {
    requirements.push({
      id: `${idPrefix}-req-5`,
      title: 'User authentication & roles',
      status: 'missing',
      explanation: 'Sign-up, login, and role-based permissions were not specified.',
      category: 'Auth',
    });
  }

  return {
    aiMode: 'heuristic-nlp',
    requirements,
    flags: [
      {
        id: `${idPrefix}-flag-1`,
        type: 'green',
        label: 'GREEN FLAG – CLEAR',
        sentence: mainObjective,
        reason: 'Clear business objective provided.',
        question: 'No clarification needed.',
        resolved: true,
      },
      {
        id: `${idPrefix}-flag-2`,
        type: 'missing',
        label: 'MISSING DETAIL',
        sentence: 'Authentication and data privacy rules are not specified.',
        reason: 'Developers need to know how users sign in and what roles exist.',
        question: 'Which login methods should be supported?',
        resolved: false,
      },
    ],
    clarifications: [
      {
        id: `${idPrefix}-clar-1`,
        requirementId: `${idPrefix}-req-5`,
        question: 'Which authentication method should users use?',
        options: ['Email & Password', 'Phone OTP', 'Google / Social Login', 'Guest Access'],
        answered: false,
      },
    ],
    recommendations: [
      {
        id: `${idPrefix}-rec-1`,
        title: 'Role-Based Access Control',
        description: 'Separate permissions for end users and administrators.',
        whyUseful: 'Protects sensitive data and streamlines management.',
        priority: 'Essential',
        status: 'pending',
      },
      {
        id: `${idPrefix}-rec-2`,
        title: 'Analytics Dashboard',
        description: 'Track key usage metrics and conversion rates.',
        whyUseful: 'Helps measure product success after launch.',
        priority: 'Optional',
        status: 'pending',
      },
    ],
  };
}

module.exports = { analyzeProjectRequest };
