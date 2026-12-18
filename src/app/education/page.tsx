import { GraduationCap } from "lucide-react";
import type { Metadata } from "next";
import { Achievements } from "@/dashboard/overview/Achievements";
import { staticData } from "@/data/staticData";
import { Card } from "@/ui/card";

export const metadata: Metadata = {
  title: "Education",
  description: "Shiam Hossain's degree, training and achievements.",
  alternates: { canonical: "/education" },
};

export default function EducationPage() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <ul className="flex flex-col gap-4 lg:col-span-2">
        {staticData.education_section.data.map((item) => (
          <li key={item.degree_title}>
            <Card className="flex-row items-start gap-4 px-5">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <GraduationCap className="size-5" aria-hidden="true" />
              </span>
              <div className="flex min-w-0 flex-col gap-1">
                <h2 className="font-semibold">{item.degree_title}</h2>
                <p className="text-sm text-muted-foreground">{item.institution}</p>
                <p className="text-xs text-muted-foreground tabular-nums">{item.year}</p>
              </div>
            </Card>
          </li>
        ))}
      </ul>
      <Achievements />
    </div>
  );
}
