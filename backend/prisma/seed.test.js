import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

dotenv.config();

const databaseUrl = process.env.DATABASE_URL || '';

function assertTestDatabase(urlString) {
  if (!urlString) {
    throw new Error('DATABASE_URL is required for test seeding.');
  }
  const parsed = new URL(urlString);
  const dbName = parsed.pathname.replace(/^\//, '');
  if (!dbName.endsWith('_test') && dbName !== 'jamva_test') {
    throw new Error(
      `Refusing to run test seed against "${dbName}". Target database must end with "_test" or equal "jamva_test".`
    );
  }
  return dbName;
}

async function main() {
  const dbName = assertTestDatabase(databaseUrl);
  const prisma = new PrismaClient();
  try {
    await prisma.$queryRaw`SELECT 1`;
    console.log(`[seed:test] Verified isolated test database "${dbName}". No domain models yet.`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error('[seed:test] Failed:', error.message);
  process.exit(1);
});
