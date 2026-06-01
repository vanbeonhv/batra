import React, { useState } from "react";
import { Award, Flame, Calendar, Trophy, Plus, Save, History, Bell, Grid, LogOut, ChevronRight, Check } from "lucide-react";
import { UserStats, WeightRecord } from "../types";

interface UserProfileProps {
  stats: UserStats;
  onUpdateWeight: (newWeight: number) => void;
  onResetData: () => void;
}

export default function UserProfile({ stats, onUpdateWeight, onResetData }: UserProfileProps) {
  const [weightInput, setWeightInput] = useState<string>("");
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSaveWeight = (e: React.FormEvent) => {
    e.preventDefault();
    const weightNum = parseFloat(weightInput);
    if (!weightInput || isNaN(weightNum) || weightNum <= 0) {
      alert("Vui lòng nhập số cân nặng hợp lệ!");
      return;
    }
    onUpdateWeight(weightNum);
    setWeightInput("");
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
    }, 2000);
  };

  return (
    <div className="space-y-6 pb-24 animate-fade-in text-left">
      {/* Profile Header Title section */}
      <section className="flex flex-col items-center text-center space-y-2 mt-2">
        <h2 className="font-display text-2xl font-black text-on-surface tracking-tight">
          {stats.name}
        </h2>
        <div className="inline-flex items-center px-4 py-1 bg-primary-container/10 border border-primary/20 rounded-full">
          <Award className="w-4 h-4 text-primary-fixed-dim mr-1.5 animate-pulse" />
          <span className="font-mono text-xs text-primary-fixed-dim font-bold uppercase tracking-wider">
            {stats.level}
          </span>
        </div>
      </section>

      {/* Stats Bento Grid */}
      <section className="grid grid-cols-2 gap-3">
        {/* Large Stats Card: Streak */}
        <div className="col-span-2 bg-surface-container border border-outline-variant/30 rounded-xl p-5 stats-card-glow relative overflow-hidden flex flex-col justify-between h-36">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-primary-container"></div>
          
          <div className="flex justify-between items-start">
            <div>
              <p className="font-mono text-xs text-on-surface-variant font-medium uppercase tracking-wider">
                Chuỗi hoạt động
              </p>
              <h3 className="font-mono text-5xl font-black text-primary-container mt-1 drop-shadow-[0_0_10px_rgba(0,240,255,0.15)]">
                {stats.streak}
              </h3>
            </div>
            <div className="text-primary-container/20">
              <Flame className="w-16 h-16 fill-current animate-bounce" />
            </div>
          </div>
          <p className="font-sans text-sm font-semibold text-on-surface-variant">
            Ngày liên tiếp bùng nổ! 🔥
          </p>
        </div>

        {/* Small Stats Card 1: Total Training */}
        <div className="bg-surface-container border border-outline-variant/30 rounded-xl p-4 flex flex-col justify-between h-28 text-left">
          <p className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider font-semibold">
            Tổng buổi tập
          </p>
          <div className="mt-2 flex items-baseline">
            <span className="font-mono text-3xl font-black text-on-surface">
              {stats.totalWorkouts}
            </span>
            <span className="font-sans text-xs text-outline font-medium ml-1">buổi</span>
          </div>
        </div>

        {/* Small Stats Card 2: Burned Calories */}
        <div className="bg-surface-container border border-outline-variant/30 rounded-xl p-4 flex flex-col justify-between h-28 text-left">
          <p className="font-mono text-[10px] text-on-surface-variant uppercase tracking-wider font-semibold">
            Calo đã đốt
          </p>
          <div className="mt-2 flex items-baseline">
            <span className="font-mono text-3xl font-black text-on-surface">
              {(stats.totalCalories / 1000).toFixed(1)}k
            </span>
            <span className="font-sans text-xs text-outline font-medium ml-1">kcal</span>
          </div>
        </div>
      </section>

      {/* Weight History Tracker (Screen 7 Cân nặng tracker) */}
      <section className="space-y-2">
        <div className="flex justify-between items-center px-1">
          <h3 className="font-mono text-xs font-bold text-outline uppercase tracking-wider">
            THEO DÕI CÂN NẶNG
          </h3>
          <span className="font-mono text-xs text-primary-fixed-dim font-bold">
            Mục tiêu: {stats.targetWeight}kg
          </span>
        </div>

        <div className="bg-surface-container border border-outline-variant/30 rounded-xl p-4 space-y-4">
          {/* Weight entry forms */}
          <form onSubmit={handleSaveWeight} className="flex items-center gap-3">
            <div className="relative flex-1">
              <input
                type="number"
                step="0.1"
                min="30"
                max="250"
                value={weightInput}
                onChange={e => setWeightInput(e.target.value)}
                className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg py-2.5 pl-3 pr-10 text-on-surface font-sans text-sm focus:outline-none focus:border-primary-fixed-dim/50 transition-colors"
                placeholder="Cân nặng hiện tại..."
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-outline font-mono text-xs font-bold">
                KG
              </span>
            </div>
            <button
              type="submit"
              className={`px-4 py-2.5 rounded-lg font-mono text-xs font-bold transition-all flex items-center justify-center gap-1 active:scale-95 cursor-pointer ${
                saveSuccess
                  ? "bg-emerald-500 text-white"
                  : "bg-primary-container text-on-primary-container"
              }`}
            >
              {saveSuccess ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
              {saveSuccess ? "ĐÃ LƯU" : "LƯU TRỮ"}
            </button>
          </form>

          {/* Past weight logs listing - Horizontal scroll bar */}
          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            {stats.weightHistory.map(record => (
              <div
                key={record.id}
                className="flex-shrink-0 bg-surface-container-high rounded-xl p-3 border border-outline-variant/10 min-w-[90px] text-center shadow-sm"
              >
                <p className="text-outline text-[9px] font-mono font-bold uppercase tracking-wider leading-none mb-1.5">
                  {record.date}
                </p>
                <div className="flex items-baseline justify-center">
                  <span className="text-on-surface font-mono text-base font-black">
                    {record.weight}
                  </span>
                  <span className="text-[10px] text-outline font-mono ml-0.5 font-bold">kg</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Settings Options Sections (Cài đặt & Quản lý) */}
      <section className="space-y-2">
        <h3 className="font-mono text-xs font-bold text-outline uppercase tracking-wider px-1">
          CÀI ĐẶT &amp; QUẢN LÝ
        </h3>
        <div className="bg-surface-container rounded-xl overflow-hidden border border-outline-variant/20 divide-y divide-outline-variant/10">
          
          {/* Lịch sử tập luyện */}
          <button
            onClick={() => alert("Lịch sử tập luyện đã được lưu trữ ngoại tuyến trên thiết bị của bạn.")}
            className="w-full flex items-center justify-between p-4 hover:bg-surface-container-high active:scale-[0.98] transition-all cursor-pointer text-left"
          >
            <div className="flex items-center gap-4">
              <History className="w-5 h-5 text-primary-fixed-dim" />
              <span className="font-sans text-sm text-on-surface font-semibold">Lịch sử tập luyện</span>
            </div>
            <ChevronRight className="w-5 h-5 text-outline/50" />
          </button>

          {/* Cài đặt nhắc nhở */}
          <button
            onClick={() => alert("Hệ thống nhắc nhở luyện tập hàng ngày đã được kích hoạt lúc 08:00 sáng.")}
            className="w-full flex items-center justify-between p-4 hover:bg-surface-container-high active:scale-[0.98] transition-all cursor-pointer text-left"
          >
            <div className="flex items-center gap-4">
              <Bell className="w-5 h-5 text-primary-fixed-dim animate-swing" />
              <span className="font-sans text-sm text-on-surface font-semibold">Cài đặt nhắc nhở</span>
            </div>
            <ChevronRight className="w-5 h-5 text-outline/50" />
          </button>

          {/* Ứng dụng đã kết nối */}
          <button
            onClick={() => alert("Đã liên kết hoạt động đồng bộ với Google Fit và Apple Health thành công.")}
            className="w-full flex items-center justify-between p-4 hover:bg-surface-container-high active:scale-[0.98] transition-all cursor-pointer text-left"
          >
            <div className="flex items-center gap-4">
              <Grid className="w-5 h-5 text-primary-fixed-dim" />
              <span className="font-sans text-sm text-on-surface font-semibold">Ứng dụng đã kết nối</span>
            </div>
            <ChevronRight className="w-5 h-5 text-outline/50" />
          </button>
        </div>
      </section>

      {/* Red Styled Reset / Clean Storage Button */}
      <button
        onClick={onResetData}
        className="w-full py-4 mt-2 rounded-xl border-2 border-red-500/20 text-red-400 font-display text-sm font-bold active:scale-95 hover:bg-red-500/5 transition-all flex justify-center items-center gap-2 cursor-pointer"
      >
        <LogOut className="w-5 h-5" />
        Xóa Dữ Liệu &amp; Đặt Lại
      </button>
    </div>
  );
}
