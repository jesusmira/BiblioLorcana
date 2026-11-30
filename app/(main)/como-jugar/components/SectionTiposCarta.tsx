"use client";

import type { ReactElement } from "react";

import CardArtwork from "@/components/lorcana/CardArtwork";

import { RichText } from "./RichText";
import { SectionHeading } from "./SectionHeading";

interface CardTypeItem {
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  desc: string;
}

interface SectionTiposCartaProps {
  data: {
    title: string;
    subtitle: string;
    items: readonly CardTypeItem[];
  };
}

export function SectionTiposCarta({
  data,
}: SectionTiposCartaProps): ReactElement {
  return (
    <section className="space-y-8">
      <SectionHeading title={data.title} subtitle={data.subtitle} />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.items.map((item) => (
          <article
            key={item.title}
            className="flex flex-col gap-4 rounded-[24px] border border-[var(--stroke)] bg-[var(--surface)] p-5 shadow-[var(--card-shadow)] transition hover:border-[var(--accent)]"
          >
            <CardArtwork
              image={item.image}
              alt={item.imageAlt}
              loading="lazy"
              sizes="(max-width: 640px) 80vw, 280px"
              wrapperClassName="mx-auto aspect-[5/7] w-full max-w-[220px] overflow-hidden rounded-[14px]"
              imageClassName="h-full w-full object-contain"
            />
            <div className="space-y-1 text-center">
              <h3 className="font-[var(--font-title)] text-2xl text-[var(--accent)]">
                {item.title}
              </h3>
              <p className="text-xs uppercase tracking-[2px] text-[var(--muted)]">
                {item.subtitle}
              </p>
            </div>
            <RichText
              content={item.desc}
              className="text-sm leading-relaxed text-[var(--muted)]"
            />
          </article>
        ))}
      </div>
    </section>
  );
}
