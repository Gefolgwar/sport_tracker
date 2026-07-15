import { Category, CategoryConfig } from '../types';

export const CATEGORIES: Record<Category, CategoryConfig> = {
  Sport: {
    label: 'Sport',
    colorClass: 'bg-emerald-500',
    textClass: 'text-emerald-500 dark:text-emerald-400',
    borderClass: 'border-emerald-200 dark:border-emerald-800/50',
    iconName: 'Dumbbell',
  },
  Work: {
    label: 'Work',
    colorClass: 'bg-indigo-500',
    textClass: 'text-indigo-500 dark:text-indigo-400',
    borderClass: 'border-indigo-200 dark:border-indigo-800/50',
    iconName: 'Briefcase',
  },
  Study: {
    label: 'Study',
    colorClass: 'bg-violet-500',
    textClass: 'text-violet-500 dark:text-violet-400',
    borderClass: 'border-violet-200 dark:border-violet-800/50',
    iconName: 'BookOpen',
  },
  Leisure: {
    label: 'Leisure',
    colorClass: 'bg-amber-500',
    textClass: 'text-amber-500 dark:text-amber-400',
    borderClass: 'border-amber-200 dark:border-amber-800/50',
    iconName: 'Smile',
  },
  Health: {
    label: 'Health',
    colorClass: 'bg-rose-500',
    textClass: 'text-rose-500 dark:text-rose-400',
    borderClass: 'border-rose-200 dark:border-rose-800/50',
    iconName: 'Heart',
  },
};
