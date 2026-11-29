import { z } from "zod";

export const labRubricSchema = z.object({
  criteria: z
    .array(
      z.object({
        id: z.string().regex(/^[a-z0-9_]+$/),
        label: z.string().min(1).max(300),
      }),
    )
    .min(1)
    .max(20),
});

export const labNotesSchema = z
  .string()
  .trim()
  .max(500)
  .refine(
    (value) => !/[<>\u0000-\u001f]/.test(value),
    "Notes must be plain text without markup or control characters.",
  );
