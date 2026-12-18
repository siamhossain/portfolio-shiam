import { Achievements } from "@/dashboard/overview/Achievements";
import { CareerTimeline } from "@/dashboard/overview/CareerTimeline";
import { ContactCta } from "@/dashboard/overview/ContactCta";
import { FeaturedProjects } from "@/dashboard/overview/FeaturedProjects";
import { GitHubCard } from "@/dashboard/overview/GitHubCard";
import { IntroCard } from "@/dashboard/overview/IntroCard";
import { StatTiles } from "@/dashboard/overview/StatTiles";
import { TopSkills } from "@/dashboard/overview/TopSkills";
import { staticData } from "@/data/staticData";
import { getGitHubStats, usernameFromUrl } from "@/lib/github";

export const metadata = { alternates: { canonical: "/" } };

export default async function OverviewPage() {
  const githubUrl = staticData.social_links.github?.href ?? "https://github.com";
  const username = usernameFromUrl(githubUrl);
  const github = username ? await getGitHubStats(username) : null;

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <IntroCard className="lg:col-span-2" />
      <CareerTimeline />
      <div className="lg:col-span-3">
        <StatTiles />
      </div>
      <FeaturedProjects className="lg:col-span-2" />
      <div className="flex min-w-0 flex-col gap-4">
        <TopSkills />
        <Achievements />
      </div>
      <GitHubCard stats={github} profileUrl={githubUrl} className="lg:col-span-2" />
      <ContactCta />
    </div>
  );
}
