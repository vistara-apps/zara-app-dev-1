import React, { useMemo } from 'react';
import { Brain, TrendingUp, TrendingDown, Calendar, Lightbulb } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { useExperienceStore } from '../stores/experienceStore';
import { format } from 'date-fns';

export const EmotionalInsights: React.FC = () => {
  const { experiences, getEmotionalPatterns } = useExperienceStore();
  const patterns = useMemo(() => getEmotionalPatterns(), [experiences]);

  const emotionalDistribution = useMemo(() => {
    const distribution = {
      'Very Happy (8-10)': 0,
      'Happy (6-7)': 0,
      'Neutral (4-5)': 0,
      'Sad (1-3)': 0,
    };

    experiences.forEach(exp => {
      if (exp.happinessRating >= 8) distribution['Very Happy (8-10)']++;
      else if (exp.happinessRating >= 6) distribution['Happy (6-7)']++;
      else if (exp.happinessRating >= 4) distribution['Neutral (4-5)']++;
      else distribution['Sad (1-3)']++;
    });

    return Object.entries(distribution).map(([name, value]) => ({ name, value }));
  }, [experiences]);

  const categoryInsights = useMemo(() => {
    const categoryData: Record<string, { count: number; avgHappiness: number; totalHappiness: number }> = {};

    experiences.forEach(exp => {
      const category = exp.category || 'Uncategorized';
      if (!categoryData[category]) {
        categoryData[category] = { count: 0, avgHappiness: 0, totalHappiness: 0 };
      }
      categoryData[category].count++;
      categoryData[category].totalHappiness += exp.happinessRating;
    });

    Object.keys(categoryData).forEach(category => {
      categoryData[category].avgHappiness = categoryData[category].totalHappiness / categoryData[category].count;
    });

    return Object.entries(categoryData)
      .map(([category, data]) => ({
        category,
        count: data.count,
        avgHappiness: Number(data.avgHappiness.toFixed(1))
      }))
      .sort((a, b) => b.avgHappiness - a.avgHappiness);
  }, [experiences]);

  const insights = useMemo(() => {
    const totalExperiences = experiences.length;
    if (totalExperiences === 0) {
      return {
        avgHappiness: 0,
        highHappinessPercentage: 0,
        lowHappinessPercentage: 0,
        bestCategory: null,
        worstCategory: null,
        isImproving: false,
        trendDifference: 0
      };
    }

    const avgHappiness = experiences.reduce((sum, exp) => sum + exp.happinessRating, 0) / totalExperiences;
    const highHappinessExperiences = experiences.filter(exp => exp.happinessRating >= 8);
    const lowHappinessExperiences = experiences.filter(exp => exp.happinessRating <= 3);
    
    const bestCategory = categoryInsights[0];
    const worstCategory = categoryInsights[categoryInsights.length - 1];

    const recentTrend = experiences.slice(-5).reduce((sum, exp) => sum + exp.happinessRating, 0) / Math.min(5, experiences.length);
    const olderTrend = experiences.slice(0, -5).reduce((sum, exp) => sum + exp.happinessRating, 0) / Math.max(1, experiences.length - 5);

    return {
      avgHappiness: Number(avgHappiness.toFixed(1)),
      highHappinessPercentage: Number(((highHappinessExperiences.length / totalExperiences) * 100).toFixed(1)),
      lowHappinessPercentage: Number(((lowHappinessExperiences.length / totalExperiences) * 100).toFixed(1)),
      bestCategory,
      worstCategory,
      isImproving: recentTrend > olderTrend,
      trendDifference: Number((recentTrend - olderTrend).toFixed(1))
    };
  }, [experiences, categoryInsights]);

  const COLORS = ['#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <div className="flex items-center justify-center space-x-2 mb-2">
          <Brain className="h-8 w-8 text-purple-600" />
          <h2 className="text-2xl font-bold text-gray-900">Emotional Insights</h2>
        </div>
        <p className="text-gray-600">
          AI-powered analysis of your emotional patterns and trends
        </p>
      </div>

      {/* Key Insights Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-600 font-medium">Overall Happiness</p>
              <p className="text-2xl font-bold text-blue-900">{insights.avgHappiness}/10</p>
            </div>
            <div className="text-3xl">😊</div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-600 font-medium">Great Days</p>
              <p className="text-2xl font-bold text-green-900">{insights.highHappinessPercentage}%</p>
            </div>
            <div className="text-3xl">🌟</div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-purple-600 font-medium">Trend</p>
              <p className="text-lg font-bold text-purple-900 flex items-center">
                {insights.isImproving ? (
                  <>
                    <TrendingUp className="h-5 w-5 mr-1" />
                    Improving
                  </>
                ) : (
                  <>
                    <TrendingDown className="h-5 w-5 mr-1" />
                    Stable
                  </>
                )}
              </p>
            </div>
            <div className="text-3xl">{insights.isImproving ? '📈' : '📊'}</div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-orange-600 font-medium">Best Category</p>
              <p className="text-lg font-bold text-orange-900 truncate">
                {insights.bestCategory?.category || 'N/A'}
              </p>
              <p className="text-sm text-orange-700">
                {insights.bestCategory?.avgHappiness || 0}/10
              </p>
            </div>
            <div className="text-3xl">🏆</div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Emotional Distribution */}
        <div className="bg-white rounded-lg border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Emotional Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={emotionalDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {emotionalDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Performance */}
        <div className="bg-white rounded-lg border p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Category Performance</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryInsights}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="category" 
                  angle={-45}
                  textAnchor="end"
                  height={80}
                  fontSize={12}
                />
                <YAxis domain={[0, 10]} />
                <Tooltip 
                  formatter={(value) => [`${value}/10`, 'Avg Happiness']}
                  labelFormatter={(label) => `Category: ${label}`}
                />
                <Bar dataKey="avgHappiness" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 border">
        <div className="flex items-center space-x-2 mb-4">
          <Lightbulb className="h-6 w-6 text-purple-600" />
          <h3 className="text-lg font-semibold text-gray-900">AI-Generated Insights</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="bg-white rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-2">📈 Trends</h4>
              <p className="text-sm text-gray-700">
                {insights.isImproving 
                  ? `Your happiness has improved by ${Math.abs(insights.trendDifference)} points recently. Keep up the positive momentum!`
                  : `Your happiness levels are relatively stable. Consider adding more variety to your activities.`
                }
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-2">🎯 Recommendations</h4>
              <p className="text-sm text-gray-700">
                {insights.bestCategory 
                  ? `You're happiest during "${insights.bestCategory.category}" activities. Try to incorporate more of these into your routine.`
                  : 'Start categorizing your experiences to discover what makes you happiest.'
                }
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="bg-white rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-2">⚠️ Areas to Watch</h4>
              <p className="text-sm text-gray-700">
                {insights.lowHappinessPercentage > 20 
                  ? `${insights.lowHappinessPercentage}% of your experiences are in the low happiness range. Consider identifying triggers and coping strategies.`
                  : 'You maintain good emotional balance with few low-happiness experiences.'
                }
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-2">⭐ Celebrate</h4>
              <p className="text-sm text-gray-700">
                {insights.highHappinessPercentage > 30 
                  ? `Amazing! ${insights.highHappinessPercentage}% of your experiences bring you great joy.`
                  : 'Look for opportunities to create more peak happiness experiences.'
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};