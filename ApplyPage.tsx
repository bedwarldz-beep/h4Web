export interface Creator {
  id: string;
  name: string;
  role: string;
  platform: string;
  followers: string;
  description: string;
  avatar: string;
  imageUrl?: string;
  links: { label: string; url: string }[];
  badge?: string;
}

export interface Rule {
  id: string;
  number: number;
  title: string;
  description: string;
  category: string;
  severity: 'تحذير' | 'طرد مؤقت' | 'حظر دائم';
}

export interface AppLink {
  id: string;
  label: string;
  url: string;
  icon: string;
  color: string;
  desc?: string;
}

export interface SiteSettings {
  siteName: string;
  siteDesc: string;
  logoUrl: string;
  logoEmoji: string;
}

// ---- Application system ----
export interface AppQuestion {
  id: string;
  question: string;
  type: 'text' | 'textarea' | 'select' | 'radio';
  options?: string[]; // for select/radio
  required: boolean;
}

export interface ApplicationSubmission {
  id: string;
  applicantName: string;
  applicantId: string; // user id or guest name
  answers: { questionId: string; question: string; answer: string }[];
  submittedAt: string;
  status: 'pending' | 'accepted' | 'rejected';
  adminNote?: string;
}

export interface AdminCode {
  code: string;
  label: string;
}

export type ActivePage = 'home' | 'rules' | 'creators' | 'apps' | 'apply' | 'settings';
