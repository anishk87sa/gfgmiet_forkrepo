"use client";
import { motion, useReducedMotion } from "motion/react";
import { useId } from "react";
export function SegmentedControl<T extends string>({
  value,
  options,
  onChange,
  label,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
  label: string;
}) {
  const id = useId(),
    reduced = useReducedMotion();
  return (
    <div className="segmented" role="group" aria-label={label}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
        >
          {value === o.value && (
            <motion.span
              aria-hidden="true"
              className="segment-active"
              layoutId={id}
              transition={{ duration: reduced ? 0 : 0.24 }}
            />
          )}
          <span>{o.label}</span>
        </button>
      ))}
    </div>
  );
}
