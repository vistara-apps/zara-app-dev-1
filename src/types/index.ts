export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
  isPremium: boolean;
}

export interface Experience {
  id: string;
  userId: string;
  date: Date;
  title: string;
  description: string;
  happinessRating: number; // 1-10 scale
  category?: string;
  tags?: string[];
  sentiment?: 'positive' | 'negative' | 'neutral';
  createdAt: Date;
  updatedAt: Date;
}

export interface TimelineData {
  bestCase: Experience[];
  worstCase: Experience[];
  neutral: Experience[];
}

export interface EmotionalPattern {
  period: string;
  averageHappiness: number;
  trend: 'improving' | 'declining' | 'stable';
  keyEvents: Experience[];
}