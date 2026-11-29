export type PrerequisiteEdge = Readonly<{
  targetLessonId: string;
  requiredLessonId: string;
}>;

/** Validate a proposed edge against the complete current prerequisite graph. */
export function assertValidPrerequisite(
  edges: readonly PrerequisiteEdge[],
  proposed: PrerequisiteEdge,
): void {
  if (proposed.targetLessonId === proposed.requiredLessonId) {
    throw new Error("A lesson cannot require itself.");
  }

  const requirements = new Map<string, string[]>();
  for (const edge of edges) {
    const required = requirements.get(edge.targetLessonId) ?? [];
    required.push(edge.requiredLessonId);
    requirements.set(edge.targetLessonId, required);
  }

  const visited = new Set<string>();
  const pending = [proposed.requiredLessonId];
  while (pending.length > 0) {
    const lessonId = pending.pop()!;
    if (lessonId === proposed.targetLessonId) {
      throw new Error("A prerequisite cycle is not allowed.");
    }
    if (visited.has(lessonId)) continue;
    visited.add(lessonId);
    pending.push(...(requirements.get(lessonId) ?? []));
  }
}
