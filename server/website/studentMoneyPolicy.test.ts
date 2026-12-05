import { describe, expect, it } from "vitest";
import { readFileSync } from "fs";

/**
 * Tim Hunt, 2 December 2026: the policies must state clearly that
 * sub-contractors do not take money from students. It is said twice: as a
 * rule for everyone who acts for WSA, in the Code of Conduct, and as a
 * warning to students, in the Terms.
 */
const code = readFileSync("client/src/pages/CodeOfConduct.tsx", "utf8");
const terms = readFileSync("client/src/pages/Terms.tsx", "utf8");

describe("nobody acting for WSA takes money from a student", () => {
  it("is a numbered clause of the Code of Conduct, naming agents, sub-agents and contractors", () => {
    expect(code).toContain("4.5 Student Money");
    const clause = code.slice(
      code.indexOf("4.5 Student Money"),
      code.indexOf("5 &nbsp;Student Engagement")
    );
    expect(clause).toContain(
      "may ask for, accept, or hold money from a student"
    );
    for (const who of [
      "contractors",
      "agents",
      "sub-agents",
      "referral partners",
    ]) {
      expect(clause, who).toContain(who);
    }
    expect(clause).toContain("directly to the university or college");
    expect(clause).toContain("never to an individual");
  });

  it("tells students, in the Terms, never to pay an individual and who to tell", () => {
    expect(terms).toContain("Never pay money to an individual.");
    expect(terms).toContain("mailto:UKHeadOffice@worldstudentadvisors.com");
    expect(terms).toContain("https://wa.me/447470689849");
  });
});
