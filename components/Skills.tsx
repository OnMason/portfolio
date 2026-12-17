import type { CSSProperties } from "react";
import Section from "@/components/Section";
import { skillGroups, type SkillLevel } from "@/data/content";

const groupAccents: Record<string, string> = {
  Hardware: "var(--color-copper)",
  Software: "var(--color-signal)",
  "AI/ML": "var(--color-lilac)",
};

const levels: SkillLevel[] = ["Advanced", "Intermediate", "Beginner"];

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-10 md:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            data-spotlight="soft"
            style={{ "--accent": groupAccents[group.title] } as CSSProperties}
            className="-m-4 rounded-xl p-4"
          >
            <h3 className="border-b border-[color-mix(in_srgb,var(--accent)_45%,transparent)] pb-3 text-base font-semibold text-zinc-100">
              {group.title}
            </h3>
            <dl className="mt-4 space-y-4 text-sm leading-relaxed">
              {levels.map((level) => {
                const names = group.skills
                  .filter((skill) => skill.level === level)
                  .map((skill) => skill.name);
                if (names.length === 0) return null;
                return (
                  <div key={level}>
                    <dt
                      className={
                        level === "Advanced" ? "text-[var(--accent)]" : "text-zinc-500"
                      }
                    >
                      {level}
                    </dt>
                    <dd
                      className={
                        level === "Advanced" ? "text-zinc-100" : "text-zinc-400"
                      }
                    >
                      {names.join(", ")}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        ))}
      </div>
    </Section>
  );
}
