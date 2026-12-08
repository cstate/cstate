import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
const root = fileURLToPath(new URL('../', import.meta.url)), temp = fs.mkdtempSync(path.join(os.tmpdir(), 'cstate-subscription-build-'));
try {
  for (const skin of ['modern', 'classic']) for (const enabled of [false, true]) {
    const output = path.join(temp, `${skin}-${enabled}`), config = path.join(temp, `${skin}-${enabled}.yml`);
    fs.writeFileSync(config, `params:\n  skin: ${skin}\n  monitorBot: true\n${enabled ? '  subscriptions:\n    backend: https://monitor.example.test/\n' : ''}`);
    execFileSync('hugo', ['--source', path.join(root, 'exampleSite'), '--config', `${path.join(root, 'exampleSite/config.yml')},${config}`,
      '--themesDir', path.dirname(root.replace(/\/$/, '')), '--theme', path.basename(root.replace(/\/$/, '')), '--baseURL', 'https://status.example.test/subdir/', '--destination', output], { stdio: 'pipe' });
    const html = fs.readFileSync(path.join(output, 'index.html'), 'utf8');
    assert.doesNotMatch(html, /YOUR_DISCORD_INVITE_LINK|YOUR_SLACK_WORKSPACE_LINK|data-option="(?:email|webhook|push)"/);
    assert.equal(html.includes('id="cstate-subscription-template"'), enabled);
    assert.equal(html.includes('src="/subdir/cstate-subscribe.mjs"'), enabled);
    assert.match(html, /href="https:\/\/status.example.test\/subdir\/index.xml"/);
    if (enabled) { assert.match(html, /worker="\/subdir\/cstate-subscribe-sw.js"/); assert.match(html, /data-option="subscriptions"/); }
    for (const [, source] of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)) if (source.trim() && !source.trim().startsWith('{')) new Function(source);
    const api = JSON.parse(fs.readFileSync(path.join(output, 'index.json'))); assert.equal(api.apiVersion, '2.1');
  }
  console.log('Both skins: static-only defaults, configured subscription controls, subdirectory assets and generated JSON/JS pass.');
} finally { fs.rmSync(temp, { recursive: true, force: true }); }
