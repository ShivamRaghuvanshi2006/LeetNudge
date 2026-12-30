import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

function loadLogic() {
  const context = { self: {} };
  vm.runInNewContext(read('extension/logic.js'), context, { filename: 'logic.js' });
  return context.self.LeetNudgeLogic;
}

test('extension logic removes LeetCode suffixes and trims titles', () => {
  const logic = loadLogic();
  assert.equal(logic.normalizeTitle('Two Sum - LeetCode'), 'Two Sum');
  assert.equal(logic.normalizeTitle('LeetCode - Two Sum'), 'Two Sum');
  assert.equal(logic.normalizeTitle('  Two   Sum  '), 'Two Sum');
  assert.equal(logic.normalizeTitle(''), '');
});

test('extension logic does not duplicate a repeated accepted problem', () => {
  const logic = loadLogic();
  const first = logic.mergeSolved([], 'Two Sum - LeetCode', 1000);
  const second = logic.mergeSolved(first, 'Two Sum', 2000);
  assert.equal(second.length, 1);
  assert.equal(second[0].title, 'Two Sum');
  assert.equal(second[0].attempts, 2);
  assert.equal(second[0].timestamp, 2000);
});

test('extension logic keeps different problems and sorts newest first', () => {
  const logic = loadLogic();
  const merged = logic.mergeSolved([{ title: 'Two Sum', timestamp: 1000, attempts: 1 }], 'Add Two Numbers', 3000);
  assert.equal(merged.length, 2);
  assert.equal(merged[0].title, 'Add Two Numbers');
});

test('extension logic computes words per minute from characters and elapsed time', () => {
  const logic = loadLogic();
  assert.equal(logic.computeWpm(0, 60000), 0);
  assert.equal(logic.computeWpm(100, 0), 0);
  assert.equal(logic.computeWpm(100, 60000), 20);
  assert.equal(logic.computeWpm(50, 30000), 20);
});

test('extension logic only treats Accepted results as solved', () => {
  const logic = loadLogic();
  assert.equal(logic.isAcceptedText('Accepted'), true);
  assert.equal(logic.isAcceptedText('Wrong Answer'), false);
  assert.equal(logic.isAcceptedText(''), false);
});

test('the extension rejects excessive permissions and fake metrics', () => {
  const manifest = JSON.parse(read('extension/manifest.json'));
  assert.deepEqual(manifest.permissions, ['storage']);
  assert.equal(manifest.action.default_popup, 'popup.html');
  assert.ok(manifest.content_scripts[0].js.includes('logic.js'));
  const overlay = read('extension/overlay.js');
  assert.doesNotMatch(overlay, /55 WPM|Get Hint/);
  const dashboard = read('extension/dashboard.js');
  assert.doesNotMatch(dashboard, /Math\.random|142|sampleTopics/);
});

test('client code contains no hard-coded admin credentials', () => {
  const app = read('src/App.jsx');
  const admin = read('src/components/views/AdminView.jsx');
  assert.doesNotMatch(app, /ADMIN_(EMAIL|PASS)|shivam06/);
  assert.doesNotMatch(admin, /raghuvanshishivam2006@gmail\.com/);
  assert.match(app, /Demo Admin/);
  assert.match(admin, /Demo panel/);
});

test('Pages workflow builds the Vite app before deploying dist', () => {
  const workflow = read('.github/workflows/static.yml');
  assert.match(workflow, /npm ci/);
  assert.match(workflow, /npm test/);
  assert.match(workflow, /npm run build/);
  assert.match(workflow, /path: '\.\/dist'/);
  assert.doesNotMatch(workflow, /path: '\.'/);
});

test('all browser-extension scripts parse as JavaScript', () => {
  for (const file of ['background.js', 'content.js', 'dashboard.js', 'logic.js', 'overlay.js', 'popup.js']) {
    assert.doesNotThrow(() => new vm.Script(read(`extension/${file}`), { filename: file }));
  }
});

test('all files referenced by the extension exist', () => {
  const manifest = JSON.parse(read('extension/manifest.json'));
  const files = [
    manifest.background.service_worker,
    manifest.action.default_popup,
    ...manifest.content_scripts.flatMap((entry) => [...(entry.js || []), ...(entry.css || [])]),
  ];
  for (const file of files) {
    assert.ok(fs.existsSync(path.join(root, 'extension', file)), `missing extension/${file}`);
  }
});
