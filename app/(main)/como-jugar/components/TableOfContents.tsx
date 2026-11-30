import type { ReactElement } from "react";

interface TocItem {
  id: string;
  label: string;
}

interface TableOfContentsProps {
  items: readonly TocItem[];
}

export function TableOfContents({
  items,
}: TableOfContentsProps): ReactElement {
  return (
    <nav
      aria-label="Índice del tutorial"
      className="mb-16 rounded-[24px] border border-[var(--stroke)] bg-[var(--surface)] p-5"
    >
      <p className="mb-3 text-center text-xs font-semibold uppercase tracking-[0.3em] text-[var(--muted)]">
        Índice
      </p>
      <ol className="flex flex-wrap justify-center gap-2">
        {items.map((item, index) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--stroke)] px-3 py-1.5 text-sm text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span className="font-bold text-[var(--accent)]">
                {index + 1}
              </span>
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
