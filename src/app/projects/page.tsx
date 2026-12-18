import type { Metadata } from "next";
import { ProjectsExplorer } from "@/dashboard/pages/ProjectsExplorer";

export const metadata: Metadata = {
  title: "Projects",
  description: "Full-stack apps, commercial WordPress themes and front-end templates built by Shiam Hossain.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return <ProjectsExplorer />;
}
