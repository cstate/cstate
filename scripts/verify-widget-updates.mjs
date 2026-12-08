import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const theme = fileURLToPath(new URL('../', import.meta.url)).replace(/\/$/, '');
const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'cstate-widget-update-'));
try {
  const source = path.join(temporary, 'site'), output = path.join(temporary, 'public');
  fs.cpSync(path.join(theme, 'exampleSite'), source, { recursive: true });
  fs.rmSync(path.join(source, 'content'), { recursive: true });
  fs.mkdirSync(path.join(source, 'content/issues'), { recursive: true });
  fs.writeFileSync(path.join(source, 'content/issues/_index.md'), '---\ntitle: Incidents\n---\n');
  const issue = path.join(source, 'content/issues/api.md');
  const write = body => fs.writeFileSync(issue, '---\ntitle: API outage\nsection: issue\ndate: 2026-01-01T00:00:00Z\nresolved: false\nseverity: down\naffected: [API]\n---\n' + body);
  const build = () => {
    execFileSync(process.env.HUGO_BINARY || 'hugo', ['--source', source, '--themesDir', path.dirname(theme), '--theme', path.basename(theme), '--destination', output, '--baseURL', 'https://status.example.test/', '--noBuildLock'], { stdio: 'pipe' });
    const index = JSON.parse(fs.readFileSync(path.join(output, 'index.json')));
    const summary = index.systems.flatMap(system => system.unresolvedIssues).find(record => record.title === 'API outage');
    const detail = JSON.parse(fs.readFileSync(path.join(output, 'issues/api/index.json')));
    assert.equal(summary.contentRevision, detail.contentRevision);
    assert.match(summary.contentRevision, /^[a-f0-9]{64}$/);
    return summary;
  };
  write('Investigating the cause.'); const before = build(), unchanged = build();
  assert.equal(unchanged.contentRevision, before.contentRevision);
  write('Mitigation deployed; recovery in progress.'); const after = build();
  assert.equal(after.lastMod, before.lastMod);
  assert.notEqual(after.contentRevision, before.contentRevision);
  console.log('Static incident revisions remain stable on rebuild and change for body-only updates without Git metadata.');
} finally { fs.rmSync(temporary, { recursive: true, force: true }); }
