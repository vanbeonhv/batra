import React, { useState, useEffect } from "react";
import { Dumbbell, User, Bell } from "lucide-react";
import { INITIAL_EXERCISES, INITIAL_DAYS, INITIAL_USER_STATS } from "./data";
import { Exercise, DayPlan, UserStats } from "./types";
import ScheduleCreator from "./components/ScheduleCreator";
import DaySelector from "./components/DaySelector";
import DayDetail from "./components/DayDetail";
import ActiveWorkout from "./components/ActiveWorkout";
import RestScreen from "./components/RestScreen";
import WorkoutFinished from "./components/WorkoutFinished";
import UserProfile from "./components/UserProfile";

export default function App() {
  // --- Persistent States ---
  const [exercises, setExercises] = useState<Exercise[]>(() => {
    const saved = localStorage.getItem("kinetic_exercises");
    return saved ? JSON.parse(saved) : INITIAL_EXERCISES;
  });

  const [days, setDays] = useState<DayPlan[]>(() => {
    const saved = localStorage.getItem("kinetic_days");
    if (saved) {
      return JSON.parse(saved);
    }
    // Initialize day tasks based on selected exercises initially
    return INITIAL_DAYS;
  });

  const [userStats, setUserStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem("kinetic_stats");
    return saved ? JSON.parse(saved) : INITIAL_USER_STATS;
  });

  const [hasConfigured, setHasConfigured] = useState<boolean>(() => {
    return localStorage.getItem("kinetic_configured") === "true";
  });

  // --- Active Workflow States ---
  const [tab, setTab] = useState<"training" | "me">("training");
  const [view, setView] = useState<"schedule" | "days" | "detail" | "active" | "rest" | "finished">(
    hasConfigured ? "days" : "schedule"
  );
  
  const [selectedDayId, setSelectedDayId] = useState<number>(1);
  const [activeExerciseIndex, setActiveExerciseIndex] = useState<number>(0);
  const [runningCalories, setRunningCalories] = useState<number>(0);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem("kinetic_exercises", JSON.stringify(exercises));
    localStorage.setItem("kinetic_days", JSON.stringify(days));
    localStorage.setItem("kinetic_stats", JSON.stringify(userStats));
    localStorage.setItem("kinetic_configured", hasConfigured ? "true" : "false");
  }, [exercises, days, userStats, hasConfigured]);

  // Update exercises within individual training days when the main catalog changes
  const updateDaysWithExercises = (catalog: Exercise[]) => {
    const activeExercises = catalog.filter(e => e.isSelected);
    setDays(prevDays =>
      prevDays.map(day => {
        if (day.isRestDay) return day;
        return {
          ...day,
          exercises: activeExercises.map(e => ({ ...e })),
        };
      })
    );
  };

  // --- Callbacks ---
  const handleSaveSchedule = (customizedExercises: Exercise[]) => {
    setExercises(customizedExercises);
    updateDaysWithExercises(customizedExercises);
    setHasConfigured(true);
    setView("days");
  };

  const handleSelectDay = (dayId: number) => {
    setSelectedDayId(dayId);
    
    // Ensure this day has the appropriate exercises assigned
    const targetedDay = days.find(d => d.id === dayId);
    const activeExs = exercises.filter(e => e.isSelected);
    
    if (targetedDay && (!targetedDay.exercises || targetedDay.exercises.length === 0)) {
      setDays(prev =>
        prev.map(d => (d.id === dayId ? { ...d, exercises: activeExs.map(e => ({ ...e })) } : d))
      );
    }
    
    setView("detail");
  };

  const handleStartWorkout = () => {
    setActiveExerciseIndex(0);
    setRunningCalories(0);
    setView("active");
  };

  const handleFinishExercise = (caloriesSoFar: number) => {
    setRunningCalories(caloriesSoFar);
    const targetedDay = days.find(d => d.id === selectedDayId);
    const activeExs = targetedDay?.exercises?.filter(e => e.isSelected) || exercises.filter(e => e.isSelected);

    if (activeExerciseIndex < activeExs.length - 1) {
      // Go to REST screen first before next exercise
      setView("rest");
    } else {
      // Last exercise complete! Go directly to finished summary screen
      setView("finished");
    }
  };

  const handleNextFromRest = () => {
    setActiveExerciseIndex(prev => prev + 1);
    setView("active");
  };

  const handleFinishWorkout = (feeling: string) => {
    // 1. Mark day as completed updated
    setDays(prev =>
      prev.map(d => (d.id === selectedDayId ? { ...d, isCompleted: true } : d))
    );

    // 2. Increment stats
    setUserStats(prev => {
      const activeExs = days.find(d => d.id === selectedDayId)?.exercises?.filter(e => e.isSelected) || exercises.filter(e => e.isSelected);
      return {
        ...prev,
        streak: prev.streak + 1,
        totalWorkouts: prev.totalWorkouts + 1,
        totalCalories: prev.totalCalories + Math.ceil(runningCalories),
      };
    });

    // 3. Return to Days Selection list
    setView("days");
    setTab("training");
  };

  const handleUpdateWeight = (newWeight: number) => {
    const todayStr = "Hôm nay";
    const newRecord = {
      id: Date.now().toString(),
      date: todayStr,
      weight: newWeight,
    };

    setUserStats(prev => {
      // Filter out previous "Hôm nay" weights to keep it single
      const updatedHistory = [
        newRecord,
        ...prev.weightHistory.filter(r => r.date !== todayStr),
      ];
      return {
        ...prev,
        currentWeight: newWeight,
        weightHistory: updatedHistory,
      };
    });
  };

  const handleResetData = () => {
    if (window.confirm("Bạn có chắc chắn muốn xóa toàn bộ lịch tập và tiến trình tập luyện để đặt lại từ đầu?")) {
      localStorage.clear();
      setExercises(INITIAL_EXERCISES);
      setDays(INITIAL_DAYS);
      setUserStats(INITIAL_USER_STATS);
      setHasConfigured(false);
      setView("schedule");
      setTab("training");
    }
  };

  const handleBackToDays = () => {
    setView("days");
  };

  // --- Dynamic Layout Decisions ---
  // Workout active transitions (Active, Rest, Finished) are immersive & full-screen tasks
  const isImmersiveSession = view === "active" || view === "rest" || view === "finished";
  const hideBottomBar = isImmersiveSession || view === "detail";

  const renderActiveView = () => {
    const targetedDay = days.find(d => d.id === selectedDayId) || days[0];
    const activeExs = targetedDay.exercises?.filter(e => e.isSelected) || exercises.filter(e => e.isSelected);

    switch (view) {
      case "schedule":
        return <ScheduleCreator initialExercises={exercises} onSave={handleSaveSchedule} />;
      case "days":
        return (
          <DaySelector
            days={days}
            selectedExercisesCount={exercises.filter(e => e.isSelected).length}
            onSelectDay={handleSelectDay}
          />
        );
      case "detail":
        return (
          <DayDetail
            day={targetedDay}
            onBack={handleBackToDays}
            onStartWorkout={handleStartWorkout}
          />
        );
      case "active":
        return (
          <ActiveWorkout
            day={targetedDay}
            exerciseIndex={activeExerciseIndex}
            initialCalories={runningCalories}
            onFinishExercise={handleFinishExercise}
            onPrevExercise={() => activeExerciseIndex > 0 && setActiveExerciseIndex(prev => prev - 1)}
            onSkipExercise={() => handleFinishExercise(runningCalories + 10)}
            onBack={handleBackToDays}
          />
        );
      case "rest":
        const nextIdx = activeExerciseIndex + 1;
        const nextEx = activeExs[nextIdx] || activeExs[0];
        return (
          <RestScreen
            nextExercise={nextEx}
            nextIndex={nextIdx}
            totalExercises={activeExs.length}
            onSkipRest={handleNextFromRest}
            onBackToWorkout={() => setView("active")}
          />
        );
      case "finished":
        return (
          <WorkoutFinished
            day={targetedDay}
            exerciseCount={activeExs.length}
            finalCalories={runningCalories}
            onFinishWorkout={handleFinishWorkout}
          />
        );
      default:
        return <ScheduleCreator initialExercises={exercises} onSave={handleSaveSchedule} />;
    }
  };

  // Profile layout renders when Me is selected
  const displayContent = tab === "me" && !isImmersiveSession ? (
    <UserProfile
      stats={userStats}
      onUpdateWeight={handleUpdateWeight}
      onResetData={handleResetData}
    />
  ) : (
    renderActiveView()
  );

  return (
    <div className={`bg-background text-on-background font-sans min-h-screen selection:bg-primary-container selection:text-on-primary-container antialiased flex flex-col justify-between ${hideBottomBar ? "pb-0" : "pb-24"}`}>
      
      {/* Dynamic Top App Header (Suppressed in immersive fullscreen workout modes) */}
      {!hideBottomBar && (
        <header className="w-full top-0 sticky z-40 bg-background/95 backdrop-blur-md flex justify-between items-center px-margin-mobile py-4 border-b border-outline-variant/10">
          <div className="flex items-center gap-3 active:scale-95 transition-transform duration-300">
            {/* Athlete profile avatar matching athletic, high-contrast cyan flow theme */}
            <div className="w-10 h-10 rounded-full border border-primary/20 overflow-hidden bg-surface-container">
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=150&q=80"
                alt="Me avatar portrait"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Dynamically adjust title on schedule creator screen */}
            <h1 className="font-display font-black text-xl text-primary tracking-tight uppercase">
              {view === "schedule" && tab === "training" ? "Tạo Lịch Tập" : "Flow State"}
            </h1>
          </div>

          <button className="text-on-surface-variant hover:opacity-80 active:scale-95 transition-all text-primary cursor-pointer h-10 w-10 flex items-center justify-center rounded-full hover:bg-surface-container">
            <Bell className="w-6 h-6 animate-pulse" />
          </button>
        </header>
      )}

      {/* Main Body Containers */}
      <main className={`flex-1 px-margin-mobile mt-4 max-w-lg mx-auto w-full ${isImmersiveSession ? "!p-0 !m-0" : ""}`}>
        {displayContent}
      </main>

      {/* Fixed Bottom Glass Navigation Tabs (Suppressed in immersive active workout workflows) */}
      {!hideBottomBar && (
        <nav className="fixed bottom-0 left-0 right-0 z-50 backdrop-blur-xl bg-surface-dim/85 flex justify-around items-center h-16 border-t border-outline-variant/10 max-w-lg mx-auto shadow-2xl rounded-t-2xl">
          {/* Training tab button */}
          <button
            onClick={() => {
              setTab("training");
              // If user customized exercises, go to Day Selector, else keep schedule creator
              setView(hasConfigured ? "days" : "schedule");
            }}
            className={`flex flex-col items-center justify-center flex-1 h-full py-1 cursor-pointer transition-all duration-300 ${
              tab === "training"
                ? "text-primary-fixed-dim drop-shadow-[0_0_8px_rgba(0,219,233,0.35)]"
                : "text-outline hover:text-on-surface"
            }`}
          >
            <Dumbbell className={`w-5.5 h-5.5 ${tab === "training" ? "stroke-[2.5px]" : "stroke-2"}`} />
            <span className="font-sans text-[10px] uppercase font-bold tracking-wider mt-1">Luyện tập</span>
          </button>

          {/* Setup / Customization tab button */}
          <button
            onClick={() => {
              setTab("training");
              setView("schedule");
            }}
            className={`flex flex-col items-center justify-center flex-1 h-full py-1 cursor-pointer transition-all duration-300 ${
              view === "schedule" && tab === "training"
                ? "text-primary-fixed-dim drop-shadow-[0_0_8px_rgba(0,219,233,0.35)]"
                : "text-outline hover:text-on-surface"
            }`}
          >
            <svg
              className={`w-5.5 h-5.5 stroke-current ${view === "schedule" && tab === "training" ? "stroke-[2.5px]" : "stroke-2"}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            <span className="font-sans text-[10px] uppercase font-bold tracking-wider mt-1">Cài lịch</span>
          </button>

          {/* Profile tab button */}
          <button
            onClick={() => {
              setTab("me");
            }}
            className={`flex flex-col items-center justify-center flex-1 h-full py-1 cursor-pointer transition-all duration-300 ${
              tab === "me"
                ? "text-primary-fixed-dim drop-shadow-[0_0_8px_rgba(0,219,233,0.35)]"
                : "text-outline hover:text-on-surface"
            }`}
          >
            <User className={`w-5.5 h-5.5 ${tab === "me" ? "stroke-[2.5px]" : "stroke-2"}`} />
            <span className="font-sans text-[10px] uppercase font-bold tracking-wider mt-1">Cá nhân</span>
          </button>
        </nav>
      )}
    </div>
  );
}
