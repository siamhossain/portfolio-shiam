import { staticData } from "@/data/staticData";
import { Briefcase, FolderGit2, GraduationCap, LayoutDashboard, Mail, Sparkles, type LucideIcon } from "lucide-react";

export interface NavItem {
  href: string;
  title: string;
  icon: LucideIcon;
  /** One line under the page title in the top bar. */
  description: string;
}

const projectCount = staticData.portfolio_section.data.categories.reduce((n, c) => n + c.items.length, 0);
const skillCount = staticData.skills.data.categories.reduce((n, c) => n + c.items.length, 0);

export const navItems: NavItem[] = [
  { href: "/", title: "Overview", icon: LayoutDashboard, description: "Career, projects and skills at a glance" },
  { href: "/projects", title: "Projects", icon: FolderGit2, description: `${projectCount} projects — filter by category or tech` },
  { href: "/experience", title: "Experience", icon: Briefcase, description: "Where I've worked, latest first" },
  { href: "/skills", title: "Skills", icon: Sparkles, description: `${skillCount} skills across ${staticData.skills.data.categories.length} areas` },
  { href: "/education", title: "Education", icon: GraduationCap, description: "Degree, training and achievements" },
  { href: "/contact", title: "Contact", icon: Mail, description: "Send a message or reach me directly" },
];

export const resumeHref = "/Shiam_Hossain_Resume.pdf";

/** Static export may serve routes with a trailing slash; compare without it. */
export const isActive = (pathname: string, href: string) => {
  const path = pathname.replace(/\/$/, "") || "/";
  return href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`);
};

export const pageFor = (pathname: string) => navItems.find((item) => isActive(pathname, item.href));

export const titleFor = (pathname: string) => pageFor(pathname)?.title ?? "Page not found";
