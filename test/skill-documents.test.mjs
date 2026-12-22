import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import test from 'node:test';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const root = path.resolve(import.meta.dirname, '..');

async function source(relativePath) {
  return readFile(path.join(root, relativePath), 'utf8');
}

test('package identifies the repository as agent-kit', async () => {
  const pkg = JSON.parse(await source('package.json'));

  assert.equal(pkg.name, 'agent-kit');
  assert.match(pkg.description, /personal collection/i);
});

test('README describes the personal collection and installation', async () => {
  const readme = await source('README.md');
  const readmeEn = await source('README.en.md');

  assert.match(readme, /^# Agent Kit$/m);
  assert.match(readme, /个人收藏/);
  assert.match(readme, /tao-xiaoxin\/agent-kit/);
  assert.match(readme, /--agent codex/);
  assert.match(readme, /--agent claude-code/);

  assert.match(readmeEn, /^# Agent Kit$/m);
  assert.match(readmeEn, /personal collection/i);
  assert.match(readmeEn, /tao-xiaoxin\/agent-kit/);

  assert.match(readme, /^## 🔌 MCP$/m);
  assert.match(readmeEn, /^## 🔌 MCP$/m);
});

test('generic Git workflow Skills are removed', async () => {
  const entries = await readdir(path.join(root, 'skills'));

  for (const name of ['git-status', 'git-commit', 'git-push', 'git-pull-request']) {
    assert.equal(entries.includes(name), false, `${name} should not exist`);
  }
});

test('repository validator accepts the current collection', async () => {
  const { stdout } = await execFileAsync(
    process.execPath,
    ['scripts/validate-skills.mjs'],
    { cwd: root },
  );

  assert.match(stdout, /Validated \d+ Skill directories|No Skill directories found/);
});
