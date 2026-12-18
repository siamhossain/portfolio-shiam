export interface GitHubStats {
  login: string;
  profileUrl: string;
  publicRepos: number;
  followers: number;
  /** Primary programming language of each public, non-fork repo, counted per repo. */
  languages: { name: string; repos: number }[];
  recent: { name: string; url: string; description: string | null; language: string | null; pushedAt: string }[];
  fetchedAt: string;
}

interface ApiRepo {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  fork: boolean;
  pushed_at: string;
}

/**
 * Reads public GitHub data once, at build time (the site is a static export).
 * Returns null on any failure so the build never breaks over a rate limit or
 * offline machine; the card then shows only a profile link.
 * Set GITHUB_TOKEN in the build environment to raise the API rate limit.
 */
export async function getGitHubStats(username: string): Promise<GitHubStats | null> {
  const headers: HeadersInit = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, { headers }),
      fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=pushed`, { headers }),
    ]);
    if (!userRes.ok || !reposRes.ok) return null;
    const user = await userRes.json();
    const repos: ApiRepo[] = (await reposRes.json()).filter((r: ApiRepo) => !r.fork);
    return summarise(user, repos);
  } catch {
    return null;
  }
}

/** Markup and styling are left out: the chart is about programming languages. */
const NOT_PROGRAMMING = new Set(["HTML", "CSS", "SCSS", "Sass", "Less"]);

export function summarise(
  user: { login: string; html_url: string; public_repos: number; followers: number },
  repos: ApiRepo[],
  now = new Date(),
): GitHubStats {
  const counts = new Map<string, number>();
  for (const repo of repos) {
    if (repo.language && !NOT_PROGRAMMING.has(repo.language)) counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }
  const languages = [...counts]
    .map(([name, n]) => ({ name, repos: n }))
    .sort((a, b) => b.repos - a.repos || a.name.localeCompare(b.name))
    .slice(0, 5);

  const recent = [...repos]
    .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
    .slice(0, 3)
    .map((r) => ({ name: r.name, url: r.html_url, description: r.description, language: r.language, pushedAt: r.pushed_at }));

  return {
    login: user.login,
    profileUrl: user.html_url,
    publicRepos: user.public_repos,
    followers: user.followers,
    languages,
    recent,
    fetchedAt: now.toISOString(),
  };
}

export function usernameFromUrl(url: string | undefined): string | null {
  const match = url?.match(/github\.com\/([^/?#]+)/);
  return match ? match[1] : null;
}
