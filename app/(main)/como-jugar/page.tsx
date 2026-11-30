import type { ReactElement, ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";

import { ArrowLeftIcon } from "@heroicons/react/24/outline";

import {
  SectionAcciones,
  SectionAnatomia,
  SectionDesafio,
  SectionEstrategias,
  SectionGlosario,
  SectionInfoGrid,
  SectionMaestria,
  SectionObjetivo,
  SectionPalabrasClave,
  SectionProporcion,
  SectionSteps,
  SectionTiposCarta,
  SectionTurno,
  TableOfContents,
} from "./components";
import { CONTENT } from "./content";

const PAGE_DESCRIPTION =
  "Tutorial completo de Disney Lorcana desde cero: qué necesitas, cómo preparar la partida, el turno paso a paso, el desafío, todas las palabras clave y una partida de ejemplo.";

export const metadata: Metadata = {
  title: "Manual del Iluminador",
  description: PAGE_DESCRIPTION,
  openGraph: {
    title: "Manual del Iluminador | Archivo del Reino",
    description: PAGE_DESCRIPTION,
    url: "/como-jugar",
    images: [
      {
        url: `/api/og?title=${encodeURIComponent("Manual del Iluminador")}&description=${encodeURIComponent("Aprende a jugar a Disney Lorcana desde cero. Tutorial completo para nuevos jugadores.")}`,
        width: 1200,
        height: 630,
      },
    ],
  },
  alternates: {
    canonical: "/como-jugar",
  },
};

interface AnchorProps {
  id: string;
  children: ReactNode;
}

function Anchor({ id, children }: AnchorProps): ReactElement {
  return (
    <div id={id} className="scroll-mt-28">
      {children}
    </div>
  );
}

export default function ComoJugarPage(): ReactElement {
  const { header, toc, sections, sources, footer } = CONTENT;

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col px-4 pb-20 pt-24">
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-2 text-[var(--muted)] transition hover:text-[var(--ink)]"
      >
        <ArrowLeftIcon className="h-5 w-5" />
        Volver a la galería
      </Link>

      <header className="mb-10 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-[var(--accent)]">
          Aprende a jugar
        </p>
        <h1
          className="mt-4 text-3xl font-bold tracking-wide text-[var(--ink)] sm:text-4xl lg:text-5xl"
          style={{ fontFamily: "var(--font-title)" }}
        >
          <span className="text-[var(--accent)]">{header.title}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-[var(--muted)]">
          {header.subtitle}
        </p>
      </header>

      <TableOfContents items={toc} />

      <div className="space-y-20">
        <Anchor id="objetivo">
          <SectionObjetivo data={sections.objetivo} />
        </Anchor>
        <Anchor id="que-necesitas">
          <SectionInfoGrid data={sections.necesitas} />
        </Anchor>
        <Anchor id="anatomia">
          <SectionAnatomia data={sections.anatomia} />
        </Anchor>
        <Anchor id="tipos-carta">
          <SectionTiposCarta data={sections.tiposCarta} />
        </Anchor>
        <Anchor id="preparacion">
          <SectionSteps data={sections.preparacion} />
        </Anchor>
        <Anchor id="turno">
          <SectionTurno data={sections.turno} />
        </Anchor>
        <Anchor id="acciones">
          <SectionAcciones data={sections.acciones} />
        </Anchor>
        <Anchor id="desafio">
          <SectionDesafio data={sections.desafio} />
        </Anchor>
        <Anchor id="palabras-clave">
          <SectionPalabrasClave data={sections.palabrasClave} />
        </Anchor>
        <Anchor id="partida-ejemplo">
          <SectionSteps
            data={{
              title: sections.partidaEjemplo.title,
              subtitle: sections.partidaEjemplo.subtitle,
              steps: sections.partidaEjemplo.turns,
              tip: sections.partidaEjemplo.moral,
            }}
          />
        </Anchor>
        <Anchor id="consejos">
          <SectionInfoGrid data={sections.consejos} />
        </Anchor>
        <Anchor id="construir-mazo">
          <SectionProporcion data={sections.proporcion} />
        </Anchor>
        <Anchor id="estrategias">
          <div className="space-y-20">
            <SectionEstrategias data={sections.estrategias} />
            <SectionMaestria data={sections.maestria} />
          </div>
        </Anchor>
        <Anchor id="glosario">
          <SectionGlosario data={sections.glosario} />
        </Anchor>
      </div>

      <footer className="mt-24 space-y-6 text-center">
        <h3 className="font-[var(--font-title)] text-2xl">{footer.title}</h3>
        <Link
          href="/"
          className="buttonSolid inline-flex transform items-center gap-2 px-10 py-5 text-xl transition hover:scale-105 active:scale-95"
        >
          {footer.cta}
        </Link>
        <div className="mx-auto max-w-2xl space-y-2 pt-8 text-xs text-[var(--muted)]">
          <p>{sources.text}</p>
          <p className="flex flex-wrap justify-center gap-4">
            {sources.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[var(--ink)]"
              >
                {link.label}
              </a>
            ))}
          </p>
        </div>
      </footer>
    </main>
  );
}
