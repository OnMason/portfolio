import type { CSSProperties } from "react";
import Section from "@/components/Section";
import { experience } from "@/data/content";

const accents = [
  "var(--color-flare)",
  "var(--color-signal)",
  "var(--color-lilac)",
  "var(--color-phosphor)",
];

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="divide-y divide-zinc-800">
        {experience.map((job, i) => (
          <article
            key={`${job.role}-${job.company}`}
            data-spotlight="soft"
            style={{ "--accent": accents[i % accents.length] } as CSSProperties}
            className="-mx-4 grid gap-3 rounded-xl px-4 py-8 md:grid-cols-[13rem_1fr] md:gap-8"
          >
            <p className="text-sm leading-relaxed text-zinc-500">
              <span className="block text-zinc-300">{job.dates}</span>
              {job.location}
            </p>
            <div>
              <h3 className="flex items-center gap-2.5 text-lg font-semibold text-zinc-100">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full bg-[var(--accent)]"
                />
                {job.company}
              </h3>
              <p className="pl-[1.125rem] text-sm text-zinc-400">{job.role}</p>
              {job.bullets.length > 0 && (
                <ul className="mt-4 ml-[1.125rem] max-w-2xl list-disc space-y-2 pl-4 text-sm leading-relaxed text-zinc-400 marker:text-zinc-600">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
