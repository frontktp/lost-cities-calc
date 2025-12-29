import React from "react";

const Stepper = ({ value, min = 0, max = 3, onChange }) => {
  const handleDecrement = () => {
    if (value > min) {
      onChange(value - 1);
    }
  };

  const handleIncrement = () => {
    if (value < max) {
      onChange(value + 1);
    }
  };

  return (
    <div className="flex items-center gap-1.5 flex-shrink-0">
      <button
        type="button"
        onClick={handleDecrement}
        disabled={value <= min}
        aria-label="감소"
        className="h-8 w-8 rounded-full border border-white/20 text-base font-semibold text-white transition-all
          hover:bg-white/10 hover:border-white/40
          focus:outline-none focus:ring-2 focus:ring-white/30
          active:scale-95
          disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:border-white/20"
      >
        −
      </button>
      <span className="w-6 text-center text-base font-bold tabular-nums">{value}</span>
      <button
        type="button"
        onClick={handleIncrement}
        disabled={value >= max}
        aria-label="증가"
        className="h-8 w-8 rounded-full border border-white/20 text-base font-semibold text-white transition-all
          hover:bg-white/10 hover:border-white/40
          focus:outline-none focus:ring-2 focus:ring-white/30
          active:scale-95
          disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:border-white/20"
      >
        +
      </button>
    </div>
  );
};

export default Stepper;
