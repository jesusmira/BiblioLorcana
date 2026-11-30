"use client";

import type { ReactElement } from "react";

import { CombatCard } from "./CombatCard";
import { SectionHeading } from "./SectionHeading";
import { TipBox } from "./TipBox";

interface ActionItem {
  title: string;
  action: string;
  result: string;
  icon: string;
}

interface SectionAccionesProps {
  data: {
    title: string;
    subtitle: string;
    items: readonly ActionItem[];
    secado: {
      title: string;
      content: string;
    };
  };
}

export function SectionAcciones({ data }: SectionAccionesProps): ReactElement {
  return (
    <section className="space-y-8">
      <SectionHeading title={data.title} subtitle={data.subtitle} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.items.map((item) => (
          <CombatCard
            key={item.title}
            title={item.title}
            action={item.action}
            result={item.result}
            icon={item.icon}
          />
        ))}
      </div>
      <TipBox title={data.secado.title} content={data.secado.content} />
    </section>
  );
}
