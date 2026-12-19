import { afterEach, describe, expect, test, vi } from "vitest";
import { getGitHubStats, summarise, usernameFromUrl } from "./github";

const repo = (name: string, language: string | null, pushed_at: string, fork = false) => ({
  name, language, pushed_at, fork, html_url: `https://github.com/u/${name}`, description: null,
});
const user = { login: "u", html_url: "https://github.com/u", public_repos: 4, followers: 7 };

describe("GitHub stats", () => {
  afterEach(() => vi.unstubAllGlobals());

  test("counts programming languages per repo (no markup) and lists the most recently pushed", () => {
    const stats = summarise(user, [
      repo("a", "TypeScript", "2026-01-01T00:00:00Z"),
      repo("b", "TypeScript", "2026-03-01T00:00:00Z"),
      repo("c", "JavaScript", "2026-02-01T00:00:00Z"),
      repo("d", null, "2025-01-01T00:00:00Z"),
      repo("e", "HTML", "2024-01-01T00:00:00Z"),
      repo("f", "HTML", "2024-01-01T00:00:00Z"),
      repo("g", "HTML", "2024-01-01T00:00:00Z"),
    ]);
    expect(stats.languages).toEqual([
      { name: "TypeScript", repos: 2 },
      { name: "JavaScript", repos: 1 },
    ]);
    expect(stats.recent.map((r) => r.name)).toEqual(["b", "c", "a", "d"]); // newest 4
  });

  test("returns null instead of failing the build when the API errors", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("rate limited", { status: 403 })));
    expect(await getGitHubStats("u")).toBeNull();
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    expect(await getGitHubStats("u")).toBeNull();
  });

  test("drops forks", async () => {
    vi.stubGlobal("fetch", vi.fn()
      .mockResolvedValueOnce(Response.json(user))
      .mockResolvedValueOnce(Response.json([repo("mine", "Go", "2026-01-01T00:00:00Z"), repo("theirs", "Rust", "2026-02-01T00:00:00Z", true)])));
    const stats = await getGitHubStats("u");
    expect(stats?.recent.map((r) => r.name)).toEqual(["mine"]);
  });

  test("reads the username from a profile URL", () => {
    expect(usernameFromUrl("https://github.com/siamhossain")).toBe("siamhossain");
    expect(usernameFromUrl("https://example.com")).toBeNull();
  });
});
