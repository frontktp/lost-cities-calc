import React from "react";

const NumberToggle = ({ value, active, onToggle }) => {
  return (
    <button
      type="button"
      onClick={() => onToggle(value)}
      className={`h-9 w-9 rounded-full border text-sm font-semibold transition ${
        active
          ? "border-white bg-white text-base-900"
          : "border-white/20 text-white hover:border-white/60"
      }`}
    >
      {value}
    </button>
  );
};

export default NumberToggle;
