export type Mood = 'great' | 'good' | 'okay' | 'tired' | 'burned_out';
export type RiskLevel = 'low' | 'medium' | 'high';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  isPremium: boolean;
  onboardingCompleted: boolean;
  createdAt: any;
}

export interface CheckIn {
  id?: string;
  userId: string;
  date: string; // YYYY-MM-DD
  mood: Mood;
  energy: number;
  sleepHours: number;
  workHours: number;
  burnoutRisk: RiskLevel;
  createdAt: any;
}

export interface FocusSession {
  id?: string;
  userId: string;
  duration: number;
  task: string;
  completedAt: any;
}

export interface ChatMessage {
  id?: string;
  userId: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: any;
}
