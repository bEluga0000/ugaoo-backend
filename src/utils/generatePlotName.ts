import { eq } from 'drizzle-orm';
import type { DbOrTx } from '@/config/database';
import { plotMasterInIndustreeDb, userMasterInIndustreeDb } from '@/models/schema';

/**
 * Generate a sequential plot name for a candidate.
 * Format: "<producerId> Plot - <N>"
 */
export async function generatePlotName(db: DbOrTx, candidateId: string): Promise<string> {
  const [plots, users] = await Promise.all([
    db.select({ plotName: plotMasterInIndustreeDb.plotName })
      .from(plotMasterInIndustreeDb)
      .where(eq(plotMasterInIndustreeDb.userId, candidateId)),
    db.select({ systemId: userMasterInIndustreeDb.usersystemid })
      .from(userMasterInIndustreeDb)
      .where(eq(userMasterInIndustreeDb.id, candidateId)),
  ]);

  const plotNumber = plots.length + 1;
  const producerId = users[0]?.systemId ?? '';
  return `${producerId} Plot - ${plotNumber}`;
}
