/**
 * Validates that database test URLs target an isolated test database
 * and never point to a production or non-test database.
 */
export function assertIsolatedTestDatabaseUrl(databaseUrl) {
  if (!databaseUrl) {
    throw new Error('TEST_DATABASE_URL is not configured.');
  }

  let parsed;
  try {
    parsed = new URL(databaseUrl);
  } catch {
    throw new Error('TEST_DATABASE_URL is not a valid URL.');
  }

  const dbName = parsed.pathname.replace(/^\//, '');
  if (!dbName.endsWith('_test') && dbName !== 'jamva_test') {
    throw new Error(
      `Refusing to run DB test operations against "${dbName}". Database name must end with "_test" or equal "jamva_test".`
    );
  }

  return dbName;
}
