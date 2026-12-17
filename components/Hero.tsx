import type { CSSProperties } from "react";
import PipelineDiagram from "@/components/PipelineDiagram";
import { hero, site } from "@/data/content";

export default function Hero() {
  const [name, focus] = hero.headline.split(" | ");
  const termColors = ["var(--color-copper)", "var(--color-signal)", "var(--color-phosphor)"];
  const parts = focus.split(/(, | & )/);

  return (
    <section className="mx-auto grid max-w-5xl items-center gap-14 px-6 py-20 sm:py-28 lg:grid-cols-[1.15fr_1fr]">
      <div>
        <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-zinc-100 sm:text-5xl">
          {name}
          <span className="mt-2 block text-xl font-medium text-zinc-500 sm:text-2xl">
            {parts.map((part, i) =>
              i % 2 === 0 ? (
                <span key={i} style={{ color: termColors[i / 2] } as CSSProperties}>
                  {part}
                </span>
              ) : (
                part
              ),
            )}
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          {hero.subheadline}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4 text-sm">
          <a
            href={`mailto:${site.email}`}
            className="rounded-md border border-zinc-700 px-4 py-2 font-medium text-zinc-100 transition-colors hover:border-signal hover:text-signal"
          >
            Get in touch
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 transition-colors hover:text-zinc-100"
          >
            GitHub ↗
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-400 transition-colors hover:text-zinc-100"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
      <PipelineDiagram />
    </section>
  );
}
