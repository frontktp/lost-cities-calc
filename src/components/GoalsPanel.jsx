import React from "react";
import Stepper from "./Stepper.jsx";

const GoalsPanel = ({ title, accent, theme, goalCount, onChange }) => {
  const goalScore = goalCount * 10;
  const badgeStyle = {
    backgroundColor: accent,
    color: theme === "light" ? "#0d1117" : "#ffffff",
    borderColor: theme === "dark" ? "rgba(255,255,255,0.35)" : accent,
  };

  return (
    <section className="rounded-2xl border border-white/10 bg-base-800/80 p-5 shadow-soft">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-white/50">Goals</p>
          <div className="flex items-center gap-2">
            <span
              className="inline-flex h-6 w-6 items-center justify-center rounded-full border text-xs font-semibold"
              style={badgeStyle}
            />
            <h2 className="text-2xl font-semibold text-white">{title}</h2>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-white/60">goalScore</p>
          <p className="text-2xl font-semibold text-white">+{goalScore}</p>
        </div>
      </header>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-base-900/60 px-4 py-3">
        <div>
          <p className="text-sm font-semibold text-white">선착순 보너스</p>
          <p className="text-xs text-white/50">+10점 카드 개수만 입력</p>
        </div>
        <div className="flex items-center gap-3">
          <Stepper value={goalCount} min={0} max={11} onChange={onChange} />
          <span className="text-sm text-white/60">x10</span>
        </div>
      </div>
    </section>
  );
};

export default GoalsPanel;
