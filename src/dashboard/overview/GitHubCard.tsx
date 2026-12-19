import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { SectionCard } from "@/dashboard/SectionCard";
import type { GitHubStats } from "@/lib/github";
import { Button } from "@/ui/button";

const dateFormat = new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export function GitHubCard({ stats, profileUrl, className }: { stats: GitHubStats | null; profileUrl: string; className?: string }) {
  if (!stats) {
    return (
      <SectionCard title="GitHub" link={{ href: profileUrl, label: "Profile" }} className={className}>
        <p className="text-sm text-muted-foreground">Code, experiments and open-source work live on GitHub.</p>
      </SectionCard>
    );
  }

  const max = stats.languages[0]?.repos ?? 1;

  return (
    <SectionCard
      title="GitHub"
      description={`Public data, updated ${dateFormat.format(new Date(stats.fetchedAt))}`}
      link={{ href: stats.profileUrl, label: `@${stats.login}` }}
      className={className}
      contentClassName="grid gap-5 sm:grid-cols-2"
    >
      <div className="flex flex-col gap-5">
      <dl className="grid grid-cols-2 gap-3">
        {[
          ["Public repos", stats.publicRepos],
          ["Followers", stats.followers],
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg bg-muted/60 p-3">
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="text-xl font-bold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>

      {stats.languages.length > 0 && (
        <div>
          <h3 className="mb-2 text-sm font-medium">Top languages <span className="font-normal text-muted-foreground">(repos)</span></h3>
          <ul className="flex flex-col gap-2">
            {stats.languages.map((lang) => (
              <li key={lang.name} className="grid grid-cols-[6.5rem_1fr_2rem] items-center gap-2 text-sm">
                <span className="truncate">{lang.name}</span>
                <span className="h-2 rounded-full bg-muted">
                  <span className="block h-full rounded-full bg-primary" style={{ width: `${(lang.repos / max) * 100}%` }} />
                </span>
                <span className="text-right text-muted-foreground tabular-nums">{lang.repos}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      </div>

      <div className="flex flex-col gap-2">
        {stats.recent.length > 0 && (
          <>
            <h3 className="text-sm font-medium">Recently pushed</h3>
            <ul className="flex flex-col gap-1.5">
              {stats.recent.map((repo) => (
                <li key={repo.name}>
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-lg border px-3 py-2 text-sm transition-colors outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50"
                  >
                    <FolderGit2 className="size-4 shrink-0 text-brand-ink" aria-hidden="true" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium">{repo.name}</span>
                      {repo.description && <span className="block truncate text-xs text-muted-foreground">{repo.description}</span>}
                    </span>
                    <span className="shrink-0 text-right text-xs text-muted-foreground">
                      {repo.language && <span className="block">{repo.language}</span>}
                      <span className="block tabular-nums">{dateFormat.format(new Date(repo.pushedAt))}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
        <Button variant="outline" size="sm" className="mt-auto" asChild>
          <a href={`${stats.profileUrl}?tab=repositories`} target="_blank" rel="noreferrer">
            View all {stats.publicRepos} repositories
            <ArrowUpRight aria-hidden="true" />
          </a>
        </Button>
      </div>
    </SectionCard>
  );
}
