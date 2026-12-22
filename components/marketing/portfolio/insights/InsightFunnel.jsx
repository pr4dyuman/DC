import { ChevronRight } from "lucide-react";

import { formatCompactNumber, formatGroupedNumber } from "@/lib/marketing-portfolio-charts";

import InsightPanel from "./InsightPanel";

// Millions read better short (3.4M); smaller numbers keep every digit.
function formatStage(value) {
  return value >= 1_000_000 ? formatCompactNumber(value) : formatGroupedNumber(value);
}

function rate(value, previous) {
  const percent = (value / previous) * 100;
  return percent >= 10 ? Math.round(percent) : Number(percent.toFixed(1));
}

// How wide the panel has to be before the steps sit side by side, by how many
// there are (2 to 6). Side by side, two lines are kept for the small print so
// the numbers stay level. Written out in full so Tailwind sees every class.
const ROW_LAYOUT = {
  2: { list: "@sm:flex-row @sm:items-stretch", step: "@sm:flex-row", arrow: "@sm:px-1 @sm:py-0", icon: "@sm:rotate-0", sub: "@sm:min-h-8" },
  3: { list: "@lg:flex-row @lg:items-stretch", step: "@lg:flex-row", arrow: "@lg:px-1 @lg:py-0", icon: "@lg:rotate-0", sub: "@lg:min-h-8" },
  4: { list: "@2xl:flex-row @2xl:items-stretch", step: "@2xl:flex-row", arrow: "@2xl:px-1 @2xl:py-0", icon: "@2xl:rotate-0", sub: "@2xl:min-h-8" },
  5: { list: "@4xl:flex-row @4xl:items-stretch", step: "@4xl:flex-row", arrow: "@4xl:px-1 @4xl:py-0", icon: "@4xl:rotate-0", sub: "@4xl:min-h-8" },
  6: { list: "@6xl:flex-row @6xl:items-stretch", step: "@6xl:flex-row", arrow: "@6xl:px-1 @6xl:py-0", icon: "@6xl:rotate-0", sub: "@6xl:min-h-8" },
};

// The steps from first view to result, with the share that made it through
// each step. Boxes are not drawn to scale: the numbers carry the comparison.
export default function InsightFunnel({ insight, sample }) {
  const { stages } = insight;
  const last = stages.length - 1;
  const row = ROW_LAYOUT[stages.length] || ROW_LAYOUT[6];

  return (
    <InsightPanel title={insight.title} note={insight.note} sample={sample}>
      {/* The steps sit side by side only when the panel itself is wide enough:
          on screen width alone, a half-width panel cut off the last step. */}
      <div className="@container flex flex-1 flex-col">
        <ol className={`flex flex-1 flex-col gap-2 ${row.list}`}>
          {stages.map((stage, index) => (
            <li key={stage.label} className={`flex flex-1 flex-col ${row.step}`}>
              {index > 0 ? (
                <span className={`flex items-center justify-center py-1 text-[#F5EE30] ${row.arrow}`} aria-hidden="true">
                  <ChevronRight className={`h-5 w-5 rotate-90 ${row.icon}`} />
                </span>
              ) : null}
              <div
                className={`flex flex-1 flex-col rounded-lg border p-4 sm:p-5 ${
                  index === last ? "border-[#F5EE30] bg-[#F5EE30]/[0.08]" : "border-white/10 bg-white/[0.03]"
                }`}
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/55">{stage.label}</p>
                <p className={`mt-auto pt-3 text-3xl font-bold tabular-nums ${index === last ? "text-[#F5EE30]" : "text-white"}`}>
                  {formatStage(stage.value)}
                </p>
                {index > 0 ? (
                  <p className={`mt-2 text-xs text-white/55 ${row.sub}`}>
                    <span className="font-bold text-white/85">{rate(stage.value, stages[index - 1].value)}%</span> of{" "}
                    {stages[index - 1].label.toLowerCase()}
                  </p>
                ) : (
                  <p className={`mt-2 text-xs text-white/40 ${row.sub}`}>Starting point</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </InsightPanel>
  );
}
