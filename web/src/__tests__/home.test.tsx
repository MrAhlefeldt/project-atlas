
import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import Home from "@/app/page";

test("dashboard links to all three world sections", () => {
  render(<Home />);

  const expectedRoutes = [
    ["My Worlds", "/worlds/my"],
    ["Joined Worlds", "/worlds/joined"],
    ["Browse Worlds", "/worlds/browse"],
  ] as const;

  for (const [label, href] of expectedRoutes) {
    const link = screen.getByRole("link", {
      name: new RegExp(label, "i"),
    });

    expect(link.getAttribute("href")).toBe(href);
  }
});
