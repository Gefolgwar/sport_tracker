import React, { useState } from 'react';
import { Category } from '../types';
import { CATEGORIES } from '../constants/categories';
import { Dumbbell, Briefcase, BookOpen, Smile, Heart, Plus, AlertCircle } from 'lucide-react';

interface ActivityFormProps {
  onAddActivity: (title: string, category: Category, duration: number, date: string) => void;
}

// Icon mapper helper for category buttons
const getIcon = (category: Category, className: string) => {
  switch (category) {
    case 'Sport':
      return <Dumbbell className={className} />;
    case 'Work':
      return <Briefcase className={className} />;
    case 'Study':
      return <BookOpen className={className} />;
    case 'Leisure':
      return <Smile className={className} />;
    case 'Health':
      return <Heart className={className} />;
  }
};

export default function ActivityForm({ onAddActivity }: ActivityFormProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Category>('Sport');
  const [duration, setDuration] = useState('');
  const [unit, setUnit] = useState<'minutes' | 'hours'>('minutes');
  const [date, setDate] = useState(() => new Date().toLocaleDateString('sv'));

  // Errors state
  const [errors, setErrors] = useState<{ title?: string; duration?: string }>({});

  const validate = (): boolean => {
    const newErrors: { title?: string; duration?: string } = {};

    if (!title.trim()) {
      newErrors.title = 'Title is required';
    } else if (title.trim().length > 60) {
      newErrors.title = 'Title must be under 60 characters';
    }

    const durationNum = parseFloat(duration);
    if (!duration) {
      newErrors.duration = 'Duration is required';
    } else if (isNaN(durationNum) || durationNum <= 0) {
      newErrors.duration = 'Must be greater than 0';
    } else if (unit === 'hours' && durationNum > 24) {
      newErrors.duration = 'Cannot exceed 24 hours';
    } else if (unit === 'minutes' && durationNum > 1440) {
      newErrors.duration = 'Cannot exceed 1440 minutes';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    // Convert duration to minutes
    const durationVal = parseFloat(duration);
    const durationInMinutes = unit === 'hours' ? Math.round(durationVal * 60) : Math.round(durationVal);

    onAddActivity(title.trim(), category, durationInMinutes, date);

    // Reset form
    setTitle('');
    setDuration('');
    setUnit('minutes');
    setDate(new Date().toLocaleDateString('sv'));
    setErrors({});
  };

  return (
    <div className="rounded-2xl border border-slate-200/60 bg-white p-6 dark:border-slate-800/60 dark:bg-slate-900 shadow-sm space-y-5">
      <div>
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">Log Activity</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Keep your streak alive by logging your effort</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title Input */}
        <div className="space-y-1.5">
          <label htmlFor="title" className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Activity Name
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
            }}
            placeholder="Running, Coding, Reading, Gym, etc..."
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm bg-slate-50/50 hover:bg-slate-50 focus:bg-white text-slate-900 focus:outline-none focus:ring-2 dark:bg-slate-900/50 dark:hover:bg-slate-900 dark:focus:bg-slate-950 dark:text-white transition-all ${
              errors.title
                ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/20 dark:border-slate-800 dark:focus:border-indigo-500'
            }`}
          />
          {errors.title && (
            <div className="flex items-center gap-1 text-xs font-medium text-rose-500 dark:text-rose-400 mt-1 animate-pulse">
              <AlertCircle className="h-3.5 w-3.5" />
              <span>{errors.title}</span>
            </div>
          )}
        </div>

        {/* Category Picker (Visual Grid) */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">
            Category
          </label>
          <div className="grid grid-cols-5 gap-2">
            {(Object.keys(CATEGORIES) as Category[]).map((catKey) => {
              const catConfig = CATEGORIES[catKey];
              const isSelected = category === catKey;
              return (
                <button
                  key={catKey}
                  type="button"
                  onClick={() => setCategory(catKey)}
                  className={`flex flex-col items-center justify-center py-2.5 rounded-xl border text-center transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/20 ${
                    isSelected
                      ? `${catConfig.borderClass} ${catConfig.textClass} bg-indigo-50/20 border-indigo-500 dark:bg-indigo-950/20 dark:border-indigo-500 font-bold scale-[1.03]`
                      : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-500 hover:text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800/80 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  <span className={isSelected ? catConfig.textClass : 'text-slate-400 dark:text-slate-500'}>
                    {getIcon(catKey, 'h-5 w-5')}
                  </span>
                  <span className="text-[10px] font-medium mt-1 uppercase tracking-wider truncate max-w-full px-1">
                    {catConfig.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Duration and Date Inputs Row */}
        <div className="grid grid-cols-2 gap-4">
          {/* Duration Input with Unit Toggle */}
          <div className="space-y-1.5">
            <label htmlFor="duration" className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Duration
            </label>
            <div className="relative flex rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50/50 dark:bg-slate-900/50 focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-500 dark:focus-within:border-indigo-500 transition-all">
              <input
                type="number"
                id="duration"
                step="any"
                value={duration}
                onChange={(e) => {
                  setDuration(e.target.value);
                  if (errors.duration) setErrors((prev) => ({ ...prev, duration: undefined }));
                }}
                placeholder={unit === 'minutes' ? '45' : '1.5'}
                className="w-full bg-transparent px-3 py-2 text-sm text-slate-900 focus:outline-none dark:text-white"
              />
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value as 'minutes' | 'hours')}
                className="bg-transparent border-l border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-500 dark:text-slate-400 px-2.5 py-1 focus:outline-none hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <option value="minutes" className="dark:bg-slate-900">min</option>
                <option value="hours" className="dark:bg-slate-900">hr</option>
              </select>
            </div>
            {errors.duration && (
              <div className="flex items-center gap-1 text-xs font-medium text-rose-500 dark:text-rose-400 mt-1 animate-pulse">
                <AlertCircle className="h-3.5 w-3.5" />
                <span>{errors.duration}</span>
              </div>
            )}
          </div>

          {/* Date Input */}
          <div className="space-y-1.5">
            <label htmlFor="date" className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Date
            </label>
            <input
              type="date"
              id="date"
              value={date}
              max={new Date().toLocaleDateString('sv')} // Swedish locale format is YYYY-MM-DD
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 focus:bg-white text-slate-900 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:bg-slate-900 dark:focus:bg-slate-950 dark:text-white transition-all"
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] text-white py-3 text-sm font-semibold tracking-wide shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/20 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
        >
          <Plus className="h-4.5 w-4.5 stroke-[2.5]" />
          Add Activity
        </button>
      </form>
    </div>
  );
}
