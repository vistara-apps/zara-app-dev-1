import React, { useState } from 'react';
import { TimelineVisualization } from './TimelineVisualization';
import { HappinessChart } from './HappinessChart';
import { ExperienceList } from './ExperienceList';
import { EmotionalInsights } from './EmotionalInsights';
import { PremiumUpgrade } from './PremiumUpgrade';
import { useAuthStore } from '../stores/authStore';
import { useExperienceStore } from '../stores/experienceStore';
import { BarChart, LineChart, List, Brain } from 'lucide-react';

interface DashboardProps {
  onEditExperience: (experience: any) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onEditExperience }) => {
  const [activeTab, setActiveTab] = useState('timeline');
  const { user } = useAuthStore();
  const { experiences } = useExperienceStore();

  const tabs = [
    { id: 'timeline', label: 'Timeline', icon: BarChart },
    { id: 'happiness', label: 'Happiness Trends', icon: LineChart },
    { id: 'experiences', label: 'All Experiences', icon: List },
    { id: 'insights', label: 'Emotional Insights', icon: Brain, premium: true },
  ];

  const canAccessTab = (tab: any) => {
    return !tab.premium || user?.isPremium;
  };

  if (experiences.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="max-w-md mx-auto">
          <div className="bg-blue-50 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
            <BarChart className="h-12 w-12 text-blue-500" />
          </div>
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">Welcome to Timeline Tracker!</h3>
          <p className="text-gray-600 mb-8">
            Start tracking your experiences to visualize your emotional journey and discover patterns in your life.
          </p>
          <div className="bg-gray-50 rounded-lg p-6 text-left">
            <h4 className="font-semibold text-gray-900 mb-3">How to get started:</h4>
            <ol className="space-y-2 text-sm text-gray-600">
              <li>1. Click "Add Experience" to record your first moment</li>
              <li>2. Include the date, title, description, and happiness rating</li>
              <li>3. Watch your timeline come to life with visualizations</li>
              <li>4. Discover patterns and insights about your emotional journey</li>
            </ol>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Navigation Tabs */}
      <div className="bg-white rounded-lg shadow-sm border">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6 overflow-x-auto">
            {tabs.map(({ id, label, icon: Icon, premium }) => (
              <button
                key={id}
                onClick={() => canAccessTab({ premium }) && setActiveTab(id)}
                disabled={!canAccessTab({ premium })}
                className={`
                  flex items-center space-x-2 py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap
                  ${activeTab === id
                    ? 'border-blue-500 text-blue-600'
                    : canAccessTab({ premium })
                      ? 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      : 'border-transparent text-gray-300 cursor-not-allowed'
                  }
                `}
              >
                <Icon className="h-5 w-5" />
                <span>{label}</span>
                {premium && !user?.isPremium && (
                  <span className="bg-purple-100 text-purple-600 text-xs px-2 py-1 rounded-full">
                    Premium
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'timeline' && <TimelineVisualization />}
          {activeTab === 'happiness' && <HappinessChart />}
          {activeTab === 'experiences' && <ExperienceList onEditExperience={onEditExperience} />}
          {activeTab === 'insights' && (
            user?.isPremium ? (
              <EmotionalInsights />
            ) : (
              <PremiumUpgrade feature="Emotional Insights" />
            )
          )}
        </div>
      </div>
    </div>
  );
};