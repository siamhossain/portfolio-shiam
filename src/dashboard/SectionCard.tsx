import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/ui/card";

interface SectionCardProps {
  title: string;
  description?: React.ReactNode;
  /** Optional "View all" style link in the header. */
  link?: { href: string; label: string };
  className?: string;
  contentClassName?: string;
  children: React.ReactNode;
}

export function SectionCard({ title, description, link, className, contentClassName, children }: SectionCardProps) {
  return (
    <Card className={className}>
      <CardHeader className="flex-row items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <CardTitle>{title}</CardTitle>
          {description && <CardDescription>{description}</CardDescription>}
        </div>
        {link && (
          <Link
            href={link.href}
            className="inline-flex shrink-0 items-center gap-1 rounded text-sm font-medium text-brand-ink outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            {link.label}
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        )}
      </CardHeader>
      <CardContent className={cn("flex-1", contentClassName)}>{children}</CardContent>
    </Card>
  );
}
