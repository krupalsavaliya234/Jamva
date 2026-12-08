import { PrismaClient } from '@prisma/client';
import request from 'supertest';
import { afterAll, describe, expect, it } from 'vitest';

const testDatabaseUrl = process.env.TEST_DATABASE_URL || '';

function assertTestDbUrl(urlString) {
  const parsed = new URL(urlString);
  const dbName = parsed.pathname.replace(/^\//, '');
  if (!dbName.endsWith('_test') && dbName !== 'jamva_test') {
    throw new Error(
      `Refusing to run PostgreSQL integration test against "${dbName}". Use an isolated *_test database.`
    );
  }
  return dbName;
}

describe.skipIf(!testDatabaseUrl)('PostgreSQL isolated test database integration', () => {
  const prisma = testDatabaseUrl
    ? new PrismaClient({ datasources: { db: { url: testDatabaseUrl } } })
    : null;

  afterAll(async () => {
    if (prisma) {
      await prisma.$disconnect();
    }
  });

  it('connects to an isolated *_test PostgreSQL database and executes SELECT 1', async () => {
    const dbName = assertTestDbUrl(testDatabaseUrl);
    expect(dbName === 'jamva_test' || dbName.endsWith('_test')).toBe(true);

    const rows = await prisma.$queryRaw`SELECT 1 AS ok`;
    expect(rows).toHaveLength(1);
  });

  it('reports database status as connected via GET /api/health when DATABASE_URL targets test DB', async () => {
    assertTestDbUrl(testDatabaseUrl);
    const previousUrl = process.env.DATABASE_URL;
    process.env.DATABASE_URL = testDatabaseUrl;

    try {
      const { default: app } = await import('../../src/app.js');
      const response = await request(app).get('/api/health');

      expect(response.status).toBe(200);
      expect(response.body.database.status).toBe('connected');
    } finally {
      if (previousUrl === undefined) {
        delete process.env.DATABASE_URL;
      } else {
        process.env.DATABASE_URL = previousUrl;
      }
    }
  });
});
