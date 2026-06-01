import React, { useState } from "react";
import { Share2, CheckCircle, Smile, Frown, Sparkles, Trophy, Flame } from "lucide-react";
import { DayPlan } from "../types";

interface WorkoutFinishedProps {
  day: DayPlan;
  exerciseCount: number;
  finalCalories: number;
  onFinishWorkout: (feeling: string) => void;
}

export default function WorkoutFinished({
  day,
  exerciseCount,
  finalCalories,
  onFinishWorkout,
}: WorkoutFinishedProps) {
  const [selectedFeeling, setSelectedFeeling] = useState("just_right");

  const finishTimeMins = Math.ceil(exerciseCount * 2.5); // standard dynamic duration estimation

  const handleShare = () => {
    alert(`Tôi vừa hoàn thành buổi tập ${day.name} của mình trên ứng dụng Flow State, đốt cháy ${Math.ceil(finalCalories)} calo! Hãy luyện tập cùng tôi nhé!`);
  };

  return (
    <div className="flex flex-col h-screen max-h-screen bg-background text-on-background animate-fade-in max-w-lg mx-auto p-4 justify-between overflow-hidden">
      {/* Cinematic Hero Section of Workout Finished */}
      <section className="relative h-44 w-full overflow-hidden rounded-2xl border border-outline-variant/30 shrink-0">
        <img
          src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80"
          alt="Athlete sweat"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 hero-gradient"></div>
        <div className="absolute bottom-4 left-5 text-left">
          <h2 className="font-display text-3xl font-extrabold uppercase leading-none tracking-tighter text-white">
            WORKOUT<br />FINISHED!
          </h2>
        </div>
        
        {/* Share Button Overlay */}
        <div className="absolute top-4 right-4">
          <button
            onClick={handleShare}
            className="bg-surface-container-high/85 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-outline-variant hover:bg-surface-container-highest transition-all active:scale-95 cursor-pointer text-white"
          >
            <Share2 className="w-3.5 h-3.5 text-primary" />
            <span className="font-mono text-[9px] uppercase font-bold tracking-wider">Share</span>
          </button>
        </div>
      </section>

      {/* Day Details Metadata */}
      <section className="text-left py-2 px-1 shrink-0">
        <div className="flex justify-between items-end">
          <div>
            <h3 className="font-display text-lg font-bold uppercase text-primary tracking-tight">
              {day.name} HOÀN THÀNH!
            </h3>
            <p className="font-mono text-[10px] uppercase text-outline tracking-wider mt-0.5">
              Trung cấp • Hoạt động thể chất bùng nổ
            </p>
          </div>
        </div>

        {/* Workout Stats Bento Grid */}
        <div className="grid grid-cols-3 gap-2.5 mt-3">
          <div className="bg-surface-container rounded-xl p-3 border border-outline-variant flex flex-col items-center justify-center text-center">
            <span className="font-mono text-xl font-bold text-primary mb-0.5">{exerciseCount}</span>
            <span className="font-mono text-[9px] text-on-surface-variant uppercase tracking-wider">Exercises</span>
          </div>
          <div className="bg-surface-container rounded-xl p-3 border border-outline-variant flex flex-col items-center justify-center text-center">
            <span className="font-mono text-xl font-bold text-primary mb-0.5">{Math.ceil(finalCalories)}</span>
            <span className="font-mono text-[9px] text-on-surface-variant uppercase tracking-wider">Calories</span>
          </div>
          <div className="bg-surface-container rounded-xl p-3 border border-outline-variant flex flex-col items-center justify-center text-center">
            <span className="font-mono text-xl font-bold text-primary mb-0.5">{finishTimeMins}</span>
            <span className="font-mono text-[9px] text-on-surface-variant uppercase tracking-wider">Mins</span>
          </div>
        </div>
      </section>

      {/* User Feelings / Feedback Survey */}
      <section className="py-2 px-1 shrink-0">
        <h4 className="font-display text-sm font-bold mb-3 text-on-surface">Bạn cảm thấy buổi tập thế nào?</h4>
        <div className="flex gap-2.5">
          {/* Feel: Hard */}
          <button
            onClick={() => setSelectedFeeling("hard")}
            className={`flex-1 flex flex-col items-center gap-1.5 p-3 rounded-xl border transition-all active:scale-95 group cursor-pointer ${
              selectedFeeling === "hard"
                ? "bg-error-container/20 border-error/40"
                : "bg-surface-container border-outline-variant hover:bg-surface-container-high"
            }`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
              selectedFeeling === "hard" ? "bg-error-container text-on-error-container" : "bg-surface-variant text-on-surface-variant"
            }`}>
              <Frown className="w-5 h-5" />
            </div>
            <span className={`font-mono text-[9px] uppercase font-semibold ${
              selectedFeeling === "hard" ? "text-error font-bold" : "text-on-surface-variant"
            }`}>Quá mệt</span>
          </button>

          {/* Feel: Just Right */}
          <button
            onClick={() => setSelectedFeeling("just_right")}
            className={`flex-1 flex flex-col items-center gap-1.5 p-3 rounded-xl border transition-all active:scale-95 group cursor-pointer ${
              selectedFeeling === "just_right"
                ? "bg-primary-container/20 border-primary-container/40 animate-pulse"
                : "bg-surface-container border-outline-variant hover:bg-surface-container-high"
            }`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
              selectedFeeling === "just_right" ? "bg-primary-container text-on-primary-container" : "bg-surface-variant text-on-surface-variant"
            }`}>
              <Sparkles className="w-5 h-5" />
            </div>
            <span className={`font-mono text-[9px] uppercase font-semibold ${
              selectedFeeling === "just_right" ? "text-primary-container font-bold" : "text-on-surface-variant"
            }`}>Vừa đủ</span>
          </button>

          {/* Feel: Easy */}
          <button
            onClick={() => setSelectedFeeling("easy")}
            className={`flex-1 flex flex-col items-center gap-1.5 p-3 rounded-xl border transition-all active:scale-95 group cursor-pointer ${
              selectedFeeling === "easy"
                ? "bg-tertiary-container/20 border-tertiary-container/40"
                : "bg-surface-container border-outline-variant hover:bg-surface-container-high"
            }`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
              selectedFeeling === "easy" ? "bg-tertiary-container text-on-tertiary-container" : "bg-surface-variant text-on-surface-variant"
            }`}>
              <Smile className="w-5 h-5" />
            </div>
            <span className={`font-mono text-[9px] uppercase font-semibold ${
              selectedFeeling === "easy" ? "text-tertiary-container font-bold" : "text-on-surface-variant"
            }`}>Quá nhẹ</span>
          </button>
        </div>
      </section>

      {/* Completed CTA Button */}
      <div className="px-1 py-2 shrink-0">
        <button
          onClick={() => onFinishWorkout(selectedFeeling)}
          className="w-full h-14 bg-primary-container text-on-primary font-display font-black text-sm rounded-xl active:scale-[0.98] transition-transform flex items-center justify-center gap-2 glow-primary shadow-lg shadow-primary/20 cursor-pointer hover:brightness-110"
        >
          Hoàn thành giáo án
          <CheckCircle className="w-5 h-5 ml-1 stroke-[2.5px]" />
        </button>
      </div>
    </div>
  );
}
