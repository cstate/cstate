import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'v7-compatibility.json')));
const fixture = JSON.parse(fs.readFileSync(path.join(root, 'test/fixtures/v7-index.json')));
assert.equal(manifest.publicAPI, fixture.apiVersion);
for (const [name, project] of Object.entries(manifest.projects)) {
  if (name === 'theme') {
    const template = fs.readFileSync(path.join(root, 'layouts/index.json'), 'utf8');
    assert.ok(template.includes(`"cStateVersion": "${project.sourceVersion}"`));
  } else {
    const location = path.resolve(root, project.directory, 'package.json');
    if (!fs.existsSync(location)) { console.log(`${name}: companion source absent; version check belongs to workspace CI.`); continue; }
    assert.equal(JSON.parse(fs.readFileSync(location)).version, project.sourceVersion, `${name} source version drifted`);
  }
}
assert.ok(Object.values(manifest.defaults).every(v => v === false));
console.log('v7 compatibility versions and static-only defaults verified.');
