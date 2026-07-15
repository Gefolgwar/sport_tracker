export type Category = 'Sport' | 'Work' | 'Study' | 'Leisure' | 'Health';

export interface Activity {
  id: string;
  title: string;
  category: Category;
  duration: number; // in minutes
  date: string; // YYYY-MM-DD
  createdAt: string; // ISO string
}

export interface CategoryConfig {
  label: string;
  colorClass: string; // Tailwind background color class
  textClass: string; // Tailwind text color class
  borderClass: string; // Tailwind border color class
  iconName: string; // Name for lucide icon selection
}
