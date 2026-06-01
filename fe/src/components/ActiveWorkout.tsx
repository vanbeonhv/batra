import React, { useState, useEffect, useRef } from "react";
import { ArrowLeft, Settings, HelpCircle, Pause, Play, SkipForward, SkipBack } from "lucide-react";
import { DayPlan, Exercise } from "../types";

interface ActiveWorkoutProps {
  day: DayPlan;
  exerciseIndex: number;
  initialCalories: number;
  onFinishExercise: (finalCalories: number) => void;
  onPrevExercise: () => void;
  onSkipExercise: () => void;
  onBack: () => void;
}

export default function ActiveWorkout({
  day,
  exerciseIndex,
  initialCalories,
  onFinishExercise,
  onPrevExercise,
  onSkipExercise,
  onBack,
}: ActiveWorkoutProps) {
  const selectedExs = day.exercises.filter(e => e.isSelected);
  const currentExercise = selectedExs[exerciseIndex] || selectedExs[0];
  const totalExercises = selectedExs.length;

  const [isPaused, setIsPaused] = useState(false);
  const [timeLeft, setTimeLeft] = useState(currentExercise.duration || 30);
  const [caloriesBurned, setCaloriesBurned] = useState(initialCalories);
  const [heartRate, setHeartRate] = useState(132);

  // Use refs to keep track of current states in the interval
  const isPausedRef = useRef(isPaused);
  isPausedRef.current = isPaused;

  const caloriesBurnedRef = useRef(caloriesBurned);
  caloriesBurnedRef.current = caloriesBurned;

  const currentExerciseRef = useRef(currentExercise);
  currentExerciseRef.current = currentExercise;

  // Exercise Timer counting down
  useEffect(() => {
    // Reset timer for new exercise
    setTimeLeft(currentExercise.duration || 30);
  }, [exerciseIndex, currentExercise]);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!isPausedRef.current) {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            // Trigger auto-complete / REST screen trigger
            setTimeout(() => {
              onFinishExercise(caloriesBurnedRef.current + (currentExerciseRef.current.reps || 10) * currentExerciseRef.current.caloriesFactor);
            }, 100);
            return 0;
          }
          return prev - 1;
        });

        // Slowly increment calories based on metabolic effort
        setCaloriesBurned(prev => prev + currentExerciseRef.current.caloriesFactor);

        // Heart rate fluctuations (athletic range 130 - 148 bpm)
        setHeartRate(prev => {
          const delta = Math.random() > 0.5 ? 1 : -1;
          const next = prev + delta;
          return Math.max(130, Math.min(148, next));
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [exerciseIndex, onFinishExercise]);

  const handlePauseToggle = () => {
    setIsPaused(prev => !prev);
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, "0");
    const secs = (seconds % 60).toString().padStart(2, "0");
    return `${mins}:${secs}`;
  };

  // Progress percentage of active timer
  const progressPercent =
    ((currentExercise.duration - timeLeft) / currentExercise.duration) * 100;

  return (
    <div className="flex flex-col items-center max-w-lg mx-auto h-screen justify-between overflow-hidden animate-fade-in pt-3 pb-8 px-4">
      {/* Top Segment Timeline (Workout Progression) */}
      <div className="w-full h-1 bg-surface-container-highest z-[60] flex gap-1 px-1 pt-1 mb-2">
        {Array.from({ length: totalExercises }).map((_, i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
              i < exerciseIndex
                ? "bg-tertiary-container"
                : i === exerciseIndex
                ? "bg-primary-container animate-pulse"
                : "bg-outline-variant"
            }`}
          />
        ))}
      </div>

      {/* Navigation Headers */}
      <header className="flex justify-between items-center w-full h-12 z-50 bg-background/80 px-2">
        <button
          onClick={onBack}
          className="active:scale-95 transition-transform flex items-center justify-center h-10 w-10 rounded-full bg-surface-container-high border border-outline-variant cursor-pointer text-primary hover:bg-surface-container"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex flex-col items-center">
          <span className="font-display font-bold text-base text-primary tracking-tight">
            {day.name}
          </span>
          <span className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest leading-none mt-1">
            EXERCISE {exerciseIndex + 1}/{totalExercises}
          </span>
        </div>
        <button className="active:scale-95 transition-transform flex items-center justify-center h-10 w-10 rounded-full bg-surface-container-high border border-outline-variant cursor-pointer text-primary hover:bg-surface-container">
          <Settings className="w-5 h-5" />
        </button>
      </header>

      {/* Demonstration Photo Container */}
      <div className="w-full relative group flex-shrink-0 mt-4 px-2">
        <div className="absolute inset-0 bg-primary-container/5 rounded-3xl active-glow transition-all duration-500"></div>
        <div className="relative rounded-3xl overflow-hidden border border-outline-variant bg-surface-container-low aspect-[4/3] shadow-2xl">
          <img
            src={currentExercise.image}
            alt="Exercise demonstration"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Exercise Info Content */}
      <div className="flex flex-col items-center text-center space-y-4 w-full mt-4">
        <div className="flex items-center gap-2 group cursor-pointer justify-center">
          <h1 className="font-display text-2xl font-extrabold text-on-background uppercase tracking-tight">
            {currentExercise.name}
          </h1>
          <HelpCircle className="w-5 h-5 text-on-surface-variant group-hover:text-primary transition-colors shrink-0" />
        </div>

        {/* Countdown Timer Graphic */}
        <div className="relative flex flex-col items-center w-full">
          <div
            className={`font-mono text-5xl font-bold tracking-tight text-primary-container transition-all duration-300 drop-shadow-[0_0_20px_rgba(0,240,255,0.2)] ${
              isPaused ? "opacity-50 scale-90 text-on-surface-variant" : ""
            }`}
          >
            {formatTimer(timeLeft)}
          </div>
          
          {/* Subtext info for reps */}
          {currentExercise.reps > 1 && (
            <p className="text-secondary text-xs font-semibold py-1">
              Thực hiện thêm: {currentExercise.reps} lần reps
            </p>
          )}

          {/* Slim progress bar */}
          <div className="w-32 h-1.5 bg-surface-container-highest mt-2 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary-container shadow-[0_0_10px_rgba(0,240,255,0.5)] transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Dynamic Statistics Grid */}
      <div className="grid grid-cols-2 gap-3 w-full px-2 mt-4">
        <div className="bg-surface-container border border-outline-variant p-3 rounded-2xl flex flex-col items-center justify-center">
          <span className="font-mono text-[10px] text-on-surface-variant uppercase mb-1">Calories</span>
          <span className="font-mono text-xl font-bold text-on-surface">
            {Math.ceil(caloriesBurned)}
          </span>
        </div>
        <div className="bg-surface-container border border-outline-variant p-3 rounded-2xl flex flex-col items-center justify-center">
          <span className="font-mono text-[10px] text-on-surface-variant uppercase mb-1">Nhịp tim</span>
          <span className="font-mono text-xl font-bold text-secondary animate-pulse-slow">
            {heartRate}
          </span>
        </div>
      </div>

      {/* Primary Control Buttons */}
      <div className="w-full flex items-center justify-center gap-6 mt-4 px-2">
        {/* Skip Previous */}
        <button
          onClick={onPrevExercise}
          disabled={exerciseIndex === 0}
          className={`w-14 h-14 rounded-full border-2 border-outline-variant flex items-center justify-center active:scale-90 transition-all hover:bg-surface-container-high group cursor-pointer ${
            exerciseIndex === 0 ? "opacity-30 pointer-events-none" : ""
          }`}
        >
          <SkipBack className="w-5 h-5 text-on-surface-variant group-hover:text-on-surface" />
        </button>

        {/* Main CTA (Pause / Play) */}
        <button
          onClick={handlePauseToggle}
          className={`flex-1 max-w-[240px] h-16 rounded-full flex items-center justify-center gap-3 font-display text-sm font-bold tracking-wider active:scale-95 transition-all shadow-[0_8px_20px_rgba(0,240,255,0.15)] cursor-pointer ${
            isPaused
              ? "bg-surface-container-highest text-on-surface"
              : "bg-primary-container text-on-primary"
          }`}
        >
          {isPaused ? <Play className="w-5 h-5 fill-current" /> : <Pause className="w-5 h-5 fill-current" />}
          <span>{isPaused ? "RESUME" : "PAUSE"}</span>
        </button>

        {/* Skip Next / Done */}
        <button
          onClick={onSkipExercise}
          className="w-14 h-14 rounded-full border-2 border-outline-variant flex items-center justify-center active:scale-90 transition-all hover:bg-surface-container-high group cursor-pointer"
        >
          <SkipForward className="w-5 h-5 text-on-surface-variant group-hover:text-on-surface" />
        </button>
      </div>
    </div>
  );
}
