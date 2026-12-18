"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/ui/sheet";
import { pageFor, titleFor } from "./nav";
import { SidebarNav } from "./SidebarNav";
import { ThemeToggle } from "./ThemeToggle";
import { TopbarInfo } from "./TopbarInfo";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-dvh">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <aside className="fixed inset-y-0 left-0 hidden w-64 overflow-y-auto border-r bg-sidebar lg:block">
        <SidebarNav />
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-40 flex h-16 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur sm:px-6">
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent aria-describedby={undefined} className="overflow-y-auto">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <SidebarNav onNavigate={() => setMenuOpen(false)} />
            </SheetContent>
          </Sheet>

          <div className="min-w-0">
            <h1 className="truncate text-lg leading-tight font-semibold">{titleFor(pathname)}</h1>
            {pageFor(pathname) && (
              <p className="hidden truncate text-xs text-muted-foreground sm:block">{pageFor(pathname)!.description}</p>
            )}
          </div>

          <div className="mx-auto">
            <TopbarInfo />
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <Button asChild>
              <Link href="/contact">Hire me</Link>
            </Button>
          </div>
        </header>

        <main id="main" className="mx-auto w-full max-w-7xl p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
