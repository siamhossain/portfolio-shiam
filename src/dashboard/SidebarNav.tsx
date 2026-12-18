"use client";

import { FileDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { staticData } from "@/data/staticData";
import { cn } from "@/lib/utils";
import { Button } from "@/ui/button";
import { isActive, navItems, resumeHref } from "./nav";
import { SocialIcons } from "./SocialIcons";

/** Sidebar body, shared by the fixed desktop sidebar and the mobile sheet. */
export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const intro = staticData.short_introduction;

  return (
    <div className="flex h-full flex-col gap-6 p-5">
      <Link href="/" onClick={onNavigate} className="flex items-center gap-3 rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50">
        <img src="/images/shiam-avatar.jpg" alt="" width={44} height={44} className="size-11 rounded-full object-cover ring-2 ring-primary" />
        <div className="min-w-0">
          <p className="truncate font-semibold">{intro.title}</p>
          <p className="truncate text-sm text-muted-foreground">{intro.designations[0]}</p>
        </div>
      </Link>

      {intro.open_to_work && (
        <p className="flex items-center gap-2 rounded-lg bg-accent px-3 py-2 text-xs font-medium text-accent-foreground">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-primary" />
          </span>
          {intro.open_to_work}
        </p>
      )}

      <nav aria-label="Main">
        <ul className="flex flex-col gap-1">
          {navItems.map(({ href, title, icon: Icon }) => {
            const active = isActive(pathname, href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50",
                    active && "bg-accent text-accent-foreground",
                  )}
                >
                  <Icon className={cn("size-4", active && "text-brand-ink")} aria-hidden="true" />
                  {title}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-auto flex flex-col gap-3">
        <Button variant="outline" asChild>
          <a href={resumeHref} download="Shiam_Hossain_Resume.pdf">
            <FileDown aria-hidden="true" />
            Download resume
          </a>
        </Button>
        <SocialIcons className="justify-center" />
      </div>
    </div>
  );
}
