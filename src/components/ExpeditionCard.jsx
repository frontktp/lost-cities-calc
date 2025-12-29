import React, { useState } from "react";
import { NUMBER_OPTIONS } from "../lib/constants.js";
import { computeExpeditionScore, validateExpedition } from "../lib/rules.js";

const BreakdownRow = ({ label, value }) => (
  <div className="flex items-center justify-between text-xs text-white/70">
    <span>{label}</span>
    <span className="font-semibold text-white">{value}</span>
  </div>
);

const ExpeditionCard = ({
  meta,
  players,
  expeditions,
  activePlayerIndex,
  onWagersChange,
  onToggleNumber,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const results = expeditions.map((expedition) => computeExpeditionScore(expedition));
  const errorsByPlayer = expeditions.map((expedition) =>
    validateExpedition(expedition).errors
  );

  const isInvalid = results.some((result) => result.invalid);

  const getBadgeStyle = (player) => ({
    backgroundColor: player.accent,
    color: player.theme === "light" ? "#0d1117" : "#ffffff",
    borderColor: player.theme === "dark" ? "rgba(255,255,255,0.35)" : player.accent,
  });

  const getWagersMax = (playerIndex) => {
    const otherTotal = expeditions.reduce((sum, expedition, idx) => {
      if (idx === playerIndex) {
        return sum;
      }
      return sum + expedition.wagersCount;
    }, 0);
    return Math.max(0, 3 - otherTotal);
  };

  const getOwnerIndex = (value) =>
    expeditions.findIndex((expedition) => expedition.numbers.includes(value));

  return (
    <section
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-base-800/80 p-5 shadow-soft ${
        isInvalid ? "ring-2 ring-red-400/70" : ""
      }`}
    >
      <div className="absolute inset-x-0 top-0 h-1" style={{ background: meta.accent }} />
      <header className="flex items-start justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-white/50">{meta.label}</p>
          <h2 className="text-2xl font-semibold text-white">{meta.name} 원정</h2>
        </div>
        <div
          className="h-10 w-10 rounded-full border border-white/20"
          style={{ backgroundColor: `${meta.accent}33` }}
        />
      </header>

      <div className="mt-5 space-y-4">
        <div>
          <p className="text-sm text-white/70 mb-3">카드 선택</p>
          <div className="grid grid-cols-3 gap-2">
            {/* 연구 카드 ×2 ×2 ×2 */}
            {[0, 1, 2].map((wagerIndex) => {
              const activePlayer = players[activePlayerIndex];
              const count = expeditions[activePlayerIndex].wagersCount;
              const isSelected = count > wagerIndex;
              return (
                <button
                  key={`wager-${wagerIndex}`}
                  type="button"
                  onClick={() => {
                    if (isSelected) {
                      onWagersChange(wagerIndex);
                    } else {
                      onWagersChange(wagerIndex + 1);
                    }
                  }}
                  className={`rounded-xl border px-2 py-2 text-left transition-all duration-150 ${
                    isSelected
                      ? "bg-white/10 hover:bg-white/15"
                      : "hover:border-white/50 hover:bg-white/5"
                  }`}
                  style={{
                    borderColor: isSelected ? activePlayer.accent : "rgba(255,255,255,0.15)",
                    borderWidth: isSelected ? "2px" : "1px"
                  }}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-base font-bold text-white">×2</span>
                    {isSelected ? (
                      <span
                        className="inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border text-[10px] font-semibold"
                        style={getBadgeStyle(activePlayer)}
                      >
                        {activePlayer.short}
                      </span>
                    ) : (
                      <span className="h-5 w-5 flex-shrink-0 rounded-full border border-dashed border-white/20" />
                    )}
                  </div>
                </button>
              );
            })}
            {NUMBER_OPTIONS.map((value) => {
              const ownerIndex = getOwnerIndex(value);
              const owner = ownerIndex >= 0 ? players[ownerIndex] : null;
              const isOwnedByActive = ownerIndex === activePlayerIndex;
              const isLocked = ownerIndex >= 0 && ownerIndex !== activePlayerIndex;
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => onToggleNumber(value)}
                  disabled={isLocked}
                  className={`rounded-xl border px-2 py-2 text-left transition-all duration-150 ${
                    isLocked
                      ? "opacity-40 cursor-not-allowed bg-white/5"
                      : isOwnedByActive
                        ? "bg-white/10 hover:bg-white/15"
                        : "hover:border-white/50 hover:bg-white/5"
                  }`}
                  style={{
                    borderColor: isOwnedByActive ? owner?.accent : "rgba(255,255,255,0.15)",
                    borderWidth: isOwnedByActive ? "2px" : "1px"
                  }}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-base font-bold text-white">{value}</span>
                    {owner ? (
                      <span
                        className="inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border text-[10px] font-semibold"
                        style={getBadgeStyle(owner)}
                      >
                        {owner.short}
                      </span>
                    ) : (
                      <span className="h-5 w-5 flex-shrink-0 rounded-full border border-dashed border-white/20" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-base-900/70 p-4">
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            className="flex w-full items-center justify-between text-left"
            aria-expanded={isExpanded}
          >
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-semibold text-white whitespace-nowrap">계산 결과</span>
              <svg
                className={`h-3.5 w-3.5 flex-shrink-0 text-white/60 transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <div className="flex items-center gap-2">
              {players.map((player, index) => {
                const score = results[index].invalid ? "계산 불가" : results[index].expeditionScore;
                return (
                  <span
                    key={player.id}
                    className="rounded-full border px-3 py-1 text-xs font-semibold"
                    style={getBadgeStyle(player)}
                  >
                    {player.short} {score}
                  </span>
                );
              })}
            </div>
          </button>
          {isExpanded && (
            <div className="mt-4 grid gap-3">
              {players.map((player, index) => {
                const result = results[index];
                return (
                  <div key={player.id} className="rounded-lg border border-white/10 p-3">
                    <div className="flex items-center gap-2">
                      <span
                        className="inline-flex h-6 w-6 items-center justify-center rounded-full border text-xs font-semibold"
                        style={getBadgeStyle(player)}
                      >
                        {player.short}
                      </span>
                      <span className="text-sm font-semibold text-white">{player.name}</span>
                    </div>
                    <div className="mt-3 space-y-2">
                      <BreakdownRow label="숫자 카드 합계" value={result.invalid ? "-" : result.numbersSum} />
                      <BreakdownRow label="카드 수" value={result.invalid ? "-" : result.cardCount} />
                      <BreakdownRow label="기본 점수" value={result.invalid ? "-" : result.base} />
                      <BreakdownRow label="배수" value={result.invalid ? "-" : `×${result.multiplier}`} />
                      <BreakdownRow label="보너스 전 점수" value={result.invalid ? "-" : result.preBonus} />
                      <BreakdownRow label="8장 보너스" value={result.invalid ? "-" : result.bonus} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {errorsByPlayer.some((errors) => errors.length > 0) && (
          <div className="space-y-2">
            {errorsByPlayer.map((errors, index) =>
              errors.length > 0 ? (
                <div
                  key={players[index].id}
                  className="rounded-lg border border-red-400/40 bg-red-500/10 px-3 py-2 text-sm text-red-200"
                >
                  <div className="mb-1 text-xs font-semibold text-red-200">
                    {players[index].name}
                  </div>
                  {errors.map((error) => (
                    <p key={error}>{error}</p>
                  ))}
                </div>
              ) : null
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default ExpeditionCard;
