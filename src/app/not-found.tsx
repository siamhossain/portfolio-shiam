import { Compass } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/ui/button";
import { Card } from "@/ui/card";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Card className="mx-auto mt-8 max-w-md items-center px-6 py-10 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
        <Compass className="size-6" aria-hidden="true" />
      </span>
      <h2 className="text-xl font-bold">Page not found</h2>
      <p className="text-sm text-muted-foreground">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <Button asChild>
        <Link href="/">Back to overview</Link>
      </Button>
    </Card>
  );
}
