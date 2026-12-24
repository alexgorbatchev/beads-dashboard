import { describe, expect, it } from "vitest";

import { buttonVariants } from "../buttonVariants";

describe("buttonVariants", () => {
  it("replaces the transparent border and muted text of a tab when it is active", () => {
    const classNames = buttonVariants({ variant: "tab", size: "tab", tone: "accent", isActive: true }).split(" ");

    expect(classNames).toContain("border-accent");
    expect(classNames).toContain("text-accent");
    expect(classNames).toContain("text-xs");
    expect(classNames).not.toContain("border-transparent");
    expect(classNames).not.toContain("text-muted");
  });

  it("replaces the centered content of a button in a panel heading", () => {
    const classNames = buttonVariants({ variant: "panel", size: "panel" }).split(" ");

    expect(classNames).toContain("justify-between");
    expect(classNames).not.toContain("justify-center");
  });
});
