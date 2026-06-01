import React, { useState } from "react";
import { ArrowLeft, Settings, Clock, RefreshCw, Zap, Volume2, HelpCircle } from "lucide-react";
import { DayPlan, Exercise } from "../types";

interface DayDetailProps {
  day: DayPlan;
  onBack: () => void;
  onStartWorkout: () => void;
}

export default function DayDetail({ day, onBack, onStartWorkout }: DayDetailProps) {
  const [showFullDesc, setShowFullDesc] = useState(false);

  // Dynamically calculate estimated stats based on exercise selection
  const selectedExs = day.exercises.filter(e => e.isSelected);
  const exerciseCount = selectedExs.length;

  // Simple estimations based on user customization
  const totalReps = selectedExs.reduce((sum, e) => sum + (e.reps || 0), 0);
  const totalDurationSecs = selectedExs.reduce((sum, e) => sum + (e.duration || 0), 0);
  
  const estimatedTimeMins = Math.ceil((totalDurationSecs + (exerciseCount - 1) * 20) / 60) || 10; 
  const estimatedCalories = Math.ceil(
    selectedExs.reduce((sum, e) => {
      // 1 calorie per rep or 0.2 per second as a general estimate factor
      const repsContribution = e.reps * e.caloriesFactor * 1.5;
      const durationContribution = e.duration * e.caloriesFactor * 0.8;
      return sum + repsContribution + durationContribution;
    }, 0)
  ) || 135;

  return (
    <div className="space-y-6 pb-40 animate-fade-in px-1">
      {/* Immersive Top Header */}
      <header className="flex justify-between items-center w-full h-14 bg-background/85 backdrop-blur-md sticky top-0 z-50 border-b border-outline-variant/10 py-3 shrink-0">
        <button
          onClick={onBack}
          className="active:scale-95 transition-transform flex items-center justify-center h-10 w-10 rounded-full bg-surface-container-high border border-outline-variant cursor-pointer text-primary hover:bg-surface-container"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="font-display font-black text-sm text-primary tracking-tight uppercase">
          Chi tiết giáo án
        </span>
        <div className="w-10 h-10" /> {/* Spacer */}
      </header>

      {/* Intro Description text */}
      <section className="space-y-2 text-left">
        <p className="text-on-surface-variant font-body text-sm leading-relaxed">
          {showFullDesc ? (
            "Thời gian tập luyện của giáo án này kéo dài khoảng 10-20 phút. Hãy bắt đầu ngay nếu bạn đã có kinh nghiệm và muốn thúc đẩy quá trình đốt cháy mỡ thừa dư thừa, duy trì cơ thể săn chắc và tập trung cao độ vào trạng thái Flow State tốt nhất."
          ) : (
            "Thời gian luyện tập của giáo án này kéo dài khoảng 10-20 phút. Hãy bắt đầu ngay nếu bạn đã có kinh nghiệm và muốn đốt calo..."
          )}
          <span
            onClick={() => setShowFullDesc(!showFullDesc)}
            className="text-primary-container font-semibold cursor-pointer pl-1 hover:underline"
          >
            {showFullDesc ? "Thu gọn" : "Xem thêm"}
          </span>
        </p>
      </section>

      {/* Stats Bento Grid */}
      <section className="grid grid-cols-3 gap-3">
        <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/30 flex flex-col items-center text-center">
          <span className="text-on-surface-variant font-mono text-[10px] uppercase tracking-wider mb-1">Cấp độ</span>
          <span className="text-on-surface font-display font-semibold text-xs py-1">Trung cấp</span>
        </div>
        
        <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/30 flex flex-col items-center text-center">
          <div className="flex items-center gap-1 text-on-surface-variant mb-1">
            <Clock className="w-3 h-3 text-primary-container" />
            <span className="font-mono text-[10px] uppercase tracking-wider">Thời gian</span>
          </div>
          <span className="text-primary-container font-mono text-lg font-bold">
            {estimatedTimeMins} phút
          </span>
        </div>

        <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/30 flex flex-col items-center text-center">
          <span className="text-on-surface-variant font-mono text-[10px] uppercase tracking-wider mb-1">Lượng Calo</span>
          <span className="text-on-surface font-mono text-lg font-bold text-secondary">
            {estimatedCalories} Kcal
          </span>
        </div>
      </section>

      {/* Exercises List Header */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <h2 className="font-display text-lg font-semibold text-on-surface">Danh sách bài tập</h2>
          <span className="text-on-surface-variant font-mono font-medium">({exerciseCount})</span>
        </div>

        {/* List of exercises */}
        <div className="space-y-4">
          {selectedExs.map((ex, idx) => (
            <div key={ex.id || idx} className="flex items-center gap-4 p-2 bg-surface-container/30 border border-outline-variant/10 rounded-xl hover:bg-surface-container/50 transition-colors">
              <div className="w-20 h-20 bg-surface-container-high rounded-xl overflow-hidden flex-shrink-0 border border-outline-variant/10">
                <img
                  src={ex.image}
                  alt={ex.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-display text-sm font-bold text-on-surface uppercase tracking-tight">
                  {ex.name}
                </h3>
                <p className="text-primary-container font-mono text-xs mt-1">
                  {ex.id === "planks" || ex.id === "mountainclimber" || ex.id === "highstepping"
                    ? `${ex.duration} giây`
                    : `x${ex.reps} lần`}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Fixed Action Bar at the Bottom */}
      <div className="fixed bottom-0 left-0 w-full z-45 bg-surface-container/95 backdrop-blur-xl border-t border-outline-variant/20 p-4 pb-6 flex gap-4 items-center rounded-t-2xl shadow-2xl max-w-md mx-auto right-0">
        <button
          className="bg-primary/5 text-primary w-14 h-14 rounded-full flex items-center justify-center active:scale-90 transition-all border border-primary/20 shrink-0 cursor-pointer"
          title="Tăng cường trạng thái"
        >
          <Zap className="w-6 h-6 text-primary-container animate-pulse fill-primary-container/20" />
        </button>
        <button
          onClick={onStartWorkout}
          className="flex-1 h-14 bg-primary-container text-on-primary font-display py-4 rounded-full font-bold text-lg active:scale-95 transition-all glow-primary hover:brightness-110 flex items-center justify-center cursor-pointer"
        >
          Bắt đầu luyện tập
        </button>
      </div>
    </div>
  );
}
