import React, { useState } from "react";
import { Dumbbell, Accessibility, Clock, Zap, Flame, TrendingUp, Check, Save } from "lucide-react";
import { Exercise } from "../types";

export const getExerciseIcon = (iconName: string, className = "w-6 h-6 text-outline") => {
  switch (iconName) {
    case "Dumbbell": return <Dumbbell className={className} />;
    case "Accessibility": return <Accessibility className={className} />;
    case "Clock": return <Clock className={className} />;
    case "Zap": return <Zap className={className} />;
    case "Flame": return <Flame className={className} />;
    case "TrendingUp": return <TrendingUp className={className} />;
    default: return <Dumbbell className={className} />;
  }
};

interface ScheduleCreatorProps {
  initialExercises: Exercise[];
  onSave: (customizedExercises: Exercise[]) => void;
}

export default function ScheduleCreator({ initialExercises, onSave }: ScheduleCreatorProps) {
  const [exercises, setExercises] = useState<Exercise[]>(
    initialExercises.map(ex => ({ ...ex }))
  );

  const toggleExercise = (id: string) => {
    setExercises(prev =>
      prev.map(ex => (ex.id === id ? { ...ex, isSelected: !ex.isSelected } : ex))
    );
  };

  const handleInputChange = (id: string, field: "reps" | "duration", value: number) => {
    setExercises(prev =>
      prev.map(ex => (ex.id === id ? { ...ex, [field]: isNaN(value) ? 0 : value } : ex))
    );
  };

  const handleSave = () => {
    // Only save if at least one exercise is selected
    const selected = exercises.filter(ex => ex.isSelected);
    if (selected.length === 0) {
      alert("Vui lòng chọn ít nhất một bài tập cho lịch tập của bạn!");
      return;
    }
    onSave(exercises);
  };

  return (
    <div className="space-y-6">
      {/* Instructional Header */}
      <div>
        <p className="text-on-surface-variant font-body-md">
          Chọn các bài tập và thiết lập thông số để tạo lịch tập cá nhân của bạn.
        </p>
      </div>

      {/* Exercise List */}
      <div className="flex flex-col gap-3 pb-24">
        {exercises.map(ex => (
          <div
            key={ex.id}
            id={`item-${ex.id}`}
            className={`exercise-item bg-surface-container rounded-xl border p-4 transition-all duration-300 ${
              ex.isSelected ? "exercise-card-active border-primary-fixed-dim" : "border-outline-variant"
            }`}
          >
            {/* Exercise Checkbox and Name */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <input
                    id={`check-${ex.id}`}
                    type="checkbox"
                    checked={ex.isSelected}
                    onChange={() => toggleExercise(ex.id)}
                    className="peer hidden"
                  />
                  <label
                    htmlFor={`check-${ex.id}`}
                    className={`w-6 h-6 border-2 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                      ex.isSelected
                        ? "bg-primary-container border-primary-container text-on-primary-container"
                        : "border-outline text-transparent"
                    }`}
                  >
                    <Check className="w-4 h-4 stroke-[3px]" />
                  </label>
                </div>
                <h3 className="font-display font-bold text-lg text-on-surface">{ex.name}</h3>
              </div>
              {getExerciseIcon(ex.icon, ex.isSelected ? "w-6 h-6 text-primary-fixed-dim active-glow" : "w-6 h-6 text-outline")}
            </div>

            {/* Inputs Grid */}
            <div
              className={`grid grid-cols-2 gap-3 transition-all duration-300 ${
                ex.isSelected ? "opacity-100" : "opacity-40 pointer-events-none"
              }`}
            >
              {/* Reps input */}
              <div className="flex flex-col gap-1">
                <label className="font-mono text-[10px] text-outline uppercase tracking-wider">
                  Số Rep
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={ex.reps || ""}
                    onChange={e => handleInputChange(ex.id, "reps", parseInt(e.target.value))}
                    className="w-full h-12 bg-surface-dim border border-outline-variant rounded-lg px-4 font-mono text-primary-fixed-dim focus:ring-2 focus:ring-primary-container focus:outline-none transition-all"
                    placeholder="0"
                    min="0"
                    disabled={!ex.isSelected}
                  />
                </div>
              </div>

              {/* Duration input */}
              <div className="flex flex-col gap-1">
                <label className="font-mono text-[10px] text-outline uppercase tracking-wider">
                  Thời gian (giây)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={ex.duration || ""}
                    onChange={e => handleInputChange(ex.id, "duration", parseInt(e.target.value))}
                    className="w-full h-12 bg-surface-dim border border-outline-variant rounded-lg px-4 font-mono text-primary-fixed-dim focus:ring-2 focus:ring-primary-container focus:outline-none transition-all"
                    placeholder="0"
                    min="0"
                    disabled={!ex.isSelected}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* FAB Custom Save Button */}
      <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-[calc(100%-40px)] max-w-md z-40 bg-gradient-to-t from-background via-background/80 to-transparent pt-4 pb-2">
        <button
          onClick={handleSave}
          className="w-full h-14 bg-primary-container text-on-primary font-display text-lg font-bold rounded-xl flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,240,255,0.3)] active:scale-95 transition-all cursor-pointer"
        >
          <Save className="w-5 h-5" />
          Lưu Lịch Tập
        </button>
      </div>
    </div>
  );
}
