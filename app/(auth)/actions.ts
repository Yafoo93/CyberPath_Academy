"use server";

import { AuthError } from "next-auth";
import { hash } from "bcryptjs";
import { Prisma } from "@prisma/client";
import { redirect } from "next/navigation";
import { signIn, signOut } from "@/auth";
import { authSecret, authSecretReady } from "@/lib/auth/secret";
import { consumeAuthAttempt } from "@/lib/auth/throttle";
import { prisma } from "@/lib/db/client";
import { credentialsSchema, registrationSchema } from "@/lib/validation/auth";

export async function register(formData: FormData) {
  if (!authSecretReady) redirect("/register?error=setup");
  const parsed = registrationSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) redirect("/register?error=invalid");

  if (
    !(await consumeAuthAttempt(
      prisma,
      authSecret,
      "register",
      parsed.data.email,
      3,
      60 * 60_000,
    ))
  ) {
    redirect("/register?error=limited");
  }

  try {
    await prisma.user.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        passwordHash: await hash(parsed.data.password, 12),
      },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      redirect("/register?error=unavailable");
    }
    throw error;
  }

  await signIn("credentials", {
    email: parsed.data.email,
    password: parsed.data.password,
    redirectTo: "/dashboard",
  });
}

export async function login(formData: FormData) {
  const next = formData.get("next");
  const returnTo =
    typeof next === "string" &&
    /^\/courses\/[a-z0-9-]+\/(?:exams\/[a-z0-9-]+(?:\/attempts\/[a-z0-9-]+)?|labs\/[a-z0-9-]+|lessons\/[a-z0-9-]+)$/.test(
      next,
    )
      ? next
      : "/dashboard";
  const loginErrorUrl = (error: string) =>
    `/login?error=${error}${returnTo !== "/dashboard" ? `&next=${encodeURIComponent(returnTo)}` : ""}`;
  if (!authSecretReady) redirect(loginErrorUrl("setup"));
  const parsed = credentialsSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) redirect(loginErrorUrl("invalid"));

  try {
    await signIn("credentials", { ...parsed.data, redirectTo: returnTo });
  } catch (error) {
    if (error instanceof AuthError) redirect(loginErrorUrl("invalid"));
    throw error;
  }
}

export async function logout() {
  await signOut({ redirectTo: "/login" });
}
