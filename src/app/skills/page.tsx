import type { Metadata } from "next";
import { SectionCard } from "@/dashboard/SectionCard";
import { SkillIcon } from "@/dashboard/SkillIcon";
import { staticData } from "@/data/staticData";

export const metadata: Metadata = {
  title: "Skills",
  description: "Languages, frameworks, databases, testing and AI tools Shiam Hossain works with.",
  alternates: { canonical: "/skills" },
};

export default function SkillsPage() {
  const categories = staticData.skills.data.categories;
  return (
    // Masonry columns: each card is only as tall as its skills, so short categories leave no gaps.
    <div className="gap-4 md:columns-2 xl:columns-3">
      {categories.map((category) => (
        <SectionCard
          key={category.key}
          title={category.title}
          description={`${category.items.length} skills`}
          className="mb-4 break-inside-avoid"
        >
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))] gap-2">
            {category.items.map((skill) => (
              <li key={skill.title} className="flex min-w-0 items-center gap-2.5 rounded-lg bg-muted/60 p-2.5 text-sm">
                <SkillIcon skill={skill} className="size-6 shrink-0" />
                <span className="min-w-0 leading-tight">{skill.title}</span>
              </li>
            ))}
          </ul>
        </SectionCard>
      ))}
    </div>
  );
}
