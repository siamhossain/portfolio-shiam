import { SectionCard } from "@/dashboard/SectionCard";
import type { GitHubStats } from "@/lib/github";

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

      {stats.recent.length > 0 && (
        <div>
          <h3 className="mb-2 text-sm font-medium">Recently pushed</h3>
          <ul className="flex flex-col gap-3">
            {stats.recent.map((repo) => (
              <li key={repo.name} className="flex flex-col text-sm">
                <a href={repo.url} target="_blank" rel="noreferrer" className="font-medium text-brand-ink hover:underline">
                  {repo.name}
                </a>
                {repo.description && <span className="line-clamp-2 text-muted-foreground">{repo.description}</span>}
                <span className="text-xs text-muted-foreground">
                  {[repo.language, dateFormat.format(new Date(repo.pushedAt))].filter(Boolean).join(" · ")}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </SectionCard>
  );
}
