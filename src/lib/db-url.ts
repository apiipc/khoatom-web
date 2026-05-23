/** Chuẩn hóa URL Postgres cho Supabase pooler + Vercel serverless. */
export function getPostgresUrl(): string {
  const raw =
    process.env.POSTGRES_PRISMA_URL?.trim() ||
    process.env.POSTGRES_URL?.trim() ||
    process.env.DATABASE_URL?.trim();

  if (!raw) {
    return "";
  }

  let url = raw;
  const joiner = url.includes("?") ? "&" : "?";
  if (!url.includes("pgbouncer=true")) url += `${joiner}pgbouncer=true`;
  return url;
}
