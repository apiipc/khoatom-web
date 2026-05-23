import { PrismaClient } from "@prisma/client";
import { copyFileSync, existsSync } from "fs";
import path from "path";

/** Vercel: copy SQLite bundle vào /tmp (filesystem serverless chỉ ghi được /tmp). */
function prepareDatabaseUrl() {
  const url = process.env.DATABASE_URL ?? "file:./dev.db";
  if (!url.startsWith("file:/tmp")) return;

  const tmpPath = url.replace(/^file:/, "");
  const bundled = path.join(process.cwd(), "prisma", "dev.db");
  if (!existsSync(tmpPath) && existsSync(bundled)) {
    copyFileSync(bundled, tmpPath);
  }
}

prepareDatabaseUrl();

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
