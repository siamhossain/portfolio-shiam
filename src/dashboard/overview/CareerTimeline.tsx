import { SectionCard } from "@/dashboard/SectionCard";
import { staticData } from "@/data/staticData";
import { formatDuration, parsePeriod } from "@/lib/career";

/** Each job drawn to scale on one year axis, from the dates in staticData. */
export function CareerTimeline({ className }: { className?: string }) {
  const jobs = staticData.experience_section.data
    .filter((job) => job.year)
    .map((job) => ({ ...job, period: parsePeriod(job.year!) }))
    .sort((a, b) => b.period.start - a.period.start); // latest job first

  const firstYear = Math.floor(Math.min(...jobs.map((j) => j.period.start)) / 12);
  const lastYear = Math.floor(Math.max(...jobs.map((j) => j.period.end)) / 12);
  const axisStart = firstYear * 12;
  const span = (lastYear + 1) * 12 - axisStart;
  const pct = (months: number) => `${(months / span) * 100}%`;
  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => firstYear + i);
  const total = jobs.reduce((sum, j) => sum + j.period.months, 0);

  return (
    <SectionCard
      title="Career timeline"
      description={`${formatDuration(total)} across ${jobs.length} companies`}
      link={{ href: "/experience", label: "Details" }}
      className={className}
    >
      <ol className="flex flex-col gap-4">
        {jobs.map((job) => (
          <li key={job.title} className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="min-w-0 truncate">
                <span className="font-medium">{job.title}</span>
                <span className="text-muted-foreground"> · {job.designation}</span>
              </span>
              <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{formatDuration(job.period.months)}</span>
            </div>
            <div className="relative h-3 rounded-full bg-muted" title={`${job.title}: ${job.year}`}>
              <div
                className="absolute inset-y-0 rounded-full bg-primary"
                style={{ left: pct(job.period.start - axisStart), width: pct(job.period.months) }}
              />
            </div>
            <span className="sr-only">{job.year}</span>
          </li>
        ))}
      </ol>
      <div className="relative mt-2 h-4 text-[11px] text-muted-foreground tabular-nums" aria-hidden="true">
        {years.map((y, i) => (
          // Each label is centred in its own year band, so neighbours never collide.
          <span
            key={y}
            className={i % 2 ? "absolute hidden text-center sm:block" : "absolute text-center"}
            style={{ left: pct(y * 12 - axisStart), width: pct(12) }}
          >
            {y}
          </span>
        ))}
      </div>
    </SectionCard>
  );
}
