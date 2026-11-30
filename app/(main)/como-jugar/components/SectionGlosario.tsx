import type { ReactElement } from "react";

import { SectionHeading } from "./SectionHeading";

interface GlossaryItem {
  term: string;
  english: string;
  desc: string;
}

interface SectionGlosarioProps {
  data: {
    title: string;
    subtitle: string;
    items: readonly GlossaryItem[];
  };
}

export function SectionGlosario({ data }: SectionGlosarioProps): ReactElement {
  return (
    <section className="space-y-8">
      <SectionHeading title={data.title} subtitle={data.subtitle} />
      <dl className="grid gap-x-8 gap-y-5 rounded-[24px] border border-[var(--stroke)] bg-[var(--surface)] p-8 sm:grid-cols-2 max-[600px]:p-5">
        {data.items.map((item) => (
          <div
            key={item.term}
            className="border-b border-[var(--stroke)]/50 pb-4"
          >
            <dt className="flex flex-wrap items-baseline gap-2">
              <span className="font-bold text-[var(--ink)]">{item.term}</span>
              <span className="text-xs uppercase tracking-wider text-[var(--muted)]">
                {item.english}
              </span>
            </dt>
            <dd className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
              {item.desc}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
