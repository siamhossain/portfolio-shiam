import { staticData } from "@/data/staticData";
import { Card } from "@/ui/card";

export function StatTiles() {
  return (
    <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {staticData.stats_section.map((stat) => (
        <li key={stat.label}>
          <Card className="stat-tile h-full gap-1 px-5">
            <p className="text-3xl font-bold tracking-tight">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </Card>
        </li>
      ))}
    </ul>
  );
}
