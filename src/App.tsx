import { useEffect } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Activity, Category } from './types';
import Dashboard from './components/Dashboard';
import ActivityForm from './components/ActivityForm';
import ActivityList from './components/ActivityList';
import { Sun, Moon, Sparkles } from 'lucide-react';

export default function App() {
  const [activities, setActivities] = useLocalStorage<Activity[]>('sport_tracker_activities', []);
  const [dailyGoal, setDailyGoal] = useLocalStorage<number>('sport_tracker_daily_goal', 120);
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('sport_tracker_theme', 'light');

  // Handle setting theme on HTML tag
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const handleAddActivity = (title: string, category: Category, duration: number, date: string) => {
    const newActivity: Activity = {
      id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 9),
      title,
      category,
      duration,
      date,
      createdAt: new Date().toISOString(),
    };
    setActivities((prev) => [newActivity, ...prev]);
  };

  const handleDeleteActivity = (id: string) => {
    setActivities((prev) => prev.filter((act) => act.id !== id));
  };

  // Get current local date in YYYY-MM-DD format
  const todayString = new Date().toLocaleDateString('sv'); // 'sv' locale outputs YYYY-MM-DD format directly

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-200 transition-colors duration-300">
      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/80">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-600/20">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">Antigravity Tracker</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">Track daily progress beautifully</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-900 px-3 py-1 rounded-full border border-slate-200/50 dark:border-slate-800/50">
              {todayString}
            </span>
            <button
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left panel: Dashboard and Form */}
          <div className="space-y-8 lg:col-span-5">
            <Dashboard activities={activities} dailyGoal={dailyGoal} onUpdateGoal={setDailyGoal} />
            <ActivityForm onAddActivity={handleAddActivity} />
          </div>

          {/* Right panel: History */}
          <div className="lg:col-span-7">
            <ActivityList activities={activities} onDeleteActivity={handleDeleteActivity} />
          </div>
        </div>
      </main>
    </div>
  );
}
