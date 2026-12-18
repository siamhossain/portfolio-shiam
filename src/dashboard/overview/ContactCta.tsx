import { Mail } from "lucide-react";
import Link from "next/link";
import { staticData } from "@/data/staticData";
import { Button } from "@/ui/button";
import { Card } from "@/ui/card";

export function ContactCta({ className }: { className?: string }) {
  const { sub_title, email } = staticData.contact_section;
  return (
    <Card className={`justify-center border-primary/40 bg-accent px-5 ${className ?? ""}`}>
      <h2 className="text-xl font-bold text-accent-foreground">Let&apos;s build something together</h2>
      <p className="text-sm text-accent-foreground/80">{sub_title}</p>
      <div className="flex flex-wrap gap-2">
        <Button asChild>
          <Link href="/contact">Start a conversation</Link>
        </Button>
        {email[0] && (
          <Button variant="outline" asChild>
            <a href={`mailto:${email[0]}`}>
              <Mail aria-hidden="true" />
              Email me
            </a>
          </Button>
        )}
      </div>
    </Card>
  );
}
