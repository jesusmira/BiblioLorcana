"use client";

import type { ReactElement } from "react";

import { RichText } from "./RichText";

interface StepItemProps {
  index: number;
  title: string;
  desc: string;
  isLast?: boolean;
}

export function StepItem({
  index,
  title,
  desc,
  isLast = false,
}: StepItemProps): ReactElement {
  return (
    <li className="relative flex gap-4">
      {!isLast ? (
        <span
          className="absolute left-5 top-11 bottom-[-1rem] w-px bg-[var(--stroke)]"
          aria-hidden="true"
        />
      ) : null}
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--surface)] font-bold text-[var(--accent)]">
        {index}
      </span>
      <div className="flex-1 pb-2 pt-1.5">
        <h3 className="font-bold text-[var(--ink)]">{title}</h3>
        <RichText
          content={desc}
          className="mt-1 text-sm leading-relaxed text-[var(--muted)]"
        />
      </div>
    </li>
  );
}
