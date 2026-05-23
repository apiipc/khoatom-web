/** Loại bỏ trường chỉ đọc trước khi create/update Prisma. */
export function sanitizeAdminBody(body: Record<string, unknown>) {
  const { id, createdAt, updatedAt, ...data } = body;
  return data;
}
