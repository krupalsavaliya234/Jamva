import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const PROTECTED_BRANCHES = new Set(['main', 'master', 'develop']);

function runGit(args) {
  return execFileSync('git', args, { encoding: 'utf8' }).trim();
}

function parseGitHubRepo(remoteUrl) {
  const httpsMatch = remoteUrl.match(/github\.com[:/]([^/]+)\/([^/.]+)(?:\.git)?$/);
  if (!httpsMatch) return null;
  return { owner: httpsMatch[1], repo: httpsMatch[2] };
}

function main() {
  const branch = runGit(['rev-parse', '--abbrev-ref', 'HEAD']);
  if (PROTECTED_BRANCHES.has(branch)) {
    console.error(`[prepare-pr] Cannot prepare a PR from protected branch "${branch}".`);
    process.exit(1);
  }

  const remoteUrl = runGit(['remote', 'get-url', 'origin']);
  const repoInfo = parseGitHubRepo(remoteUrl);
  const commits = runGit(['log', 'origin/main..HEAD', '--oneline']);
  const latestSubject = runGit(['log', '-1', '--pretty=%s']);

  const templatePath = path.resolve('.github/PULL_REQUEST_TEMPLATE.md');
  const template = fs.existsSync(templatePath) ? fs.readFileSync(templatePath, 'utf8') : '';

  const ghCheck = spawnSync('gh', ['auth', 'status'], { encoding: 'utf8' });
  if (ghCheck.status === 0) {
    console.log('[prepare-pr] GitHub CLI authenticated. Creating pull request (no auto-merge)...');
    const body = `${template}\n\n### Commit Summary\n\`\`\`text\n${commits || latestSubject}\n\`\`\``;
    const prResult = spawnSync(
      'gh',
      [
        'pr',
        'create',
        '--base',
        'main',
        '--head',
        branch,
        '--title',
        latestSubject,
        '--body',
        body,
      ],
      { stdio: 'inherit' }
    );
    process.exit(prResult.status || 0);
  }

  console.log('[prepare-pr] GitHub CLI (`gh`) is unavailable or not authenticated.');
  console.log('Prepared Pull Request Details (no PR created automatically):');
  console.log(`  Base branch : main`);
  console.log(`  Head branch : ${branch}`);
  console.log(`  Title       : ${latestSubject}`);
  if (repoInfo) {
    console.log(
      `  Compare URL : https://github.com/${repoInfo.owner}/${repoInfo.repo}/compare/main...${encodeURIComponent(branch)}?expand=1`
    );
  }
  console.log('\nCommits included:\n' + (commits || `  ${latestSubject}`));
}

main();
