import { Briefcase, FolderGit2, GraduationCap, LayoutDashboard, Mail, Sparkles, type LucideIcon } from "lucide-react";

export interface NavItem {
  href: string;
  title: string;
  icon: LucideIcon;
}

export const navItems: NavItem[] = [
  { href: "/", title: "Overview", icon: LayoutDashboard },
  { href: "/projects", title: "Projects", icon: FolderGit2 },
  { href: "/experience", title: "Experience", icon: Briefcase },
  { href: "/skills", title: "Skills", icon: Sparkles },
  { href: "/education", title: "Education", icon: GraduationCap },
  { href: "/contact", title: "Contact", icon: Mail },
];

export const resumeHref = "/Shiam_Hossain_Resume.pdf";

/** Static export may serve routes with a trailing slash; compare without it. */
export const isActive = (pathname: string, href: string) => {
  const path = pathname.replace(/\/$/, "") || "/";
  return href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`);
};

export const titleFor = (pathname: string) =>
  navItems.find((item) => isActive(pathname, item.href))?.title ?? "Page not found";
