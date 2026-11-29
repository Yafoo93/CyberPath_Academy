import { z } from "zod";

const email = z
  .email()
  .max(254)
  .transform((value) => value.trim().toLowerCase());

export const credentialsSchema = z.object({
  email,
  password: z
    .string()
    .min(1)
    .refine((value) => Buffer.byteLength(value, "utf8") <= 72),
});

export const registrationSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email,
  password: z
    .string()
    .min(12)
    .refine((value) => Buffer.byteLength(value, "utf8") <= 72, {
      message: "Password must be at most 72 UTF-8 bytes.",
    }),
});
