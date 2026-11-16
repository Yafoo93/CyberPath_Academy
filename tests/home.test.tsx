import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Welcome } from "@/components/welcome";

describe("home page", () => {
  it("presents the first learning stages in an accessible main region", () => {
    render(<Welcome />);

    const main = screen.getByRole("main");
    expect(main).toContainElement(
      screen.getByRole("heading", { name: /clear path into cybersecurity/i }),
    );
    expect(main.textContent).toMatch(/IT foundations[\s\S]*operating systems[\s\S]*networking skills/);
  });
});
