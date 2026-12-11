import React, { useState } from 'react';
import { ArrowDown, ArrowRight, Check, CheckCircle2, FilePlus2, LayoutDashboard, Plus, Smartphone, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { createProjectFromRequest } from '../data/mockData';

const CATEGORIES = [
  'Website',
  'Mobile Application',
  'Software Development',
  'UI/UX',
  'AI/ML',
  'General Project',
];

const LANGUAGES = ['English', 'Tamil', 'Hindi', 'Telugu', 'Malayalam'];
const API_URL = 'http://localhost:4000/api';

const SUGGESTED_FEATURES: Record<string, string[]> = {
  'Mobile Application': ['User sign-in and profile', 'Personalized home screen', 'Push notifications', 'Admin dashboard'],
  Website: ['Responsive pages for mobile and desktop', 'Contact or request form', 'Admin content management', 'Usage analytics'],
  'Software Development': ['Role-based access', 'Centralized dashboard', 'Activity history', 'Admin controls'],
  'UI/UX': ['User journey mapping', 'Interactive prototype', 'Accessible design system', 'Responsive screen layouts'],
  'AI/ML': ['AI-powered recommendations', 'Feedback and correction loop', 'Usage insights dashboard', 'Admin controls'],
  'General Project': ['User onboarding', 'Centralized dashboard', 'Notifications', 'Admin controls'],
};

export const DiscoverAndCreate: React.FC = () => {
  const { addProject, createProjectViaApi } = useApp();
  const [mode, setMode] = useState<'discovery' | 'request'>('request');

  // Option A: Idea Discovery
  const [goal, setGoal] = useState('Help local restaurants reach busy customers');
  const [audience, setAudience] = useState('Working professionals & students');
  const [problem, setProblem] = useState('Long wait times and unclear delivery ETAs');
  const [solutionType, setSolutionType] = useState('Mobile Application');
  const [features, setFeatures] = useState('');
  const [showIdeas, setShowIdeas] = useState(false);
  const [reviewingSolution, setReviewingSolution] = useState(false);
  const [reviewFeatures, setReviewFeatures] = useState<string[]>([]);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [previewSource, setPreviewSource] = useState('');
  const [newFeature, setNewFeature] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Option B: Request Analysis
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Mobile Application');
  const [description, setDescription] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [mainObjective, setMainObjective] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState('English');
  const [techPrefs, setTechPrefs] = useState('');
  const [error, setError] = useState('');

  const handleRequestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !targetAudience.trim() || !mainObjective.trim()) {
      setError('Please fill in all required fields (Title, Description, Target Audience, Objective).');
      return;
    }
    setError('');
    const clientFeatures = features.split(/,|\n/).map((feature) => feature.trim()).filter(Boolean);
    setSubmitting(true);
    let suggestedFeatures: string[];
    try {
      const response = await fetch(`${API_URL}/solution-preview`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, category, description, targetAudience, mainObjective }),
      });
      if (!response.ok) throw new Error('AI preview unavailable');
      const result = (await response.json()) as {
        recommendations?: { title: string }[];
        aiMode?: string;
      };
      suggestedFeatures = result.recommendations?.map((recommendation) => recommendation.title).filter(Boolean) || [];
      setPreviewSource(result.aiMode === 'gemini-live' ? 'Gemini AI suggestions' : 'Brief analysis suggestions');
    } catch {
      suggestedFeatures = SUGGESTED_FEATURES[category] || SUGGESTED_FEATURES['General Project'];
      setPreviewSource('Starter suggestions (AI preview unavailable)');
    } finally {
      setSubmitting(false);
    }
    const proposals = [...new Set([...clientFeatures, ...suggestedFeatures])];
    setReviewFeatures(proposals);
    setSelectedFeatures(proposals);
    setReviewingSolution(true);
  };

  const handleFinalize = async () => {
    if (!selectedFeatures.length) {
      setError('Choose at least one feature before finalizing your solution.');
      return;
    }
    setSubmitting(true);
    setError('');
    const payload = {
      title,
      category,
      description: `${description.trim()} Included solution features: ${selectedFeatures.join(', ')}.`,
      targetAudience,
      mainObjective,
      preferredLanguage,
      technicalPreferences: techPrefs,
    };
    try {
      await createProjectViaApi(payload);
    } catch {
      addProject(createProjectFromRequest(payload));
    } finally {
      setSubmitting(false);
    }
  };

  const toggleFeature = (feature: string) => {
    setSelectedFeatures((current) =>
      current.includes(feature) ? current.filter((item) => item !== feature) : [...current, feature]
    );
  };

  const addCustomFeature = () => {
    const feature = newFeature.trim();
    if (!feature || reviewFeatures.includes(feature)) return;
    setReviewFeatures((current) => [...current, feature]);
    setSelectedFeatures((current) => [...current, feature]);
    setNewFeature('');
  };

  const generatedIdeas = [
    {
      title: 'QuickBite Local Delivery App',
      description: `A ${solutionType.toLowerCase()} focused on ${goal.toLowerCase()} for ${audience.toLowerCase()}.`,
      features: ['Nearby restaurant feed', '3-tap UPI checkout', 'Live order status'],
    },
    {
      title: 'SmartMeal Subscription & Pre-Order',
      description: `Solves "${problem}" by letting users schedule daily meals ahead of time.`,
      features: ['Weekly meal planner', 'Wallet & auto-pay', 'Kitchen prep alerts'],
    },
  ];

  const selectIdea = (idea: (typeof generatedIdeas)[0]) => {
    setTitle(idea.title);
    setCategory(solutionType === 'Mobile Application' ? 'Mobile Application' : 'Website');
    setDescription(`${idea.description} Key features: ${idea.features.join(', ')}.`);
    setTargetAudience(audience);
    setMainObjective(goal);
    setFeatures(idea.features.join(', '));
    setMode('request');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#0b2239]">Start a New Project</h1>
        <p className="text-sm text-slate-600">
          Choose guided Idea Discovery if you are exploring, or Request Analysis if you already have a brief.
        </p>
      </div>

      {reviewingSolution ? (
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">Solution preview</p>
              <h2 className="mt-1 text-xl font-bold text-[#0b2239]">{title}</h2>
              <p className="mt-1 text-sm text-slate-600">Review the proposed scope and how the main user journey will work.</p>
            </div>
            <button type="button" onClick={() => setReviewingSolution(false)} className="px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-white rounded-lg">
              Back to brief
            </button>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-[1.15fr_0.85fr] gap-5">
            <div className="glass-card rounded-xl p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-[#0b2239]">Proposed features</h3>
                  <p className="mt-1 text-xs text-slate-500">Keep the features you want in the first version. You can change these before confirming.</p>
                  <p className="mt-1 text-xs font-medium text-teal-700">{previewSource}</p>
                </div>
                <span className="shrink-0 text-xs font-semibold text-teal-700">{selectedFeatures.length} selected</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {reviewFeatures.map((feature, index) => {
                  const selected = selectedFeatures.includes(feature);
                  const clientProvided = index < features.split(/,|\n/).filter((item) => item.trim()).length;
                  return (
                    <button
                      key={feature}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleFeature(feature)}
                      className={`flex min-h-12 items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm transition ${selected ? 'border-teal-300 bg-teal-50 text-slate-800' : 'border-slate-200 bg-white text-slate-500'}`}
                    >
                      {selected ? <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-700" /> : <Plus className="h-4 w-4 shrink-0" />}
                      <span className="flex-1">{feature}</span>
                      <span className="text-[10px] text-slate-400">{clientProvided ? 'Your idea' : 'AI suggestion'}</span>
                    </button>
                  );
                })}
              </div>
              <div className="flex gap-2">
                <input value={newFeature} onChange={(event) => setNewFeature(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); addCustomFeature(); } }} placeholder="Add a feature you have in mind" className="min-w-0 flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm" />
                <button type="button" onClick={addCustomFeature} className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"><Plus className="h-4 w-4" /> Add</button>
              </div>
            </div>

            <div className="glass-card rounded-xl p-5">
              <div className="flex items-center gap-2">
                <LayoutDashboard className="h-4 w-4 text-sky-700" />
                <h3 className="font-semibold text-[#0b2239]">How your solution works</h3>
              </div>
              <p className="mt-1 text-xs text-slate-500">A first-pass flow based on your goal and selected scope.</p>
              <div className="mt-5 flex flex-col items-center">
                {[
                  { label: 'User opens the solution', detail: targetAudience || 'Your target audience', icon: Smartphone },
                  { label: 'Explores the main service', detail: selectedFeatures[0] || 'Core feature', icon: Sparkles },
                  { label: 'Completes the main action', detail: mainObjective || 'Your project objective', icon: CheckCircle2 },
                  { label: 'Receives updates and support', detail: selectedFeatures.find((feature) => /notif|support|track|status/i.test(feature)) || 'Updates from the service', icon: LayoutDashboard },
                ].map((step, index, steps) => (
                  <React.Fragment key={step.label}>
                    <div className="flex w-full max-w-sm items-center gap-3 rounded-lg border border-slate-200 bg-white p-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-sky-50 text-sky-700"><step.icon className="h-4 w-4" /></span>
                      <span className="min-w-0"><span className="block text-sm font-semibold text-slate-800">{step.label}</span><span className="block truncate text-xs text-slate-500">{step.detail}</span></span>
                    </div>
                    {index < steps.length - 1 && <ArrowDown className="my-1 h-4 w-4 text-slate-400" />}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-card rounded-xl p-5">
            <div className="flex items-center gap-2">
              <Smartphone className="h-4 w-4 text-sky-700" />
              <h3 className="font-semibold text-[#0b2239]">A picture of the first screen</h3>
            </div>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto] items-center gap-6">
              <div>
                <p className="text-sm font-semibold text-slate-800">Your {category.toLowerCase()} will be shaped around this core experience:</p>
                <p className="mt-1 text-sm text-slate-600">{mainObjective}. Designed for {targetAudience}.</p>
                <div className="mt-3 flex flex-wrap gap-2">{selectedFeatures.slice(0, 4).map((feature) => <span key={feature} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs text-slate-700">{feature}</span>)}</div>
              </div>
              <div className="mx-auto w-56 rounded-[1.35rem] border-[5px] border-slate-800 bg-white p-3 shadow-lg" aria-label="Illustrative mobile app screen preview">
                <div className="flex items-center justify-between text-[9px] font-semibold text-slate-500"><span>9:41</span><span>•••</span></div>
                <div className="mt-3 rounded-lg bg-sky-700 p-3 text-white">
                  <span className="text-[9px] uppercase opacity-80">Welcome</span>
                  <p className="mt-1 line-clamp-2 text-xs font-bold">{title}</p>
                  <span className="mt-2 inline-flex items-center gap-1 rounded bg-white px-2 py-1 text-[9px] font-semibold text-sky-800">Get started <ArrowRight className="h-2.5 w-2.5" /></span>
                </div>
                <div className="mt-3 text-[10px] font-bold text-slate-800">Explore</div>
                <div className="mt-2 grid grid-cols-2 gap-2">{selectedFeatures.slice(0, 4).map((feature) => <div key={feature} className="min-h-12 rounded-md border border-slate-200 p-2"><div className="h-3 w-3 rounded bg-teal-100" /><p className="mt-1 line-clamp-2 text-[8px] leading-3 text-slate-600">{feature}</p></div>)}</div>
                <div className="mt-3 flex justify-around border-t border-slate-100 pt-2 text-[8px] text-slate-500"><span>Home</span><span>Activity</span><span>Profile</span></div>
              </div>
            </div>
          </div>

          {error && <p className="text-sm font-medium text-rose-600">{error}</p>}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
            <p className="text-xs text-slate-500">This preview is a proposal, not a finished design. Your confirmed features will be included in the project brief.</p>
            <button type="button" onClick={handleFinalize} disabled={submitting} className="inline-flex items-center gap-2 rounded-lg bg-sky-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-800 disabled:cursor-wait disabled:opacity-60">
              {submitting ? 'Creating project...' : 'Confirm solution and continue'} <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      ) : <>
      {/* Mode Switcher */}
      <div className="inline-flex p-1 rounded-2xl bg-white border border-slate-200 shadow-xs">
        <button
          onClick={() => setMode('discovery')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition ${
            mode === 'discovery' ? 'bg-sky-600 text-white' : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          Option A: Idea Discovery
        </button>
        <button
          onClick={() => setMode('request')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition ${
            mode === 'request' ? 'bg-sky-600 text-white' : 'text-slate-600 hover:bg-slate-50'
          }`}
        >
          <FilePlus2 className="w-4 h-4" />
          Option B: Request Analysis
        </button>
      </div>

      {mode === 'discovery' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-card rounded-2xl p-6 space-y-4">
            <h2 className="font-semibold text-base text-[#0b2239]">Guided Idea Discovery (Simulated AI)</h2>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                1. What do you want to achieve?
              </label>
              <input
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                2. Who will use your solution?
              </label>
              <input
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                3. What problem are you trying to solve?
              </label>
              <input
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                4. What kind of solution interests you?
              </label>
              <select
                value={solutionType}
                onChange={(e) => setSolutionType(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm bg-white"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                5. What features do you imagine?
              </label>
              <input
                value={features}
                onChange={(e) => setFeatures(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <button
              onClick={() => setShowIdeas(true)}
              className="w-full py-2.5 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition"
            >
              Generate AI Project Ideas
            </button>
          </div>

          <div className="space-y-4">
            {!showIdeas ? (
              <div className="glass-card rounded-2xl p-8 text-center text-slate-500 text-sm">
                Answer the 5 discovery questions and click <strong>Generate AI Project Ideas</strong> to
                see tailored project concepts.
              </div>
            ) : (
              generatedIdeas.map((idea) => (
                <div key={idea.title} className="glass-card rounded-2xl p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-base text-[#0b2239]">{idea.title}</h3>
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-700 font-semibold">
                      AI Idea
                    </span>
                  </div>
                  <p className="text-sm text-slate-600">{idea.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {idea.features.map((f) => (
                      <span
                        key={f}
                        className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700"
                      >
                        <Check className="w-3 h-3 text-teal-600" />
                        {f}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={() => selectIdea(idea)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 transition"
                  >
                    Select, Edit & Continue
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      ) : (
        <form onSubmit={handleRequestSubmit} className="glass-card rounded-2xl p-6 space-y-4 max-w-3xl">
          <h2 className="font-semibold text-base text-[#0b2239]">Submit Project Request for AI Analysis</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Project Title *</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., FreshBites Food Delivery App"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Project Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Project Description *
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your idea in plain language..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Target Audience *</label>
              <input
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                placeholder="e.g., Urban foodies, local diners"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Main Objective *</label>
              <input
                value={mainObjective}
                onChange={(e) => setMainObjective(e.target.value)}
                placeholder="e.g., Fast ordering from nearby restaurants"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Preferred Language</label>
              <select
                value={preferredLanguage}
                onChange={(e) => setPreferredLanguage(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
              >
                {LANGUAGES.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Technical Preferences (Optional)
              </label>
              <input
                value={techPrefs}
                onChange={(e) => setTechPrefs(e.target.value)}
                placeholder="e.g., React Native, UPI, AWS"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>
          </div>

          {error && <p className="text-xs text-rose-600 font-medium">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700 transition"
          >
            {submitting ? 'Generating solution preview...' : 'Review AI-proposed solution'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      )}
      </>}
    </div>
  );
};
