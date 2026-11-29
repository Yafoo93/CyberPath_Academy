// Published foundation courses must name their required final explicitly.
// Adding a course without a gate entry is an error, rather than an implicit
// dependency on whichever course happens to appear before it on the roadmap.
const requiredFinalByCourse: Record<string, string | null> = {
  "fundamental-it-skills": null,
  "operating-systems": "fundamental-it-skills",
  "networking-foundations": "operating-systems",
  "security-skills-and-knowledge": "networking-foundations",
  "cloud-skills": "security-skills-and-knowledge",
  "programming-for-security": "cloud-skills",
};

export function requiredFinalCourseSlug(courseSlug: string, moduleSlug: string) {
  if (!(courseSlug in requiredFinalByCourse)) {
    throw new Error(`No course gate configured for ${courseSlug}.`);
  }
  // Python is the parallel entry point after OS; later programming remains
  // behind Cloud Skills even when Python chapters are already complete.
  if (courseSlug === "programming-for-security" && moduleSlug === "python-foundations") {
    return "operating-systems";
  }
  return requiredFinalByCourse[courseSlug];
}
