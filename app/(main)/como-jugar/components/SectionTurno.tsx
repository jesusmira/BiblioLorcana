"use client";

import type { ReactElement } from "react";
import { PlayIcon } from "@heroicons/react/24/outline";

import { RichText } from "./RichText";

interface PhaseStep {
  title: string;
  desc: string;
}

interface Phase {
  title: string;
  accent: boolean;
  steps: readonly PhaseStep[];
}

interface SectionTurnoProps {
  data: {
    title: string;
    phases: readonly Phase[];
  };
}

export function SectionTurno({ data }: SectionTurnoProps): ReactElement {
  return (
    <section className="rounded-[32px] border border-[var(--stroke)] bg-[var(--surface-soft)] p-8 lg:p-12 max-[600px]:p-5">
      <h2 className="mb-12 flex items-center justify-center gap-4 text-center font-[var(--font-title)] text-4xl max-[600px]:mb-8 max-[600px]:text-3xl">
        <PlayIcon className="h-10 w-10 shrink-0 text-[var(--accent)]" />
        {data.title}
      </h2>

      <div className="grid gap-6 md:grid-cols-3">
        {data.phases.map((phase) => (
          <div
            key={phase.title}
            className="space-y-4 rounded-2xl border border-[var(--stroke)] bg-[var(--surface-strong)] p-6"
          >
            <h3
              className={`text-2xl font-bold ${phase.accent ? "text-[var(--accent)]" : "text-[var(--ink)]"}`}
            >
              {phase.title}
            </h3>
            <ul className="space-y-4">
              {phase.steps.map((step) => (
                <li key={step.title} className="space-y-1">
                  <h4 className="font-semibold text-[var(--ink)]">
                    {step.title}
                  </h4>
                  <RichText
                    content={step.desc}
                    className="text-sm leading-relaxed text-[var(--muted)]"
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
