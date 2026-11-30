import type { ReactElement } from "react";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export function SectionHeading({
  title,
  subtitle,
}: SectionHeadingProps): ReactElement {
  return (
    <div className="space-y-2 text-center">
      <h2 className="font-[var(--font-title)] text-4xl max-[600px]:text-3xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mx-auto max-w-2xl text-[var(--muted)]">{subtitle}</p>
      ) : null}
    </div>
  );
}
