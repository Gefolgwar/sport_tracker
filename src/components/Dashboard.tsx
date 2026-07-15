import React, { useState } from 'react';
import { Activity, Category } from '../types';
import { CATEGORIES } from '../constants/categories';
import {
  Dumbbell,
  Briefcase,
  BookOpen,
  Smile,
  Heart,
  Clock,
  Flame,
  Award,
  Edit2,
  Check,
  X
} from 'lucide-react';

interface DashboardProps {
  activities: Activity[];
  dailyGoal: number;
  onUpdateGoal: (goal: number) => void;
}

// Icon mapper helper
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

export default function Dashboard({ activities, dailyGoal, onUpdateGoal }: DashboardProps) {
  const [isEditingGoal, setIsEditingGoal] = useState(false);
  const [goalInput, setGoalInput] = useState(dailyGoal.toString());
  const [goalError, setGoalError] = useState('');

  // Get current local date string (YYYY-MM-DD)
  const todayString = new Date().toLocaleDateString('sv');

  // Filter activities to today
  const todayActivities = activities.filter((act) => act.date === todayString);

  // Calculate metrics
  const totalMinutesToday = todayActivities.reduce((sum, act) => sum + act.duration, 0);
  const totalActivitiesCount = todayActivities.length;

  // Calculate top category today
  const categoryTotalsToday = todayActivities.reduce((acc, act) => {
    acc[act.category] = (acc[act.category] || 0) + act.duration;
    return acc;
  }, {} as Record<Category, number>);

  let topCategoryToday: Category | null = null;
  let topCategoryMinutes = 0;

  Object.entries(categoryTotalsToday).forEach(([cat, mins]) => {
    if (mins > topCategoryMinutes) {
      topCategoryMinutes = mins;
      topCategoryToday = cat as Category;
    }
  });

  // Calculate percentage of daily goal
  const goalPercentage = dailyGoal > 0 ? Math.round((totalMinutesToday / dailyGoal) * 100) : 0;

  // Format active time (e.g. 75 -> 1h 15m, 45 -> 45m)
  const formatDuration = (mins: number) => {
    if (mins === 0) return '0 min';
    const hrs = Math.floor(mins / 60);
    const remainingMins = mins % 60;
    if (hrs > 0) {
      return remainingMins > 0 ? `${hrs}h ${remainingMins}m` : `${hrs}h`;
    }
    return `${remainingMins} min`;
  };

  // SVG Progress Ring configurations
  const radius = 54;
  const strokeWidth = 8;
  const circumference = 2 * Math.PI * radius;
  // Cap at 100 for the visual ring filling, but display the actual percentage in text
  const visualPercentage = Math.min(goalPercentage, 100);
  const strokeDashoffset = circumference - (visualPercentage / 100) * circumference;

  const handleSaveGoal = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(goalInput, 10);
    if (isNaN(parsed) || parsed <= 0) {
      setGoalError('Goal must be a positive number');
      return;
    }
    if (parsed > 1440) {
      setGoalError('Daily goal cannot exceed 24 hours (1440m)');
      return;
    }
    onUpdateGoal(parsed);
    setIsEditingGoal(false);
    setGoalError('');
  };

  const handleCancelGoal = () => {
    setGoalInput(dailyGoal.toString());
    setIsEditingGoal(false);
    setGoalError('');
  };

  return (
    <div className="space-y-6">
      {/* Visual Title / Hero Header */}
      <div className="rounded-2xl border border-slate-200/60 bg-white p-6 dark:border-slate-800/60 dark:bg-slate-900 shadow-sm">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            {/* SVG Progress Ring */}
            <div className="relative flex h-32 w-32 items-center justify-center shrink-0">
              <svg className="h-full w-full transform" viewBox="0 0 128 128">
                {/* Background circle */}
                <circle
                  className="text-slate-100 dark:text-slate-800"
                  stroke="currentColor"
                  strokeWidth={strokeWidth}
                  fill="transparent"
                  r={radius}
                  cx="64"
                  cy="64"
                />
                {/* Foreground circle */}
                <circle
                  className="text-indigo-600 dark:text-indigo-500 progress-ring-circle"
                  stroke="currentColor"
                  strokeWidth={strokeWidth}
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  fill="transparent"
                  r={radius}
                  cx="64"
                  cy="64"
                />
              </svg>
              {/* Text inside the ring */}
              <div className="absolute flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {goalPercentage}%
                </span>
                <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
                  Today
                </span>
              </div>
            </div>

            {/* Headline and dynamic Goal adjusting */}
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                Daily Goal Progress
                {goalPercentage >= 100 && (
                  <Award className="h-5 w-5 text-amber-500 animate-bounce" />
                )}
              </h2>

              {isEditingGoal ? (
                <form onSubmit={handleSaveGoal} className="flex flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={goalInput}
                      onChange={(e) => setGoalInput(e.target.value)}
                      className="w-20 rounded-lg border border-slate-300 bg-white px-2 py-1 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-indigo-500"
                      autoFocus
                    />
                    <span className="text-xs text-slate-500 dark:text-slate-400">min</span>
                    <button
                      type="submit"
                      className="p-1 text-emerald-600 hover:text-emerald-500 rounded-md hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/30"
                      title="Save Goal"
                    >
                      <Check className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleCancelGoal}
                      className="p-1 text-rose-600 hover:text-rose-500 rounded-md hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/30"
                      title="Cancel"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  {goalError && (
                    <span className="text-xs font-medium text-rose-500 dark:text-rose-400">
                      {goalError}
                    </span>
                  )}
                </form>
              ) : (
                <div className="flex items-center gap-2">
                  <div className="text-sm text-slate-600 dark:text-slate-300">
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {formatDuration(totalMinutesToday)}
                    </span>
                    <span> of </span>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {formatDuration(dailyGoal)}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setGoalInput(dailyGoal.toString());
                      setIsEditingGoal(true);
                    }}
                    className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg dark:hover:text-slate-300 dark:hover:bg-slate-800/80"
                    title="Edit Daily Goal"
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              <p className="text-xs text-slate-500 dark:text-slate-400">
                {totalMinutesToday >= dailyGoal
                  ? 'Fantastic work! You reached your active goal for today.'
                  : `Only ${formatDuration(Math.max(dailyGoal - totalMinutesToday, 0))} left to reach your goal.`}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Highlights Grid */}
      <div className="grid grid-cols-3 gap-4">
        {/* Today's Duration Card */}
        <div className="rounded-xl border border-slate-200/60 bg-white p-4 dark:border-slate-800/60 dark:bg-slate-900 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">Active Time</span>
            <Clock className="h-4 w-4 text-indigo-500" />
          </div>
          <div className="mt-2">
            <div className="text-lg font-bold text-slate-900 dark:text-white truncate">
              {formatDuration(totalMinutesToday)}
            </div>
            <div className="text-[10px] text-slate-400 mt-0.5">Logged today</div>
          </div>
        </div>

        {/* Count Card */}
        <div className="rounded-xl border border-slate-200/60 bg-white p-4 dark:border-slate-800/60 dark:bg-slate-900 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">Activities</span>
            <Flame className="h-4 w-4 text-amber-500 animate-pulse" />
          </div>
          <div className="mt-2">
            <div className="text-lg font-bold text-slate-900 dark:text-white">
              {totalActivitiesCount}
            </div>
            <div className="text-[10px] text-slate-400 mt-0.5">Completed today</div>
          </div>
        </div>

        {/* Top Category Card */}
        <div className="rounded-xl border border-slate-200/60 bg-white p-4 dark:border-slate-800/60 dark:bg-slate-900 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-medium uppercase tracking-wider">Top Focus</span>
            {topCategoryToday ? (
              <span className={CATEGORIES[topCategoryToday as Category].textClass}>
                {getIcon(topCategoryToday as Category, 'h-4 w-4')}
              </span>
            ) : (
              <Clock className="h-4 w-4" />
            )}
          </div>
          <div className="mt-2">
            <div className="text-lg font-bold text-slate-900 dark:text-white truncate">
              {topCategoryToday || 'None'}
            </div>
            <div className="text-[10px] text-slate-400 mt-0.5">
              {topCategoryToday ? `${formatDuration(topCategoryMinutes)} today` : 'No activities logged'}
            </div>
          </div>
        </div>
      </div>

      {/* Category Progress Breakdown */}
      <div className="rounded-2xl border border-slate-200/60 bg-white p-6 dark:border-slate-800/60 dark:bg-slate-900 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">Category Breakdown</h3>
        <div className="space-y-3.5">
          {(Object.keys(CATEGORIES) as Category[]).map((categoryName) => {
            const config = CATEGORIES[categoryName];
            const minutes = categoryTotalsToday[categoryName] || 0;
            // Percent breakdown relative to total active time today (avoid division by zero)
            const percent = totalMinutesToday > 0 ? (minutes / totalMinutesToday) * 100 : 0;

            return (
              <div key={categoryName} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-medium">
                  <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <span className={config.textClass}>
                      {getIcon(categoryName, 'h-3.5 w-3.5')}
                    </span>
                    <span>{categoryName}</span>
                  </div>
                  <div className="text-slate-600 dark:text-slate-400">
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {minutes} min
                    </span>
                    {minutes > 0 && (
                      <span className="text-[10px] text-slate-400 ml-1">
                        ({Math.round(percent)}%)
                      </span>
                    )}
                  </div>
                </div>
                {/* Horizontal Progress Bar */}
                <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ease-out ${config.colorClass}`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
