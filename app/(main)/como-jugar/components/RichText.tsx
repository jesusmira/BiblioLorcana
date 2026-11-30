"use client";

import type { ReactElement } from "react";
import ReactMarkdown from "react-markdown";

interface RichTextProps {
  content: string;
  className?: string;
}

export function RichText({
  content,
  className = "text-[var(--muted)] leading-relaxed",
}: RichTextProps): ReactElement {
  return (
    <ReactMarkdown
      components={{
        p: ({ children }) => (
          <p className={`${className} [&:not(:first-child)]:mt-3`}>{children}</p>
        ),
        strong: ({ children }) => (
          <strong className="font-bold text-[var(--ink)]">{children}</strong>
        ),
        em: ({ children }) => (
          <em className="italic text-[var(--ink)]">{children}</em>
        ),
        a: ({ children, href }) => (
          <a
            href={href}
            className="font-semibold text-[var(--accent)] underline underline-offset-2 hover:opacity-80"
          >
            {children}
          </a>
        ),
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
