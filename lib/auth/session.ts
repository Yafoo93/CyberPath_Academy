import "server-only";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/db/client";

export async function requireLearner(returnTo?: string) {
  const session = await auth();
  const id = session?.user?.id;
  const loginUrl =
    returnTo &&
    /^\/courses\/[a-z0-9-]+\/(?:exams\/[a-z0-9-]+(?:\/attempts\/[a-z0-9-]+)?|labs\/[a-z0-9-]+|lessons\/[a-z0-9-]+)$/.test(
      returnTo,
    )
      ? `/login?next=${encodeURIComponent(returnTo)}`
      : "/login";
  if (!id) redirect(loginUrl);

  const user = await prisma.user.findUnique({
    where: { id },
    select: { id: true, name: true, email: true, role: true },
  });
  if (!user) redirect(loginUrl);
  return user;
}
