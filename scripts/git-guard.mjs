import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const PROTECTED_BRANCHES = new Set(['main', 'master', 'develop']);
const CONVENTIONAL_COMMIT_REGEX =
  /^(feat|fix|chore|docs|test|refactor|ci|build|perf|style)(\([a-z0-9-]+\))?!?: .{3,100}$/;

const FORBIDDEN_EXACT_OR_PREFIX = [
  /(^|\/)\.env$/,
  /(^|\/)\.env\.(?!example$|test\.example$).+$/,
  /\.(pem|key|p12|pfx)$/i,
  /(^|\/)node_modules(\/|$)/,
  /(^|\/)(dist|build)(\/|$)/,
  /(^|\/)(playwright-report|test-results|blob-report)(\/|$)/,
  /\.(db|sqlite|sqlite3)$/i,
];

function runGit(args) {
  return execFileSync('git', args, { encoding: 'utf8' }).trim();
}

function getCurrentBranch() {
  return runGit(['rev-parse', '--abbrev-ref', 'HEAD']);
}

function checkBranch() {
  const branch = getCurrentBranch();
  if (PROTECTED_BRANCHES.has(branch)) {
    console.error(
      `[git-guard] Blocked: current branch "${branch}" is protected. Create/use a feature or bugfix branch instead.`
    );
    process.exit(1);
  }
  console.log(`[git-guard] Branch check passed: "${branch}"`);
}

function checkStaged() {
  const stagedOutput = runGit(['diff', '--cached', '--name-only']);
  if (!stagedOutput) {
    console.error('[git-guard] No staged files found.');
    process.exit(1);
  }

  const stagedFiles = stagedOutput.split(/\r?\n/).filter(Boolean);
  const violations = [];

  for (const filePath of stagedFiles) {
    const normalized = filePath.replace(/\\/g, '/');
    if (FORBIDDEN_EXACT_OR_PREFIX.some((pattern) => pattern.test(normalized))) {
      violations.push(`Forbidden file staged: ${normalized}`);
    }
  }

  const diffContent = runGit(['diff', '--cached', '--unified=0']);
  const addedLines = diffContent
    .split(/\r?\n/)
    .filter((line) => line.startsWith('+') && !line.startsWith('+++'));

  for (const line of addedLines) {
    if (/-----BEGIN [A-Z ]*PRIVATE KEY-----/.test(line)) {
      violations.push('Potential private key detected in staged diff.');
    }
  }

  if (violations.length > 0) {
    console.error('[git-guard] Staged file check failed:');
    for (const v of violations) {
      console.error(`  - ${v}`);
    }
    process.exit(1);
  }

  console.log(`[git-guard] Staged file check passed (${stagedFiles.length} file(s)).`);
}

function checkCommitMsg(msgFilePath) {
  if (!msgFilePath) {
    console.error('[git-guard] Missing commit message file path.');
    process.exit(1);
  }

  const resolvedPath = path.resolve(msgFilePath);
  const content = fs.readFileSync(resolvedPath, 'utf8');
  const firstLine = content
    .split(/\r?\n/)
    .map((line) => line.trim())
    .find((line) => line && !line.startsWith('#'));

  if (!firstLine) {
    console.error('[git-guard] Empty commit message.');
    process.exit(1);
  }

  if (/^(Merge |Revert )/.test(firstLine)) {
    console.log(`[git-guard] Commit message allowed: "${firstLine}"`);
    return;
  }

  if (!CONVENTIONAL_COMMIT_REGEX.test(firstLine)) {
    console.error(`[git-guard] Invalid Conventional Commit message: "${firstLine}"`);
    console.error(
      'Expected format: <type>(<scope>): <description> (e.g. feat(pos): implement order creation)'
    );
    process.exit(1);
  }

  console.log(`[git-guard] Commit message valid: "${firstLine}"`);
}

const [, , command, arg] = process.argv;

switch (command) {
  case 'check-branch':
    checkBranch();
    break;
  case 'check-staged':
    checkStaged();
    break;
  case 'check-commit-msg':
    checkCommitMsg(arg);
    break;
  default:
    console.error(
      'Usage: node scripts/git-guard.mjs <check-branch|check-staged|check-commit-msg <file>>'
    );
    process.exit(1);
}
