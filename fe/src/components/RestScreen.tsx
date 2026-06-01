import React, { useState, useEffect } from "react";
import { Play, Plus, SkipForward, ArrowLeft, Settings, HelpCircle } from "lucide-react";
import { Exercise } from "../types";

interface RestScreenProps {
  nextExercise: Exercise;
  nextIndex: number;
  totalExercises: number;
  onSkipRest: () => void;
  onBackToWorkout: () => void;
}

export default function RestScreen({
  nextExercise,
  nextIndex,
  totalExercises,
  onSkipRest,
  onBackToWorkout,
}: RestScreenProps) {
  const [restTimeLeft, setRestTimeLeft] = useState(20); // standard 20s rest limit

  useEffect(() => {
    const timer = setInterval(() => {
      setRestTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          // automatically trigger skip rest when complete
          setTimeout(() => {
            onSkipRest();
          }, 100);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onSkipRest]);

  const handleAdd20Seconds = () => {
    setRestTimeLeft(prev => prev + 20);
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, "0");
    const secs = (seconds % 60).toString().padStart(2, "0");
    return `${mins}:${secs}`;
  };

  return (
    <div className="flex flex-col h-screen justify-between relative overflow-hidden animate-fade-in max-w-lg mx-auto bg-background selection:bg-teal-500 selection:text-white pt-3 pb-8 px-4">
      
      {/* Top Header - Simplified */}
      <header className="flex justify-between items-center w-full px-4 h-16 bg-transparent shrink-0">
        <div className="flex items-center gap-2">
          <button
            onClick={onBackToWorkout}
            className="text-primary hover:opacity-80 active:scale-95 transition-transform cursor-pointer"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <span className="font-display font-medium text-lg text-primary">Nghỉ ngơi</span>
        </div>
        <Settings className="w-6 h-6 text-on-surface-variant hover:opacity-80 cursor-pointer" />
      </header>

      {/* Main Rest Timer Screen Canvas (Deep Space Styled Background) */}
      <main className="flex-1 bg-surface-container-low flex flex-col justify-center items-center rounded-2xl py-8 px-6 mx-2 border border-outline-variant/30 relative overflow-hidden">
        {/* Background glow flares using primary electric blue */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/[0.04] blur-2xl rounded-full" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary-container/10 blur-2xl rounded-full" />

        <div className="flex flex-col items-center justify-center gap-6 animate-pulse-slow">
          <h2 className="font-display font-extrabold text-4xl text-on-surface tracking-[0.2em] mb-1 drop-shadow-md">
            REST
          </h2>
          
          <div className="font-display text-8xl font-extrabold leading-none tracking-tighter drop-shadow-2xl text-primary-container font-mono">
            {formatTimer(restTimeLeft)}
          </div>

          {/* Modifier buttons */}
          <div className="flex gap-4 w-full mt-4 max-w-xs justify-center">
            {/* Add 20 seconds - Secondary Ghost Style */}
            <button
              onClick={handleAdd20Seconds}
              className="flex-1 h-14 rounded-xl border-2 border-outline-variant text-on-surface font-display font-bold hover:bg-surface-container-high active:scale-95 transition-all flex items-center justify-center gap-1 cursor-pointer bg-transparent"
            >
              <Plus className="w-5 h-5" />
              +20s
            </button>

            {/* Skip Immediately - Primary Solid Electric Blue with Black Text */}
            <button
              onClick={onSkipRest}
              className="flex-1 h-14 rounded-xl bg-primary-container text-on-primary-container font-display font-black shadow-lg shadow-primary-container/20 hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-1 cursor-pointer"
            >
              Skip
              <SkipForward className="w-5 h-5 fill-current" />
            </button>
          </div>
        </div>
      </main>

      {/* Next Exercise Preview (Bento-style bottom drawer) */}
      <section className="bg-surface-container-lowest rounded-t-[32px] p-6 shadow-[0_-8px_30px_rgb(0,0,0,0.3)] border-t border-outline-variant/30 mt-6 mx-2">
        <div className="flex justify-between items-end mb-4 text-left">
          <div>
            <p className="font-mono text-[10px] text-on-surface-variant uppercase tracking-widest mb-1">
              Bài tiếp theo {nextIndex + 1}/{totalExercises}
            </p>
            <div className="flex items-center gap-2">
              <h3 className="font-display text-xl font-bold text-primary tracking-tight uppercase">
                {nextExercise.name}
              </h3>
              <HelpCircle className="w-4 h-4 text-on-surface-variant cursor-pointer" />
            </div>
          </div>
          <div className="font-mono text-4xl font-bold text-primary-container">
            {nextExercise.id === "planks" || nextExercise.id === "mountainclimber" || nextExercise.id === "highstepping"
              ? `${nextExercise.duration}s`
              : `x${nextExercise.reps}`}
          </div>
        </div>

        {/* Video/Image Preview Card with Form Guide indicator overlay */}
        <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-surface-container-highest border border-outline-variant/10 group cursor-pointer">
          <img
            src={nextExercise.image}
            alt="Squat preview"
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
          
          <div className="absolute bottom-4 left-4 flex items-center gap-2">
            <div className="w-1 h-8 bg-primary-container rounded-full animate-bounce"></div>
            <span className="font-sans text-xs text-white font-semibold">Perfect Form Guide</span>
          </div>

          {/* Central Play Badge symbol */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-14 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center border border-primary/40 group-hover:scale-115 transition-transform duration-300">
              <Play className="w-7 h-7 text-primary fill-primary ml-1" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
