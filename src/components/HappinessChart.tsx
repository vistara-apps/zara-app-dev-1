import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { format } from 'date-fns';
import { useExperienceStore } from '../stores/experienceStore';

export const HappinessChart: React.FC = () => {
  const { experiences } = useExperienceStore();

  const chartData = useMemo(() => {
    return experiences
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .map(exp => ({
        date: format(new Date(exp.date), 'MMM dd'),
        fullDate: format(new Date(exp.date), 'MMM dd, yyyy'),
        happiness: exp.happinessRating,
        title: exp.title,
      }));
  }, [experiences]);

  const averageHappiness = useMemo(() => {
    return experiences.length > 0
      ? experiences.reduce((sum, exp) => sum + exp.happinessRating, 0) / experiences.length
      : 0;
  }, [experiences]);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900">{data.title}</p>
          <p className="text-sm text-gray-600">{data.fullDate}</p>
          <p className="text-sm">
            <span className="text-blue-600 font-medium">Happiness: {data.happiness}/10</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Happiness Trends</h2>
        <p className="text-gray-600">
          Track how your happiness levels change over time
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-50 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">
            {averageHappiness.toFixed(1)}
          </div>
          <div className="text-sm text-blue-700">Average Happiness</div>
        </div>
        
        <div className="bg-green-50 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-green-600">
            {experiences.length > 0 ? Math.max(...experiences.map(e => e.happinessRating)) : 0}
          </div>
          <div className="text-sm text-green-700">Highest Rating</div>
        </div>
        
        <div className="bg-orange-50 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-orange-600">
            {experiences.length > 0 ? Math.min(...experiences.map(e => e.happinessRating)) : 0}
          </div>
          <div className="text-sm text-orange-700">Lowest Rating</div>
        </div>
        
        <div className="bg-purple-50 rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-purple-600">
            {experiences.length}
          </div>
          <div className="text-sm text-purple-700">Total Entries</div>
        </div>
      </div>

      {/* Line Chart */}
      <div className="bg-white rounded-lg border p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Happiness Over Time</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 12 }}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis 
                domain={[1, 10]}
                tick={{ fontSize: 12 }}
                label={{ value: 'Happiness Rating', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="happiness" 
                stroke="rgb(59, 130, 246)" 
                strokeWidth={3}
                dot={{ fill: 'rgb(59, 130, 246)', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, fill: 'rgb(37, 99, 235)' }}
              />
              <Line 
                type="monotone" 
                dataKey={() => averageHappiness}
                stroke="rgb(156, 163, 175)" 
                strokeWidth={1}
                strokeDasharray="5 5"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Area Chart for Trend */}
      <div className="bg-white rounded-lg border p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Happiness Trend Area</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 12 }}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis 
                domain={[1, 10]}
                tick={{ fontSize: 12 }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area 
                type="monotone" 
                dataKey="happiness" 
                stroke="rgb(59, 130, 246)" 
                fill="rgba(59, 130, 246, 0.1)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};