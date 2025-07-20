import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Calendar, Type, FileText, Star, Tag } from 'lucide-react';
import { useExperienceStore } from '../stores/experienceStore';
import { Experience } from '../types';

interface ExperienceFormProps {
  experience?: Experience | null;
  onClose: () => void;
}

interface FormData {
  title: string;
  description: string;
  date: string;
  happinessRating: number;
  category?: string;
  tags?: string;
}

export const ExperienceForm: React.FC<ExperienceFormProps> = ({ experience, onClose }) => {
  const { addExperience, updateExperience, analyzeSentiment } = useExperienceStore();
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const { register, handleSubmit, formState: { errors }, setValue, watch, reset } = useForm<FormData>({
    defaultValues: {
      title: '',
      description: '',
      date: new Date().toISOString().split('T')[0],
      happinessRating: 5,
      category: '',
      tags: '',
    }
  });

  const watchedRating = watch('happinessRating');
  const watchedDescription = watch('description');

  useEffect(() => {
    if (experience) {
      reset({
        title: experience.title,
        description: experience.description,
        date: new Date(experience.date).toISOString().split('T')[0],
        happinessRating: experience.happinessRating,
        category: experience.category || '',
        tags: experience.tags?.join(', ') || '',
      });
    }
  }, [experience, reset]);

  const onSubmit = async (data: FormData) => {
    const experienceData = {
      title: data.title,
      description: data.description,
      date: new Date(data.date),
      happinessRating: data.happinessRating,
      category: data.category || undefined,
      tags: data.tags ? data.tags.split(',').map(tag => tag.trim()).filter(tag => tag) : undefined,
    };

    if (experience) {
      updateExperience(experience.id, experienceData);
    } else {
      addExperience(experienceData);
    }
    
    onClose();
  };

  const handleAutoAnalyze = async () => {
    if (!watchedDescription) return;
    
    setIsAnalyzing(true);
    try {
      const sentiment = await analyzeSentiment(watchedDescription);
      let suggestedRating = 5;
      
      if (sentiment === 'positive') suggestedRating = 7;
      else if (sentiment === 'negative') suggestedRating = 3;
      
      setValue('happinessRating', suggestedRating);
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getRatingEmoji = (rating: number) => {
    if (rating >= 9) return '😄';
    if (rating >= 7) return '😊';
    if (rating >= 5) return '😐';
    if (rating >= 3) return '😔';
    return '😢';
  };

  const getRatingLabel = (rating: number) => {
    if (rating >= 9) return 'Extremely Happy';
    if (rating >= 7) return 'Very Happy';
    if (rating >= 5) return 'Neutral';
    if (rating >= 3) return 'Somewhat Sad';
    return 'Very Sad';
  };

  const categories = [
    'Work', 'Relationships', 'Health', 'Travel', 'Hobbies', 
    'Learning', 'Achievement', 'Social', 'Family', 'Personal'
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Title */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
          <Type className="h-4 w-4 inline mr-2" />
          Title
        </label>
        <input
          {...register('title', { required: 'Title is required' })}
          type="text"
          className="input-field"
          placeholder="What happened?"
        />
        {errors.title && (
          <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
        )}
      </div>

      {/* Date */}
      <div>
        <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
          <Calendar className="h-4 w-4 inline mr-2" />
          Date
        </label>
        <input
          {...register('date', { required: 'Date is required' })}
          type="date"
          className="input-field"
        />
        {errors.date && (
          <p className="text-red-500 text-sm mt-1">{errors.date.message}</p>
        )}
      </div>

      {/* Category */}
      <div>
        <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
          Category (Optional)
        </label>
        <select
          {...register('category')}
          className="input-field"
        >
          <option value="">Select a category</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
          <FileText className="h-4 w-4 inline mr-2" />
          Description
        </label>
        <textarea
          {...register('description', { required: 'Description is required' })}
          className="input-field"
          rows={4}
          placeholder="Describe your experience in detail..."
        />
        {errors.description && (
          <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
        )}
        
        {watchedDescription && (
          <button
            type="button"
            onClick={handleAutoAnalyze}
            disabled={isAnalyzing}
            className="mt-2 text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded hover:bg-blue-200 disabled:opacity-50"
          >
            {isAnalyzing ? 'Analyzing...' : '🤖 Auto-suggest happiness rating'}
          </button>
        )}
      </div>

      {/* Happiness Rating */}
      <div>
        <label htmlFor="happinessRating" className="block text-sm font-medium text-gray-700 mb-2">
          <Star className="h-4 w-4 inline mr-2" />
          Happiness Rating
        </label>
        <div className="space-y-3">
          <input
            {...register('happinessRating', { 
              required: 'Happiness rating is required',
              min: { value: 1, message: 'Rating must be at least 1' },
              max: { value: 10, message: 'Rating must be at most 10' }
            })}
            type="range"
            min="1"
            max="10"
            step="1"
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>1</span>
            <span>5</span>
            <span>10</span>
          </div>
          <div className="text-center">
            <span className="text-2xl mr-2">{getRatingEmoji(watchedRating)}</span>
            <span className="text-lg font-medium text-gray-900">{watchedRating}/10</span>
            <span className="text-sm text-gray-600 block">{getRatingLabel(watchedRating)}</span>
          </div>
        </div>
        {errors.happinessRating && (
          <p className="text-red-500 text-sm mt-1">{errors.happinessRating.message}</p>
        )}
      </div>

      {/* Tags */}
      <div>
        <label htmlFor="tags" className="block text-sm font-medium text-gray-700 mb-2">
          <Tag className="h-4 w-4 inline mr-2" />
          Tags (Optional)
        </label>
        <input
          {...register('tags')}
          type="text"
          className="input-field"
          placeholder="work, success, milestone (comma separated)"
        />
        <p className="text-sm text-gray-500 mt-1">
          Add tags to help categorize and find this experience later
        </p>
      </div>

      {/* Form Actions */}
      <div className="flex justify-end space-x-3 pt-4">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          {experience ? 'Update Experience' : 'Save Experience'}
        </button>
      </div>
    </form>
  );
};