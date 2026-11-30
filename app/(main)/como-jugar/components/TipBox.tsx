"use client";

import type { ReactElement } from "react";

import { RichText } from "./RichText";

interface TipBoxProps {
  content: string;
  title?: string;
}

export function TipBox({ content, title }: TipBoxProps): ReactElement {
  return (
    <div className="rounded-2xl border border-[var(--accent)]/30 bg-[var(--surface-strong)] p-5 text-center">
      {title ? (
        <h3 className="mb-2 font-[var(--font-title)] text-xl text-[var(--accent)]">
          {title}
        </h3>
      ) : null}
      <RichText content={content} />
    </div>
  );
}
