"use client";

import React from "react";

type Props = { value: number; label?: string };

export default function Progress({ value, label }: Props) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className="w-full">
      {label ? (
        <div className="mb-1 text-xs text-zinc-600">{label}</div>
      ) : null}
      <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200">
        <div
          className="h-full bg-zinc-900 transition-[width] duration-200"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
