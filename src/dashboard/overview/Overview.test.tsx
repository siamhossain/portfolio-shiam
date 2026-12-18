import { render, screen, within } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { CareerTimeline } from "./CareerTimeline";
import { FeaturedProjects } from "./FeaturedProjects";
import { GitHubCard } from "./GitHubCard";

describe("Overview cards", () => {
  test("career timeline lists each job with its measured duration", () => {
    render(<CareerTimeline />);
    const items = within(screen.getByRole("list")).getAllByRole("listitem");
    expect(items).toHaveLength(3);
    expect(items[0]).toHaveTextContent("RadiusTheme");
    expect(items[0]).toHaveTextContent("3 yrs 4 mos");
    expect(items[2]).toHaveTextContent("JoomShaper");
  });

  test("featured projects show the featured category", () => {
    render(<FeaturedProjects />);
    expect(screen.getByRole("heading", { name: "PeopleOS" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Tic Tac Toe" })).not.toBeInTheDocument();
  });

  test("GitHub card falls back to a profile link without data", () => {
    render(<GitHubCard stats={null} profileUrl="https://github.com/u" />);
    expect(screen.getByRole("link", { name: /profile/i })).toHaveAttribute("href", "https://github.com/u");
  });
});
