export type UrgencyLevel = 'low' | 'medium' | 'high' | 'urgent';

export type TaskCategory = 
  | 'errands'
  | 'delivery'
  | 'moving'
  | 'tech'
  | 'cleaning'
  | 'pets'
  | 'other';

export type TaskStatus = 'open' | 'accepted' | 'in_progress' | 'completed';

export interface HelpRequest {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  urgency: UrgencyLevel;
  deadline?: string;
  reward?: number;
  location: {
    lat: number;
    lng: number;
    address: string;
    distance?: number;
  };
  status: TaskStatus;
  seekerId: string;
  seekerName: string;
  seekerAvatar?: string;
  helperId?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  phone?: string;
  rating: number;
  tasksCompleted: number;
  tasksPosted: number;
  joinedAt: string;
}

export interface Profile {
  id: string;
  user_id: string;
  name: string;
  email: string | null;
  phone: string | null;
  avatar_url: string | null;
  bio: string | null;
  location_lat: number | null;
  location_lng: number | null;
  rating: number;
  tasks_completed: number;
  tasks_requested: number;
  created_at: string;
  updated_at: string;
}

export type UserRole = 'seeker' | 'helper';

export const CATEGORY_ICONS: Record<TaskCategory, string> = {
  errands: 'cart-outline',
  delivery: 'cube-outline',
  moving: 'home-outline',
  tech: 'laptop-outline',
  cleaning: 'sparkles-outline',
  pets: 'paw-outline',
  other: 'ellipsis-horizontal-circle-outline',
};

export const CATEGORY_LABELS: Record<TaskCategory, string> = {
  errands: 'Errands',
  delivery: 'Delivery',
  moving: 'Moving Help',
  tech: 'Tech Support',
  cleaning: 'Cleaning',
  pets: 'Pet Care',
  other: 'Other',
};

export const URGENCY_CONFIG: Record<UrgencyLevel, { label: string; color: string }> = {
  low: { label: 'Low', color: '#94A3B8' },
  medium: { label: 'Medium', color: '#8B5CF6' },
  high: { label: 'High', color: '#F59E0B' },
  urgent: { label: 'Urgent', color: '#EF4444' },
};
