import { PrismaClient } from "@prisma/client";

if (!process.env.DATABASE_URL || process.env.DATABASE_URL.includes("USER:PASSWORD@HOST")) {
  console.error("Set a real DATABASE_URL in .env.local before checking the database.");
  process.exit(1);
}

const prisma = new PrismaClient();

try {
  await prisma.$queryRaw`SELECT 1`;
  console.log("Database connection successful.");
} catch {
  console.error("Database connection failed. Check the URL, network, and Neon database state.");
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
