import { SectionCard } from "@/dashboard/SectionCard";
import { staticData } from "@/data/staticData";
import { SkillIcon } from "@/dashboard/SkillIcon";

const SHOWN = 12;

export function TopSkills({ className }: { className?: string }) {
  const categories = staticData.skills.data.categories;
  const frontend = categories.find((c) => c.initial) ?? categories[0];
  const total = categories.reduce((sum, c) => sum + c.items.length, 0);

  return (
    <SectionCard
      title="Core stack"
      description={`${total} skills across ${categories.length} areas`}
      link={{ href: "/skills", label: "All skills" }}
      className={className}
    >
      <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {frontend.items.slice(0, SHOWN).map((skill) => (
          <li key={skill.title} className="flex flex-col items-center gap-1.5 rounded-lg bg-muted/60 p-2 text-center">
            <SkillIcon skill={skill} />
            <span className="text-xs leading-tight">{skill.title}</span>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}
