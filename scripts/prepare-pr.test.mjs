import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildCompareUrl,
  parsePreparePrArgs,
  resolveBaseBranch,
  validateBaseBranchRefs,
} from './prepare-pr.mjs';

describe('prepare-pr base-branch selection', () => {
  it('selects develop for feature/* and bugfix/* branches', () => {
    assert.equal(resolveBaseBranch('feature/pos-checkout'), 'develop');
    assert.equal(resolveBaseBranch('bugfix/auth-token'), 'develop');
  });

  it('selects main for release/* and hotfix/* branches', () => {
    assert.equal(resolveBaseBranch('release/1.0.0'), 'main');
    assert.equal(resolveBaseBranch('hotfix/critical-tax'), 'main');
  });

  it('rejects protected branches and unknown prefixes without override', () => {
    assert.throws(() => resolveBaseBranch('main'), /protected branch/i);
    assert.throws(() => resolveBaseBranch('develop'), /protected branch/i);
    assert.throws(() => resolveBaseBranch('chore/docs-cleanup'), /Cannot infer PR base branch/);
  });

  it('supports explicit valid --base overrides and rejects invalid overrides', () => {
    assert.deepEqual(parsePreparePrArgs(['--base', 'main']), { baseOverride: 'main' });
    assert.deepEqual(parsePreparePrArgs(['--base=develop']), { baseOverride: 'develop' });
    assert.equal(resolveBaseBranch('chore/docs-cleanup', 'main'), 'main');
    assert.equal(resolveBaseBranch('feature/pos-checkout', 'main'), 'main');

    assert.throws(() => parsePreparePrArgs(['--base']), /Missing branch name/);
    assert.throws(() => parsePreparePrArgs(['--unknown']), /Unknown argument/);
    assert.throws(() => resolveBaseBranch('feature/x', 'staging'), /Invalid PR base branch/);
  });

  it('validates both local and remote refs without silent fallback', () => {
    const allPresent = () => true;
    assert.deepEqual(validateBaseBranchRefs('develop', allPresent), {
      localRef: 'refs/heads/develop',
      remoteRef: 'refs/remotes/origin/develop',
    });

    const onlyLocal = (ref) => ref === 'refs/heads/develop';
    assert.throws(
      () => validateBaseBranchRefs('develop', onlyLocal),
      /Remote base branch "origin\/develop".*unavailable/
    );

    const onlyRemote = (ref) => ref === 'refs/remotes/origin/main';
    assert.throws(
      () => validateBaseBranchRefs('main', onlyRemote),
      /Local base branch "main".*unavailable/
    );

    assert.throws(
      () => validateBaseBranchRefs('develop', () => false),
      /unavailable both locally.*and on origin/
    );
  });

  it('builds GitHub compare URLs using selected base and encoded head branch', () => {
    const url = buildCompareUrl(
      { owner: 'krupalsavaliya234', repo: 'Jamva' },
      'develop',
      'feature/engineering-workflow-setup'
    );
    assert.equal(
      url,
      'https://github.com/krupalsavaliya234/Jamva/compare/develop...feature%2Fengineering-workflow-setup?expand=1'
    );
  });
});
