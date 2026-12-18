import { SectionCard } from "@/dashboard/SectionCard";
import { staticData } from "@/data/staticData";
import { cn } from "@/lib/utils";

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
            {skill.icon ? (
              <img src={skill.icon} alt="" width={28} height={28} className={cn("size-7", skill.invert && "dark:invert")} />
            ) : (
              <span className="flex size-7 items-center justify-center rounded-md bg-accent text-xs font-bold text-accent-foreground" aria-hidden="true">
                {skill.title[0]}
              </span>
            )}
            <span className="text-xs leading-tight">{skill.title}</span>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}
