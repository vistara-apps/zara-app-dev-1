import { create } from 'zustand';
import { Experience, TimelineData, EmotionalPattern } from '../types';

interface ExperienceState {
  experiences: Experience[];
  isLoading: boolean;
  addExperience: (experience: Omit<Experience, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => void;
  updateExperience: (id: string, updates: Partial<Experience>) => void;
  deleteExperience: (id: string) => void;
  getTimelineData: () => TimelineData;
  getEmotionalPatterns: () => EmotionalPattern[];
  analyzeSentiment: (description: string) => Promise<'positive' | 'negative' | 'neutral'>;
}

export const useExperienceStore = create<ExperienceState>((set, get) => ({
  experiences: [],
  isLoading: false,
  
  addExperience: (experienceData) => {
    const experience: Experience = {
      ...experienceData,
      id: Math.random().toString(36).substr(2, 9),
      userId: '1', // Current user ID
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    set(state => ({
      experiences: [...state.experiences, experience]
    }));
  },
  
  updateExperience: (id, updates) => {
    set(state => ({
      experiences: state.experiences.map(exp => 
        exp.id === id 
          ? { ...exp, ...updates, updatedAt: new Date() }
          : exp
      )
    }));
  },
  
  deleteExperience: (id) => {
    set(state => ({
      experiences: state.experiences.filter(exp => exp.id !== id)
    }));
  },
  
  getTimelineData: () => {
    const experiences = get().experiences;
    
    const bestCase = experiences
      .filter(exp => exp.happinessRating >= 7)
      .sort((a, b) => b.happinessRating - a.happinessRating);
    
    const worstCase = experiences
      .filter(exp => exp.happinessRating <= 4)
      .sort((a, b) => a.happinessRating - b.happinessRating);
    
    const neutral = experiences
      .filter(exp => exp.happinessRating > 4 && exp.happinessRating < 7);
    
    return { bestCase, worstCase, neutral };
  },
  
  getEmotionalPatterns: () => {
    const experiences = get().experiences;
    const patterns: EmotionalPattern[] = [];
    
    // Group by month
    const monthlyData = experiences.reduce((acc, exp) => {
      const month = new Date(exp.date).toISOString().slice(0, 7);
      if (!acc[month]) {
        acc[month] = [];
      }
      acc[month].push(exp);
      return acc;
    }, {} as Record<string, Experience[]>);
    
    Object.entries(monthlyData).forEach(([month, monthExperiences]) => {
      const averageHappiness = monthExperiences.reduce((sum, exp) => sum + exp.happinessRating, 0) / monthExperiences.length;
      const keyEvents = monthExperiences
        .filter(exp => exp.happinessRating >= 8 || exp.happinessRating <= 3)
        .sort((a, b) => Math.abs(b.happinessRating - 5.5) - Math.abs(a.happinessRating - 5.5));
      
      patterns.push({
        period: month,
        averageHappiness,
        trend: 'stable', // Simplified for demo
        keyEvents: keyEvents.slice(0, 3),
      });
    });
    
    return patterns.sort((a, b) => a.period.localeCompare(b.period));
  },
  
  analyzeSentiment: async (description: string) => {
    // Simple sentiment analysis based on keywords
    const positiveWords = ['happy', 'joy', 'excited', 'amazing', 'wonderful', 'great', 'love', 'success'];
    const negativeWords = ['sad', 'angry', 'frustrated', 'terrible', 'awful', 'hate', 'failure', 'disappointed'];
    
    const words = description.toLowerCase().split(' ');
    const positiveScore = words.filter(word => positiveWords.includes(word)).length;
    const negativeScore = words.filter(word => negativeWords.includes(word)).length;
    
    if (positiveScore > negativeScore) return 'positive';
    if (negativeScore > positiveScore) return 'negative';
    return 'neutral';
  },
}));