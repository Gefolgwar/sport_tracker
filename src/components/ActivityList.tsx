import { useState } from 'react';
import { Activity, Category } from '../types';
import { CATEGORIES } from '../constants/categories';
import {
  Search,
  Trash2,
  Calendar,
  Dumbbell,
  Briefcase,
  BookOpen,
  Smile,
  Heart,
  Clock,
  Inbox,
  Filter
} from 'lucide-react';

interface ActivityListProps {
  activities: Activity[];
  onDeleteActivity: (id: string) => void;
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

export default function ActivityList({ activities, onDeleteActivity }: ActivityListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [deletingIds, setDeletingIds] = useState<string[]>([]);

  // Format active time (e.g. 75 -> 1h 15m)
  const formatDuration = (mins: number) => {
    const hrs = Math.floor(mins / 60);
    const remainingMins = mins % 60;
    if (hrs > 0) {
      return remainingMins > 0 ? `${hrs}h ${remainingMins}m` : `${hrs}h`;
    }
    return `${remainingMins} min`;
  };

  // Format date header nicely
  const formatGroupDate = (dateString: string) => {
    const today = new Date().toLocaleDateString('sv');
    const yesterday = new Date(Date.now() - 86400000).toLocaleDateString('sv');

    if (dateString === today) return 'Today';
    if (dateString === yesterday) return 'Yesterday';

    const parsed = new Date(dateString + 'T00:00:00');
    return parsed.toLocaleDateString(undefined, {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  // Filter activities
  const filteredActivities = activities.filter((act) => {
    const matchesSearch = act.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || act.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Group by date (activities are already sorted or we sort them now)
  // Let's sort activities chronologically: latest dates first, and latest createdAt inside the same date first
  const sortedActivities = [...filteredActivities].sort((a, b) => {
    if (a.date !== b.date) {
      return b.date.localeCompare(a.date); // Descending date
    }
    return b.createdAt.localeCompare(a.createdAt); // Descending creation time
  });

  const groupedActivities = sortedActivities.reduce((acc, act) => {
    if (!acc[act.date]) {
      acc[act.date] = [];
    }
    acc[act.date].push(act);
    return acc;
  }, {} as Record<string, Activity[]>);

  const handleDelete = (id: string) => {
    setDeletingIds((prev) => [...prev, id]);
    setTimeout(() => {
      onDeleteActivity(id);
      setDeletingIds((prev) => prev.filter((dId) => dId !== id));
    }, 300); // 300ms transition duration
  };

  return (
    <div className="space-y-6">
      {/* Search and Filters Card */}
      <div className="rounded-2xl border border-slate-200/60 bg-white p-5 dark:border-slate-800/60 dark:bg-slate-900 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Calendar className="h-4.5 w-4.5 text-indigo-500" />
            Activity History
          </h2>

          {/* Search bar */}
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search activities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 focus:bg-white text-slate-900 pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:bg-slate-900 dark:focus:bg-slate-950 dark:text-white transition-all"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar -mx-2 px-2">
          <div className="flex items-center gap-1.5 shrink-0 text-slate-400 dark:text-slate-500 text-xs font-semibold mr-1">
            <Filter className="h-3.5 w-3.5" />
            <span>Filter:</span>
          </div>

          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide border transition-all shrink-0 ${
              selectedCategory === 'All'
                ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/80'
            }`}
          >
            All
          </button>

          {(Object.keys(CATEGORIES) as Category[]).map((catName) => {
            const config = CATEGORIES[catName];
            const isSelected = selectedCategory === catName;
            return (
              <button
                key={catName}
                onClick={() => setSelectedCategory(catName)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide border transition-all shrink-0 flex items-center gap-1.5 ${
                  isSelected
                    ? `${config.colorClass} border-transparent text-white shadow-sm font-bold`
                    : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/80'
                }`}
              >
                <span className={isSelected ? 'text-white' : config.textClass}>
                  {getIcon(catName, 'h-3.5 w-3.5')}
                </span>
                {catName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grouped Activities List */}
      <div className="space-y-6">
        {Object.keys(groupedActivities).length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 p-12 text-center flex flex-col items-center justify-center space-y-3">
            <div className="rounded-2xl bg-slate-100 p-4 text-slate-400 dark:bg-slate-900 dark:text-slate-500">
              <Inbox className="h-8 w-8" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                No activities found
              </h3>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 max-w-xs mx-auto">
                {activities.length === 0
                  ? "Get started by adding your first logged activity using the form."
                  : "No logged items match your current search queries or filters."}
              </p>
            </div>
          </div>
        ) : (
          Object.entries(groupedActivities).map(([dateStr, items]) => (
            <div key={dateStr} className="space-y-2.5">
              {/* Group Header */}
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 pl-1">
                {formatGroupDate(dateStr)}
              </h3>

              {/* Group Items */}
              <div className="space-y-2">
                {items.map((act) => {
                  const config = CATEGORIES[act.category];
                  const isDeleting = deletingIds.includes(act.id);

                  return (
                    <div
                      key={act.id}
                      className={`group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md transition-all duration-300 dark:border-slate-800 dark:bg-slate-900/40 ${
                        isDeleting
                          ? 'opacity-0 -translate-x-8 max-h-0 py-0 my-0 border-transparent overflow-hidden'
                          : 'opacity-100 max-h-24'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        {/* Category Icon Wrapper */}
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-600 dark:bg-slate-900/80 ${config.textClass}`}
                        >
                          {getIcon(act.category, 'h-5 w-5')}
                        </div>

                        {/* Title & Info */}
                        <div className="min-w-0">
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                            {act.title}
                          </h4>
                          <div className="flex items-center gap-2 mt-0.5 text-xs text-slate-400 dark:text-slate-500">
                            <span className="flex items-center gap-1 font-semibold text-slate-500 dark:text-slate-400">
                              <Clock className="h-3.5 w-3.5" />
                              {formatDuration(act.duration)}
                            </span>
                            <span>•</span>
                            <span className="text-[10px] uppercase font-bold tracking-wider">
                              {act.category}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Delete action */}
                      <button
                        onClick={() => handleDelete(act.id)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/20 dark:hover:text-rose-400 focus:outline-none opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
                        title="Delete Activity"
                      >
                        <Trash2 className="h-4.5 w-4.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
