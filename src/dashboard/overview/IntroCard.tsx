import { FileDown, MapPin } from "lucide-react";
import Link from "next/link";
import { resumeHref } from "@/dashboard/nav";
import { staticData } from "@/data/staticData";
import { Badge } from "@/ui/badge";
import { Button } from "@/ui/button";
import { Card } from "@/ui/card";

export function IntroCard({ className }: { className?: string }) {
  const intro = staticData.short_introduction;
  const [firstParagraph] = staticData.about_section.description.split(/<br\s*\/?>\s*<br\s*\/?>/);
  const location = staticData.contact_section.location[0];

  return (
    <Card className={className}>
      <div className="flex flex-col gap-5 px-5">
        {/* Photo and name side by side; the bio runs full width underneath. */}
        <div className="flex items-start gap-4 sm:items-center sm:gap-5">
          <img
            src="/images/shiam-portrait.jpg"
            alt={`Portrait of ${intro.title}`}
            width={104}
            height={128}
            className="h-28 w-23 shrink-0 rounded-xl border-[1.25px] border-primary/60 object-cover sm:h-32 sm:w-26"
          />
          <div className="flex min-w-0 flex-col gap-2">
            <div>
              <p className="text-sm text-muted-foreground">{intro.name}</p>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{intro.title}</h2>
            </div>
            <ul className="flex flex-wrap gap-2">
              {intro.designations.map((d) => (
                <li key={d}>
                  <Badge variant="success">{d}</Badge>
                </li>
              ))}
              {location && (
                <li>
                  <Badge variant="outline">
                    <MapPin aria-hidden="true" />
                    {location}
                  </Badge>
                </li>
              )}
            </ul>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">{firstParagraph}</p>

        <div className="flex flex-wrap gap-2">
          <Button asChild>
            <Link href="/contact">Get in touch</Link>
          </Button>
          <Button variant="outline" asChild>
            <a href={resumeHref} download="Shiam_Hossain_Resume.pdf">
              <FileDown aria-hidden="true" />
              Resume
            </a>
          </Button>
        </div>
      </div>
    </Card>
  );
}
