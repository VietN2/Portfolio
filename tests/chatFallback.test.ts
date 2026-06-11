import { describe, expect, it } from "vitest";
import { answerFromRules, fallbackDefault } from "../lib/chatFallback";

describe("answerFromRules", () => {
  it("answers CPU questions with the Verilog project", () => {
    const reply = answerFromRules("Tell me about the 4-bit CPU you built");
    expect(reply).toContain("Verilog");
    expect(reply).toContain("4-Bit-CPU");
  });

  it("answers FocusFlow questions", () => {
    const reply = answerFromRules("What is FocusFlow?");
    expect(reply).toContain("FocusFlow");
    expect(reply).toContain("tool use");
  });

  it("answers skill questions", () => {
    const reply = answerFromRules("What languages does he know?");
    expect(reply).toContain("Java");
    expect(reply).toContain("Verilog");
  });

  it("answers contact questions with real links", () => {
    const reply = answerFromRules("How can I contact him?");
    expect(reply).toContain("vietnguy05@gmail.com");
    expect(reply).toContain("github.com/VietN2");
  });

  it("answers education questions", () => {
    const reply = answerFromRules("Where does he go to university?");
    expect(reply).toContain("York University");
  });

  it("answers experience questions", () => {
    const reply = answerFromRules("What work experience does Viet have as a lifeguard?");
    expect(reply).toContain("City of Toronto");
  });

  it("is case-insensitive", () => {
    expect(answerFromRules("VERILOG CPU?")).toContain("Verilog");
  });

  it("prefers the rule with the most keyword hits", () => {
    // "project" alone would match the generic rule, but cpu+verilog outweigh it
    const reply = answerFromRules("Tell me about the verilog cpu processor project");
    expect(reply).toContain("4-Bit-CPU");
  });

  it("falls back to the default for unknown questions", () => {
    expect(answerFromRules("What's the weather like?")).toBe(fallbackDefault);
  });

  it("never returns an empty string", () => {
    for (const q of ["", "   ", "x", "💡", "resume please"]) {
      expect(answerFromRules(q).length).toBeGreaterThan(0);
    }
  });
});
