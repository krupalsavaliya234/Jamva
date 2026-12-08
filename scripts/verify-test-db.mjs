const testUrl = process.env.TEST_DATABASE_URL || '';

if (!testUrl) {
  console.error('[verify-test-db] TEST_DATABASE_URL is not set.');
  process.exit(1);
}

let parsed;
try {
  parsed = new URL(testUrl);
} catch {
  console.error('[verify-test-db] TEST_DATABASE_URL is not a valid URL.');
  process.exit(1);
}

const dbName = parsed.pathname.replace(/^\//, '');
if (!dbName.endsWith('_test') && dbName !== 'jamva_test') {
  console.error(
    `[verify-test-db] Refusing non-test database "${dbName}". Use an isolated *_test database.`
  );
  process.exit(1);
}

console.log(`[verify-test-db] Isolated test database verified: ${dbName}`);
