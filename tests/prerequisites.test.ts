import { describe, expect, it } from "vitest";
import { assertValidPrerequisite } from "@/lib/progression/prerequisites";

describe("prerequisite graph", () => {
  it("allows an ordered foundation to operating systems to networking path", () => {
    expect(() =>
      assertValidPrerequisite(
        [{ targetLessonId: "networking", requiredLessonId: "operating-systems" }],
        { targetLessonId: "operating-systems", requiredLessonId: "it-foundations" },
      ),
    ).not.toThrow();
  });

  it("rejects self-references", () => {
    expect(() =>
      assertValidPrerequisite([], {
        targetLessonId: "networking",
        requiredLessonId: "networking",
      }),
    ).toThrow(/cannot require itself/);
  });

  it("rejects a cycle through multiple lessons", () => {
    expect(() =>
      assertValidPrerequisite(
        [
          { targetLessonId: "networking", requiredLessonId: "operating-systems" },
          { targetLessonId: "operating-systems", requiredLessonId: "it-foundations" },
        ],
        { targetLessonId: "it-foundations", requiredLessonId: "networking" },
      ),
    ).toThrow(/cycle/);
  });
});
