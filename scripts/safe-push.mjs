import { execFileSync, spawnSync } from 'node:child_process';

const PROTECTED_BRANCHES = new Set(['main', 'master', 'develop']);

function runGit(args) {
  return execFileSync('git', args, { encoding: 'utf8' }).trim();
}

function runNpm(args) {
  const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';
  const result = spawnSync(npmCmd, args, {
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });
  if (result.status !== 0) {
    process.exit(result.status || 1);
  }
}

function main() {
  const branch = runGit(['rev-parse', '--abbrev-ref', 'HEAD']);
  if (PROTECTED_BRANCHES.has(branch)) {
    console.error(
      `[safe-push] Blocked: direct push from protected branch "${branch}" is prohibited.`
    );
    process.exit(1);
  }

  const status = runGit(['status', '--porcelain']);
  if (status) {
    console.error('[safe-push] Blocked: working tree is not clean. Commit or stash changes first.');
    process.exit(1);
  }

  const remotes = runGit(['remote']);
  if (!remotes.split(/\r?\n/).includes('origin')) {
    console.error('[safe-push] Blocked: remote "origin" is not configured.');
    process.exit(1);
  }

  console.log(`[safe-push] Running quality checks on branch "${branch}"...`);
  runNpm(['run', 'format:check']);
  runNpm(['run', 'lint']);
  runNpm(['run', 'test']);
  runNpm(['run', 'build:frontend']);
  runNpm(['run', 'test:e2e']);

  console.log(`[safe-push] Quality checks passed. Pushing "${branch}" to origin...`);
  const pushResult = spawnSync('git', ['push', '-u', 'origin', branch], { stdio: 'inherit' });
  if (pushResult.status !== 0) {
    console.error(
      '[safe-push] Push failed. Inspect remote authentication or branch status without force-pushing.'
    );
    process.exit(pushResult.status || 1);
  }

  console.log(`[safe-push] Successfully pushed "${branch}" to origin.`);
}

main();
