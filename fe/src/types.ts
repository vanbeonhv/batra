export interface Exercise {
  id: string;
  name: string;
  icon: string; // lucide icon name
  reps: number;
  duration: number; // in seconds
  isSelected: boolean;
  image: string; // placeholder image URL
  caloriesFactor: number; // cal per rep/sec
}

export interface DayPlan {
  id: number;
  name: string;
  exercises: Exercise[];
  isCompleted: boolean;
  isRestDay: boolean;
}

export interface WeightRecord {
  id: string;
  date: string;
  weight: number;
}

export interface UserStats {
  name: string;
  level: string;
  streak: number;
  totalWorkouts: number;
  totalCalories: number;
  targetWeight: number;
  currentWeight: number;
  weightHistory: WeightRecord[];
}
