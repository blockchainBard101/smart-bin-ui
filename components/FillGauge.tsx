import React, { useMemo } from 'react';

interface Props {
  value: number; // 0..100
  color: string; // tailwind color class base for stroke
}

export default function FillGauge({ value, color }: Props) {
  const percentage = Math.max(0, Math.min(100, value));
  const { radius, circumference, dash } = useMemo(() => {
    const r = 56;
    const c = 2 * Math.PI * r;
    const d = c * (percentage / 100);
    return { radius: r, circumference: c, dash: d };
  }, [percentage]);

  return (
    <div className="grid place-items-center" aria-label="Fill level gauge" role="img">
      <svg width="140" height="140" viewBox="0 0 140 140">
        <circle cx="70" cy="70" r={radius} strokeWidth="12" stroke="currentColor" className="text-gray-200 dark:text-gray-700" fill="none" />
        <circle
          cx="70"
          cy="70"
          r={radius}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference - dash}`}
          transform="rotate(-90 70 70)"
          className={`${color}`}
          fill="none"
        />
        <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" className="fill-current text-2xl font-semibold">
          {Math.round(percentage)}%
        </text>
      </svg>
    </div>
  );
}


