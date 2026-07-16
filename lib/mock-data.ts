export type ConversationMessage = {
  id: string;
  role: 'patient' | 'advocate';
  author: string;
  time: string;
  content: string;
};

export type PatientValue = {
  label: string;
  confidence: number;
};

export type AnalysisCard = {
  id: string;
  title: string;
  icon: string;
  accent: 'blue' | 'teal' | 'violet' | 'amber' | 'emerald';
  values?: PatientValue[];
  lines?: string[];
  primary?: string;
  confidence?: number;
  risk?: 'Low' | 'Medium' | 'High';
};

export type FollowUpQuestion = {
  id: string;
  text: string;
  category: string;
  done: boolean;
};

export const conversation: ConversationMessage[] = [
  {
    id: 'm1',
    role: 'patient',
    author: 'Margaret Chen',
    time: '10:42 AM',
    content:
      "I'm mostly worried about becoming a burden on my family. I don't want Sarah to have to give up her life to take care of me.",
  },
  {
    id: 'm2',
    role: 'advocate',
    author: 'You',
    time: '10:43 AM',
    content:
      "That's a very common and understandable concern, Margaret. Can you tell me a little about what kind of care you'd prefer as things progress?",
  },
  {
    id: 'm3',
    role: 'patient',
    author: 'Margaret Chen',
    time: '10:45 AM',
    content:
      'I would rather stay at home if possible. Hospitals feel cold and impersonal to me. I want to be somewhere familiar, with my own things around me.',
  },
  {
    id: 'm4',
    role: 'patient',
    author: 'Margaret Chen',
    time: '10:47 AM',
    content:
      'My daughter Sarah usually makes medical decisions with me. She knows what I would want, and I trust her judgment completely.',
  },
  {
    id: 'm5',
    role: 'advocate',
    author: 'You',
    time: '10:48 AM',
    content:
      "It sounds like Sarah is an important part of your care team. Have you and Sarah talked about any specific treatments you would or wouldn't want?",
  },
  {
    id: 'm6',
    role: 'patient',
    author: 'Margaret Chen',
    time: '10:50 AM',
    content:
      "We have, yes. I don't want any aggressive interventions or machines keeping me alive if there's no real hope of recovery. Comfort is what matters most to me now.",
  },
];

export const analysisCards: AnalysisCard[] = [
  {
    id: 'values',
    title: 'Patient Values',
    icon: 'HeartHandshake',
    accent: 'blue',
    values: [
      { label: 'Independence', confidence: 96 },
      { label: 'Comfort-focused care', confidence: 92 },
      { label: 'Family involvement', confidence: 88 },
    ],
  },
  {
    id: 'preferences',
    title: 'Medical Preferences',
    icon: 'Stethoscope',
    accent: 'teal',
    lines: [
      'Home care preferred',
      'Avoid aggressive interventions',
      'Comfort over prolongation',
    ],
  },
  {
    id: 'decision-maker',
    title: 'Decision Maker',
    icon: 'Users',
    accent: 'violet',
    primary: 'Sarah Thompson',
    lines: ['Daughter', 'Trusted proxy'],
  },
  {
    id: 'confidence',
    title: 'Confidence',
    icon: 'Gauge',
    accent: 'emerald',
    confidence: 94,
  },
  {
    id: 'risk',
    title: 'Risk Level',
    icon: 'ShieldAlert',
    accent: 'amber',
    risk: 'Medium',
    lines: ['Advance directive pending', 'Proxy unconfirmed'],
  },
];

export const followUpQuestions: FollowUpQuestion[] = [
  {
    id: 'f1',
    text: 'Ask about home hospice preferences',
    category: 'Care Preferences',
    done: true,
  },
  {
    id: 'f2',
    text: 'Confirm healthcare proxy',
    category: 'Legal',
    done: true,
  },
  {
    id: 'f3',
    text: 'Discuss emergency care wishes',
    category: 'Care Preferences',
    done: false,
  },
  {
    id: 'f4',
    text: 'Verify advance directive status',
    category: 'Legal',
    done: false,
  },
];

export const aiSummary =
  "The patient prioritizes comfort and independence while expressing concern about burdening family members. Sarah Thompson appears to be the preferred healthcare decision maker. Recommend discussing advance directives and confirming home-based care preferences.";

export const loadingSteps = [
  'Analyzing conversation...',
  'Understanding patient values...',
  'Generating recommendations...',
  'Preparing care summary...',
];

export const navItems = [
  { id: 'conversation', label: 'Conversation', icon: 'MessageSquareText' },
  { id: 'analysis', label: 'AI Analysis', icon: 'Sparkles' },
  { id: 'summary', label: 'Patient Summary', icon: 'FileText' },
  { id: 'settings', label: 'Settings', icon: 'Settings' },
] as const;
