import type { ActivityItem, NotificationItem, Project } from '../types';

export const DEMO_CLIENT = {
  name: 'Ananya Sharma',
  email: 'ananya@freshbites.demo',
  company: 'FreshBites Ventures',
};

export const DEMO_DEVELOPER = {
  name: 'Karthik Rajan',
  email: 'karthik@devstudio.demo',
  roleTitle: 'Lead Full-Stack Developer',
};

export const INITIAL_DEMO_PROJECT: Project = {
  id: 'proj-food-delivery',
  title: 'FreshBites Food Delivery App',
  category: 'Mobile Application',
  rawRequest:
    'I want to create a food delivery mobile app where customers can order food from nearby restaurants. The application should be fast and easy to use.',
  targetAudience: 'Urban customers ordering meals from local restaurants',
  mainObjective: 'Enable quick food discovery, ordering, and reliable delivery',
  preferredLanguage: 'English',
  technicalPreferences: 'React Native / Flutter, UPI & Card Payments',
  createdAt: '2026-12-08 10:15 AM',
  requirements: [
    {
      id: 'req-1',
      title: 'Customers can order food',
      statement: 'customers can order food from nearby restaurants',
      status: 'confirmed',
      explanation: 'Core ordering capability is explicitly stated and clear.',
      category: 'Ordering',
    },
    {
      id: 'req-2',
      title: 'The application displays nearby restaurants',
      statement: 'order food from nearby restaurants',
      status: 'confirmed',
      explanation: 'Restaurant discovery based on proximity is clearly requested.',
      category: 'Discovery',
    },
    {
      id: 'req-3',
      title: 'What does nearby mean?',
      statement: 'nearby restaurants',
      status: 'unclear',
      explanation:
        'Radius distance (e.g., 3 km, 5 km, or city-wide) is not defined, which impacts geolocation and delivery pricing.',
      category: 'Discovery',
    },
    {
      id: 'req-4',
      title: 'What is the expected delivery time?',
      statement: 'food delivery mobile app',
      status: 'unclear',
      explanation:
        'Target delivery SLA (e.g., 30 mins express vs standard) is not specified.',
      category: 'Delivery',
    },
    {
      id: 'req-5',
      title: 'What does fast performance mean?',
      statement: 'The application should be fast and easy to use',
      status: 'unclear',
      explanation:
        'Performance benchmarks (e.g., page load < 2s, checkout < 3 taps) are not quantified.',
      category: 'Performance',
    },
    {
      id: 'req-6',
      title: 'Payment methods',
      statement: undefined,
      status: 'missing',
      explanation: 'No payment gateway or payment options (UPI, Cards, COD) were mentioned.',
      category: 'Payments',
    },
    {
      id: 'req-7',
      title: 'User registration',
      statement: undefined,
      status: 'missing',
      explanation: 'Authentication flow (OTP, email, guest checkout) is missing.',
      category: 'Auth',
    },
    {
      id: 'req-8',
      title: 'Order tracking',
      statement: undefined,
      status: 'missing',
      explanation: 'Post-order status updates or live tracking were not specified.',
      category: 'Tracking',
    },
    {
      id: 'req-9',
      title: 'Restaurant management',
      statement: undefined,
      status: 'missing',
      explanation: 'How restaurants update menus, prices, and accept orders is missing.',
      category: 'Partner Portal',
    },
  ],
  flags: [
    {
      id: 'flag-1',
      type: 'green',
      label: 'GREEN FLAG – CLEAR',
      sentence: 'Customers can pay using UPI.',
      reason: 'Specific, actionable payment requirement with zero ambiguity.',
      question: 'No clarification needed — ready for implementation.',
      resolved: true,
      resolutionNote: 'Confirmed as primary payment method.',
    },
    {
      id: 'flag-2',
      type: 'red',
      label: 'RED FLAG – UNCLEAR',
      sentence: 'The application should be very fast.',
      reason: 'Performance expectation is subjective and not defined with measurable metrics.',
      question: 'What target load time or checkout speed do you expect (e.g., under 2 seconds)?',
      resolved: false,
    },
    {
      id: 'flag-3',
      type: 'missing',
      label: 'MISSING DETAIL',
      sentence: 'No payment method has been specified.',
      reason: 'Checkout cannot be built without knowing supported payment modes (UPI, Card, COD).',
      question: 'Which payment methods should customers be able to use at checkout?',
      resolved: false,
    },
  ],
  clarifications: [
    {
      id: 'clar-1',
      requirementId: 'req-6',
      question: 'Which payment methods should customers be able to use?',
      options: ['UPI', 'Credit/Debit Card', 'Cash on Delivery', 'All of the above', 'Other'],
      answered: false,
    },
    {
      id: 'clar-2',
      requirementId: 'req-3',
      question: 'What delivery radius should define "nearby restaurants"?',
      options: ['Within 3 km', 'Within 5 km', 'Within 10 km', 'Configurable per city'],
      answered: false,
    },
    {
      id: 'clar-3',
      requirementId: 'req-5',
      question: 'What does "fast performance" mean for your users?',
      options: [
        'Screens load under 2 seconds',
        '3-tap quick checkout',
        'Both fast load & quick checkout',
      ],
      answered: false,
    },
  ],
  recommendations: [
    {
      id: 'rec-1',
      title: 'Customer registration',
      description: 'Phone OTP and email sign-in with saved delivery addresses.',
      whyUseful: 'Enables personalized order history, saved addresses, and faster repeat checkouts.',
      priority: 'Essential',
      status: 'pending',
    },
    {
      id: 'rec-2',
      title: 'Restaurant owner dashboard',
      description: 'Web/tablet portal for restaurants to accept, reject, and prepare incoming orders.',
      whyUseful: 'Without a partner dashboard, restaurants cannot fulfill customer orders.',
      priority: 'Essential',
      status: 'pending',
    },
    {
      id: 'rec-3',
      title: 'Menu management',
      description: 'Self-service editor for dishes, prices, availability, and dietary tags.',
      whyUseful: 'Keeps restaurant menus accurate and reduces failed orders.',
      priority: 'Essential',
      status: 'pending',
    },
    {
      id: 'rec-4',
      title: 'Delivery partner management',
      description: 'Driver app & dispatch assignment for pickup and drop-off.',
      whyUseful: 'Automates rider assignment and delivery status updates.',
      priority: 'Essential',
      status: 'pending',
    },
    {
      id: 'rec-5',
      title: 'Live order tracking',
      description: 'Real-time map and status timeline from kitchen to doorstep.',
      whyUseful: 'Reduces customer support calls and increases trust.',
      priority: 'Optional',
      status: 'pending',
    },
    {
      id: 'rec-6',
      title: 'Ratings and reviews',
      description: 'Post-delivery star ratings and feedback for food and delivery.',
      whyUseful: 'Helps customers choose quality restaurants and improves retention.',
      priority: 'Optional',
      status: 'pending',
    },
    {
      id: 'rec-7',
      title: 'Payment integration',
      description: 'Secure gateway supporting UPI, cards, wallets, and Cash on Delivery.',
      whyUseful: 'Essential for completing transactions smoothly.',
      priority: 'Essential',
      status: 'pending',
    },
  ],
  conflicts: [
    {
      id: 'conf-1',
      reqAId: 'req-a',
      reqAText: 'Requirement A: Customers can place orders without registration.',
      reqBId: 'req-b',
      reqBText: 'Requirement B: Customers must log in before placing orders.',
      explanation:
        'Guest checkout conflicts with mandatory login. Developers need a single source of truth for checkout authentication.',
      aiQuestion: 'Should customers be allowed to order as guests, or is login mandatory before checkout?',
      resolved: false,
    },
  ],
  dependencies: [
    {
      id: 'dep-1',
      title: 'Order Tracking Dependency Chain',
      dependsOn: ['Order Creation', 'Order Status Updates'],
      description: 'Order tracking depends on order creation and real-time order status updates.',
      scopeImpact:
        'Adding live delivery tracking requires GPS rider telemetry, WebSocket/push updates, and a map SDK integration (+2 weeks scope).',
    },
  ],
  tasks: [
    {
      id: 'task-1',
      name: 'User Registration',
      description: 'Implement phone OTP login, profile setup, and saved addresses.',
      status: 'Completed',
      priority: 'High',
      dueDate: '2026-12-12',
      progressNote: 'OTP verification and JWT session handling completed.',
    },
    {
      id: 'task-2',
      name: 'Restaurant Listing',
      description: 'Build nearby restaurant feed with search and cuisine filters.',
      status: 'Completed',
      priority: 'High',
      dueDate: '2026-12-15',
      progressNote: 'Geolocation query and restaurant cards tested.',
    },
    {
      id: 'task-3',
      name: 'Payment Integration',
      description: 'Integrate UPI, Credit/Debit Cards, and Cash on Delivery.',
      status: 'In Progress',
      priority: 'High',
      dueDate: '2026-12-20',
      progressNote: 'UPI intent flow integrated; awaiting final COD confirmation.',
    },
    {
      id: 'task-4',
      name: 'Order Tracking',
      description: 'Real-time order status timeline and delivery updates.',
      status: 'Not Started',
      priority: 'Medium',
      dueDate: '2026-12-26',
      progressNote: 'Waiting on order status state machine.',
    },
    {
      id: 'task-5',
      name: 'Restaurant Dashboard',
      description: 'Partner portal for order acceptance and menu updates.',
      status: 'Not Started',
      priority: 'Medium',
      dueDate: '2026-12-30',
      progressNote: 'Scheduled after core customer checkout.',
    },
  ],
  messages: [
    {
      id: 'msg-1',
      requirementId: 'req-8',
      requirementTitle: 'Order Tracking & Delivery Partner Rules',
      subject: 'Delivery partner order cancellation policy',
      status: 'pending',
      messages: [
        {
          id: 'm-101',
          sender: 'developer',
          senderName: 'Karthik Rajan',
          text: 'Should delivery partners be allowed to cancel assigned orders?',
          timestamp: '2026-12-09 09:45 AM',
        },
      ],
    },
  ],
  brief: {
    overview:
      'FreshBites is a mobile food delivery application enabling urban customers to discover nearby restaurants, browse menus, place orders, and receive timely deliveries.',
    objectives:
      'Deliver an intuitive ordering experience with fast checkout, transparent delivery timelines, and reliable restaurant fulfillment.',
    targetAudience: 'Urban customers ordering meals from local restaurants',
    scope:
      'Customer mobile app (iOS/Android), restaurant discovery, cart & checkout, payment integration, and order status tracking.',
    nonFunctional:
      'Sub-2-second screen load times, 99.5% API availability, encrypted payment processing, and WCAG AA accessible UI.',
    deliverables:
      '1. Customer Mobile App\n2. REST/GraphQL Backend API\n3. Payment Gateway Integration\n4. QA & Deployment Package',
    acceptanceCriteria:
      'Customers can discover restaurants, add items to cart, complete payment, and view order confirmation without errors.',
    assumptions:
      'Restaurants will manage their own menu pricing. Delivery radius and payment methods are subject to final client confirmation.',
    approvalStatus: 'Pending Client Approval',
    sharedWithDeveloper: true,
  },
};

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Developer raised a new question',
    description: 'Karthik Rajan asked: "Should delivery partners be allowed to cancel assigned orders?"',
    timestamp: '2026-12-09 09:45 AM',
    read: false,
    type: 'question',
  },
  {
    id: 'notif-2',
    title: 'AI Requirement Analysis Ready',
    description: '9 requirements extracted for FreshBites Food Delivery App (3 unclear, 4 missing).',
    timestamp: '2026-12-08 10:20 AM',
    read: false,
    type: 'clarification',
  },
  {
    id: 'notif-3',
    title: 'Developer completed a task',
    description: 'Restaurant Listing marked as Completed by Karthik Rajan.',
    timestamp: '2026-12-08 04:15 PM',
    read: true,
    type: 'task',
  },
  {
    id: 'notif-4',
    title: 'Project brief updated',
    description: 'FreshBites Project Brief v1.0 generated and shared with developer.',
    timestamp: '2026-12-08 11:00 AM',
    read: true,
    type: 'brief',
  },
];

export const INITIAL_ACTIVITIES: ActivityItem[] = [
  {
    id: 'act-1',
    actor: 'Karthik Rajan',
    role: 'developer',
    action: 'Asked a requirement question on Order Tracking & Delivery Partner Rules',
    timestamp: '2026-12-09 09:45 AM',
  },
  {
    id: 'act-2',
    actor: 'Karthik Rajan',
    role: 'developer',
    action: 'Updated task "Payment Integration" to In Progress',
    timestamp: '2026-12-09 09:10 AM',
  },
  {
    id: 'act-3',
    actor: 'Ananya Sharma',
    role: 'client',
    action: 'Shared Project Brief with Developer',
    timestamp: '2026-12-08 11:00 AM',
  },
  {
    id: 'act-4',
    actor: 'BriefReady AI (Demo)',
    role: 'AI',
    action: 'Extracted 9 requirements and detected 1 potential conflict',
    timestamp: '2026-12-08 10:16 AM',
  },
];

export interface MultilingualSample {
  language: 'English' | 'Tamil' | 'Hindi' | 'Telugu' | 'Malayalam';
  original: string;
  translated: string;
}

export const MULTILINGUAL_SAMPLES: MultilingualSample[] = [
  {
    language: 'Tamil',
    original: 'Customer order enga irukku nu live-ah paaka mudiyanum.',
    translated: 'Customers should be able to track their orders in real time.',
  },
  {
    language: 'Hindi',
    original: 'Customer ko UPI aur card dono se payment karne ki suvidha chahiye.',
    translated: 'Customers should be able to pay using both UPI and Credit/Debit cards.',
  },
  {
    language: 'Telugu',
    original: 'Daggara unna restaurants list fast ga load avvali.',
    translated: 'The list of nearby restaurants should load quickly for users.',
  },
  {
    language: 'Malayalam',
    original: 'Order cheytha food ethra nerathil ethum ennu kanikkanam.',
    translated: 'The app should display the estimated delivery time for placed orders.',
  },
  {
    language: 'English',
    original: 'Customers should be able to reorder their favorite meals in one tap.',
    translated: 'Customers should be able to reorder their favorite meals in one tap.',
  },
];

export function createProjectFromRequest(input: {
  title: string;
  category: string;
  description: string;
  targetAudience: string;
  mainObjective: string;
  preferredLanguage: string;
  technicalPreferences?: string;
}): Project {
  const id = `proj-${Date.now()}`;
  return {
    id,
    title: input.title,
    category: input.category,
    rawRequest: input.description,
    targetAudience: input.targetAudience,
    mainObjective: input.mainObjective,
    preferredLanguage: input.preferredLanguage,
    technicalPreferences: input.technicalPreferences,
    createdAt: new Date().toLocaleString(),
    requirements: [
      {
        id: `${id}-req-1`,
        title: `Core ${input.category} workflow`,
        statement: input.description.slice(0, 90),
        status: 'confirmed',
        explanation: 'Primary product goal is clearly stated in the client request.',
        category: 'Core',
      },
      {
        id: `${id}-req-2`,
        title: `Target audience: ${input.targetAudience}`,
        statement: input.targetAudience,
        status: 'confirmed',
        explanation: 'User persona is defined.',
        category: 'Users',
      },
      {
        id: `${id}-req-3`,
        title: 'Performance & scale expectations',
        statement: input.mainObjective,
        status: 'unclear',
        explanation: 'Expected concurrent users and response time SLA are not specified.',
        category: 'Performance',
      },
      {
        id: `${id}-req-4`,
        title: 'Authentication & user roles',
        status: 'missing',
        explanation: 'Sign-up, login, and role permissions were not specified.',
        category: 'Auth',
      },
    ],
    flags: [
      {
        id: `${id}-flag-1`,
        type: 'green',
        label: 'GREEN FLAG – CLEAR',
        sentence: input.mainObjective,
        reason: 'Clear business objective provided.',
        question: 'No clarification needed.',
        resolved: true,
      },
      {
        id: `${id}-flag-2`,
        type: 'missing',
        label: 'MISSING DETAIL',
        sentence: 'User authentication and data privacy rules are not specified.',
        reason: 'Developers need to know how users sign in and what roles exist.',
        question: 'Which login methods should be supported?',
        resolved: false,
      },
    ],
    clarifications: [
      {
        id: `${id}-clar-1`,
        requirementId: `${id}-req-4`,
        question: 'Which authentication method should users use?',
        options: ['Email & Password', 'Phone OTP', 'Google / Social Login', 'Guest Access'],
        answered: false,
      },
    ],
    recommendations: [
      {
        id: `${id}-rec-1`,
        title: 'Role-Based Access Control',
        description: 'Separate permissions for end users and administrators.',
        whyUseful: 'Protects sensitive data and streamlines management.',
        priority: 'Essential',
        status: 'pending',
      },
      {
        id: `${id}-rec-2`,
        title: 'Analytics Dashboard',
        description: 'Track key usage metrics and conversion rates.',
        whyUseful: 'Helps measure product success after launch.',
        priority: 'Optional',
        status: 'pending',
      },
    ],
    conflicts: [],
    dependencies: [],
    tasks: [
      {
        id: `${id}-task-1`,
        name: 'Project Setup & Architecture',
        description: 'Initialize repository, UI kit, and core data models.',
        status: 'In Progress',
        priority: 'High',
        dueDate: '2026-12-20',
        progressNote: 'Initial scaffolding started.',
      },
    ],
    messages: [],
    brief: {
      overview: input.description,
      objectives: input.mainObjective,
      targetAudience: input.targetAudience,
      scope: `${input.category} covering core user workflows.`,
      nonFunctional: 'Responsive design, fast load times, and secure data handling.',
      deliverables: '1. Interactive Prototype\n2. Production Build\n3. Documentation',
      acceptanceCriteria: 'All confirmed requirements pass QA.',
      assumptions: 'Pending items will be finalized during clarification.',
      approvalStatus: 'Draft',
      sharedWithDeveloper: false,
    },
  };
}
