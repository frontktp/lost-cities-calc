import React from "react";

const SummaryRow = ({ label, value }) => (
  <div className="flex items-center justify-between text-sm text-white/70">
    <span>{label}</span>
    <span className="text-base font-semibold text-white">{value}</span>
  </div>
);

const Summary = ({
  title,
  accent,
  theme,
  expeditions,
  results,
  expeditionTotal,
  goalScore,
  grandTotal,
}) => {
  const badgeStyle = {
    backgroundColor: accent,
    color: theme === "light" ? "#0d1117" : "#ffffff",
    borderColor: theme === "dark" ? "rgba(255,255,255,0.35)" : accent,
  };

  return (
    <section className="rounded-2xl border border-white/10 bg-base-800/80 p-5 shadow-soft">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-white/50">Summary</p>
          <div className="flex items-center gap-2">
            <span
              className="inline-flex h-6 w-6 items-center justify-center rounded-full border text-xs font-semibold"
              style={badgeStyle}
            />
            <h2 className="text-2xl font-semibold text-white">{title}</h2>
          </div>
        </div>
      </header>

      <div className="mt-4 space-y-3">
        {expeditions.map((expedition, index) => {
          const result = results[index];
          const display = result?.invalid ? "계산 불가" : result?.expeditionScore ?? 0;
          return <SummaryRow key={expedition.id} label={expedition.name} value={display} />;
        })}
      </div>

      <div className="mt-4 space-y-2 border-t border-white/10 pt-4">
        <SummaryRow label="원정 합계" value={expeditionTotal} />
        <SummaryRow label="목표 합계" value={`+${goalScore}`} />
        <div className="flex items-center justify-between text-lg font-semibold text-white">
          <span>최종 합계</span>
          <span>{grandTotal}</span>
        </div>
      </div>
    </section>
  );
};

export default Summary;
