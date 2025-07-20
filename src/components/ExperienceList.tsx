import React, { useState, useMemo } from 'react';
import { format } from 'date-fns';
import { Edit, Trash2, Filter, Calendar, Star } from 'lucide-react';
import { useExperienceStore } from '../stores/experienceStore';
import { Experience } from '../types';

interface ExperienceListProps {
  onEditExperience: (experience: Experience) => void;
}

export const ExperienceList: React.FC<ExperienceListProps> = ({ onEditExperience }) => {
  const { experiences, deleteExperience } = useExperienceStore();
  const [sortBy, setSortBy] = useState<'date' | 'happiness'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [filterRating, setFilterRating] = useState<number | null>(null);

  const filteredAndSortedExperiences = useMemo(() => {
    let filtered = experiences;

    // Apply rating filter
    if (filterRating) {
      filtered = filtered.filter(exp => exp.happinessRating >= filterRating);
    }

    // Sort experiences
    return filtered.sort((a, b) => {
      if (sortBy === 'date') {
        const dateA = new Date(a.date).getTime();
        const dateB = new Date(b.date).getTime();
        return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
      } else {
        return sortOrder === 'asc' 
          ? a.happinessRating - b.happinessRating 
          : b.happinessRating - a.happinessRating;
      }
    });
  }, [experiences, sortBy, sortOrder, filterRating]);

  const getHappinessColor = (rating: number) => {
    if (rating >= 8) return 'bg-green-100 text-green-800';
    if (rating >= 6) return 'bg-yellow-100 text-yellow-800';
    if (rating >= 4) return 'bg-orange-100 text-orange-800';
    return 'bg-red-100 text-red-800';
  };

  const getHappinessEmoji = (rating: number) => {
    if (rating >= 9) return '😄';
    if (rating >= 7) return '😊';
    if (rating >= 5) return '😐';
    if (rating >= 3) return '😔';
    return '😢';
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this experience?')) {
      deleteExperience(id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">All Experiences</h2>
        <p className="text-gray-600">
          Manage and review all your recorded experiences
        </p>
      </div>

      {/* Filters and Sorting */}
      <div className="bg-gray-50 rounded-lg p-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'date' | 'happiness')}
                className="text-sm border border-gray-300 rounded px-2 py-1"
              >
                <option value="date">Sort by Date</option>
                <option value="happiness">Sort by Happiness</option>
              </select>
              <button
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                className="text-sm border border-gray-300 rounded px-2 py-1 hover:bg-gray-200"
              >
                {sortOrder === 'asc' ? '↑' : '↓'}
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-gray-500" />
              <select
                value={filterRating || ''}
                onChange={(e) => setFilterRating(e.target.value ? parseInt(e.target.value) : null)}
                className="text-sm border border-gray-300 rounded px-2 py-1"
              >
                <option value="">All Ratings</option>
                <option value="8">8+ (Great)</option>
                <option value="6">6+ (Good)</option>
                <option value="4">4+ (Okay)</option>
                <option value="1">1+ (All)</option>
              </select>
            </div>
          </div>

          <div className="text-sm text-gray-600">
            {filteredAndSortedExperiences.length} of {experiences.length} experiences
          </div>
        </div>
      </div>

      {/* Experience Cards */}
      <div className="grid gap-4">
        {filteredAndSortedExperiences.map((experience) => (
          <div
            key={experience.id}
            className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900 truncate">
                    {experience.title}
                  </h3>
                  <span className="text-2xl">{getHappinessEmoji(experience.happinessRating)}</span>
                  <span className={`px-2 py-1 text-xs rounded-full ${getHappinessColor(experience.happinessRating)}`}>
                    {experience.happinessRating}/10
                  </span>
                </div>
                
                <div className="flex items-center space-x-4 mb-3 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>{format(new Date(experience.date), 'MMM dd, yyyy')}</span>
                  </div>
                  {experience.category && (
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                      {experience.category}
                    </span>
                  )}
                </div>
                
                <p className="text-gray-700 text-sm line-clamp-3">
                  {experience.description}
                </p>

                {experience.tags && experience.tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1">
                    {experience.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center space-x-2 ml-4">
                <button
                  onClick={() => onEditExperience(experience)}
                  className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  title="Edit experience"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(experience.id)}
                  className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Delete experience"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredAndSortedExperiences.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Star className="h-12 w-12 mx-auto" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No experiences found</h3>
            <p className="text-gray-600">
              {filterRating 
                ? 'Try adjusting your filter criteria or add more experiences.'
                : 'Start by adding your first experience to see it here.'
              }
            </p>
          </div>
        )}
      </div>
    </div>
  );
};