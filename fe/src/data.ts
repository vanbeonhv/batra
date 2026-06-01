import { Exercise, DayPlan, UserStats } from "./types";

export const INITIAL_EXERCISES: Exercise[] = [
  {
    id: "pushups",
    name: "Push ups",
    icon: "Dumbbell",
    reps: 15,
    duration: 30,
    isSelected: true,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=400&q=80",
    caloriesFactor: 0.4,
  },
  {
    id: "squats",
    name: "Squats",
    icon: "Accessibility",
    reps: 20,
    duration: 40,
    isSelected: true,
    image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=400&q=80",
    caloriesFactor: 0.35,
  },
  {
    id: "planks",
    name: "Planks",
    icon: "Clock",
    reps: 1,
    duration: 60,
    isSelected: true,
    image: "https://images.unsplash.com/photo-1566241477600-ac026ad43874?auto=format&fit=crop&w=400&q=80",
    caloriesFactor: 0.25,
  },
  {
    id: "jumpingjacks",
    name: "Jumping Jacks",
    icon: "Zap",
    reps: 25,
    duration: 30,
    isSelected: true,
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=400&q=80",
    caloriesFactor: 0.5,
  },
  {
    id: "mountainclimber",
    name: "Mountain Climber",
    icon: "Flame",
    reps: 30,
    duration: 30,
    isSelected: true,
    image: "https://images.unsplash.com/photo-1434608519344-49d77a699e1d?auto=format&fit=crop&w=400&q=80",
    caloriesFactor: 0.45,
  },
  {
    id: "highstepping",
    name: "High Stepping",
    icon: "TrendingUp",
    reps: 20,
    duration: 30,
    isSelected: true,
    image: "https://images.unsplash.com/photo-1502904585520-faf4d7c94f16?auto=format&fit=crop&w=400&q=80",
    caloriesFactor: 0.4,
  }
];

export const INITIAL_DAYS: DayPlan[] = [
  {
    id: 1,
    name: "Ngày 1",
    exercises: [], // will be set dynamically based on user customization
    isCompleted: false,
    isRestDay: false,
  },
  {
    id: 2,
    name: "Ngày 2",
    exercises: [],
    isCompleted: false,
    isRestDay: false,
  },
  {
    id: 3,
    name: "Ngày 3",
    exercises: [],
    isCompleted: false,
    isRestDay: false,
  },
  {
    id: 4,
    name: "Ngày 4",
    exercises: [],
    isCompleted: false,
    isRestDay: true, // Rest day as indicated in Screen 2: "Ngày nghỉ" with coffee cup icon
  },
  {
    id: 5,
    name: "Ngày 5",
    exercises: [],
    isCompleted: false,
    isRestDay: false,
  },
  {
    id: 6,
    name: "Ngày 6",
    exercises: [],
    isCompleted: false,
    isRestDay: false,
  },
  {
    id: 7,
    name: "Ngày 7",
    exercises: [],
    isCompleted: false,
    isRestDay: false,
  }
];

export const INITIAL_USER_STATS: UserStats = {
  name: "Minh Anh",
  level: "Cấp độ 12 • Chiến binh",
  streak: 14,
  totalWorkouts: 128,
  totalCalories: 42500, // 42.5k
  targetWeight: 70.0,
  currentWeight: 74.5,
  weightHistory: [
    { id: "1", date: "Hôm nay", weight: 74.5 },
    { id: "2", date: "12 Th05", weight: 74.8 },
    { id: "3", date: "10 Th05", weight: 75.2 },
    { id: "4", date: "08 Th05", weight: 75.5 }
  ]
};
