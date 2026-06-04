import { and, eq, ilike, sql } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import type { SupplierListQuery } from '@/types/schemas/suppliers/supplierSchema';
import { supplierInIndustreeDb as s } from '@/models/schema';

// ── Helpers ────────────────────────────────────────────────────

function buildWhere(input: SupplierListQuery) {
  const conditions = [];
  if (input.status === 'active')   conditions.push(eq(s.isActive, true));
  if (input.status === 'inactive') conditions.push(eq(s.isActive, false));
  if (input.name)                  conditions.push(ilike(s.name, `${input.name}%`));
  return conditions.length ? and(...conditions) : undefined;
}

// ── List ───────────────────────────────────────────────────────

export async function listSuppliers(db: DbOrTx, input: SupplierListQuery) {
  const rows = await db
    .select({
      id:       s.id,
      name:     s.name,
      type:     s.type,
      isActive: s.isActive,
    })
    .from(s)
    .where(buildWhere(input))
    .limit(+input.limit)
    .offset(+input.offset);

  return rows;
}

// ── Count ──────────────────────────────────────────────────────

export async function countSuppliers(db: DbOrTx, input: SupplierListQuery) {
  const [row] = await db
    .select({ count: sql<number>`COUNT(*)` })
    .from(s)
    .where(buildWhere(input));

  return Number(row?.count ?? 0);
}
