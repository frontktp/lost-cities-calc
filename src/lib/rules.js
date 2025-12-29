const MIN_NUMBER = 2;
const MAX_NUMBER = 10;
const MAX_WAGERS = 3;

export const validateExpedition = (expedition) => {
  const errors = [];
  const numbers = Array.isArray(expedition.numbers) ? expedition.numbers : [];
  const wagersCount = Number(expedition.wagersCount ?? 0);

  if (Number.isNaN(wagersCount) || wagersCount < 0) {
    errors.push("연구카드 수는 0 이상이어야 합니다.");
  }

  if (wagersCount > MAX_WAGERS) {
    errors.push("연구카드 수는 최대 3장입니다.");
  }

  const seen = new Set();
  let last = -Infinity;
  numbers.forEach((value) => {
    if (!Number.isInteger(value)) {
      errors.push("숫자카드는 정수여야 합니다.");
      return;
    }
    if (value < MIN_NUMBER || value > MAX_NUMBER) {
      errors.push("숫자카드는 2~10만 사용할 수 있습니다.");
    }
    if (seen.has(value)) {
      errors.push("숫자카드는 중복될 수 없습니다.");
    }
    if (value <= last) {
      errors.push("숫자카드는 오름차순이어야 합니다.");
    }
    seen.add(value);
    last = value;
  });

  return { errors };
};

export const computeExpeditionScore = (expedition) => {
  const { errors } = validateExpedition(expedition);
  if (errors.length > 0) {
    return { invalid: true, errors };
  }

  const numbers = Array.isArray(expedition.numbers) ? expedition.numbers : [];
  const wagersCount = Number(expedition.wagersCount ?? 0);
  const numbersSum = numbers.reduce((sum, value) => sum + value, 0);
  const cardCount = numbers.length + wagersCount;

  if (numbers.length === 0) {
    return {
      invalid: false,
      numbersSum: 0,
      cardCount: 0,
      base: 0,
      multiplier: 0,
      preBonus: 0,
      bonus: 0,
      expeditionScore: 0,
    };
  }

  const base = numbersSum - 20;
  const multiplier = 1 + wagersCount;
  const preBonus = base * multiplier;
  const bonus = cardCount >= 8 ? 20 : 0;
  const expeditionScore = preBonus + bonus;

  return {
    invalid: false,
    numbersSum,
    cardCount,
    base,
    multiplier,
    preBonus,
    bonus,
    expeditionScore,
  };
};

export const computeTotals = (state) => {
  const expeditionResults = state.expeditions.map((expedition) =>
    computeExpeditionScore(expedition)
  );

  const expeditionTotal = expeditionResults.reduce((sum, result) => {
    if (result.invalid) {
      return sum;
    }
    return sum + result.expeditionScore;
  }, 0);

  const goalCount = Array.isArray(state.goals)
    ? state.goals.filter(Boolean).length
    : Number(state.goals ?? 0);
  const goalScore = goalCount * 10;
  const grandTotal = expeditionTotal + goalScore;

  return { expeditionResults, expeditionTotal, goalScore, grandTotal };
};

export const runRuleSelfTest = () => {
  const cases = [
    { name: "empty", input: { wagersCount: 0, numbers: [] } },
    { name: "wagers only", input: { wagersCount: 2, numbers: [] } },
    { name: "normal", input: { wagersCount: 1, numbers: [2, 4, 6] } },
    { name: "bonus", input: { wagersCount: 0, numbers: [2, 3, 4, 5, 6, 7, 8, 9] } },
    { name: "invalid", input: { wagersCount: 4, numbers: [2, 2, 1] } },
  ];

  console.log("[rules] self-test");
  cases.forEach((item) => {
    console.log(item.name, computeExpeditionScore(item.input));
  });
};
