import { render, screen, within } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import EducationPage from "@/app/education/page";
import ExperiencePage from "@/app/experience/page";
import SkillsPage from "@/app/skills/page";

describe("content pages", () => {
  test("experience lists the latest job first", () => {
    render(<ExperiencePage />);
    const roles = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
    expect(roles[0]).toBe("Frontend Developer");
    expect(roles.at(-1)).toMatch(/Intern/);
  });

  test("skills shows every category, including icon-less skills", () => {
    render(<SkillsPage />);
    expect(screen.getByRole("heading", { name: "Database" })).toBeInTheDocument();
    expect(screen.getByText("Prisma ORM")).toBeInTheDocument();
    expect(screen.getByText("JWT")).toBeInTheDocument();
  });

  test("education lists degree and achievements", () => {
    render(<EducationPage />);
    expect(screen.getByRole("heading", { name: /BSc/ })).toBeInTheDocument();
    const achievements = screen.getByRole("heading", { name: "Achievements" }).closest("[data-slot=card]") as HTMLElement;
    expect(within(achievements).getAllByRole("listitem")).toHaveLength(2);
  });
});
