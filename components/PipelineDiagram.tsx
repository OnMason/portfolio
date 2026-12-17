import type { CSSProperties } from "react";

// A load-use hazard in a 5-stage pipeline: the dependent add waits one cycle,
// then takes the loaded value from MEM/WB forwarding.
const rows = [
  { op: "lw x5", stages: ["IF", "ID", "EX", "MEM", "WB", "", "", ""] },
  { op: "add x6, x5", stages: ["", "IF", "ID", "stall", "EX", "MEM", "WB", ""] },
  { op: "sub x7", stages: ["", "", "IF", "stall", "ID", "EX", "MEM", "WB"] },
];

const stageColor: Record<string, string> = {
  IF: "var(--color-signal)",
  ID: "var(--color-lilac)",
  EX: "var(--color-copper)",
  MEM: "var(--color-phosphor)",
  WB: "var(--color-zinc-300)",
  stall: "var(--color-flare)",
};

const legend = [
  ["IF", "Fetch"],
  ["ID", "Decode"],
  ["EX", "Execute"],
  ["MEM", "Memory"],
  ["WB", "Writeback"],
  ["stall", "Stall"],
];

export default function PipelineDiagram() {
  return (
    <figure className="min-w-0">
      <table
        aria-label="Five-stage RISC-V pipeline timing for a load-use hazard: one stall cycle, then forwarding"
        className="pipeline w-full table-fixed border-separate border-spacing-1 text-center text-[10px] tabular-nums sm:text-xs">
        <thead className="text-zinc-500">
          <tr>
            <th className="w-[24%] text-left font-normal">Cycle</th>
            {rows[0].stages.map((_, i) => (
              <th key={i} className="font-normal">
                {i + 1}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.op} className="cursor-default">
              <th className="truncate text-left font-normal text-zinc-300">
                {row.op}
              </th>
              {row.stages.map((stage, i) => (
                <td
                  key={i}
                  className={
                    stage === ""
                      ? ""
                      : `stage py-2 ${stage === "stall" ? "stage-stall" : ""}`
                  }
                  style={
                    stage === ""
                      ? undefined
                      : ({ "--accent": stageColor[stage], "--cycle": i } as CSSProperties)
                  }
                >
                  {stage === "stall" ? "–" : stage}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-zinc-400">
        {legend.map(([stage, label]) => (
          <span key={stage} className="flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className={`size-2.5 rounded-sm border ${stage === "stall" ? "border-dashed" : ""}`}
              style={{
                borderColor: stageColor[stage],
                background: stage === "stall" ? "transparent" : stageColor[stage],
              }}
            />
            {label}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
