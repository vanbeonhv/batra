import React from "react";
import { Bolt, Flame, Flag, Coffee, ChevronRight, CheckCircle2 } from "lucide-react";
import { DayPlan } from "../types";

interface DaySelectorProps {
  days: DayPlan[];
  selectedExercisesCount: number;
  onSelectDay: (dayId: number) => void;
}

export default function DaySelector({ days, selectedExercisesCount, onSelectDay }: DaySelectorProps) {
  // Count how many days have been completed
  const completedCount = days.filter(d => d.isCompleted).length;

  return (
    <div className="space-y-6 pb-24">
      {/* Featured Pro Banner Card */}
      <div className="relative overflow-hidden rounded-2xl h-48 group active:scale-[0.98] transition-all duration-300">
        <img
          src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=800&q=80"
          alt="Intermediate Plan"
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
        
        {/* Pro Badge */}
        <div className="absolute top-4 left-4 flex items-center gap-1 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
          <Bolt className="w-3.5 h-3.5 text-secondary-fixed-dim fill-secondary-fixed-dim" />
          <span className="font-mono text-[10px] text-white uppercase tracking-wider font-semibold">Pro</span>
        </div>

        {/* Plan Stats Info */}
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="font-display text-2xl font-bold text-white mb-1">Trung cấp</h3>
          <div className="flex items-center gap-3 text-white/80 text-sm">
            <div className="flex items-center gap-0.5 text-secondary">
              <Flame className="w-4 h-4 fill-secondary text-secondary" />
              <Flame className="w-4 h-4 fill-secondary text-secondary" />
              <Flame className="w-4 h-4 text-white/30" />
            </div>
            <span>10-20 phút</span>
          </div>
          <p className="text-white/60 text-xs mt-2">Còn 30 ngày</p>
        </div>
      </div>

      {/* Week & Progress Indicator Header */}
      <div className="flex justify-between items-center mt-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-surface-container-highest flex items-center justify-center">
            <Flag className="w-5 h-5 text-primary-fixed-dim fill-primary-fixed-dim" />
          </div>
          <h2 className="font-display font-medium text-lg text-on-background uppercase tracking-wider">TUẦN 1</h2>
        </div>
        <span className="font-mono text-on-surface-variant font-bold">
          {completedCount}/7
        </span>
      </div>

      {/* Day List */}
      <div className="flex flex-col gap-3">
        {days.map((day, idx) => {
          // A day is active / ready to start if it is dynamic:
          // In Screen 2, Day 1 is in active state (colored highlight teal, with a prominent "Bắt đầu" button).
          // Let's make Day 1 and subsequent days active if preceding days are complete, or simply let the user click on any valid training day.
          const isFirstUncompleted = day.id === 1 || days[idx - 1]?.isCompleted;
          const isActiveVisual = isFirstUncompleted && !day.isCompleted && !day.isRestDay;

          return (
            <div
              key={day.id}
              onClick={() => !day.isRestDay && onSelectDay(day.id)}
              className={`rounded-2xl p-5 flex justify-between items-center transition-all duration-300 ${
                day.isCompleted
                  ? "bg-surface-container/60 border border-emerald-500/20 opacity-80 cursor-pointer"
                  : isActiveVisual
                  ? "bg-primary-container text-on-primary shadow-lg shadow-primary-container/20 active-glow border border-primary-fixed-dim active:scale-[0.98] cursor-pointer"
                  : "bg-surface-container border border-outline-variant/10 active:scale-[0.98] cursor-pointer"
              }`}
            >
              <div className="flex flex-col">
                <span
                  className={`font-display text-lg font-bold ${
                    day.isCompleted ? "line-through text-on-surface-variant" : "text-current"
                  }`}
                >
                  {day.name}
                </span>
                <span
                  className={`font-body text-sm ${
                    isActiveVisual ? "text-on-primary/80" : "text-on-surface-variant"
                  }`}
                >
                  {day.isRestDay ? "Ngày nghỉ" : `${selectedExercisesCount} bài tập`}
                </span>
              </div>

              {/* End Icon or Button depending on state */}
              {day.isCompleted ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-400 fill-emerald-900/20" />
              ) : day.isRestDay ? (
                <Coffee className="w-7 h-7 text-outline/40" />
              ) : isActiveVisual ? (
                <button className="bg-on-primary text-primary-container font-sans font-bold px-8 py-2 rounded-full hover:brightness-110 active:scale-95 transition-all shadow-md cursor-pointer">
                  Bắt đầu
                </button>
              ) : (
                <ChevronRight className="w-5 h-5 text-outline/40" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
