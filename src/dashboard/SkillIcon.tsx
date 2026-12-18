import {
  ArrowLeftRight, Box, Code, KeyRound, LayoutGrid, Lock, MessageSquare, Plug, SquareCheck, Star, Terminal, Users,
} from "lucide-react";
import type { SkillItem, SkillSymbol } from "@/data/staticData.d";
import { cn } from "@/lib/utils";

// Named imports keep the bundle to the icons actually used.
const symbols: Record<SkillSymbol, typeof Box> = {
  ArrowLeftRight, Box, Code, KeyRound, LayoutGrid, Lock, MessageSquare, Plug, SquareCheck, Star, Terminal, Users,
};

export function SkillIcon({ skill, className }: { skill: SkillItem; className?: string }) {
  if (skill.icon) {
    return <img src={skill.icon} alt="" width={28} height={28} className={cn("size-7", skill.invert && "dark:invert", className)} />;
  }
  const Icon = (skill.symbol && symbols[skill.symbol]) || Code;
  return (
    <span className={cn("flex size-7 items-center justify-center rounded-md bg-accent text-accent-foreground", className)} aria-hidden="true">
      <Icon className="size-4" />
    </span>
  );
}
