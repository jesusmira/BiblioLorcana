"use client";

import type { ReactElement } from "react";

import { SectionHeading } from "./SectionHeading";
import { StepItem } from "./StepItem";
import { TipBox } from "./TipBox";

interface Step {
  title: string;
  desc: string;
}

interface SectionStepsProps {
  data: {
    title: string;
    subtitle?: string;
    steps: readonly Step[];
    tip?: string;
  };
}

export function SectionSteps({ data }: SectionStepsProps): ReactElement {
  return (
    <section className="space-y-8">
      <SectionHeading title={data.title} subtitle={data.subtitle} />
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
      {data.tip ? <TipBox content={data.tip} /> : null}
    </section>
  );
}
