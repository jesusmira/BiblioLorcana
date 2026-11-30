"use client";

import type { ReactElement } from "react";

import { ChallengeSimulator } from "./ChallengeSimulator";
import type { SimulatorLabels } from "./ChallengeSimulator";
import { RichText } from "./RichText";
import { SectionHeading } from "./SectionHeading";
import { StepItem } from "./StepItem";

interface Step {
  title: string;
  desc: string;
}

interface SectionDesafioProps {
  data: {
    title: string;
    subtitle: string;
    steps: readonly Step[];
    notes: readonly string[];
    simulator: SimulatorLabels;
  };
}

export function SectionDesafio({ data }: SectionDesafioProps): ReactElement {
  return (
    <section className="space-y-8">
      <SectionHeading title={data.title} subtitle={data.subtitle} />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[24px] border border-[var(--stroke)] bg-[var(--surface)] p-8 shadow-[var(--panel-shadow)] max-[600px]:p-5">
          <ol className="space-y-6">
            {data.steps.map((step, index) => (
              <StepItem
                key={step.title}
                index={index + 1}
                title={step.title}
                desc={step.desc}
                isLast={index === data.steps.length - 1}
              />
            ))}
          </ol>
        </div>
        <ul className="flex flex-col gap-4">
          {data.notes.map((note) => (
            <li
              key={note}
              className="flex gap-3 rounded-2xl border border-[var(--stroke)] bg-[var(--surface-soft)] p-5"
            >
              <span
                className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)]"
                aria-hidden="true"
              />
              <RichText
                content={note}
                className="text-sm leading-relaxed text-[var(--muted)]"
              />
            </li>
          ))}
        </ul>
      </div>
      <ChallengeSimulator labels={data.simulator} />
    </section>
  );
}
