import type { Metadata } from "next";
import { staticData } from "@/data/staticData";
import { formatDuration, parsePeriod } from "@/lib/career";
import { Badge } from "@/ui/badge";
import { Card } from "@/ui/card";

export const metadata: Metadata = {
  title: "Experience",
  description: "Shiam Hossain's work history as a frontend and full-stack developer.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  const jobs = staticData.experience_section.data
    .map((job) => ({ ...job, period: job.year ? parsePeriod(job.year) : null }))
    .sort((a, b) => (b.period?.start ?? 0) - (a.period?.start ?? 0)); // latest job first
  const total = jobs.reduce((sum, j) => sum + (j.period?.months ?? 0), 0);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted-foreground">
        {formatDuration(total)} of professional experience across {jobs.length} companies.
      </p>
      <ol className="relative flex flex-col gap-4 border-l-2 border-border pl-6 sm:pl-8">
        {jobs.map((job) => (
          <li key={job.title} className="relative">
            <span className="absolute top-6 -left-[33px] size-4 rounded-full border-4 border-background bg-primary sm:-left-[41px]" aria-hidden="true" />
            <Card className="px-5">
              <div className="flex flex-wrap items-start gap-4">
                {job.logo && (
                  <img src={job.logo} alt={`${job.title} logo`} width={48} height={48} className="size-12 rounded-lg border bg-white object-contain p-1" />
                )}
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-semibold">{job.designation}</h2>
                  <p className="text-sm text-muted-foreground">{job.title}</p>
                </div>
                <div className="flex flex-col items-start gap-1 sm:items-end">
                  <span className="text-sm tabular-nums">{job.year}</span>
                  {job.period && <Badge variant="success">{formatDuration(job.period.months)}</Badge>}
                </div>
              </div>
              {job.highlights && (
                <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm text-muted-foreground marker:text-primary">
                  {job.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
            </Card>
          </li>
        ))}
      </ol>
    </div>
  );
}
