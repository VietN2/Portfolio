import { describe, expect, it } from "vitest";
import { education, experience, projects, site, skills, stats } from "../lib/data";

describe("site data integrity", () => {
  it("has valid contact links", () => {
    expect(site.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
    expect(site.github).toMatch(/^https:\/\/github\.com\//);
    expect(site.linkedin).toMatch(/^https:\/\/www\.linkedin\.com\//);
    expect(site.resumePath).toMatch(/\.pdf$/);
  });

  it("every project is fully filled in", () => {
    expect(projects.length).toBeGreaterThanOrEqual(3);
    for (const p of projects) {
      expect(p.title.length).toBeGreaterThan(0);
      expect(p.tagline.length).toBeGreaterThan(0);
      expect(p.description.length).toBeGreaterThan(0);
      expect(p.highlights.length).toBeGreaterThan(0);
      expect(p.stack.length).toBeGreaterThan(0);
      expect(["Complete", "In development"]).toContain(p.status);
    }
  });

  it("project indexes are unique and sequential", () => {
    const indexes = projects.map((p) => p.index);
    expect(new Set(indexes).size).toBe(indexes.length);
    expect(indexes).toEqual(indexes.map((_, i) => String(i + 1).padStart(2, "0")));
  });

  it("contains no placeholder text anywhere", () => {
    const everything = JSON.stringify({ site, projects, experience, education, skills, stats });
    for (const placeholder of ["lorem", "TODO", "FIXME", "placeholder", "example.com"]) {
      expect(everything.toLowerCase()).not.toContain(placeholder.toLowerCase());
    }
  });

  it("does not over-claim: FocusFlow is not described as deployed", () => {
    const focusflow = projects.find((p) => p.slug === "focusflow");
    expect(focusflow?.status).toBe("In development");
    const text = JSON.stringify(focusflow).toLowerCase();
    expect(text).not.toContain("deployed");
  });

  it("does not list removed items (Mars Rover, LangChain)", () => {
    const everything = JSON.stringify({ projects, experience, skills }).toLowerCase();
    expect(everything).not.toContain("rover");
    expect(everything).not.toContain("langchain");
  });

  it("experience entries have periods and bullet points", () => {
    expect(experience.length).toBeGreaterThanOrEqual(2);
    for (const e of experience) {
      expect(e.period).toMatch(/20\d\d/);
      expect(e.points.length).toBeGreaterThan(0);
    }
  });

  it("stats values are positive numbers", () => {
    for (const s of stats) {
      expect(s.value).toBeGreaterThan(0);
      expect(s.label.length).toBeGreaterThan(0);
    }
  });

  it("skills include the core resume set", () => {
    const flat = skills.flatMap((g) => g.items).join(" ");
    for (const expected of ["Java", "TypeScript", "Verilog", "React", "Next.js", "Git", "Claude API"]) {
      expect(flat).toContain(expected);
    }
  });
});
