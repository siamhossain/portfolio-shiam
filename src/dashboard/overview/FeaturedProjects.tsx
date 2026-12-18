import { ExternalLink } from "lucide-react";
import { SectionCard } from "@/dashboard/SectionCard";
import { staticData } from "@/data/staticData";
import { Badge } from "@/ui/badge";

export function FeaturedProjects({ className }: { className?: string }) {
  const featured =
    staticData.portfolio_section.data.categories.find((c) => c.key === "featured")?.items ?? [];

  return (
    <SectionCard title="Featured projects" link={{ href: "/projects", label: "All projects" }} className={className}>
      <ul className="grid gap-4 sm:grid-cols-2">
        {featured.map((project) => (
          <li key={project.name} className="flex flex-col gap-3 rounded-lg border p-4">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-semibold">{project.name}</h3>
              <div className="flex shrink-0 gap-1">
                {project.portfolioLink && (
                  <a
                    href={project.portfolioLink}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.name} live demo`}
                    className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  >
                    <ExternalLink className="size-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
            <p className="line-clamp-3 text-sm text-muted-foreground">{project.description}</p>
            <ul className="mt-auto flex flex-wrap gap-1.5">
              {project.technologies?.slice(0, 4).map((t) => (
                <li key={t.name}>
                  <Badge variant="secondary">{t.name}</Badge>
                </li>
              ))}
              {(project.technologies?.length ?? 0) > 4 && (
                <li>
                  <Badge variant="outline">+{project.technologies!.length - 4}</Badge>
                </li>
              )}
            </ul>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}
