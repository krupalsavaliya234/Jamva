import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const PROTECTED_BRANCHES = new Set(['main', 'master', 'develop']);
const ALLOWED_BASE_BRANCHES = new Set(['main', 'develop']);

function defaultRunGit(args) {
  return execFileSync('git', args, { encoding: 'utf8' }).trim();
}

function defaultRefExists(refName) {
  const result = spawnSync('git', ['show-ref', '--verify', '--quiet', refName]);
  return result.status === 0;
}

export function parsePreparePrArgs(argv = process.argv.slice(2)) {
  let baseOverride;

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--base') {
      const next = argv[i + 1];
      if (!next || next.startsWith('-')) {
        throw new Error('Missing branch name after --base (expected "develop" or "main").');
      }
      baseOverride = next.trim();
      i += 1;
    } else if (arg.startsWith('--base=')) {
      const value = arg.slice('--base='.length).trim();
      if (!value) {
        throw new Error('Missing branch name after --base= (expected "develop" or "main").');
      }
      baseOverride = value;
    } else {
      throw new Error(
        `Unknown argument "${arg}". Usage: node scripts/prepare-pr.mjs [--base <develop|main>]`
      );
    }
  }

  return { baseOverride };
}

export function resolveBaseBranch(currentBranch, baseOverride) {
  if (!currentBranch) {
    throw new Error('Current Git branch name is empty.');
  }

  if (PROTECTED_BRANCHES.has(currentBranch)) {
    throw new Error(`Cannot prepare a PR from protected branch "${currentBranch}".`);
  }

  let selectedBase;
  if (baseOverride) {
    selectedBase = baseOverride;
  } else if (currentBranch.startsWith('feature/') || currentBranch.startsWith('bugfix/')) {
    selectedBase = 'develop';
  } else if (currentBranch.startsWith('release/') || currentBranch.startsWith('hotfix/')) {
    selectedBase = 'main';
  } else {
    throw new Error(
      `Cannot infer PR base branch for "${currentBranch}". Use feature/* or bugfix/* (base: develop), release/* or hotfix/* (base: main), or pass --base <develop|main>.`
    );
  }

  if (!ALLOWED_BASE_BRANCHES.has(selectedBase)) {
    throw new Error(
      `Invalid PR base branch "${selectedBase}". Allowed base branches are: develop, main.`
    );
  }

  if (selectedBase === currentBranch) {
    throw new Error(`PR base branch "${selectedBase}" cannot be the same as the current branch.`);
  }

  return selectedBase;
}

export function validateBaseBranchRefs(baseBranch, refExists = defaultRefExists) {
  const localRef = `refs/heads/${baseBranch}`;
  const remoteRef = `refs/remotes/origin/${baseBranch}`;
  const hasLocal = refExists(localRef);
  const hasRemote = refExists(remoteRef);

  if (!hasLocal && !hasRemote) {
    throw new Error(
      `Base branch "${baseBranch}" is unavailable both locally (${localRef}) and on origin (${remoteRef}).`
    );
  }

  if (!hasLocal) {
    throw new Error(
      `Local base branch "${baseBranch}" (${localRef}) is unavailable. Fetch or create it locally before preparing a PR.`
    );
  }

  if (!hasRemote) {
    throw new Error(
      `Remote base branch "origin/${baseBranch}" (${remoteRef}) is unavailable. Push "${baseBranch}" to origin first, or pass --base main if targeting main explicitly.`
    );
  }

  return { localRef, remoteRef };
}

export function parseGitHubRepo(remoteUrl) {
  const httpsMatch = remoteUrl.match(/github\.com[:/]([^/]+)\/([^/.]+)(?:\.git)?$/);
  if (!httpsMatch) return null;
  return { owner: httpsMatch[1], repo: httpsMatch[2] };
}

export function buildCompareUrl(repoInfo, baseBranch, headBranch) {
  if (!repoInfo) return null;
  return `https://github.com/${repoInfo.owner}/${repoInfo.repo}/compare/${encodeURIComponent(baseBranch)}...${encodeURIComponent(headBranch)}?expand=1`;
}

export function main() {
  try {
    const { baseOverride } = parsePreparePrArgs();
    const branch = defaultRunGit(['rev-parse', '--abbrev-ref', 'HEAD']);
    const baseBranch = resolveBaseBranch(branch, baseOverride);
    const { remoteRef } = validateBaseBranchRefs(baseBranch);

    const remoteUrl = defaultRunGit(['remote', 'get-url', 'origin']);
    const repoInfo = parseGitHubRepo(remoteUrl);
    const commits = defaultRunGit(['log', `${remoteRef}..HEAD`, '--oneline']);
    const latestSubject = defaultRunGit(['log', '-1', '--pretty=%s']);

    const templatePath = path.resolve('.github/PULL_REQUEST_TEMPLATE.md');
    const template = fs.existsSync(templatePath) ? fs.readFileSync(templatePath, 'utf8') : '';

    const ghCheck = spawnSync('gh', ['auth', 'status'], { encoding: 'utf8' });
    if (ghCheck.status === 0) {
      console.log(
        `[prepare-pr] GitHub CLI authenticated. Creating pull request (${branch} -> ${baseBranch}, no auto-merge)...`
      );
      const body = `${template}\n\n### Commit Summary\n\`\`\`text\n${commits || latestSubject}\n\`\`\``;
      const prResult = spawnSync(
        'gh',
        [
          'pr',
          'create',
          '--base',
          baseBranch,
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

    const compareUrl = buildCompareUrl(repoInfo, baseBranch, branch);
    console.log('[prepare-pr] GitHub CLI (`gh`) is unavailable or not authenticated.');
    console.log('Prepared Pull Request Details (no PR created automatically):');
    console.log(`  Base branch : ${baseBranch}`);
    console.log(`  Head branch : ${branch}`);
    console.log(`  Title       : ${latestSubject}`);
    if (compareUrl) {
      console.log(`  Compare URL : ${compareUrl}`);
    }
    console.log('\nCommits included:\n' + (commits || `  ${latestSubject}`));
  } catch (error) {
    console.error(`[prepare-pr] ${error.message}`);
    process.exit(1);
  }
}

const isEntrypoint =
  process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isEntrypoint) {
  main();
}
