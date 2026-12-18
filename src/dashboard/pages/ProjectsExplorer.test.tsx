import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";
import { ProjectsExplorer } from "./ProjectsExplorer";

const projectHeadings = () => screen.queryAllByRole("heading", { level: 2 }).map((h) => h.textContent);

describe("Projects page", () => {
  test("filters by category", async () => {
    const user = userEvent.setup();
    render(<ProjectsExplorer />);
    expect(projectHeadings()).toContain("Tic Tac Toe");
    await user.click(screen.getByRole("button", { name: /^Featured/ }));
    expect(projectHeadings()).toContain("PeopleOS");
    expect(projectHeadings()).not.toContain("Tic Tac Toe");
  });

  test("filters by technology and clears when pressed again", async () => {
    const user = userEvent.setup();
    render(<ProjectsExplorer />);
    const techGroup = screen.getByRole("group", { name: "Technology" });
    expect(within(techGroup).queryByRole("button", { name: /^Prisma/ })).not.toBeInTheDocument();
    await user.click(within(techGroup).getByRole("button", { name: /more/ }));
    const prisma = within(techGroup).getByRole("button", { name: /^Prisma/ });
    await user.click(prisma);
    expect(prisma).toHaveAttribute("aria-pressed", "true");
    expect(projectHeadings()).toEqual(["PeopleOS"]);
    // Collapsing keeps the active filter visible.
    await user.click(within(techGroup).getByRole("button", { name: /show less/i }));
    await user.click(prisma);
    expect(projectHeadings().length).toBeGreaterThan(1);
  });

  test("switches to a table view", async () => {
    const user = userEvent.setup();
    render(<ProjectsExplorer />);
    await user.click(screen.getByRole("button", { name: /table/i }));
    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(screen.getByRole("rowheader", { name: "JobSphere" })).toBeInTheDocument();
  });

  test("opens a detail panel with the full description", async () => {
    const user = userEvent.setup();
    render(<ProjectsExplorer />);
    await user.click(screen.getByRole("button", { name: /details about PeopleOS/i }));
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByText(/multi-step leave approval workflows/i)).toBeInTheDocument();
    await user.click(within(dialog).getByRole("button", { name: "Close" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
