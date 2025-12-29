import React, { useEffect, useMemo, useState } from "react";
import ExpeditionCard from "./components/ExpeditionCard.jsx";
import GoalsPanel from "./components/GoalsPanel.jsx";
import Summary from "./components/Summary.jsx";
import { EXPEDITIONS } from "./lib/constants.js";
import { computeTotals, runRuleSelfTest } from "./lib/rules.js";

const PLAYER_META = [
  {
    id: "player-a",
    name: "플레이어 A",
    short: "A",
    accent: "#f8fafc",
    theme: "light",
  },
  {
    id: "player-b",
    name: "플레이어 B",
    short: "B",
    accent: "#0b0f14",
    theme: "dark",
  },
];

const createExpeditions = () =>
  EXPEDITIONS.map((expedition) => ({
    id: expedition.id,
    wagersCount: 0,
    numbers: [],
  }));

const createGoals = () => 0;

const createPlayer = (meta) => ({
  id: meta.id,
  name: meta.name,
  expeditions: createExpeditions(),
  goals: createGoals(),
});

const App = () => {
  const [players, setPlayers] = useState(() => PLAYER_META.map(createPlayer));
  const [activePlayerIndex, setActivePlayerIndex] = useState(0);

  useEffect(() => {
    if (import.meta.env.DEV) {
      runRuleSelfTest();
    }
  }, []);

  const totalsByPlayer = useMemo(
    () => players.map((player) => computeTotals(player)),
    [players]
  );

  const handleWagersChange = (playerIndex, expeditionIndex, nextValue) => {
    setPlayers((prev) => {
      const totalWagers = prev.reduce(
        (sum, player) => sum + player.expeditions[expeditionIndex].wagersCount,
        0
      );
      const currentWagers =
        prev[playerIndex].expeditions[expeditionIndex].wagersCount;
      const nextTotal = totalWagers - currentWagers + nextValue;

      if (nextTotal > 3) {
        return prev;
      }

      return prev.map((player, pIdx) => {
        if (pIdx !== playerIndex) {
          return player;
        }
        const nextExpeditions = player.expeditions.map((expedition, eIdx) =>
          eIdx === expeditionIndex
            ? { ...expedition, wagersCount: nextValue }
            : expedition
        );
        return { ...player, expeditions: nextExpeditions };
      });
    });
  };

  const handleToggleNumber = (playerIndex, expeditionIndex, value) => {
    setPlayers((prev) => {
      const isTakenByOther = prev.some(
        (player, idx) =>
          idx !== playerIndex &&
          player.expeditions[expeditionIndex].numbers.includes(value)
      );

      return prev.map((player, pIdx) => {
        if (pIdx !== playerIndex) {
          return player;
        }
        const nextExpeditions = player.expeditions.map((expedition, eIdx) => {
          if (eIdx !== expeditionIndex) {
            return expedition;
          }
          const hasValue = expedition.numbers.includes(value);
          if (isTakenByOther && !hasValue) {
            return expedition;
          }
          const nextNumbers = hasValue
            ? expedition.numbers.filter((num) => num !== value)
            : [...expedition.numbers, value].sort((a, b) => a - b);
          return { ...expedition, numbers: nextNumbers };
        });
        return { ...player, expeditions: nextExpeditions };
      });
    });
  };

  const handleGoalCountChange = (playerIndex, nextValue) => {
    setPlayers((prev) =>
      prev.map((player, pIdx) => {
        if (pIdx !== playerIndex) {
          return player;
        }
        return { ...player, goals: nextValue };
      })
    );
  };

  const handleReset = () => {
    setPlayers(PLAYER_META.map(createPlayer));
    setActivePlayerIndex(0);
  };

  const playerSummaries = PLAYER_META.map((meta, index) => ({
    meta,
    state: players[index],
    totals: totalsByPlayer[index],
  }));

  const activePlayerMeta = PLAYER_META[activePlayerIndex];

  return (
    <div className="min-h-screen px-4 pb-16 pt-10 text-base-200 md:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-white/50">
              Lost Cities
            </p>
            <h1 className="text-4xl font-semibold text-white">
              원정 점수 계산기
            </h1>
            <p className="mt-2 text-sm text-white/60">
              공유 게임보드에서 A/B의 카드 점유 상태를 한눈에 확인합니다.
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white transition hover:border-white/60"
          >
            초기화
          </button>
        </header>

        <section className="grid gap-4 md:grid-cols-2">
          {playerSummaries.map(({ meta, totals }) => (
            <div
              key={meta.id}
              className="rounded-2xl border border-white/10 bg-base-800/60 px-5 py-4 shadow-soft"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/50">
                    Player {meta.short}
                  </p>
                  <h2 className="text-2xl font-semibold text-white">
                    {meta.name}
                  </h2>
                </div>
                <span
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border text-base font-semibold"
                  style={{
                    backgroundColor: meta.accent,
                    color: meta.theme === "light" ? "#0d1117" : "#ffffff",
                    borderColor:
                      meta.theme === "dark" ? "rgba(255,255,255,0.35)" : meta.accent,
                  }}
                >
                  {meta.short}
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div className="text-sm text-white/60">현재 합계</div>
                <div className="text-3xl font-semibold text-white">
                  {totals.grandTotal}
                </div>
              </div>
              <div className="mt-2 flex gap-3 text-xs text-white/50">
                <span>원정 {totals.expeditionTotal}</span>
                <span>목표 +{totals.goalScore}</span>
              </div>
            </div>
          ))}
        </section>

        <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-base-800/60 px-5 py-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/50">
              Active Player
            </p>
            <div className="flex items-center gap-2">
              <span
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border text-xs font-semibold"
                style={{
                  backgroundColor: activePlayerMeta.accent,
                  color: activePlayerMeta.theme === "light" ? "#0d1117" : "#ffffff",
                  borderColor:
                    activePlayerMeta.theme === "dark"
                      ? "rgba(255,255,255,0.35)"
                      : activePlayerMeta.accent,
                }}
              >
                {activePlayerMeta.short}
              </span>
              <span className="text-lg font-semibold text-white">
                {activePlayerMeta.name}
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            {PLAYER_META.map((player, index) => {
              const isActive = activePlayerIndex === index;
              return (
                <button
                  key={player.id}
                  type="button"
                  onClick={() => setActivePlayerIndex(index)}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                    isActive
                      ? "border-white bg-white text-base-900"
                      : "border-white/20 text-white hover:border-white/60"
                  }`}
                >
                  {player.name}
                </button>
              );
            })}
          </div>
        </section>

        <main className="flex flex-col gap-6">
          <section className="grid auto-cols-[minmax(260px,1fr)] grid-flow-col gap-6 overflow-x-auto pb-2 xl:grid-cols-5 xl:overflow-visible xl:pb-0">
            {EXPEDITIONS.map((meta, expeditionIndex) => (
              <ExpeditionCard
                key={meta.id}
                meta={meta}
                players={PLAYER_META}
                expeditions={players.map(
                  (player) => player.expeditions[expeditionIndex]
                )}
                activePlayerIndex={activePlayerIndex}
                onWagersChange={(value) =>
                  handleWagersChange(activePlayerIndex, expeditionIndex, value)
                }
                onToggleNumber={(value) =>
                  handleToggleNumber(activePlayerIndex, expeditionIndex, value)
                }
              />
            ))}
          </section>

          <section className="grid gap-6 lg:grid-cols-2">
            {playerSummaries.map(({ meta, state }, index) => (
              <GoalsPanel
                key={`${meta.id}-goals`}
                title={meta.name}
                accent={meta.accent}
                theme={meta.theme}
                goalCount={state.goals}
                onChange={(value) => handleGoalCountChange(index, value)}
              />
            ))}
          </section>

          <section className="grid gap-6 lg:grid-cols-2">
            {playerSummaries.map(({ meta, totals }) => (
              <Summary
                key={`${meta.id}-summary`}
                title={meta.name}
                accent={meta.accent}
                theme={meta.theme}
                expeditions={EXPEDITIONS}
                results={totals.expeditionResults}
                expeditionTotal={totals.expeditionTotal}
                goalScore={totals.goalScore}
                grandTotal={totals.grandTotal}
              />
            ))}
          </section>
        </main>
      </div>
    </div>
  );
};

export default App;
