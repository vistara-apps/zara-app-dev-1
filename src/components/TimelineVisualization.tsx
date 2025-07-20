import React, { useMemo } from 'react';
import { format } from 'date-fns';
import { useExperienceStore } from '../stores/experienceStore';
import { Star, TrendingUp, TrendingDown, Minus } from 'lucide-react';

export const TimelineVisualization: React.FC = () => {
  const { experiences, getTimelineData } = useExperienceStore();
  const timelineData = useMemo(() => getTimelineData(), [experiences]);

  const getHappinessColor = (rating: number) => {
    if (rating >= 8) return 'bg-green-500';
    if (rating >= 6) return 'bg-yellow-500';
    if (rating >= 4) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const getHappinessIcon = (rating: number) => {
    if (rating >= 7) return <TrendingUp className="h-4 w-4 text-white" />;
    if (rating <= 4) return <TrendingDown className="h-4 w-4 text-white" />;
    return <Minus className="h-4 w-4 text-white" />;
  };

  const TimelineSection = ({ title, experiences, gradient }: any) => (
    <div className="space-y-4">
      <h3 className={`text-lg font-semibold bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
        {title}
      </h3>
      <div className="space-y-3">
        {experiences.slice(0, 5).map((exp: any) => (
          <div key={exp.id} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <div className="relative">
              <div className={`w-10 h-10 ${getHappinessColor(exp.happinessRating)} rounded-full flex items-center justify-center`}>
                {getHappinessIcon(exp.happinessRating)}
              </div>
              <div className="absolute -top-1 -right-1 bg-white rounded-full p-1">
                <Star className="h-3 w-3 text-yellow-500 fill-current" />
              </div>
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-medium text-gray-900 truncate">{exp.title}</h4>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500">
                    {format(new Date(exp.date), 'MMM dd, yyyy')}
                  </span>
                  <span className={`px-2 py-1 text-xs rounded-full text-white ${getHappinessColor(exp.happinessRating)}`}>
                    {exp.happinessRating}/10
                  </span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-1 line-clamp-2">{exp.description}</p>
            </div>
          </div>
        ))}
        {experiences.length > 5 && (
          <p className="text-sm text-gray-500 text-center">
            +{experiences.length - 5} more experiences
          </p>
        )}
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your Life Timeline</h2>
        <p className="text-gray-600">
          Explore your best and worst moments to gain insights into your emotional journey
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Best Case Timeline */}
        <div className="bg-white rounded-lg border border-green-200 p-6">
          <TimelineSection
            title="✨ Best Moments"
            experiences={timelineData.bestCase}
            gradient="from-green-600 to-emerald-600"
          />
        </div>

        {/* Worst Case Timeline */}
        <div className="bg-white rounded-lg border border-red-200 p-6">
          <TimelineSection
            title="⚡ Challenging Moments"
            experiences={timelineData.worstCase}
            gradient="from-red-600 to-rose-600"
          />
        </div>
      </div>

      {/* Neutral Experiences */}
      {timelineData.neutral.length > 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <TimelineSection
            title="🌊 Regular Days"
            experiences={timelineData.neutral}
            gradient="from-gray-600 to-slate-600"
          />
        </div>
      )}

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-green-50 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-green-600">{timelineData.bestCase.length}</div>
          <div className="text-sm text-green-700">High Points</div>
        </div>
        <div className="bg-red-50 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-red-600">{timelineData.worstCase.length}</div>
          <div className="text-sm text-red-700">Low Points</div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-gray-600">{timelineData.neutral.length}</div>
          <div className="text-sm text-gray-700">Neutral Days</div>
        </div>
      </div>
    </div>
  );
};