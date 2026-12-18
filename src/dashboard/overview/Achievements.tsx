import { Trophy } from "lucide-react";
import { SectionCard } from "@/dashboard/SectionCard";
import { staticData } from "@/data/staticData";

export function Achievements({ className }: { className?: string }) {
  return (
    <SectionCard title="Achievements" className={className}>
      <ul className="flex flex-col gap-3">
        {staticData.achievements_section.data.map((item) => (
          <li key={item} className="flex gap-3 text-sm">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
              <Trophy className="size-3.5" aria-hidden="true" />
            </span>
            <span className="text-muted-foreground">{item}</span>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}
