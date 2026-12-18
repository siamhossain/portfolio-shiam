import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import { AppShell } from "./AppShell";

const pathname = vi.hoisted(() => ({ current: "/projects" }));
vi.mock("next/navigation", () => ({ usePathname: () => pathname.current }));

describe("AppShell", () => {
  test("shows the page title and marks the current nav link", () => {
    render(<AppShell>content</AppShell>);
    expect(screen.getByRole("heading", { level: 1, name: "Projects" })).toBeInTheDocument();
    const current = screen.getByRole("link", { current: "page" });
    expect(current).toHaveTextContent("Projects");
  });

  test("theme toggle switches to dark mode and remembers it", async () => {
    const user = userEvent.setup();
    render(<AppShell>content</AppShell>);
    await user.click(screen.getByRole("button", { name: /switch to dark theme/i }));
    expect(document.documentElement).toHaveClass("dark");
    expect(localStorage.getItem("dark_theme")).toBe("1");
    expect(screen.getByRole("button", { name: /switch to light theme/i })).toBeInTheDocument();
  });

  test("mobile menu opens and closes", async () => {
    const user = userEvent.setup();
    render(<AppShell>content</AppShell>);
    await user.click(screen.getByRole("button", { name: /open menu/i }));
    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /close menu/i }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});

describe("page titles", () => {
  test("unknown routes are not labelled as the Overview", async () => {
    const { titleFor } = await import("./nav");
    expect(titleFor("/")).toBe("Overview");
    expect(titleFor("/projects/")).toBe("Projects");
    expect(titleFor("/nope")).toBe("Page not found");
  });
});

describe("top bar", () => {
  test("shows the page description and copies the email", async () => {
    const user = userEvent.setup();
    render(<AppShell>content</AppShell>);
    expect(screen.getByText(/filter by category or tech/i)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /@/ }));
    expect(await navigator.clipboard.readText()).toMatch(/@/);
    expect(screen.getByText("Email copied")).toBeInTheDocument();
  });
});
