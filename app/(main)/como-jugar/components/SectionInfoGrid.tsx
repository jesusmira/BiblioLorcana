"use client";

import type { ReactElement } from "react";

import { AnatomyPoint } from "./AnatomyPoint";
import { SectionHeading } from "./SectionHeading";
import { TipBox } from "./TipBox";

interface InfoItem {
  title: string;
  desc: string;
}

interface SectionInfoGridProps {
  data: {
    title: string;
    subtitle?: string;
    items: readonly InfoItem[];
    tip?: string;
  };
}

export function SectionInfoGrid({ data }: SectionInfoGridProps): ReactElement {
  return (
    <section className="space-y-8">
      <SectionHeading title={data.title} subtitle={data.subtitle} />
      <div className="grid gap-4 md:grid-cols-2">
        {data.items.map((item) => (
          <AnatomyPoint key={item.title} title={item.title} desc={item.desc} />
        ))}
      </div>
      {data.tip ? <TipBox content={data.tip} /> : null}
    </section>
  );
}
