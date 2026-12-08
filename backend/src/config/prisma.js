import { PrismaClient } from '@prisma/client';
import { env } from './env.js';

const globalForPrisma = globalThis;

/**
 * Shared PrismaClient instance for PostgreSQL access.
 */
export const prisma =
  globalForPrisma.__jamvaPrisma ||
  new PrismaClient({
    log: env.nodeEnv === 'development' ? ['warn', 'error'] : ['error'],
  });

if (env.nodeEnv !== 'production') {
  globalForPrisma.__jamvaPrisma = prisma;
}

/**
 * Checks PostgreSQL connectivity when DATABASE_URL is configured.
 */
export async function checkDatabaseConnection() {
  if (!env.databaseUrl) {
    return { status: 'not_configured' };
  }

  try {
    await prisma.$queryRaw`SELECT 1`;
    return { status: 'connected' };
  } catch (error) {
    return {
      status: 'disconnected',
      error: error instanceof Error ? error.message : 'Database connection check failed',
    };
  }
}
