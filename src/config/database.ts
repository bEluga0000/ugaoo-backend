import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { getConfig } from './env';
import * as schema from '../models/schema';

export type Database = ReturnType<typeof drizzle<typeof schema>>;
export type Transaction = Parameters<Parameters<Database['transaction']>[0]>[0];
export type DbOrTx = Database | Transaction;

let db: Database | null = null;
let client: ReturnType<typeof postgres> | null = null;

export async function initializeDatabase(): Promise<void> {
  const config = getConfig();

  client = postgres(config.DATABASE_URL, {
    max: config.DATABASE_POOL_MAX,
    idle_timeout: 20,
    connect_timeout: 10,
  });

  db = drizzle(client, { schema }) as Database;

  // ✅ Verify connection
  try {
    await client`SELECT 1`;
    console.log('✓ Database connection established');
  } catch (error) {
    console.error('✗ Database connection failed:', error);
    throw error;
  }
}

export function getDatabase(): Database {
  if (!db) {
    throw new Error('Database not initialized. Call initializeDatabase() first.');
  }
  return db;
}

export async function closeDatabase(): Promise<void> {
  if (client) {
    await client.end();
    console.log('✓ Database connection closed');
    db = null;
    client = null;
  }
}