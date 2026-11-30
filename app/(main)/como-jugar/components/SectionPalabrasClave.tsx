import type { ReactElement } from "react";

import { SectionHeading } from "./SectionHeading";

interface Keyword {
  name: string;
  english: string;
  desc: string;
}

interface SectionPalabrasClaveProps {
  data: {
    title: string;
    subtitle: string;
    items: readonly Keyword[];
  };
}

export function SectionPalabrasClave({
  data,
}: SectionPalabrasClaveProps): ReactElement {
  return (
    <section className="space-y-8">
      <SectionHeading title={data.title} subtitle={data.subtitle} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.items.map((keyword) => (
          <article
            key={keyword.english}
            className="space-y-2 rounded-2xl border border-[var(--stroke)] bg-[var(--surface)] p-5 transition hover:border-[var(--accent)]"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-bold text-[var(--accent)]">
                {keyword.name}
              </h3>
              <span className="rounded-full bg-[var(--surface-soft)] px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                {keyword.english}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[var(--muted)]">
              {keyword.desc}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
