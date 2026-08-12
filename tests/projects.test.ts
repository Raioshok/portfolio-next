import { describe, expect, it } from "vitest";
import { getProject, projects, totalStackItems } from "../lib/projects";

describe("portfolio project data", () => {
  it("has a unique slug for every project", () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(projects.length);
  });

  it("finds project details by slug", () => {
    expect(getProject("inventory-java")?.stack).toContain("Spring Boot");
  });

  it("summarizes broad stack coverage", () => {
    expect(totalStackItems()).toBeGreaterThan(12);
  });
});
