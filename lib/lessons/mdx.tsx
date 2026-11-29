import "server-only";
import { readFile, realpath } from "node:fs/promises";
import path from "node:path";
import { evaluate } from "@mdx-js/mdx";
import * as jsxRuntime from "react/jsx-runtime";

const lessonRoot = path.resolve(process.cwd(), "content", "lessons");

export async function readTrustedLesson(mdxPath: string) {
  const relativePath = path.relative("content/lessons", mdxPath);
  const candidate = path.resolve(lessonRoot, relativePath);
  if (
    path.extname(candidate) !== ".mdx" ||
    !candidate.startsWith(`${lessonRoot}${path.sep}`)
  ) {
    throw new Error("Lesson path is outside the trusted content directory.");
  }

  const actualPath = await realpath(candidate);
  if (!actualPath.startsWith(`${lessonRoot}${path.sep}`)) {
    throw new Error(
      "Lesson path resolves outside the trusted content directory.",
    );
  }

  const source = await readFile(actualPath, "utf8");
  const { default: Content } = await evaluate(source, jsxRuntime);
  return Content;
}
