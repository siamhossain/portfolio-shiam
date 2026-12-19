"use client";

import { ExternalLink, LayoutGrid, List } from "lucide-react";
import { useMemo, useState } from "react";
import type { ProjectItem } from "@/data/staticData.d";
import { staticData } from "@/data/staticData";
import { cn } from "@/lib/utils";
import { Badge } from "@/ui/badge";
import { Button } from "@/ui/button";
import { Card } from "@/ui/card";
import { Sheet, SheetContent, SheetTitle } from "@/ui/sheet";

interface Project extends ProjectItem {
  category: string;
  categoryTitle: string;
}

/** Tech filters shown before "+N more". */
const TECH_SHOWN = 10;

const categories = staticData.portfolio_section.data.categories;
const allProjects: Project[] = categories.flatMap((c) =>
  c.items.map((item) => ({ ...item, category: c.key, categoryTitle: c.title })),
);

function GithubMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function ProjectLinks({
  project,
  size = "sm",
}: {
  project: Project;
  size?: "sm" | "default";
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {project.portfolioLink && (
        <Button size={size} asChild>
          <a
            href={project.portfolioLink}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.name} live demo`}
          >
            <ExternalLink aria-hidden="true" />
            Live
          </a>
        </Button>
      )}
      {project.githubLink && (
        <Button size={size} variant="outline" asChild>
          <a
            href={project.githubLink}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.name} source code`}
          >
            <GithubMark />
            Code
          </a>
        </Button>
      )}
    </div>
  );
}

function FilterButton({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        "rounded-full border px-3 py-1 text-sm transition-colors outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50",
        pressed &&
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/90",
      )}
    >
      {children}
    </button>
  );
}

export function ProjectsExplorer() {
  const [category, setCategory] = useState("all");
  const [tech, setTech] = useState<string | null>(null);
  const [view, setView] = useState<"grid" | "table">("grid");
  const [selected, setSelected] = useState<Project | null>(null);
  const [allTech, setAllTech] = useState(false);

  const inCategory = useMemo(
    () =>
      category === "all"
        ? allProjects
        : allProjects.filter((p) => p.category === category),
    [category],
  );

  // Tech filters for the current category, most used first.
  const techCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of inCategory)
      for (const t of p.technologies ?? [])
        counts.set(t.name, (counts.get(t.name) ?? 0) + 1);
    return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [inCategory]);

  const shown = tech
    ? inCategory.filter((p) => p.technologies?.some((t) => t.name === tech))
    : inCategory;

  const chooseCategory = (key: string) => {
    setAllTech(false);
    setCategory(key);
    setTech(null);
  };

  return (
    <div className="flex flex-col gap-4">
      <Card className="gap-4 px-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Category"
          >
            <FilterButton
              pressed={category === "all"}
              onClick={() => chooseCategory("all")}
            >
              All <span className="opacity-70">{allProjects.length}</span>
            </FilterButton>
            {categories.map((c) => (
              <FilterButton
                key={c.key}
                pressed={category === c.key}
                onClick={() => chooseCategory(c.key)}
              >
                {c.title} <span className="opacity-70">{c.items.length}</span>
              </FilterButton>
            ))}
          </div>
          <div
            className="flex rounded-md border p-0.5"
            role="group"
            aria-label="Layout"
          >
            <Button
              variant={view === "grid" ? "secondary" : "ghost"}
              size="sm"
              aria-pressed={view === "grid"}
              onClick={() => setView("grid")}
            >
              <LayoutGrid aria-hidden="true" /> Grid
            </Button>
            <Button
              variant={view === "table" ? "secondary" : "ghost"}
              size="sm"
              aria-pressed={view === "table"}
              onClick={() => setView("table")}
            >
              <List aria-hidden="true" /> Table
            </Button>
          </div>
        </div>
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Technology"
        >
          <span className="mr-1 text-xs text-muted-foreground">Tech:</span>
          {techCounts
            // Collapsed: the most used, plus the active filter so it can always be cleared.
            .filter(([name], i) => allTech || i < TECH_SHOWN || name === tech)
            .map(([name, count]) => (
              <button
                key={name}
                type="button"
                aria-pressed={tech === name}
                onClick={() => setTech(tech === name ? null : name)}
                className={cn(
                  "rounded-full bg-secondary px-2.5 py-0.5 text-xs transition-colors outline-none hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50",
                  tech === name &&
                    "bg-primary text-primary-foreground hover:bg-primary/90",
                )}
              >
                {name} <span className="tech-count opacity-60">{count}</span>
              </button>
            ))}
          {techCounts.length > TECH_SHOWN && (
            <Button
              variant="link"
              size="sm"
              className="h-auto px-1 text-xs"
              aria-expanded={allTech}
              onClick={() => setAllTech(!allTech)}
            >
              {allTech
                ? "Show less"
                : `+${techCounts.length - TECH_SHOWN} more`}
            </Button>
          )}
        </div>
      </Card>

      <p className="text-sm text-muted-foreground" role="status">
        {shown.length} {shown.length === 1 ? "project" : "projects"}
        {tech && (
          <>
            {" "}
            using <span className="font-medium text-foreground">{tech}</span>
          </>
        )}
      </p>

      {view === "grid" ? (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {shown.map((project) => (
            <li key={`${project.category}-${project.name}`}>
              <Card
                className={cn(
                  "h-full gap-3 overflow-hidden",
                  project.image && "pt-0",
                )}
              >
                {project.image && (
                  <img
                    src={project.image}
                    alt=""
                    loading="lazy"
                    className="aspect-video w-full border-b object-cover object-top"
                  />
                )}
                <div className="flex flex-1 flex-col gap-3 px-5">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-semibold">{project.name}</h2>
                    <Badge variant="outline">{project.categoryTitle}</Badge>
                  </div>
                  <p className="line-clamp-3 text-sm text-muted-foreground">
                    {project.description}
                  </p>
                  <ul className="flex flex-wrap gap-1.5">
                    {project.technologies?.map((t) => (
                      <li key={t.name}>
                        <Badge variant="secondary">{t.name}</Badge>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-1">
                    <ProjectLinks project={project} />
                    <Button
                      variant="link"
                      size="sm"
                      className="px-0"
                      onClick={() => setSelected(project)}
                    >
                      Details
                      <span className="sr-only"> about {project.name}</span>
                    </Button>
                  </div>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      ) : (
        <Card className="overflow-x-auto py-0">
          <table className="w-full text-left text-sm">
            <thead className="border-b text-xs text-muted-foreground">
              <tr>
                <th scope="col" className="px-5 py-3 font-medium">
                  Project
                </th>
                <th scope="col" className="px-3 py-3 font-medium">
                  Category
                </th>
                <th
                  scope="col"
                  className="hidden px-3 py-3 font-medium md:table-cell"
                >
                  Tech
                </th>
                <th scope="col" className="px-5 py-3 font-medium">
                  <span className="sr-only">Links</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {shown.map((project) => (
                <tr
                  key={`${project.category}-${project.name}`}
                  className="border-b last:border-0 hover:bg-muted/50"
                >
                  <th scope="row" className="px-5 py-3 font-medium">
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="text-left hover:underline"
                    >
                      {project.name}
                    </button>
                  </th>
                  <td className="px-3 py-3 text-muted-foreground">
                    {project.categoryTitle}
                  </td>
                  <td className="hidden px-3 py-3 text-muted-foreground md:table-cell">
                    {project.technologies?.map((t) => t.name).join(", ")}
                  </td>
                  <td className="px-5 py-3">
                    <ProjectLinks project={project} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {shown.length === 0 && (
        <p className="text-sm text-muted-foreground">
          No projects match these filters.
        </p>
      )}

      <Sheet
        open={selected !== null}
        onOpenChange={(open) => !open && setSelected(null)}
      >
        <SheetContent
          side="right"
          aria-describedby={undefined}
          className="overflow-y-auto"
        >
          {selected && (
            <div className="flex flex-col gap-4 p-6">
              <Badge variant="outline">{selected.categoryTitle}</Badge>
              <SheetTitle className="text-xl font-bold">
                {selected.name}
              </SheetTitle>
              {selected.image && (
                <img
                  src={selected.image}
                  alt=""
                  className="w-full rounded-lg border"
                />
              )}
              <p className="text-sm leading-relaxed text-muted-foreground">
                {selected.description}
              </p>
              <div>
                <h3 className="mb-2 text-sm font-medium">Built with</h3>
                <ul className="flex flex-wrap gap-1.5">
                  {selected.technologies?.map((t) => (
                    <li key={t.name}>
                      <Badge variant="secondary">{t.name}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
              <ProjectLinks project={selected} size="default" />
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
